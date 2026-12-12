import { describe, expect, it } from "vitest";
import candidates from "../data/library/candidates.json";
import { validResources } from "../data/library/validation";
import {
  durationLabel,
  EMPTY_FILTERS,
  filterResources,
  libraryUrl,
  parseLibraryState,
} from "./library";
import { parseRoute } from "./routes";

const resources = validResources(candidates, false);
describe("library discovery and local data", () => {
  it("combines terms, topic, audience and format without treating unknown duration as zero", () => {
    expect(
      filterResources(resources, {
        ...EMPTY_FILTERS,
        query: "student strengths",
        topic: "classroom",
      }).length,
    ).toBeGreaterThan(0);
    expect(
      filterResources(resources, {
        ...EMPTY_FILTERS,
        query: "wida",
        audience: "families",
      }),
    ).toHaveLength(0);
    expect(
      filterResources(resources, {
        ...EMPTY_FILTERS,
        type: "webinar",
        topic: "dyslexia",
      }).map((r) => r.id),
    ).toEqual(["british-council-dyslexia"]);
    expect(
      filterResources(resources, { ...EMPTY_FILTERS, duration: "short" }),
    ).toEqual([]);
    expect(
      filterResources(resources, { ...EMPTY_FILTERS, duration: "unknown" }),
    ).toHaveLength(resources.length);
    expect(
      filterResources(resources, EMPTY_FILTERS, "mlrc").map((r) => r.id),
    ).toEqual(["mlrc-beijing"]);
  });
  it("handles duration boundaries and relevance precisely", () => {
    const items = [599, 600, 1800, 1801].map((seconds, i) => ({
      ...resources[0],
      id: `time-${i}`,
      durationSeconds: seconds,
    }));
    expect(
      filterResources(items, { ...EMPTY_FILTERS, duration: "short" }),
    ).toHaveLength(1);
    expect(
      filterResources(items, { ...EMPTY_FILTERS, duration: "medium" }),
    ).toHaveLength(2);
    expect(
      filterResources(items, { ...EMPTY_FILTERS, duration: "long" }),
    ).toHaveLength(1);
    expect(
      filterResources(resources, {
        ...EMPTY_FILTERS,
        relevance: "foundational-knowledge",
      }).every((r) => r.relevance === "foundational-knowledge"),
    ).toBe(true);
    expect(durationLabel(null)).toBe("Duration unverified");
    expect(durationLabel(600)).toBe("10:00");
  });
  it("recovers malformed storage and preserves only valid bounded data", () => {
    for (const value of [null, "not json", "null", "[]", "23"])
      expect(parseLibraryState(value).saved).toEqual([]);
    const value = parseLibraryState(
      JSON.stringify({
        saved: ["wida-assets", "wida-assets", null, "<script>"],
        completed: {},
        viewed: [
          { id: "wida-assets", at: "2026-12-12T00:00:00Z" },
          { id: "wida-assets", at: "bad date" },
        ],
        filters: {
          query: "a".repeat(300),
          topic: "nope",
          audience: "families",
          duration: "unknown",
          type: "__proto__",
          relevance: "constructor",
        },
      }),
    );
    expect(value.saved).toEqual(["wida-assets"]);
    expect(value.completed).toEqual([]);
    expect(value.viewed).toHaveLength(1);
    expect(value.filters).toMatchObject({
      query: "a".repeat(250),
      topic: "",
      audience: "families",
      duration: "unknown",
      type: "",
      relevance: "",
    });
  });
  it("parses library deep links, review mode, research filters and missing resources safely", () => {
    expect(parseRoute("#/library/watch/wida-assets?review=1")).toMatchObject({
      page: "/library",
      libraryView: "watch",
      resourceId: "wida-assets",
      review: true,
    });
    expect(parseRoute("#/library/collections/working-together")).toMatchObject({
      libraryView: "collection",
      collectionId: "working-together",
    });
    expect(parseRoute("#/library?research=wida").research).toBe("wida");
    expect(parseRoute("#/library/not-a-route").libraryView).toBe("missing");
    expect(parseRoute("#/evidence?source=wida").sourceId).toBe("wida");
    expect(libraryUrl("/saved", true)).toBe("#/library/saved?review=1");
  });
});
