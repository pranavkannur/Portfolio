# Pranav — Developer Portfolio & AI Terminal Representative

An interactive developer portfolio built with **Next.js (App Router, TypeScript)**, **Tailwind CSS**, **Bun**, `react-markdown`, and **Groq / OpenRouter** streaming APIs.

## Features

- **Interactive AI Terminal (`<TerminalChat />`):** Acts as a first-person representative grounded strictly in your profile data, streaming real-time Markdown responses from `/api/chat` (`ReadableStream`) alongside deterministic local CLI commands (`help`, `clear`, `whoami`, `projects`, `skills`, `contact`), command history navigation, and clickable quick-prompt pills.
- **Single-Source Profile Config (`data/profile.ts`):** Update your name, bio, availability, links, skills, and featured projects in one typed file. Changes propagate to the UI, local CLI output, and AI system prompt.
- **Free-Tier-Resilient AI Route (`app/api/chat/route.ts`):** Uses **Groq** first when `GROQ_API_KEY` is configured (`qwen/qwen3.8-27b` with `openai/gpt-oss-20b` fallback) and automatically falls back to **OpenRouter** (`openrouter/free` -> `google/gemma-4-31b-it:free`) if Groq is rate-limited or unset, while enforcing 500-character input validation, compact token limits, and IP-based rate limiting.
- **Downloadable Resume (`public/resume.pdf`):** Serves Pranav Rajendra Kannur's official 1-page resume PDF from `/resume.pdf`.

## Folder Structure

```text
.
├── app/
│   ├── api/chat/route.ts     # Groq + OpenRouter streaming endpoint + guardrails
│   ├── globals.css           # Self-hosted @font-face rules, tokens & minimal animations
│   ├── layout.tsx            # Root metadata & dark-mode shell
│   └── page.tsx              # Portfolio page (nav, hero + terminal, projects, skills, footer)
├── components/
│   └── TerminalChat.tsx      # Interactive CLI + Markdown streaming terminal client component
├── data/
│   └── profile.ts            # Central typed profile, projects, skills & AI system prompt builder
├── public/
│   ├── fonts/                # Self-hosted Assistant & JetBrains Mono variable WOFF2 files
│   └── resume.pdf            # Pranav Rajendra Kannur's downloadable resume PDF
├── .env.example              # Environment variable template
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started with Bun

1. Copy `.env.example` to `.env` and set `GROQ_API_KEY` (and optionally `OPENROUTER_API_KEY` as fallback):
   ```bash
   cp .env.example .env
   ```
2. Install dependencies and start the development server:
   ```bash
   bun install
   bun run dev
   ```
3. Update `data/profile.ts` and `public/resume.pdf` whenever your resume changes.
