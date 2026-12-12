import { afterEach, describe, expect, it, vi } from "vitest";
import {
  emptyState,
  filterStrategies,
  readState,
  reflectionText,
  sanitizeState,
  writeState,
} from "./state";
import { STRATEGIES } from "../data/strategies";
import { SITUATIONS } from "../data/situations";
import { SOURCES } from "../data/content";
afterEach(() => vi.unstubAllGlobals());
describe("combined strategy discovery", () => {
  it("combines text, need, lesson moment, and saved filters", () => {
    const found = filterStrategies(
      STRATEGIES,
      "first action",
      "attention",
      "Getting started",
      true,
      ["first-step"],
    );
    expect(found.map((s) => s.id)).toEqual(["first-step"]);
    expect(
      filterStrategies(
        STRATEGIES,
        "first action",
        "regulation",
        "Getting started",
        true,
        ["first-step"],
      ),
    ).toEqual([]);
    expect(
      filterStrategies(
        STRATEGIES,
        "first action",
        "attention",
        "Discussion",
        true,
        ["first-step"],
      ),
    ).toEqual([]);
    expect(
      filterStrategies(
        STRATEGIES,
        "first action",
        "attention",
        "Getting started",
        true,
        [],
      ),
    ).toEqual([]);
  });
  it("searches the frame and each professional perspective as well as titles", () => {
    const s = STRATEGIES[0];
    for (const text of [s.frame, s.eal, s.support, s.steps[1]])
      expect(filterStrategies([s], text, "", "", false, [])).toHaveLength(1);
    expect(
      filterStrategies([s], "  FIRST   ACTION ", "", "", false, []),
    ).toHaveLength(1);
  });
});
describe("local-only state resilience", () => {
  it("continues when storage is denied, on both read and write", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    });
    expect(readState()).toEqual({ state: emptyState(), available: false });
    expect(writeState(emptyState())).toBe(false);
  });
  it("rejects malformed saved data and a missing active profile", () => {
    vi.stubGlobal("localStorage", { getItem: () => "{invalid" });
    expect(readState().state).toEqual(emptyState());
    const clean = sanitizeState({
      fav: ["first-step", "first-step", 42],
      stat: { "first-step": "trying", bad: "unknown" },
      profs: [
        null,
        {
          id: "a",
          initials: "a12bcde",
          notes: 42,
          answers: { strengths: "yes", bad: "yes", team: "invalid" },
        },
      ],
      cur: "missing",
    });
    expect(clean.fav).toEqual(["first-step"]);
    expect(clean.stat).toEqual({ "first-step": "trying" });
    expect(clean.cur).toBe("a");
    expect(clean.profs[0]).toEqual({
      id: "a",
      initials: "ABC",
      notes: "",
      answers: { strengths: "yes" },
    });
  });
  it("round-trips independent reflections, bookmarks, and plan statuses", () => {
    let stored = "";
    vi.stubGlobal("localStorage", {
      getItem: () => stored,
      setItem: (_k: string, v: string) => {
        stored = v;
      },
    });
    const state = emptyState();
    state.fav = ["first-step"];
    state.stat = { "first-step": "trying" };
    state.profs.push({
      id: "second",
      initials: "AB",
      answers: { family: "unsure" },
      notes: "Try a visual cue.",
    });
    state.cur = "second";
    expect(writeState(state)).toBe(true);
    expect(readState().state).toEqual(state);
  });
  it("copies information gaps and notes without producing a classification", () => {
    const p = emptyState().profs[0];
    p.answers = { strengths: "yes", family: "no", team: "unsure" };
    p.notes = "Review on Friday.";
    const text = reflectionText(p);
    expect(text).toContain("Discussed");
    expect(text).toContain("Not yet");
    expect(text).toContain("Find out more");
    expect(text).toContain("Not answered");
    expect(text).toContain(p.notes);
    expect(text).not.toMatch(/likely|points beyond|verdict|score:/i);
  });
});
describe("content relationships", () => {
  it("every situation resolves to real strategies, and every strategy has both lenses and valid sources", () => {
    expect(new Set(STRATEGIES.map((s) => s.id)).size).toBe(STRATEGIES.length);
    for (const s of SITUATIONS)
      for (const id of s.strategies)
        expect(STRATEGIES.some((s) => s.id === id)).toBe(true);
    for (const s of STRATEGIES) {
      expect(s.eal.length).toBeGreaterThan(30);
      expect(s.support.length).toBeGreaterThan(30);
      expect(s.steps.length).toBeGreaterThan(1);
      for (const id of s.sources)
        expect(SOURCES.some((s) => s.id === id)).toBe(true);
    }
  });
});
describe("reflection to meeting", () => {
  it("carries look-for notes into the right meeting fields without scores", async () => {
    const { reflectionToMeeting } = await import("./state");
    const p = emptyState().profs[0];
    p.initials = "AB";
    p.answers = { strengths: "yes", interests: "unsure", family: "yes" };
    p.lookNotes = {
      strengths: "Strong at drawing to explain",
      family: "Reads with grandma in Korean",
      settings: "Quieter in pairs",
    };
    p.notes = "Try a visual cue";
    const m = reflectionToMeeting(p);
    expect(m.initials).toBe("AB");
    expect(m.strengths).toBe("Strong at drawing to explain");
    expect(m.family).toBe("Reads with grandma in Korean");
    expect(m.observe).toContain("Find out more: Can the learner access the information?");
    expect(m.observe).toContain("Quieter in pairs");
    expect(m.observe).toContain("Agreed next step: Try a visual cue");
    expect(JSON.stringify(m)).not.toMatch(/score|\/\s*8/i);
  });
});
