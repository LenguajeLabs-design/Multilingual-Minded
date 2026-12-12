import { describe, expect, it } from "vitest";
import candidates from "./candidates.json";
import published from "./published.json";
import { COLLECTIONS } from "./collections";
import { resourceErrors, safeEmbed, validResources } from "./validation";
import { PUBLIC_RESOURCES, resourcesForSource } from "./catalog";
import type { LibraryResource } from "./types";

describe("editorial publication boundary", () => {
  it("has an initial catalog of at least 20 individual resources with no inferred approval", () => {
    const all = [...candidates, ...published];
    expect(all.length).toBeGreaterThanOrEqual(20);
    // A publisher can host several individual videos on one page.
    expect(new Set(all.map((r) => `${r.sourceUrl}\n${r.title}`)).size).toBe(
      all.length,
    );
    expect(new Set(all.map((r) => r.id)).size).toBe(all.length);
    for (const r of candidates) {
      expect(resourceErrors(r), r.id).toEqual([]);
      expect(r.editorialStatus).toBe("pending-review");
      expect(r.lastVerified).toBeTruthy();
      expect(typeof r.verification.mediaPlaybackVerified).toBe("boolean");
    }
  });
  it("excludes all unapproved resources even when they are valid", () => {
    expect(validResources(candidates)).toEqual([]);
    expect(PUBLIC_RESOURCES).toEqual(published);
    for (const r of published) expect(resourceErrors(r)).toEqual([]);
  });
  it("requires approval provenance before admitting a public resource", () => {
    const r = { ...candidates[0], editorialStatus: "approved" };
    expect(resourceErrors(r)).toContain(
      "Approval requires a human reviewer, review date and source verification date",
    );
    expect(validResources([r])).toEqual([]);
    const reviewed = {
      ...r,
      reviewedBy: "Test reviewer",
      reviewedOn: "2026-12-12",
      verification: { ...r.verification, mediaPlaybackVerified: true },
    };
    expect(
      resourceErrors({ ...reviewed, verification: r.verification }),
    ).toContain("Approved videos require human playback verification");
    expect(validResources([reviewed])).toHaveLength(1);
    expect(
      resourcesForSource("wida", [reviewed as LibraryResource]),
    ).toHaveLength(1);
    expect(
      resourcesForSource("missing", [reviewed as LibraryResource]),
    ).toEqual([]);
  });
  it("rejects executable URLs, unknown taxonomies, bad dates and unsupported media claims", () => {
    const bad = {
      ...candidates[0],
      sourceUrl: "javascript:alert(1)",
      topics: ["invented"],
      lastVerified: "2026-02-30",
      durationSeconds: -1,
      captionLanguages: ["English"],
    };
    expect(resourceErrors(bad)).toEqual(
      expect.arrayContaining([
        "sourceUrl must be HTTPS",
        "topics has an unknown identifier",
        "lastVerified must be an ISO date or null",
        "durationSeconds must be a positive integer or null",
        "Unverified captions cannot claim languages",
      ]),
    );
    expect(validResources([null, {}, bad], false)).toEqual([]);
  });
  it("requires verified permission for an allowlisted embed and rejects autoplay", () => {
    expect(
      safeEmbed("https://www.youtube-nocookie.com/embed/abcdefghijk"),
    ).toBe(true);
    expect(safeEmbed("https://www.youtube.com/embed/abcdefghijk")).toBe(false);
    expect(safeEmbed("https://player.vimeo.com/video/123?autoplay=1")).toBe(
      false,
    );
    expect(
      safeEmbed("https://player.vimeo.com.attacker.example/video/123"),
    ).toBe(false);
    expect(
      resourceErrors({
        ...candidates[0],
        embedUrl: "https://player.vimeo.com/video/123",
      }),
    ).toContain("Embedding requires verified publisher permission");
  });
  it("routes Vimeo resources to publisher pages while retaining their individual identity", () => {
    const clips = candidates.filter(
      (r) =>
        r.verification.sourceUrl ===
          "https://wida.wisc.edu/teach/disabilities" &&
        r.resourceType === "video",
    );
    expect(clips).toHaveLength(5);
    for (const r of clips) {
      expect(r.sourceUrl).toBe("https://wida.wisc.edu/teach/disabilities");
      expect(r).toHaveProperty("sourceSection");
      expect(r.verification).toHaveProperty("mediaUrl");
      expect(r.embedUrl).toBeNull();
    }
    expect(
      new Set(
        clips.map((r) =>
          "mediaUrl" in r.verification ? r.verification.mediaUrl : "",
        ),
      ).size,
    ).toBe(5);
    expect(
      resourceErrors({
        ...candidates[0],
        sourceUrl: "https://player.vimeo.com/video/123",
      }),
    ).toContain(
      "sourceUrl must use the publisher page, not a Vimeo embed player",
    );
    expect(resourceErrors({ ...candidates[0], sourceSection: "" })).toContain(
      "sourceSection must be nonempty text when supplied",
    );
  });
  it("keeps collection and related-resource identifiers valid and reciprocal", () => {
    const ids = new Set([...candidates, ...published].map((r) => r.id));
    for (const c of COLLECTIONS) {
      expect(c.goals.length).toBeGreaterThan(0);
      for (const id of c.resourceIds) {
        expect(ids.has(id), `${c.id}: ${id}`).toBe(true);
        const r = candidates.find((r) => r.id === id);
        if (r) expect(r.collectionIds).toContain(c.id);
      }
    }
    for (const r of candidates)
      for (const id of r.relatedResourceIds)
        expect(ids.has(id), r.id).toBe(true);
  });
});
