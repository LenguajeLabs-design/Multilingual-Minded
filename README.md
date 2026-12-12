# Multilingual Minded

Practical support where multilingual learning and neurodiversity meet. A shared tool for EAL and learning support teachers, created by Federico Orozco.

## What the prototype does

- **Notice:** search 12 classroom situations and 30 strategies, or choose a situation for three starting points, two perspectives, look-fors and a family question.
- **Strategies:** combined filters, nine initial cards, concrete strategy drawers, Say this, two-minute versions, fictional classroom examples, evidence labels, saved ideas and plan statuses.
- **Plan together:** eight optional descriptive look-fors, separate reflections, an eight-step planning meeting, saved meeting summaries and optional copyable AI planning prompts. No learner scores or diagnostic conclusions.
- **Families:** four conversation starters in English, Simplified Chinese and Korean. Translations require native-speaker review.
- **Learn:** two tracks of five source-linked primers, with classroom adaptations, Try this week and Ask your colleague.
- **Library:** source-attributed videos and educational resources, search and combined filters, six collections, local bookmarks and learning history. Candidates are available in a development-only editorial preview; human approval is required before public inclusion. See [LIBRARY.md](LIBRARY.md).
- **About:** project story and a link to the evidence.
- **How we know (`#/evidence`):** a plain-language research summary, evidence labels, research findings, missing voices and the full reference list, grouped into research and guidance. Every strategy drawer has a "Where this comes from" section with its sources, labels and an honest note on what the evidence does and doesn't show.

The shared EAL / Both / Learning lens persists between pages and reloads. Strategies open from Home in one or two taps. Hash routes, including `#/strategies/<id>`, work with GitHub Pages. The header plan drawer is available from every page; phone navigation uses six bottom tabs.

## Run and check

Requires Node.js 22 or later.

```sh
cd multilingual-minded
npm ci
npm run dev
npm test
npm run validate:library
npm run build
npm run preview
```

Open the Vite URL including `/Multilingual-Minded/`. Tests cover filtering, stored-data resilience, lens persistence, drawers and focus, hash routing and deep links, saved ideas and plan statuses, meeting summaries, the look-fors, evidence categories, printing selection and palette contrast.

Built with Vite, React, TypeScript, Tailwind CSS, a shadcn-style button primitive and Lucide icons. `src/tokens.css` holds the palette: white/light gray, indigo for EAL, cyan for learning support and near-black for shared actions. Inter is self-hosted with its license in `public/fonts/Inter-OFL.txt`. No stock imagery or remote fonts are loaded. QR codes are generated locally by `qrcode-generator`, pinned to **1.4.4**. Print card selects one strategy and includes both lenses, Say this, steps and a QR link. Plans and meeting summaries have separate print outputs for normal A4/Letter printing.

## Library preview

With the development server running, open `/Multilingual-Minded/#/library?review=1` to inspect 24 candidate resources and six collection sequences. Production ignores review parameters and excludes all candidate records. The public library remains in its curation state until a human editor approves resources. [LIBRARY.md](LIBRARY.md) explains publication, the schema, research connections and maintenance; [the QA report](multilingual-minded/docs/LIBRARY_QA.md) records checks and remaining review.

## Content and review

Typed content lives in `multilingual-minded/src/data/`. All strategy examples and primers are drafts; every classroom example is fictional. See [CONTENT_REVIEW.md](CONTENT_REVIEW.md) for every strategy, primer and translation requiring review. `reviewStatus` stays in data and is not displayed publicly. Time and grade badges are editorial planning estimates, not research findings. Evidence labels describe the relationship of a source to the claim; Direct does not mean proven. Research wording and limitations follow the supplied Appendix A.

Before a wider launch, ask these people to review:

- A multilingual speech-language specialist, particularly for DLD, interpretation and AAC wording.
- Multilingual learners and families, including secondary students and AAC users.
- EAL and learning support teachers from two contrasting schools.

Use school processes for concerns. No fixed waiting period is required before discussion. Use the learner’s preferred identity-first or person-first language when known. EAL, SEND and US special education are service categories, not synonyms for neurodivergence or diagnosis. Source organizations do not endorse this project.

## Local work and privacy

The app has no backend, accounts, analytics or AI service. Copy buttons write only the selected text; Share explicitly copies a strategy link. Clipboard refusals open a manual-copy dialog. Opening a strategy does not copy anything.

- Existing bookmarks, statuses and reflections keep their original `multilingual-minded.v1` JSON shape `{fav, stat, profs, cur}`. The historical `now-next` ID remains readable, including saved statuses and deep links, with the merged preview content.
- Library bookmarks, visits, completion and filter preferences use `mm.library.v1`, separately from teaching plans. Clearing library history preserves library bookmarks.
- Lens preference uses `mm.lens`.
- Meeting summaries use `mm.meetings.v1`; the current meeting draft uses `mm.meeting-draft.v1`. Draft changes autosave; the final Save action adds or updates a saved meeting.

All storage access is guarded. Success feedback follows a successful write. Failures retain session state and offer retry/copy options. Opening the app alone does not rewrite saved work. Existing look-for response IDs remain valid; because wording changed, the app asks teachers to review previous responses.

Notes are unencrypted in the browser profile. They do not sync or leave the browser through the app, and browser data deletion removes them. Anyone with profile access can read them. Use optional initials and roles, never names or identifying, health or sensitive details. Learners and families may decline sensitive questions.

## Hosting

Live prototype: [Multilingual Minded](https://lenguajelabs-design.github.io/Multilingual-Minded/).

This is a Vite build deployed by `.github/workflows/deploy.yml` after tests and production build checks on `main`. GitHub Pages uses **Settings → Pages → Source: GitHub Actions**. Pull requests run checks without publishing. Vite's base is `/Multilingual-Minded/`; change it if the repository path changes.

If publication fails, check the latest Actions run, Pages source, `dist/index.html`, the Vite base and the asset paths. Hash routes avoid server-side route 404s. Implementation phases and UX rationale are recorded in [V2_IMPLEMENTATION.md](multilingual-minded/docs/V2_IMPLEMENTATION.md).
