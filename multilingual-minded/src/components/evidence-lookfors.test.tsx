// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import { QUESTIONS } from "../data/content";
import { STRATEGIES } from "../data/strategies";
import { FINDINGS } from "../data/research";
import { emptyState, reflectionText } from "../lib/state";
beforeEach(() => {
  window.history.replaceState(null, "", "#/plan-together");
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
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it("shows eight optional descriptive look-fors without totals or a score", () => {
  render(<App />);
  const reflection = document.querySelector("#reflect") as HTMLElement;
  expect(QUESTIONS).toHaveLength(8);
  expect(reflection.querySelector("progress")).toBeNull();
  expect(
    within(reflection).getAllByRole("button", { name: "Discussed" }),
  ).toHaveLength(8);
  fireEvent.click(
    within(reflection).getAllByRole("button", { name: "Discussed" })[0],
  );
  expect(reflection.textContent).not.toMatch(
    /1\s*\/\s*8|1 question|score:\s*\d/i,
  );
  const p = emptyState().profs[0];
  p.answers = { strengths: "yes", team: "unsure" };
  p.notes = "Check access to the cue.";
  const text = reflectionText(p);
  for (const q of QUESTIONS) {
    expect(text).toContain(q.text);
    expect(text).toContain(q.detail);
  }
  expect(text).toContain("Discussed");
  expect(text).toContain("Find out more");
  expect(text).toContain(p.notes);
});
it("labels every strategy and research finding with an allowed evidence category and keeps source links", () => {
  for (const record of [...STRATEGIES, ...FINDINGS]) {
    const labels = "evidence" in record ? record.evidence : [record.label];
    for (const label of labels)
      expect(["Direct", "Indirect", "Guidance", "Illustrative"]).toContain(
        label,
      );
  }
  for (const f of FINDINGS)
    expect(f.links.every((l) => l.url.startsWith("https://"))).toBe(true);
  expect(STRATEGIES.find((s) => s.id === "preview-change")?.evidence).toEqual([
    "Indirect",
  ]);
  expect(
    STRATEGIES.find((s) => s.id === "response-choice")?.steps.join(" "),
  ).toContain("AAC");
});
it("prints only the selected strategy with a QR link, and opening does not write to clipboard", () => {
  const clipboard = vi.fn().mockResolvedValue(undefined);
  vi.stubGlobal("navigator", { clipboard: { writeText: clipboard } });
  const print = vi.spyOn(window, "print").mockImplementation(() => {});
  window.history.replaceState(null, "", "#/strategies/first-step");
  render(<App />);
  expect(clipboard).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Print card" }));
  expect(print).toHaveBeenCalledOnce();
  const output = document.querySelector(".print-output")!;
  expect(output.querySelector("h1")?.textContent).toBe(
    "Make the first step visible",
  );
  expect(output.querySelector('svg[role="img"]')).toBeTruthy();
  expect(output.querySelector("a")?.getAttribute("href")).toContain(
    "#/strategies/first-step",
  );
});
it("keeps the merged transition strategy available to historical saved plans", () => {
  const state = emptyState();
  state.fav = ["now-next"];
  state.stat = { "now-next": "trying" };
  vi.stubGlobal("localStorage", {
    getItem: (key: string) =>
      key === "multilingual-minded.v1" ? JSON.stringify(state) : null,
    setItem: () => {},
  });
  window.history.replaceState(null, "", "#/strategies");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Plan 1" }));
  expect(
    screen.getByRole("button", { name: "Preview what comes next" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Saved ideas 1" }));
  expect(
    screen.getByRole("heading", { name: "Preview what comes next" }),
  ).toBeTruthy();
});
