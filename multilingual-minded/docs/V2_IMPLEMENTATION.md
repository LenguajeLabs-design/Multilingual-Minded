# Multilingual Minded v2 implementation

The job: EAL and learning support teachers need a usable next step before a meeting, after a difficult lesson, or before a family conversation.

## UX audit

Flow: notice a classroom moment → explore both lenses → open a concrete strategy → plan and review together.

- Decision friction — high, observed: the original long page delays the first classroom action. Put search and situations first; disclose details in drawers.
- Progress and value delay — high, observed: a teacher reads a large page before reaching usable words. Put Say this directly in each strategy drawer.
- Ownership: keep saved ideas, statuses, reflections, and copy exports; add shared meetings without changing the existing saved-data schema.
- Consequence clarity: local work stays in the browser. Confirm persistence only after writes succeed and preserve session data after failure.
- Context: evidence labels describe the relationship of a source to a suggestion, not a ranking or guarantee.
- Ethics check: pass by design. No learner scoring, diagnostic conclusions, forced disclosure, or invented progress.

## Implementation sequence

1. Tool-first Home, shared persistent lens control, centralized indigo/cyan tokens.
2. Concrete strategy data, compact cards, accessible strategy drawer.
3. Hash routes, responsive navigation, universal plan drawer, print outputs with QR links.
4. Source-linked primer tracks, local meeting wizard and summary.
5. Appendix A content, optional descriptive look-fors, research labels, translated conversation starters, review inventory.

Each phase is checked and committed independently. Production publication follows the final checks. Draft content is tracked in CONTENT_REVIEW.md.

## Completed review

All five phases are implemented. The visible library contains 30 strategy drafts; the historical `now-next` identifier remains accessible only for existing saved work and deep links. New meeting storage is separate from the original saved-state shape.

Manual browser checks covered Home search, inline situation selection, strategy access, save → add → view plan, status persistence after reload, lens persistence, drawer Escape and focus return, meeting Back/Next/summary, primers, language switching and all routes at 375, 768 and 1280px. No horizontal overflow remained, including focused evidence tooltips. No browser errors were observed. Copy-on-open and print selection/QR contents are covered by automated tests.

Two mobile issues found during review were corrected: confirmations covering drawer actions, and tooltip text extending past the viewport. Drawer feedback now sits inline; tooltips use bounded viewport positioning and dismiss with Escape. Situation chip labels are shorter on phones while their full accessible names remain available.

Heuristic UX review (1–5, not an accessibility certification): clarity 4; visual hierarchy 4; usefulness 4; polish 4; accessibility 4; responsiveness 5; microcopy 4; consistency 4. Content quality still depends on the specialist, educator and native-speaker review listed in CONTENT_REVIEW.md.
