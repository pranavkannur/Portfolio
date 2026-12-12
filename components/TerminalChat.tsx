"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { developerProfile } from "@/data/profile";

const MAX_INPUT_CHARS = 500;
const WORD_TICK_MS = 32;

function findNextWordEnd(text: string, fromIndex: number): number {
  if (fromIndex >= text.length) return text.length;
  let idx = fromIndex;
  while (idx < text.length && /\s/.test(text[idx]!)) {
    idx++;
  }
  while (idx < text.length && !/\s/.test(text[idx]!)) {
    idx++;
  }
  return idx;
}

interface TerminalEntry {
  id: string;
  role: "user" | "assistant" | "system";
  command?: string;
  content: string;
  isIntro?: boolean;
  isError?: boolean;
}

function createIntroEntry(): TerminalEntry {
  return {
    id: "intro",
    role: "system",
    command: "cat intro.md",
    content: [
      `Hi, I'm **${developerProfile.name}'s** AI representative — ask me anything about my experience, projects, or availability, or type \`help\` for CLI commands.`,
      "",
      ...developerProfile.introBullets.map((item) => `- ${item}`),
    ].join("\n"),
    isIntro: true,
  };
}

function resolveLocalCommand(rawCommand: string): string | "CLEAR" | null {
  const cmd = rawCommand.trim().toLowerCase();

  if (cmd === "clear") return "CLEAR";

  if (cmd === "help" || cmd === "--help" || cmd === "-h") {
    return [
      "**Available CLI commands:**",
      "- `whoami` — Role, bio, availability, and resume link",
      "- `experience` — Career status & production readiness",
      "- `projects` — Featured projects with impact metrics & links",
      "- `skills` — Frontend, Backend & Databases, and Systems/DevOps stack",
      "- `contact` — Email, GitHub, LinkedIn, and resume PDF",
      "- `clear` — Reset terminal output",
      "",
      "Or ask any natural-language question directly (e.g. *\"Tell me about BetterAcco's architecture\"*).",
    ].join("\n");
  }

  if (cmd === "whoami") {
    return [
      `**${developerProfile.fullName}** — ${developerProfile.title} (${developerProfile.specialization})`,
      `- **Education:** ${developerProfile.education.degree}, ${developerProfile.education.institution} (${developerProfile.education.graduation} · ${developerProfile.education.scores})`,
      `- **Status:** ${developerProfile.availability}`,
      `- **Summary:** ${developerProfile.bio}`,
      `- **Certification:** ${developerProfile.certifications[0]}`,
      `- **Workshops:** ${developerProfile.achievements[0]}`,
      `- **Resume:** [Download PDF](${developerProfile.contact.resumePath})`,
    ].join("\n");
  }

  if (cmd === "experience") {
    return [
      `- **${developerProfile.experienceStatus.notFoundTitle}** — ${developerProfile.experienceStatus.notFoundDetail}`,
      `- **${developerProfile.experienceStatus.readyTitle}** — ${developerProfile.experienceStatus.readyDetail}`,
    ].join("\n");
  }

  if (cmd === "projects") {
    return developerProfile.projects
      .map((p) => {
        const links = [
          p.liveUrl ? `[Live Demo](${p.liveUrl})` : null,
          p.githubUrl
            ? `[GitHub Repo](${p.githubUrl})`
            : `[GitHub Profile](${developerProfile.contact.github})`,
        ]
          .filter(Boolean)
          .join(" · ");

        return `- **${p.fullTitle}** (\`${p.impact}\`) — ${p.description} Stack: \`${p.techStack.join(", ")}\`. ${links}`;
      })
      .join("\n");
  }

  if (cmd === "skills") {
    return developerProfile.resumeSkillLayers
      .map((s) => `- **${s.category}:** ${s.items.join(", ")}`)
      .join("\n");
  }

  if (cmd === "contact") {
    return [
      `- **Email:** \`${developerProfile.contact.email}\``,
      `- **Phone:** \`${developerProfile.contact.phone}\``,
      `- **Location:** ${developerProfile.location}`,
      `- **GitHub:** [${developerProfile.contact.github}](${developerProfile.contact.github})`,
      `- **LinkedIn:** [${developerProfile.contact.linkedin}](${developerProfile.contact.linkedin})`,
      `- **Resume:** [Download /resume.pdf](${developerProfile.contact.resumePath})`,
    ].join("\n");
  }

  return null;
}

export default function TerminalChat() {
  const [entries, setEntries] = useState<TerminalEntry[]>(() => [
    createIntroEntry(),
  ]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [isFocused, setIsFocused] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [entries, isStreaming]);

  useEffect(() => {
    const onWindowKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isStreaming) {
        e.preventDefault();
        abortRef.current?.abort();
        return;
      }
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onWindowKeyDown);
    return () => window.removeEventListener("keydown", onWindowKeyDown);
  }, [isStreaming]);

  const handleStopStreaming = () => {
    abortRef.current?.abort();
  };

  const handleSubmitQuery = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;
    hasInteractedRef.current = true;

    if (trimmed.length > MAX_INPUT_CHARS) {
      setEntries((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          isError: true,
          content: `Input exceeds ${MAX_INPUT_CHARS} characters. Please keep questions concise.`,
        },
      ]);
      return;
    }

    setHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIndex(-1);
    setInput("");

    const localResult = resolveLocalCommand(trimmed);
    if (localResult === "CLEAR") {
      abortRef.current?.abort();
      setEntries([
        {
          id: `cleared-${Date.now()}`,
          role: "system",
          content:
            "Terminal cleared. Ask a question about my background or type `help` for local commands.",
        },
      ]);
      return;
    }

    const userEntryId = `u-${Date.now()}`;
    const assistantEntryId = `a-${Date.now() + 1}`;

    if (localResult !== null) {
      setEntries((prev) => [
        ...prev,
        {
          id: userEntryId,
          role: "user",
          command: trimmed,
          content: trimmed,
        },
        {
          id: assistantEntryId,
          role: "assistant",
          content: localResult,
        },
      ]);
      return;
    }

    const conversationHistory = entries
      .filter((e) => !e.isIntro && !e.isError && (e.role === "user" || e.role === "assistant"))
      .slice(-6)
      .map((e) => ({
        role: e.role as "user" | "assistant",
        content: e.content,
      }));

    setEntries((prev) => [
      ...prev,
      {
        id: userEntryId,
        role: "user",
        command: trimmed,
        content: trimmed,
      },
      {
        id: assistantEntryId,
        role: "assistant",
        content: "",
      },
    ]);

    setIsStreaming(true);
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: [
            ...conversationHistory,
            { role: "user", content: trimmed },
          ],
        }),
      });

      if (!response.ok || !response.body) {
        let errorMessage = `Request failed (${response.status}). Reach out at ${developerProfile.contact.email}.`;
        try {
          const data = (await response.json()) as { error?: string };
          if (data.error) errorMessage = data.error;
        } catch {
          // ignore JSON parse failure
        }
        setEntries((prev) =>
          prev.map((item) =>
            item.id === assistantEntryId
              ? { ...item, isError: true, content: errorMessage }
              : item
          )
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffered = "";
      let streamDone = false;
      let streamError: unknown = null;

      const readPromise = (async () => {
        try {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffered += decoder.decode(value, { stream: true });
          }
          buffered += decoder.decode();
        } catch (err) {
          streamError = err;
        } finally {
          streamDone = true;
        }
      })();

      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let shownLen = 0;

      while (!controller.signal.aborted) {
        if (shownLen < buffered.length) {
          if (reduceMotion) {
            shownLen = buffered.length;
          } else {
            const nextLen = findNextWordEnd(buffered, shownLen);
            const waitingOnPartialWord =
              !streamDone &&
              nextLen === buffered.length &&
              !/\s$/.test(buffered);

            if (!waitingOnPartialWord) {
              shownLen = nextLen;
            }
          }

          if (shownLen > 0) {
            const slice = buffered.slice(0, shownLen);
            setEntries((prev) =>
              prev.map((item) =>
                item.id === assistantEntryId
                  ? { ...item, content: slice }
                  : item
              )
            );
          }

          if (shownLen >= buffered.length && streamDone) {
            break;
          }
        } else if (streamDone) {
          break;
        }

        await new Promise<void>((resolve) => {
          const onAbort = () => {
            clearTimeout(timer);
            resolve();
          };
          const timer = setTimeout(() => {
            controller.signal.removeEventListener("abort", onAbort);
            resolve();
          }, reduceMotion ? 16 : WORD_TICK_MS);
          controller.signal.addEventListener("abort", onAbort, { once: true });
        });
      }

      await readPromise;

      if (controller.signal.aborted) {
        if (shownLen === 0) {
          setEntries((prev) =>
            prev.map((item) =>
              item.id === assistantEntryId
                ? { ...item, content: "_Stopped._" }
                : item
            )
          );
        }
        return;
      }

      if (streamError && (streamError as Error).name !== "AbortError") {
        throw streamError;
      }

      if (!buffered.trim()) {
        setEntries((prev) =>
          prev.map((item) =>
            item.id === assistantEntryId
              ? {
                  ...item,
                  isError: true,
                  content: `No response received. You can run \`whoami\` or email ${developerProfile.contact.email}.`,
                }
              : item
          )
        );
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setEntries((prev) =>
          prev.map((item) =>
            item.id === assistantEntryId
              ? {
                  ...item,
                  isError: true,
                  content: `Unable to reach the AI endpoint. Try local commands (\`help\`, \`projects\`) or email ${developerProfile.contact.email}.`,
                }
              : item
          )
        );
      }
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInput(history[nextIdx] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInput(history[nextIdx] ?? "");
      }
    }
  };

  return (
    <div
      id="terminal"
      data-region="terminal-workbench"
      className="flex min-h-[430px] max-h-[560px] w-full flex-col overflow-hidden rounded-[8px] border border-[#27272A] bg-[#121215] transition-[border-color,box-shadow] duration-150 focus-within:border-[#38BDF8]/70 focus-within:ring-1 focus-within:ring-[#38BDF8]/35 lg:h-[calc(var(--u)*474/1344)] lg:max-h-none"
    >
      {/* Terminal Header with GNOME-style light-shade red & green buttons on the right */}
      <div
        data-region="terminal-titlebar"
        className="flex h-[44px] shrink-0 items-center justify-between border-b border-[#27272A] bg-[#161619] px-5 lg:h-[calc(var(--u)*46/1344)]"
      >
        <span className="font-mono text-[13px] font-medium tracking-[-0.01em] text-[#A1A1AA]">
          {developerProfile.terminalPrompt}
        </span>

        <div
          className="flex items-center gap-2.5"
          aria-hidden="true"
        >
          <span className="h-[2px] w-2.5 rounded-full bg-[#52525B]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#86EFAC]/80 ring-1 ring-[#FAFAFA]/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FCA5A5]/80 ring-1 ring-[#FAFAFA]/10" />
        </div>
      </div>

      {/* Scrollable Transcript Area */}
      <div
        ref={scrollRef}
        onClick={() => inputRef.current?.focus()}
        data-region="terminal-transcript"
        className="terminal-scroll flex-1 cursor-text overflow-y-auto px-5 py-4 font-mono text-[13.5px] leading-[1.62] text-[#E4E4E7]"
      >
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className={entry.isIntro ? "" : "msg-enter"}>
              {entry.command && (
                <div className="mb-1.5 flex items-baseline gap-2 text-[13.5px]">
                  <span className="text-[#A1A1AA]">
                    {developerProfile.terminalPrompt}
                  </span>
                  <span className="text-[#FAFAFA]">{entry.command}</span>
                </div>
              )}

              {entry.role !== "user" && (
                <div
                  className={
                    entry.isError
                      ? "text-[#FCA5A5]"
                      : "prose-terminal text-[#E4E4E7]"
                  }
                >
                  {entry.content ? (
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({ children }) => (
                          <p className="mb-2 last:mb-0 text-[13.5px] leading-[1.65] text-[#D4D4D8]">
                            {children}
                          </p>
                        ),
                        ul: ({ children }) => (
                          <ul className="my-1.5 space-y-1.5 pl-4 text-[13.5px] text-[#E4E4E7]">
                            {children}
                          </ul>
                        ),
                        li: ({ children }) => (
                          <li className="list-disc text-pretty marker:text-[#94949E]">
                            {children}
                          </li>
                        ),
                        strong: ({ children }) => (
                          <strong className="font-semibold text-[#FAFAFA]">
                            {children}
                          </strong>
                        ),
                        a: ({ href, children }) => (
                          <a
                            href={href}
                            target={href?.startsWith("http") ? "_blank" : undefined}
                            rel={
                              href?.startsWith("http")
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="text-[#38BDF8] underline underline-offset-4 hover:text-[#7DD3FC]"
                          >
                            {children}
                          </a>
                        ),
                        code: ({ children }) => (
                          <code className="rounded bg-[#1E1E24] px-1.5 py-0.5 text-[12.5px] text-[#7DD3FC]">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {entry.content}
                    </ReactMarkdown>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-[#94949E]">
                      <span className="inline-block h-2 w-2 rounded-full bg-[#38BDF8] status-pulse" />
                      Streaming response...
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}

          {/* Active Prompt Input Line */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleSubmitQuery(input);
            }}
            className="flex items-center gap-2 pt-1"
          >
            <label htmlFor="terminal-input" className="shrink-0 text-[#A1A1AA]">
              {developerProfile.terminalPrompt}
            </label>
            <div className="relative flex flex-1 items-center">
              <input
                ref={inputRef}
                id="terminal-input"
                type="text"
                value={input}
                maxLength={MAX_INPUT_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                disabled={isStreaming}
                autoComplete="off"
                spellCheck={false}
                aria-label="Ask Pranav's AI terminal a question or type a CLI command"
                placeholder={isFocused ? "ask anything or run help..." : ""}
                className="w-full bg-transparent font-mono text-[13.5px] text-[#FAFAFA] placeholder:text-[#94949E] outline-none focus:outline-none focus-visible:outline-none disabled:opacity-60"
              />
              {!input && !isFocused && !isStreaming && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 inline-flex items-center gap-2"
                >
                  <span className="inline-block h-[17px] w-[9px] bg-[#38BDF8]" />
                  <span className="truncate text-[12.5px] text-[#94949E]">
                    <span className="hidden sm:inline">press / or </span>ask anything...
                  </span>
                </span>
              )}
            </div>
            {isStreaming && (
              <button
                type="button"
                onClick={handleStopStreaming}
                className="btn-tactile shrink-0 cursor-pointer rounded-[4px] border border-[#FCA5A5]/45 bg-[#2A1416] px-2.5 py-0.5 text-[12px] font-medium text-[#FCA5A5] hover:border-[#FCA5A5] hover:bg-[#3A1A1D]"
              >
                Stop (Esc)
              </button>
            )}
            {input.length > 380 && (
              <span className="shrink-0 text-[11px] text-[#94949E]">
                {input.length}/{MAX_INPUT_CHARS}
              </span>
            )}
          </form>
        </div>
      </div>

      {/* Quick-Prompt Dock */}
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-[#27272A]/80 bg-[#121215] px-3.5 pt-2.5 pb-3.5 lg:gap-[calc(var(--u)*8/1344)] lg:px-[calc(var(--u)*14/1344)] lg:pt-[calc(var(--u)*10/1344)] lg:pb-[calc(var(--u)*14/1344)]">
        {developerProfile.quickPrompts.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            disabled={isStreaming}
            data-region={`prompt-chip-${idx + 1}`}
            onClick={() => void handleSubmitQuery(item.prompt)}
            className="btn-tactile inline-flex h-[30px] cursor-pointer items-center justify-center rounded-[5px] border border-[#27272A] bg-[#161619] px-4 text-[14px] font-medium leading-none tracking-[0.005em] text-[#D4D4D8] hover:border-[#3F3F46] hover:bg-[#1C1C21] hover:text-[#FAFAFA] disabled:cursor-not-allowed disabled:opacity-50 lg:h-[calc(var(--u)*30/1344)] lg:px-[calc(var(--u)*18/1344)] lg:text-[calc(var(--u)*14.5/1344)]"
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
