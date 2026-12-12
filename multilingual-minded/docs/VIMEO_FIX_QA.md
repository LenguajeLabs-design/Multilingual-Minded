# Vimeo watch-link correction

Date: 13 December 2026. Branch: `feature/review-follow-up-2026-12-13`.

## Cause and correction

The Student Assets screenshot showed Vimeo’s “Because of its privacy settings” error when the embedded-player URL was opened as a standalone page. [Vimeo documents this message as a domain-level privacy restriction](https://help.vimeo.com/hc/en-us/articles/12425812280081-Troubleshoot-player-error-messages).

Five WIDA clip records used standalone player URLs for their watch buttons. Those buttons now say **Watch on WIDA** and open the [original publisher page](https://wida.wisc.edu/teach/disabilities). The library displays the verified section heading and individual clip title so viewers can locate each video. Transcript links are retained.

| Clip                               | Publisher section                                                   |
| ---------------------------------- | ------------------------------------------------------------------- |
| Student Assets                     | Asset-Based Mindset                                                 |
| Collaboration Video                | Working Together to Support Multilingual Learners With Disabilities |
| Instructional Planning Rana Part 1 | Instructional Planning: Addressing Both Language and Disability     |
| Instructional Planning Rana Part 2 | Instructional Planning: Addressing Both Language and Disability     |
| Instructional Planning Team        | Instructional Planning: Addressing Both Language and Disability     |

The publisher HTML returned HTTP 200. All five iframe titles and original Vimeo IDs were matched against the individual candidate records. Original player URLs are retained only as `verification.mediaUrl`, while `sourceSection` identifies the visible publisher heading. Records remain pending editorial review.

Validation now rejects Vimeo embed-player URLs as public watch destinations. Individual resources are distinguished by their original title and publisher page, allowing several separate clips to share a publisher URL.

## Checks

- **85 tests passed across 18 files**, including regression checks for all five source destinations, distinct player identities, section hints and the standalone-player rejection rule.
- **TypeScript and production build passed.** All 24 pending candidates remain excluded from production assets.
- In headless Chrome, all five library detail routes exposed the correct WIDA link, section instructions and original transcript link. No unapproved iframe or standalone Vimeo navigation link appeared.
- Desktop and 390px phone checks found no JavaScript page errors or horizontal overflow. The changed phone detail page had zero axe-core WCAG A/AA violations.
- On WIDA’s normal publisher page, the Student Assets player loaded its controls and playback advanced beyond one second after clicking Play. Playback was then paused; the full video was not reviewed.

These checks verify the corrected navigation and publisher player behavior, not full editorial review or access on every network. No video was rehosted, Vimeo restriction bypassed, or permission to embed on Multilingual Minded inferred. No color, typography or layout tokens were changed.

Evidence: [vimeo-fix-results.json](vimeo-fix-results.json).
