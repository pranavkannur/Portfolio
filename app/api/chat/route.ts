import { NextRequest, NextResponse } from "next/server";
import { buildSystemPrompt, developerProfile } from "@/data/profile";

export const runtime = "nodejs";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";

const MAX_MESSAGE_CHARS = 500;
const MAX_ASSISTANT_HISTORY_CHARS = 1200;
const MAX_HISTORY_MESSAGES = 6;
const MAX_TOTAL_HISTORY_CHARS = 3500;
const MAX_REQUEST_BODY_BYTES = 16_384;
const UPSTREAM_TIMEOUT_MS = 15_000;

const GROQ_PRIMARY_MODEL =
  process.env.GROQ_MODEL?.trim() || "qwen/qwen3.8-27b";
const GROQ_FALLBACK_MODEL =
  process.env.GROQ_FALLBACK_MODEL?.trim() || "openai/gpt-oss-20b";

const OPENROUTER_PRIMARY_MODEL =
  process.env.OPENROUTER_MODEL?.trim() || "openrouter/free";
const OPENROUTER_FALLBACK_MODEL =
  process.env.OPENROUTER_FALLBACK_MODEL?.trim() || "google/gemma-4-31b-it:free";

interface RateBucket {
  count: number;
  windowStart: number;
  lastRequestAt: number;
}

const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const GLOBAL_MAX_REQUESTS_PER_WINDOW = 60;
const MIN_INTERVAL_MS = 1200;
const MAX_RATE_BUCKETS = 1000;

const rateLimitStore = new Map<string, RateBucket>();
let globalRateBucket: { count: number; windowStart: number } = {
  count: 0,
  windowStart: Date.now(),
};

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

interface ProviderTarget {
  name: "groq" | "openrouter";
  url: string;
  apiKey: string;
  model: string;
  extraHeaders?: Record<string, string>;
}

const VALID_IP_REGEX = /^[0-9a-fA-F:.]{2,45}$/;

function normalizeIp(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().split("%")[0]?.trim() ?? "";
  return VALID_IP_REGEX.test(cleaned) ? cleaned : null;
}

/**
 * Resolve rate-limit client key without trusting client-spoofable forwarding headers.
 * Only honors platform/reverse-proxy headers when explicitly verified via Vercel or TRUST_PROXY=1,
 * using the edge/rightmost proxy-appended address rather than leftmost X-Forwarded-For.
 */
function getClientIp(req: NextRequest): string {
  if (process.env.VERCEL === "1") {
    return (
      normalizeIp(req.headers.get("x-vercel-forwarded-for")?.split(",")[0]) ??
      normalizeIp(req.headers.get("x-real-ip")) ??
      "vercel-unknown"
    );
  }

  if (process.env.TRUST_PROXY === "1") {
    const cfIp = normalizeIp(req.headers.get("cf-connecting-ip"));
    if (cfIp) return cfIp;

    const realIp = normalizeIp(req.headers.get("x-real-ip"));
    if (realIp) return realIp;

    const forwarded = req.headers.get("x-forwarded-for");
    if (forwarded) {
      const hopsRaw = Number(process.env.TRUST_PROXY_HOPS ?? 1);
      const trustedHops = Number.isFinite(hopsRaw)
        ? Math.min(Math.max(Math.trunc(hopsRaw), 1), 5)
        : 1;
      const ips = forwarded
        .split(",")
        .map((part) => normalizeIp(part))
        .filter((ip): ip is string => Boolean(ip));
      if (ips.length > 0) {
        const clientIdx = Math.max(0, ips.length - trustedHops);
        return ips[clientIdx]!;
      }
    }

    return "proxy-unknown";
  }

  return "direct-client";
}

function pruneRateBuckets(now: number): void {
  if (rateLimitStore.size < MAX_RATE_BUCKETS) return;
  for (const [key, bucket] of rateLimitStore.entries()) {
    if (now - bucket.windowStart >= RATE_WINDOW_MS) {
      rateLimitStore.delete(key);
    }
  }
  while (rateLimitStore.size >= MAX_RATE_BUCKETS) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (!oldestKey) break;
    rateLimitStore.delete(oldestKey);
  }
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  pruneRateBuckets(now);

  if (now - globalRateBucket.windowStart >= RATE_WINDOW_MS) {
    globalRateBucket = { count: 0, windowStart: now };
  }

  const existing = rateLimitStore.get(ip);

  if (existing && now - existing.lastRequestAt < MIN_INTERVAL_MS) {
    return { allowed: false, retryAfterSec: 2 };
  }

  if (
    existing &&
    now - existing.windowStart < RATE_WINDOW_MS &&
    existing.count >= MAX_REQUESTS_PER_WINDOW
  ) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - existing.windowStart)) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  if (globalRateBucket.count >= GLOBAL_MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.max(
      1,
      Math.ceil((RATE_WINDOW_MS - (now - globalRateBucket.windowStart)) / 1000)
    );
    return { allowed: false, retryAfterSec };
  }

  if (!existing || now - existing.windowStart >= RATE_WINDOW_MS) {
    rateLimitStore.set(ip, {
      count: 1,
      windowStart: now,
      lastRequestAt: now,
    });
  } else {
    existing.count += 1;
    existing.lastRequestAt = now;
  }

  globalRateBucket.count += 1;
  return { allowed: true };
}

function sanitizeMessages(raw: unknown): IncomingMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const cleaned: IncomingMessage[] = [];
  let totalChars = 0;

  for (const entry of raw.slice(-MAX_HISTORY_MESSAGES)) {
    if (!entry || typeof entry !== "object") continue;
    const role = (entry as { role?: unknown }).role;
    const content = (entry as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") {
      continue;
    }
    const trimmed = content.trim();
    if (!trimmed) continue;

    const maxLen =
      role === "user" ? MAX_MESSAGE_CHARS : MAX_ASSISTANT_HISTORY_CHARS;
    const bounded = trimmed.slice(0, maxLen);
    if (totalChars + bounded.length > MAX_TOTAL_HISTORY_CHARS && cleaned.length > 0) {
      break;
    }

    totalChars += bounded.length;
    cleaned.push({ role, content: bounded });
  }

  const last = cleaned[cleaned.length - 1];
  if (!last || last.role !== "user") return null;
  if (last.content.length > MAX_MESSAGE_CHARS) return null;

  return cleaned;
}

function buildProviderTargets(siteUrl: string): ProviderTarget[] {
  const targets: ProviderTarget[] = [];
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const openrouterKey = process.env.OPENROUTER_API_KEY?.trim();

  if (groqKey) {
    targets.push({
      name: "groq",
      url: GROQ_API_URL,
      apiKey: groqKey,
      model: GROQ_PRIMARY_MODEL,
    });
    if (GROQ_FALLBACK_MODEL && GROQ_FALLBACK_MODEL !== GROQ_PRIMARY_MODEL) {
      targets.push({
        name: "groq",
        url: GROQ_API_URL,
        apiKey: groqKey,
        model: GROQ_FALLBACK_MODEL,
      });
    }
  }

  if (openrouterKey) {
    const openrouterHeaders = {
      "HTTP-Referer": siteUrl,
      "X-Title": `${developerProfile.name} Portfolio Terminal`,
    };
    targets.push({
      name: "openrouter",
      url: OPENROUTER_API_URL,
      apiKey: openrouterKey,
      model: OPENROUTER_PRIMARY_MODEL,
      extraHeaders: openrouterHeaders,
    });
    if (
      OPENROUTER_FALLBACK_MODEL &&
      OPENROUTER_FALLBACK_MODEL !== OPENROUTER_PRIMARY_MODEL
    ) {
      targets.push({
        name: "openrouter",
        url: OPENROUTER_API_URL,
        apiKey: openrouterKey,
        model: OPENROUTER_FALLBACK_MODEL,
        extraHeaders: openrouterHeaders,
      });
    }
  }

  return targets;
}

async function requestProviderStream(
  target: ProviderTarget,
  messages: IncomingMessage[],
  clientSignal: AbortSignal
): Promise<Response> {
  const timeoutSignal = AbortSignal.timeout(UPSTREAM_TIMEOUT_MS);
  const combinedSignal = AbortSignal.any([clientSignal, timeoutSignal]);
  const isReasoningModel =
    target.model.startsWith("openai/gpt-oss-") ||
    target.model === "openrouter/free";

  const payload: Record<string, unknown> = {
    model: target.model,
    stream: true,
    temperature: 0.35,
    max_tokens: isReasoningModel ? 700 : 420,
    messages: [
      { role: "system", content: buildSystemPrompt(developerProfile) },
      ...messages,
    ],
  };

  if (target.model.startsWith("openai/gpt-oss-")) {
    payload.reasoning_effort = "low";
  }

  return fetch(target.url, {
    method: "POST",
    signal: combinedSignal,
    headers: {
      Authorization: `Bearer ${target.apiKey}`,
      "Content-Type": "application/json",
      ...target.extraHeaders,
    },
    body: JSON.stringify(payload),
  });
}

export async function POST(req: NextRequest) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    req.headers.get("origin") ||
    "http://localhost:3000";

  const targets = buildProviderTargets(siteUrl);
  if (targets.length === 0) {
    return NextResponse.json(
      {
        error: `No AI API key configured (set GROQ_API_KEY or OPENROUTER_API_KEY). You can still run local commands (\`help\`, \`whoami\`, \`projects\`) or email me at ${developerProfile.contact.email}.`,
      },
      { status: 503 }
    );
  }

  const declaredLength = Number(req.headers.get("content-length") ?? 0);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_REQUEST_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload too large." },
      { status: 413 }
    );
  }

  let body: { messages?: unknown; prompt?: unknown };
  try {
    const rawBody = await req.text();
    if (rawBody.length > MAX_REQUEST_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload too large." },
        { status: 413 }
      );
    }
    body = JSON.parse(rawBody) as { messages?: unknown; prompt?: unknown };
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const rawMessages =
    body.messages ??
    (typeof body.prompt === "string"
      ? [{ role: "user", content: body.prompt }]
      : null);

  if (
    Array.isArray(rawMessages) &&
    rawMessages.length > 0 &&
    typeof rawMessages[rawMessages.length - 1]?.content === "string" &&
    rawMessages[rawMessages.length - 1].content.trim().length > MAX_MESSAGE_CHARS
  ) {
    return NextResponse.json(
      {
        error: `Query exceeds the ${MAX_MESSAGE_CHARS}-character limit. Please shorten your question.`,
      },
      { status: 400 }
    );
  }

  const messages = sanitizeMessages(rawMessages);
  if (!messages) {
    return NextResponse.json(
      {
        error: `Please enter a message between 1 and ${MAX_MESSAGE_CHARS} characters.`,
      },
      { status: 400 }
    );
  }

  const clientIp = getClientIp(req);
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Rate limit reached. Please wait ${limit.retryAfterSec ?? 5}s before sending another query, or email ${developerProfile.contact.email}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec ?? 5) },
      }
    );
  }

  let upstream: Response | null = null;
  let lastStatus = 502;
  let retryAfterHeader: string | null = null;

  for (const target of targets) {
    if (req.signal.aborted) break;
    try {
      const res = await requestProviderStream(target, messages, req.signal);
      if (res.ok && res.body) {
        upstream = res;
        break;
      }
      lastStatus = res.status;
      if (res.status === 429) {
        retryAfterHeader = res.headers.get("retry-after");
      }
      await res.body?.cancel();
    } catch {
      lastStatus = 502;
    }
  }

  if (!upstream || !upstream.body) {
    if (lastStatus === 429) {
      const waitSec = retryAfterHeader || "10";
      return NextResponse.json(
        {
          error: `Free-tier rate limit reached across configured AI providers. Please wait ~${waitSec}s, run local CLI commands (\`help\`, \`projects\`, \`whoami\`), or email ${developerProfile.contact.email}.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(waitSec) },
        }
      );
    }

    return NextResponse.json(
      {
        error: `AI providers returned status ${lastStatus}. You can run local commands (\`help\`, \`projects\`) or reach me at ${developerProfile.contact.email}.`,
      },
      { status: 502 }
    );
  }

  const reader = upstream.body.getReader();
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || line.startsWith(":")) continue;
            if (!line.startsWith("data:")) continue;

            const dataStr = line.slice(5).trim();
            if (dataStr === "[DONE]") {
              controller.close();
              return;
            }

            try {
              const parsed = JSON.parse(dataStr) as {
                choices?: Array<{ delta?: { content?: string } }>;
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) {
                controller.enqueue(encoder.encode(delta));
              }
            } catch {
              // Ignore partial or non-content SSE control frames
            }
          }
        }
        controller.close();
      } catch (err) {
        controller.error(err);
      } finally {
        reader.releaseLock();
      }
    },
    cancel() {
      void reader.cancel();
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Accel-Buffering": "no",
    },
  });
}
