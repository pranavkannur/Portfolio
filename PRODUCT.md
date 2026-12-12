# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 15 (App Router, TypeScript), Tailwind CSS v4, `react-markdown`, Groq + OpenRouter streaming (`ReadableStream` via `/api/chat`), Bun (`bun.js` package manager and runtime).

## Users

Primary users are technical recruiters, hiring managers, and prospective clients evaluating **Pranav Rajendra Kannur** — a Full Stack Developer (React, TypeScript, Node.js, Bun, PostgreSQL, MongoDB) pursuing a BCA at Manipal University Jaipur (Expected 2028) and based in Satara, Maharashtra, India. Secondary user is Pranav maintaining his portfolio configuration and resume PDF.

## Product Purpose

Deliver a high-converting developer portfolio centered on an interactive CLI/terminal-style AI chatbot that acts as the developer's first-person representative—answering recruiter questions about experience, technical stack, featured projects, and availability strictly from structured profile data—paired with one-click email copying and a downloadable `/resume.pdf`.

## Positioning

Instead of forcing recruiters to skim a static resume page, the site puts a live conversational terminal representative upfront: deterministic local CLI commands (`help`, `clear`, `whoami`, `projects`) run instantaneously alongside real-time Groq and OpenRouter AI streaming answers grounded strictly in the portfolio's typed profile data.

## Operating Context

Recruiters screening candidates quickly across desktop and mobile browsers, using either clickable quick-prompt pills, classic terminal commands, or natural-language questions, followed by grabbing `/resume.pdf` or copying the developer's email address. On the authoring side, the developer personalizes one typed data module and drops in their real `public/resume.pdf`.

## Capabilities and Constraints

- **AI Chat Route (`/app/api/chat/route.ts`):** Reads `process.env.GROQ_API_KEY` (primary fast free-tier provider via `qwen/qwen3.8-27b` and `openai/gpt-oss-20b`) with automatic fallback to `process.env.OPENROUTER_API_KEY` (`openrouter/free` and `google/gemma-4-31b-it:free`), returning a `ReadableStream` for real-time terminal typing.
- **Guardrails & Protection:** Max 500 characters per user message, compact free-tier history/output limits (last 6 messages, 420–700 max tokens), IP-based rate-limiting (with `429` `Retry-After` handling), and strict first-person persona instructions that decline out-of-profile queries and offer direct email contact.
- **Terminal Markdown & CLI:** Uses `react-markdown` inside terminal responses for lists, links, and code blocks; handles `help`, `clear`, `whoami`, `experience`, `projects`, `skills`, and `contact` locally without hitting the API.
- **Required Surface Structure:**
  1. Top sticky navigation bar with name/logo, anchor links (`Projects`, `Skills`, `Terminal`, `Experience`), and a high-contrast **"Download Resume"** CTA.
  2. Hero & interactive terminal section (concise headline, role, availability, social links + `[name]@portfolio:~$` terminal with welcome message and 3–4 clickable quick-prompt pills below the input).
  3. Featured Projects grid (6 projects in a 3×2 hairline grid covering Full-Stack web apps and Rust/Linux systems work, with role/stack badges, descriptions, tech stack tags, Live Demo links where deployed, and GitHub links).
  4. Skills & Tech Stack matrix grouped cleanly (Frontend, Backend & Databases, Systems & DevOps — no percentage bars), plus Education, Certification, and Workshops row.
  5. Experience status band (`404: Corporate Experience Not Found — 200 OK: Ready to Ship Production Code.`) framing candid academic/project readiness before full-time onboarding.
  6. Footer / Contact section with direct email copy-to-clipboard button and social links.
- **Deliverables:** Complete Next.js project managed with `bun`, `.env.example`, `/app/api/chat/route.ts`, `<TerminalChat />`, `/app/page.tsx`, and the supplied resume at `public/resume.pdf`.
- **Profile Data Policy (Confirmed Website Update Only):** Core identity, contact links (`kannurpranav67@gmail.com`, `+91 8767796760`, `https://github.com/pranavkannur`, `https://linkedin.com/in/pranavkannur`), education (`BCA, Manipal University Jaipur`), certifications, and achievements match Pranav's background, while the website project showcase (`data/profile.ts`) is expanded directly from his GitHub READMEs (`Camlink`, `rice-dot`, `Delivery_App`, `bino`, `Aura-chat`) and live demo URLs (`https://better-acco-v3.vercel.app`, `https://aura-test1.netlify.app/`). `public/resume.pdf` remains unmodified as Pranav's supplied 1-page resume.
- **Binding Brief Constraint:** Clean, dark-mode-first developer aesthetic (`specs.init`).

## Brand Commitments

- **Binding visual constraint from `specs.init`:** Dark-mode-first developer aesthetic.
- **Category-standard direction & quality benchmark (confirmed):** Executed at the craft bar of **Linear** (precision dark zinc surfaces, hairline borders, calm polish) and **Raycast** (command-driven dark console ergonomics, sharp prompt feedback), honoring familiar developer-portfolio conventions without gimmicks or irony.
- **Verified developer identity:** Live resume profile for **Pranav Rajendra Kannur** (`Pranav` in top header, `pranav@portfolio:~$` terminal prompt), Full Stack Developer specializing in React, TypeScript, Node.js & Bun, backed directly by `public/resume.pdf` and `data/profile.ts`, with light-shade red and green GNOME-style terminal window dots on the right per user feedback.

## Evidence on Hand

- `specs.init` — Complete architecture, page layout, API, persona, and deliverable specification.
- `/home/asus/Downloads/Pranav_Kannur_Resume.pdf` (copied into `public/resume.pdf` — intentionally left unchanged on disk per user instruction).
- Verified GitHub repositories fetched from `github.com/pranavkannur`: `Camlink`, `rice-dot`, `Delivery_App`, `bino`, and `Aura-chat`.
- Verified live deployments: `https://better-acco-v3.vercel.app` (BetterAcco) and `https://aura-test1.netlify.app/` (Aura Chat).
- `.env` — Contains `GROQ_API_KEY` (primary) and `OPENROUTER_API_KEY` (fallback) for `/api/chat` streaming verification.
- Boundaries not to fabricate: Do not invent unverified live demo URLs (`Delivery_App`'s old EC2 SSLip host was unreachable during check) or unverified repository claims.

## Product Principles

1. **Terminal-first interrogation:** The AI representative is the centerpiece interaction for busy recruiters, not a secondary widget.
2. **Single source of profile truth:** One typed configuration supplies the UI, local CLI commands, AI system prompt, and resume content so nothing drifts.
3. **Strict grounding over speculation:** Both local commands and the AI persona stay truthful to the profile data and route unknown questions to direct email contact.
4. **Zero-friction recruiter handoff:** Quick-prompt pills, instant email copy, and an always-accessible `/resume.pdf` CTA minimize steps from evaluation to outreach.

## Accessibility & Inclusion

- Full keyboard operability for terminal input, quick-prompt pills, navigation, and copy-to-clipboard actions, with clear focus indicators, WCAG-compliant dark-mode contrast, and `prefers-reduced-motion` support.
