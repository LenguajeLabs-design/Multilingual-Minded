# Multilingual Minded Library

A curated learning library within the existing Multilingual Minded app. **Language. Learning. Together.**

Implementation branch: `feature/multilingual-minded-library`. No merge or deployment is authorized by this brief.

## Try the implementation

```sh
cd multilingual-minded
npm ci
npm run dev
```

Open the URL printed by Vite, including `/Multilingual-Minded/`.

- Public interface: `#/library`
- Local editorial preview: `#/library?review=1`
- Collections: `#/library/collections?review=1`
- Example candidate: `#/library/watch/wida-assets?review=1`
- Saved resources: `#/library/saved?review=1`
- Learning history: `#/library/history?review=1`

The `review=1` parameter works **only with the development server**. It does not bypass approval in a production build. Review links preserve that parameter between library screens. Remove it to inspect the public experience.

## Current publication state

There are **24 individual candidates from 10 publishers**, including 16 videos or webinars and six verified publisher transcript links. All candidates remain `pending-review`. There are **zero approved public resources**.

This is an intentional editorial boundary: checking a publisher listing does not establish content quality, successful playback, accessibility or human approval. The implemented public pages therefore show a clear curation state and collection introductions. The development preview exercises the populated experience without publishing candidates.

Unknown durations, caption languages, exact publication dates and original thumbnails remain null or explicitly unverified. No videos, thumbnails or transcripts have been downloaded or rehosted. Publisher transcript links, including WIDA's machine-generated transcripts, remain at their original locations. Thumbnail placeholders use the existing indigo and cyan tokens and do not pretend to be original imagery.

## Architecture and decisions

Keep the existing Vite, React and TypeScript stack, hash router and GitHub Pages base path. Reuse Inter, the shared button primitive, Lucide icons and `src/tokens.css`. No new runtime dependencies, backend, account, analytics, paid API or student/family data fields were added.

| Location                           | Responsibility                                                                                         |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `src/lib/routes.ts`                | Existing routes plus library discovery, collections, individual resources, saved resources and history |
| `src/components/Library.tsx`       | Discovery, detail pages, collections and personal learning views                                       |
| `src/components/ResourceCard.tsx`  | Reusable cards with attribution, relevance, topics, audiences and bookmarks                            |
| `src/components/library.css`       | Responsive library layouts using existing design tokens                                                |
| `src/lib/library.ts`               | Search/filter functions, safe local state, share links and duration display                            |
| `src/data/library/types.ts`        | Resource and collection contracts                                                                      |
| `src/data/library/taxonomy.ts`     | All 12 topics, four audiences, formats and relevance definitions                                       |
| `src/data/library/collections.ts`  | Six introductions, learning goals, audiences and ordered resource IDs                                  |
| `src/data/library/candidates.json` | Metadata and editorial drafts awaiting human approval                                                  |
| `src/data/library/published.json`  | Human-approved public catalog; initially empty                                                         |
| `src/data/library/validation.ts`   | Runtime schema validation and approval checks                                                          |
| `src/data/library/catalog.ts`      | Public selection, reference lookup and development-only candidate import                               |
| `scripts/check-library-build.mjs`  | Reject production output containing candidate assets or draft descriptions                             |

The library interface and its CSS load on demand. Vite removes the development-only candidate import from production. A runtime filter also rejects malformed or unapproved public records. CI already runs tests and the production build for pull requests; the build now includes the publication check.

HackerTube informed the search, card grid, collections and saved/history organization. The visual identity remains Multilingual Minded's white/light gray, indigo, cyan and near-black palette. Desktop navigation gains Library; all existing destinations remain available in the six-item phone navigation.

## Resource schema

Use complete records shaped like the entries in `candidates.json`. Keep unknown values as null rather than guessing.

| Fields                                                                               | Rules                                                                                                               |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `id`, `slug`                                                                         | Unique lowercase hyphenated identifiers; keep IDs stable after publication                                          |
| `title`, `creator`, `publisher`                                                      | Preserve the original title and verified attribution; creator may be null                                           |
| `sourceUrl`                                                                          | HTTPS link to the individual resource or its original publisher page                                                |
| `sourceSection` (optional) | Verified visible heading that helps users find an individual video on a shared publisher page |
| `embedUrl`                                                                           | Null until embedding permission is verified; allowlisted Vimeo or YouTube privacy-enhanced player only              |
| `thumbnailUrl`                                                                       | Null until an original thumbnail and its permitted use are verified; lazy loaded if supplied                        |
| `resourceType`, `platform`                                                           | Video, webinar, guide, module or article; platform may be null                                                      |
| `publicationDate`                                                                    | Exact verified `YYYY-MM-DD` or null; do not turn a release month or recording date into a publication day           |
| `durationSeconds`                                                                    | Verified positive integer or null; no estimated video lengths                                                       |
| `language`                                                                           | Verified resource-language label or null                                                                            |
| `captionStatus`, `captionLanguages`                                                  | `verified`, `unverified` or `unavailable`; only list verified caption languages                                     |
| `transcriptUrl`                                                                      | Original publisher transcript URL or null; note machine-generated text in verification notes                        |
| `topics`, `audiences`, `ageGroups`                                                   | Multiple topic and audience IDs are allowed; leave unverified age fit empty                                         |
| `relevance`                                                                          | `direct-intersection`, `transferable-practice` or `foundational-knowledge`; this is not an evidence-strength rating |
| `description`, `whyItMatters`                                                        | Short editorial summary and reason for inclusion; keep interpretations distinct from creator statements             |
| `keyTakeaways`, `classroomApplications`, `familyApplications`, `reflectionQuestions` | Editorial learning notes, suggestions and prompts; draft until human reviewed                                       |
| `relatedResearchIds`                                                                 | Existing `SourceId` values, never copied research records                                                           |
| `researchConnectionNote`                                                             | Required explanation when linking research or guidance; state the limits of the relationship                        |
| `relatedResourceIds`, `collectionIds`                                                | Existing IDs; update reciprocal collection membership                                                               |
| `editorialStatus`                                                                    | `pending-review`, `approved` or `archived`                                                                          |
| `reviewedBy`, `reviewedOn`                                                           | Human reviewer attribution and exact review date; required for approval                                             |
| `dateAdded`, `lastVerified`                                                          | Addition date and latest publisher verification date; verification is not approval                                  |
| `verification`                                                                       | Publisher-page URL, method, factual notes, playback-check flag and embedding-permission status                      |
| `verification.mediaUrl` (optional) | Original player URL retained for source verification only; it is not the public watch destination |
| `featured`                                                                           | Editorial starting-point selection, not popularity                                                                  |

All records are validated. Tests also check unique IDs and individual resource identities (publisher URL plus original title), known taxonomy/reference IDs, collection membership and related-resource links. An approved video or webinar requires a human playback check in addition to review attribution and dates.

## Editorial workflow

**Discover → Screen → Enrich → Review → Publish → Maintain**

1. **Discover.** Find an individual resource from a credible publisher. Start with direct intersection material, then add clearly marked transferable and foundational perspectives. Seek neurodivergent-led voices and varied family/language contexts.
2. **Screen.** Examine the full resource for credibility, evidence, affirming language, practical usefulness, accessibility, commercial bias, copyright and dated claims. US service categories and legal processes require contextual interpretation elsewhere. Never treat EAL status as a diagnosis.
3. **Enrich.** Record only verified metadata. Prepare concise original editorial notes. An AI-assisted draft is not a statement by the creator or evidence of effectiveness. Do not use quotation marks around editorial interpretations.
4. **Review.** A human editor watches or reads the entire resource, checks the metadata and source links, and revises all notes. Confirm caption/transcript information and age/context fit. Reject, revise or defer material that cannot be assessed. Set `mediaPlaybackVerified` only after a successful human check.
5. **Publish.** After human approval, set `editorialStatus: "approved"`, `reviewedBy`, `reviewedOn` and `lastVerified`. Move the complete record from `candidates.json` into `published.json`; preserve its ID and collection connections. Run the checks below. Publishing records in a feature branch is separate from approving a merge/deployment.
6. **Maintain.** Periodically revisit original links, playback, access information and content claims. Update `lastVerified` and factual notes after checking. If a resource is removed, materially outdated or unsuitable, archive it outside the public catalog and review its collection sequence. Saved IDs remain local; unavailable items do not render as broken cards.

Submissions currently use the repository: propose a candidate record in a feature branch with the original link and reasons for inclusion. There is no new submission form or external communication service. The existing project feedback route remains available.

## Initial review priorities

- WIDA: five individual Vimeo clips and one webinar; all six have linked publisher transcripts. The transcripts are machine generated. Media playback, captions and embedding permissions remain unverified. Publisher-page and transcript spellings of Rana Khan/Kahn differ; the candidate uses the transcript spelling and needs human confirmation.
- Colorín Colorado: eight individual clips with publisher-verified titles and original source links. Some creators are credited only by first name or remain null. Preserve that uncertainty. Screen the older referral material carefully: considering context must not become a reason to postpone assessment.
- British Council: _Your Dyslexia Toolkit_, recorded 11 February 2021. Review individual claims and adaptations; recording date does not establish publication date or video duration.
- Understood: the ADHD/executive function video has an adult focus. It is foundational knowledge, not direct evidence about multilingual classrooms. Official channel metadata was available in search; direct playback retrieval was not.
- ASAN: _Start Here_ supplies an autistic-led perspective, not multilingual-specific advice. Its publisher-indexed listing was available, but a later direct retrieval failed. Recheck the live link and full text before approval.
- IRIS, CAST, ASHA, MLRC and Marcus Autism Center: read the full individual resources. The IRIS module's stated 2.5-hour estimate is not entered as an exact measured duration. MLRC is an implementation account, not evaluated outcomes. Check older citations in the Marcus article against current research.

The candidate verification notes record which publisher page or listing was available and which facts remain unchecked. They are also visible in the local resource detail preview.

## Research integration

Use the existing source IDs in `src/data/types.ts` and source records in `src/data/content.ts`. Resource details link to `#/evidence?source=<id>`, which focuses the corresponding existing reference. Approved resources produce reciprocal “Explore related library resources” links beside that reference; `#/library?research=<id>` filters the catalog.

Verified relationships include shared publisher guidance, the IRIS/CAST collaboration, the MLRC account already cited by the site, and carefully limited thematic reading:

| Resource                                               | Existing source | Verified relationship                                                                                           |
| ------------------------------------------------------ | --------------- | --------------------------------------------------------------------------------------------------------------- |
| Marcus bilingualism article                            | `gilhuber`      | Both address multilingual exposure and autistic children's language; no claim that the article cites the review |
| Home-language evaluation and language/disability clips | `pena`          | Both concern bilingual language assessment; no claim that the study tested the interview recommendations        |
| WIDA collaboration and team-planning clips             | `vembye`        | Broader context about collaborative instruction; not evidence for this particular EAL/support model             |

The research titles/abstracts were checked against [Gilhuber et al.](https://doi.org/10.1177/13623613221147780), [Peña et al.](https://pubmed.ncbi.nlm.nih.gov/35895289/) and [Vembye et al.](https://doi.org/10.3102/00346543231186588). Connections remain draft editorial choices until review. No original research record was rewritten or duplicated.

## Local state, privacy and accessibility

`mm.library.v1` holds `{ saved, viewed, completed, filters }` separately from existing plans and reflections. It uses guarded reads/writes and validates stored data. Writes that fail keep session state, show a warning and allow retry. Merely opening discovery does not rewrite storage.

Opening a resource records a recent visit; it never marks a video watched. Completion is a deliberate user action. Clearing history requires a confirmation and clears viewed/completed items while preserving bookmarks. Browser data deletion removes local library state; it does not sync between devices. Search/filter preferences persist locally.

No external video player loads until a user explicitly requests a permitted embed. An unload control removes it. The initial catalog uses original source links because embedding permission has not been established. No availability promise is made for mainland China or any other location. Original-source pages may apply their own tracking, access restrictions or account requirements.

The library reuses visible focus styles and semantic controls, announces results and storage feedback, focuses headings after navigation, supports keyboard access and reflows from three to two to one column. It adds no motion and respects the site's reduced-motion behavior. Accessibility checks are documented in the QA report; they are not a claim of complete WCAG certification.

## Verification

```sh
npm test
npm run validate:library
npm run build
npm run preview
```

`build` runs TypeScript, Vite and the candidate-exclusion check. The repository has no configured lint command; TypeScript and tests are the available code checks. See [the testing and accessibility report](multilingual-minded/docs/LIBRARY_QA.md) for browser checks, responsive evidence, screenshots and remaining manual review.

## Development checklist

- [x] Inspect existing architecture, research IDs, design system and HackerTube navigation.
- [x] Add library routes and desktop/phone navigation without replacing existing pages.
- [x] Build discovery, combined filters, detail pages and reusable cards.
- [x] Add local bookmarks, recent visits, completion, history clearing and storage recovery.
- [x] Prepare 24 individual candidate records and six collection sequences.
- [x] Add runtime validation, approval provenance and production exclusion checks.
- [x] Connect existing research references and reciprocal approved-resource discovery.
- [x] Test existing features, new functionality, keyboard behavior and responsive layouts.
- [x] Document architecture, editorial procedure, source verification and limitations.
- [ ] Human editors complete full resource, media and accessibility review.
- [ ] Approve an initial public selection, then separately approve merge and deployment.

## Deferred roadmap

After the first reviewed selection: expand toward 50 approved resources, then 100+ with continuing editorial capacity. Consider community recommendations, contributor submissions, multilingual editorial notes, guided professional learning pathways, downloadable discussion guides, assisted discovery, broken-link monitoring and professional development tracking. None of these future services is implemented in this MVP.


## Vimeo watch-link correction — 13 December 2026

The five WIDA clips now open [WIDA’s publisher page](https://wida.wisc.edu/teach/disabilities). Each detail page identifies the verified section heading and the individual video title, with the existing transcript link retained. The original Vimeo player URLs are preserved only as `verification.mediaUrl`.

The previous watch destinations opened `player.vimeo.com` directly. The reported Student Assets error is consistent with [Vimeo’s domain-level privacy restrictions](https://help.vimeo.com/hc/en-us/articles/12425812280081-Troubleshoot-player-error-messages). Library source validation now rejects standalone Vimeo player URLs as watch destinations; shared publisher pages can legitimately contain multiple distinct resources. No embedding permission or full playback approval is inferred from this correction.

See [Vimeo correction checks](multilingual-minded/docs/VIMEO_FIX_QA.md).
