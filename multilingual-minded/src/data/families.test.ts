import { expect, it } from "vitest";
import { FAMILY_TRANSLATIONS } from "./familyTranslations";
it("offers the same family conversation starters in every language", () => {
  const counts = Object.values(FAMILY_TRANSLATIONS).map((l) => l.length);
  expect(counts[0]).toBeGreaterThanOrEqual(8);
  expect(new Set(counts).size).toBe(1);
  for (const list of Object.values(FAMILY_TRANSLATIONS))
    for (const f of list) {
      expect(f.title.length).toBeGreaterThan(3);
      expect(f.say.length).toBeGreaterThan(10);
      expect(f.avoid.length).toBeGreaterThan(3);
    }
});
