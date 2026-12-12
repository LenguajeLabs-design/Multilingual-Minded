# Library testing and accessibility report

Date: 12 December 2026, Asia/Shanghai. Scope: the local feature branch, the development-only editorial preview, and the GitHub Pages production build. No merge or deployment was performed.

## Automated application checks

**73 tests across 16 files passed.** This includes the existing strategy, lens, research, meeting, reflection, plan, drawer, printing and palette tests, plus 19 library tests.

| Area              | Verified behavior                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Catalog integrity | At least 20 individual resources; unique IDs/source URLs; valid metadata; all initial candidates pending review                                  |
| Publication gate  | Human reviewer and review dates required; approved videos need playback verification; pending/invalid records excluded                           |
| Media safety      | HTTPS URLs, player allowlist, embedding permission required, autoplay rejected                                                                   |
| Discovery         | Combined keywords, topic, audience, format, language/relevance logic, duration boundaries, unknown-duration handling and research-source filters |
| Local state       | Malformed data recovery, bounded history, valid filters, persistent saves and separate existing teaching-plan storage                            |
| Storage failures  | Unavailable reads and writes do not prevent browsing or session saves; retry writes the current state                                            |
| Details           | Source attribution, transcript/caption uncertainty, focused headings, share links, visits separate from completion                               |
| History           | Clearing requires a deliberate action, preserves bookmarks and removes visit/completion history                                                  |
| Collections       | Recommended order, goals, available resources, unavailable-resource recovery                                                                     |
| Embeds            | A permitted player loads after an explicit click and unloads on request; initial records use original-source links                               |
| Routing           | Library navigation in both app menus, deep links, review mode and existing strategy routes                                                       |

`npm run validate:library` passed all six catalog checks separately. `npm run build` passed TypeScript, Vite and the production publication check. `git diff --check` passed. No lint command is configured in this repository.

## Browser flow checks

Headless Chrome with Playwright was used against the real development server. Verified:

- Search narrows the catalog to the expected individual resource.
- A bookmark survives a page reload and appears in Saved.
- A resource detail opens through a hash link, has no unsolicited iframe and can be marked complete.
- Clearing History preserves bookmarks and clears recent visits/completion.
- The working-together collection has four ordered resources and survives refresh.
- A research reference link focuses its existing reference and scrolls it into view.
- The original `first-step` strategy drawer still opens and closes normally.
- Public discovery and public resource routes do not expose candidates.

No JavaScript page errors or third-party requests occurred in the tested flows. External media and publisher links were not opened during these interaction checks.

## Responsive layout

| Viewport width | Resource columns | Horizontal page overflow |
| -------------- | ---------------- | ------------------------ |
| 1440px         | 3                | None                     |
| 1024px         | 3                | None                     |
| 820px          | 3                | None                     |
| 768px          | 2                | None                     |
| 600px          | 1                | None                     |
| 390px          | 1                | None                     |
| 320px          | 1                | None                     |

Desktop and phone screenshots were visually inspected. Cards, selectors, source details and collection sequences reflow using the existing white/light-gray surfaces, indigo/cyan accents and Inter typography. The design tokens were not changed. All six main navigation destinations remain available on phones.

Screenshots of the populated **local editorial preview**, not public approval:

- [Desktop discovery](library-preview-desktop.png)
- [Phone resource cards](library-preview-phone.png)
- [Resource detail](library-preview-detail.png)
- [Public curation state](library-public-state.png)

## Accessibility

axe-core scans using WCAG 2 A/AA, WCAG 2.1 A/AA and available WCAG 2.2 AA rules reported **zero violations and zero incomplete checks** on:

| Screen                          | Width  |
| ------------------------------- | ------ |
| Populated discovery preview     | 1440px |
| Resource detail preview         | 390px  |
| Collection detail preview       | 768px  |
| Saved empty state               | 320px  |
| Public discovery/curation state | 1440px |

Additional checks confirmed keyboard movement from search to the topic selector, a visible 3px indigo focus outline, semantic navigation and controls, accessible bookmark labels/pressed state, heading focus after navigation, and reduced-motion preference support. The existing palette contrast tests continue to pass. Library navigation and bookmark controls have at least 44px height; phone navigation retains its existing minimum 48px height.

Programmatic heading destinations receive focus for reading order, while interactive controls retain visible focus indicators. The library introduces no animation. Third-party players remain unloaded until deliberately requested.

These checks do not establish full WCAG conformance. VoiceOver/NVDA testing, broader keyboard-only task testing with users, and the accessibility of external videos, captions, transcript PDFs and publisher sites remain manual review work.

## Production and performance

The built site was served locally with Vite Preview under `/Multilingual-Minded/`. Direct navigation and refresh worked for library pages and existing strategy details.

Adding `?review=1` to production discovery, collection or candidate-detail routes did not expose candidates. Production had zero resource cards, six collection introductions, no review banner/preview link, and no requests for candidate assets. The build check independently confirmed that all 24 pending candidate records were excluded.

| Build asset              | Existing main branch | Library branch                 |
| ------------------------ | -------------------- | ------------------------------ |
| Main JavaScript, gzip    | 138.66 kB            | About 143 kB                   |
| Main CSS, gzip           | 8.52 kB              | 8.53 kB                        |
| Library JavaScript, gzip | —                    | About 8 kB, loaded on demand   |
| Library CSS, gzip        | —                    | About 2.5 kB, loaded on demand |

The library adds about 4.3 kB gzip to the main JavaScript, primarily shared route/schema/reference support. Library screens and styles load separately. Inter remains self-hosted. No runtime dependency was added. Bundle size is a useful comparison, not a measurement of real-world network speed or Core Web Vitals.

## Content verification limits and release work

The 24 candidates have individually verified publisher/listing metadata and provenance notes. This is **not** a claim that every external URL successfully played or every full resource was reviewed.

- All video playback flags remain unverified in the initial catalog. Captions, exact durations and embedding permission require human checks.
- Six WIDA transcript links were verified; they are machine generated and require editorial scrutiny.
- ASAN's publisher-indexed page was available, but a later live retrieval failed. Understood metadata was available from the official channel's indexed listing while direct playback retrieval failed.
- Original thumbnails remain unset. The interface uses branded format placeholders until originals and permitted use are verified.
- Older US special education terminology, referral guidance, adult-focused ADHD material and dyslexia claims require contextual review.
- Geographic availability, including mainland China, has not been verified. No regional access promise is made.
- The public catalog remains empty until humans review and approve records. Human review, approval of an initial selection, and separate merge/deployment approval are the next release steps.

Architecture, source-specific review priorities, exact publication steps and the deferred roadmap are in [LIBRARY.md](../../LIBRARY.md). Machine-readable browser evidence accompanies this report in [library-qa-results.json](library-qa-results.json).
