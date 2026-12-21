// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import { FAMILY, QUESTIONS, SOURCES } from "../data/content";
import { FAMILY_TRANSLATIONS } from "../data/familyTranslations";
import { STRATEGIES } from "../data/strategies";
beforeEach(() => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  Element.prototype.scrollIntoView = vi.fn();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
it("opens Home with the splash and puts the picker behind the classroom card", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
    "Learning together.",
  );
  const cards = [
    [STRATEGIES.length, "Strategies to try"],
    [QUESTIONS.length, "Look-fors to notice"],
    [FAMILY.length, `Family starters, ${Object.keys(FAMILY_TRANSLATIONS).length} languages`],
    [SOURCES.length, "Research sources"],
  ] as const;
  for (const [count, label] of cards) {
    expect(screen.getByRole("link", { name: `${count} ${label}` })).toBeTruthy();
  }
  expect(screen.queryByRole("heading", { name: "What are you noticing today?" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: /Something happened in class/ }));
  expect(window.location.hash).toBe("#/notice");
  expect(screen.getByRole("heading", { name: "What are you noticing today?", level: 1 })).toBeTruthy();
});
it("tapping a lens in the Venn sets the shared lens and moves to the tool", async () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Learning" }));
  expect(
    screen
      .getByRole("button", { name: "Learning lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  expect(window.location.hash).toBe("#/notice");
  await waitFor(() => expect(Element.prototype.scrollIntoView).toHaveBeenCalled());
});

it("moves to search without scrolling animation when reduced motion is requested", async () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true })),
  );
  window.history.replaceState(null, "", "#/");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Language" }));
  await waitFor(() => {
    expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
      behavior: "instant",
      block: "start",
    });
    expect(document.activeElement).toBe(
      screen.getByRole("combobox", { name: "Search situations and strategies" }),
    );
  });
  expect(
    screen
      .getByRole("button", { name: "EAL lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
