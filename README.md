# Multilingual Minded

Practical support where multilingual learning and neurodiversity meet. A shared resource for EAL and learning support teachers, created by Federico Orozco.

## The prototype

- 12 classroom situations with language and learning/access perspectives.
- 24 searchable strategies with steps, example language, both professional lenses, and a review question.
- Combined filters for area of support, lesson moment, and saved strategies.
- Separate saved ideas and teaching plans. Save an idea for later, add it to **Want to try** when ready, and use **View plan** to continue.
- A local teaching plan: want to try, trying, helped in this context, and needs rethinking.
- Eight reflection questions, optional initials-only profiles, and a copyable summary. No scores, classifications, or diagnostic verdicts.
- Four family conversation starters and six optional AI planning prompts. The site does not call an AI service.
- Links to original WIDA, The Bell Foundation, and CAST guidance. Classroom examples are editorial adaptations, not independently evaluated interventions.

This is a teaching aid, not a diagnostic tool. The first content collection is a draft for educator review and is written mainly around school classroom tasks. Adapt for age, context, communication preferences, and individual goals. Translated family phrases are deferred pending language review.

## Run locally

Requires Node.js 22 or later.

```sh
cd multilingual-minded
npm ci
npm run dev
```

Open the local URL printed by Vite, including `/Multilingual-Minded/`.

```sh
npm test
npm run build
npm run preview
```

Built with Vite, React, TypeScript, Tailwind CSS, a shadcn-style button primitive, and Lucide icons. The visual system uses white and light gray, Inter, and three lens colors: blue for language, pink for learning support, and violet for shared support. Inter is self-hosted through `@fontsource-variable/inter`; its license is included with the package. Branding is centralized in `src/data/content.ts`.

The hero’s Language, Learning, and Both controls reveal examples for the selected classroom situation. A brief introductory animation stops automatically and is disabled for reduced-motion preferences. The site footer links to Scaffold as a companion project.

`src/styles.css` defines the palette and darker text variants for tinted surfaces. `src/lib/palette.test.ts` checks normal-text contrast at 4.5:1 and control boundaries at 3:1. Bright pink is reserved for graphics; the text variants preserve the palette while meeting AA. Semantic need categories use blue for language, pink for attention and regulation, and violet for literacy and communication that span both lenses.

## Content and state

Content is typed and lives in `multilingual-minded/src/data/`. The examples are newly authored; no earlier prototype data was supplied or imported. Strategies carry source links for the principles that informed them, rather than claiming direct evaluation of each example.

The app has no backend, analytics, account system, or third-party font request. Plans and reflection notes are stored as unencrypted JSON under `multilingual-minded.v1` in localStorage. They do not sync or leave the browser through the app. Anyone with access to the browser profile can read them. Use optional initials only; avoid identifying or sensitive notes. Browser data deletion removes saved work. Storage errors leave the app usable for the current session. Clipboard refusals open a manual-copy dialog.

Saved ideas and the plan have their own views and copy actions. Removing a strategy from the plan preserves its saved bookmark. Changes are written before a success confirmation appears; failed writes show session-only feedback and a **Retry saving** action that saves the complete current state. Opening the app alone never rewrites stored data. UI tests cover the full flow, restored state, and recovery from blocked storage.

## Hosting

GitHub Pages is deployed by `.github/workflows/deploy.yml` after tests and a production build pass on `main`. Pull requests run checks without publishing. Vite's base path is `/Multilingual-Minded/`, matching the repository name. If the repository or hosting path changes, update `vite.config.ts`.

Expected project URL: https://lenguajelabs-design.github.io/Multilingual-Minded/

## Editorial review before a wider launch

Ask EAL and learning support colleagues to review the examples together, then try the core flow with teachers from both groups. Invite neurodivergent educator and learner perspectives where appropriate. Review language accessibility, age/context fit, and the distinction between observed participation and inferred explanations. The source organizations do not endorse this project.
