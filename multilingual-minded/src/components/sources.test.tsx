// @vitest-environment jsdom
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import {
  cleanup,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "../App";
import { SOURCES } from "../data/content";
import { SOURCE_MAP, STRATEGIES } from "../data/strategies";

beforeEach(() => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("where each strategy comes from", () => {
  it("maps every strategy to at least one real source with an evidence label", () => {
    for (const s of STRATEGIES) {
      expect(SOURCE_MAP[s.id], s.id).toBeTruthy();
      expect(s.sources.length, s.id).toBeGreaterThan(0);
      expect(s.evidence.length, s.id).toBeGreaterThan(0);
      for (const id of s.sources)
        expect(
          SOURCES.some((x) => x.id === id),
          `${s.id} → ${id}`,
        ).toBe(true);
    }
  });

  it("gives sources a plain description and link or a print reference", () => {
    for (const s of SOURCES) {
      if (s.id === "johnson-wintgens-2016") {
        expect(s.url).toBeUndefined();
        expect(s.description).toContain("Speechmark/Routledge");
      } else {
        expect(s.url).toMatch(/^https:\/\//);
      }
      expect(s.description.length).toBeGreaterThan(20);
      expect(["Research", "Guidance"]).toContain(s.kind);
    }
  });

  it("maps the draft speaking strategy to selective mutism sources and classroom guidance", () => {
    const mapping = SOURCE_MAP["take-pressure-off"];
    expect(mapping).toEqual({
      sources: ["smira", "toppelberg-2005"],
      evidence: ["Indirect", "Guidance"],
      sourceNote:
        "Classroom adjustments only. Structured programmes such as sliding-in are planned with a specialist.",
    });
    expect(STRATEGIES.find((s) => s.id === "take-pressure-off")).toMatchObject({
      ...mapping,
      reviewStatus: "draft",
    });
  });

  it("shows sources, labels and a How we know link in the strategy drawer", () => {
    window.history.replaceState(null, "", "#/strategies/think-any-language");
    render(<App />);
    const dialog = screen.getByRole("dialog", { name: "Strategy" });
    const section = within(dialog)
      .getByRole("heading", { name: "Where this comes from" })
      .closest("section")!;
    const strategy = STRATEGIES.find((s) => s.id === "think-any-language")!;
    const links = within(section)
      .getAllByRole("link")
      .filter((a) => a.getAttribute("target") === "_blank");
    expect(links).toHaveLength(strategy.sources.length);
    expect(within(section).getByText(/Gilhuber/)).toBeTruthy();
    expect(within(dialog).queryByText(/^CAST · WIDA$/)).toBeNull();
    expect(
      within(section)
        .getByRole("link", { name: "How we know" })
        .getAttribute("href"),
    ).toBe("#/evidence");
  });

  it("renders the How we know page with a summary, labels and grouped references", () => {
    window.history.replaceState(null, "", "#/evidence");
    render(<App />);
    expect(screen.getByRole("heading", { name: "How we know", level: 1 })).toBeTruthy();
    expect(document.title).toContain("How we know");
    expect(screen.getByRole("heading", { name: "Research" })).toBeTruthy();
    expect(
      screen.getByRole("heading", { name: "Professional guidance" }),
    ).toBeTruthy();
    expect(screen.getByText(/Last reviewed/)).toBeTruthy();
    expect(screen.getByRole("link", { name: "Suggest a source" })).toBeTruthy();
    expect(screen.getAllByRole("link", { name: "How we know" }).length).toBeGreaterThan(0);
    const assessment = screen.getByText("Specialist assessment").closest("article")!;
    expect(assessment.textContent).toContain("checking a skill, teaching it, and checking it again");
    expect(within(assessment).getByRole("link", { name: "Hunt et al. 2022" })).toBeTruthy();
  });
});

describe("private AI-chat links", () => {
  const blocked = /chatgpt\.com|chat\.openai\.com|claude\.ai\/chat|gemini\.google\.com\/app/i;
  const root = process.cwd();
  function files(dir: string): string[] {
    return readdirSync(dir).flatMap((name) => {
      const path = join(dir, name);
      return statSync(path).isDirectory() ? files(path) : [path];
    });
  }
  it("never appear in the site's source, public files or built output", () => {
    const targets = [
      ...files(join(root, "src")),
      ...files(join(root, "public")),
      join(root, "index.html"),
    ];
    try {
      targets.push(...files(join(root, "dist")));
    } catch {
      /* dist only exists after a build */
    }
    const hits = targets
      .filter((f) => /\.(tsx?|css|html|json|md|txt|js)$/.test(f))
      .filter((f) => !f.endsWith("sources.test.tsx"))
      .filter((f) => blocked.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });
});
