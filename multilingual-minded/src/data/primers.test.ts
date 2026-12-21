import { describe, expect, it } from "vitest";
import { PRIMERS } from "./primers";

describe("plain-language primers", () => {
  it.each(PRIMERS)("keeps every sentence under 20 words in $id", (primer) => {
    const sentences = new Intl.Segmenter("en", { granularity: "sentence" });
    const passages = [
      ...primer.sections.map((s) => s.text),
      primer.tryThis,
      primer.ask,
    ];
    for (const passage of passages)
      for (const { segment } of sentences.segment(passage)) {
        const words = segment.trim().split(/\s+/).filter(Boolean);
        expect(words.length, segment.trim()).toBeLessThan(20);
      }
  });
  it("retains limits on interpretation, learner choice and access while content remains draft", () => {
    const required: Record<string, string[]> = {
      "wida-levels": [
        "varies by skill and by age",
        "A level does not prescribe one support",
      ],
      "scores-profile": [
        "differences need interpreting",
        "cannot diagnose a disability or rule one out",
        "doesn’t rule out a learning or communication need",
      ],
      "time-opportunity": [
        "Learners and families can decline sensitive questions",
        "not personal or health details",
        "Never wait a set number of weeks",
      ],
      "sensory-load": [
        "never have to earn support",
        "Finishing the work doesn’t prove the learner felt comfortable",
      ],
      aac: [
        "Speech must never be a condition",
        "don’t change the learner’s system on your own",
        "Picking a card alone doesn’t show their reasoning",
      ],
      udl: [
        "Another format doesn’t measure that skill",
        "doesn’t guarantee that any one change will help every learner",
      ],
      labels: [
        "either can decline sensitive questions",
        "doesn’t confirm or rule out a need",
      ],
      "silent-period-or-sm": [
        "every language at school",
        "Don't count the first month at a new school",
        "with a specialist",
        "doesn’t confirm or rule out a need",
      ],
      "autism-across-languages": [
        "Few studies included children with intellectual disability or complex communication needs",
        "what is usual in the learner’s home and community",
        "Keep the learning goal the same",
      ],
    };
    for (const primer of PRIMERS) {
      expect(primer.reviewStatus).toBe("draft");
      const text = primer.sections.map((s) => s.text).join(" ");
      for (const caveat of required[primer.id] || [])
        expect(text, primer.id).toContain(caveat);
    }
  });
});
