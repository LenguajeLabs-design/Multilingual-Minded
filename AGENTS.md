# AGENTS.md: read this first

Instructions for Codex and any other coding agent working on Multilingual Minded.

- Live site: https://lenguajelabs-design.github.io/Multilingual-Minded/
- The app lives in `multilingual-minded/` (Vite, React, TypeScript, Tailwind v4, Vitest).
- Every push to `main` runs the tests and the build, then deploys to GitHub Pages.

## Start of every session (do this before changing anything)

1. Run `git fetch origin`.
2. Run `git checkout main && git pull origin main`.
3. Run `git status`. If there are uncommitted changes, stop and tell Freddie before doing anything else.
4. Make a new branch from `main` for today's work, for example `git checkout -b feature/<short-name>`.
5. When you finish, commit and push the branch to GitHub. Do not merge into `main`. Freddie reviews and merges.

Never build on an old branch. `feature/multilingual-minded-library` is already in `main`; do not merge it or continue it.

## Keep the live look

The design on `main` is the one to keep. Reuse it; don't restyle it.

- Colours come from `src/tokens.css`: EAL indigo `#5E5CE6`, learning cyan `#0090C0` (use `#00739A` behind white text), ink `#1D1D1F`, pale lavender page background `--canvas`. No green, brown or orange.
- Type: Space Grotesk headings (`--font-display`), Jost spaced capitals for menu and main buttons (`--font-label`), IBM Plex Mono for small `//` labels (`--font-mono`), Inter for body text. Fonts are self-hosted with `@fontsource`; don't add remote font links.
- The home page opens with the indigo and cyan Venn (language, heart and brain icons) and the "What's inside" cards. Keep them.
- Panels that sit on the lavender background are white with a thin border.

## Rules that must not break

- It is a teaching aid, never a diagnostic tool. No scores or totals on the look-fors.
- Never store student names, diagnosis language or learner scores.
- Never publish private AI-chat links (chatgpt.com, chat.openai.com, claude.ai/chat, gemini.google.com/app). A test checks this.
- Never commit `.docx` review documents.
- Library resources stay hidden until a person has reviewed and approved them (see `LIBRARY.md`). The Library menu item appears only when at least one resource is approved.
- Every strategy needs sources and evidence labels in `SOURCE_MAP`. Lim et al. 2026 is unverified: don't cite it.

## Before you push

From `multilingual-minded/`, run `npx tsc -b`, `npx vitest run` and `npm run build`. All must pass.
