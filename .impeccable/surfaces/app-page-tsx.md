---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Surface Brief: Portfolio Landing (`app/page.tsx`)

- **Scope:** Single-page interactive developer portfolio (`/`), paired with `/api/chat` OpenRouter streaming endpoint and downloadable `/resume.pdf`.
- **Mode:** `experience` (category-standard benchmark: Linear & Raycast dark zinc precision).
- **Audience:** Technical recruiters, engineering leads, and prospective freelance/contract clients screening a Full-Stack Engineer (Product & AI Systems).
- **Job:** Verify engineering credibility and availability in seconds, interrogate the AI terminal representative (`rohan@portfolio:~$`) using quick-prompt buttons or natural-language / CLI queries, inspect three measurable projects and non-percentage skills, and copy email or download `/resume.pdf`.
- **Proof:** Live streaming terminal answers grounded in typed resume config (`src/data/profile.ts`), deterministic local CLI (`help`, `clear`, `whoami`, `projects`), three Featured Projects with impact tags (`RelayFlow`, `SpecLens`, `CanvasOps`), grouped Skills matrix, and real downloadable `public/resume.pdf`.
- **Constraints:** Dark-mode-first (`specs.init`); Next.js App Router + TypeScript + Tailwind CSS + `react-markdown` + OpenRouter streaming (`ReadableStream`) + `bun`; max 500 chars input validation + rate limiting; minimal animations per user steer (`"add some minimal animations"`).

## Direction contract

- **THESIS:** An architectural dark-zinc engineering folio divided by continuous 1px structural grid lines that places an interactive AI terminal workbench (`pranav@portfolio:~$`) at center stage in the Linear and Raycast craft tradition, refusing generic gradient SaaS card kits and neon hacker clichés.
- **OWN-WORLD:** Deep zinc-black canvas (`#09090B`), charcoal terminal bay (`#121215`), continuous 1px structural borders (`#27272A`), crisp stark white typography (`#FAFAFA`), muted zinc secondary ink (`#A1A1AA`), calibrated sky-cyan (`#38BDF8`) strictly for active availability status, cursor/prompt highlights, and project impact pills, plus light-shade red and green GNOME-style terminal window dots on the right.
- **STORY:** A recruiter scans the left candidate dossier (`Open to Full-Time & Freelance · Remote, IST`, headline, concise bio, email copy CTA, GitHub/LinkedIn), clicks a docked quick-prompt chip or types into `pranav@portfolio:~$` to stream grounded markdown answers or run local CLI commands, inspects the three Featured Projects and grouped Skills matrix below, and downloads `/resume.pdf` or copies the direct email.
- **FIRST VIEWPORT:** Sticky 1px top navigation bar (`Pranav`, `Projects`, `Skills`, `Terminal`, cyan-outlined `Download Resume`) above an asymmetric 38/62 structural grid: left column displays the availability badge, bold headline `"Full-stack AI systems built for scale."`, 2-line summary, `"Get in Touch"` button (with copy/scroll action), and `GitHub` / `LinkedIn` links; right column houses the `pranav@portfolio:~$` terminal workbench (with light-shade red/green GNOME-style window buttons on the right) with welcome prompt, markdown output, input bar, and 4 docked quick-prompt triggers; below the 1px fold rule sits the 3-column Featured Projects strip (`RelayFlow`, `SpecLens`, `CanvasOps`).
- **FORM:** Approved comp `.impeccable/mocks/comp-3.png` (Architectural Split Rail, Linear-led; position 3 of 3; `seed:2864aa5bd234b192`), adapted from `canon` with user steer: `"add some minimal animations"`.
- **FINISH:** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

- Replace synthetic sample identity/project config in `src/data/profile.ts` and `public/resume.pdf` with the owner's real resume details after handoff.
