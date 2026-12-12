// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";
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
it("opens Home with the splash, one page heading, and the tool below it", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(
    "Learning together.",
  );
  expect(
    screen.getByRole("heading", { name: "What are you noticing today?" }),
  ).toBeTruthy();
});
it("tapping a lens in the Venn sets the shared lens and moves to the tool", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Learning" }));
  expect(
    screen
      .getByRole("button", { name: "Learning lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
});

it("moves to search immediately without scrolling animation when reduced motion is requested", () => {
  vi.stubGlobal(
    "matchMedia",
    vi.fn(() => ({ matches: true })),
  );
  window.history.replaceState(null, "", "#/");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Language" }));
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledWith({
    behavior: "instant",
    block: "start",
  });
  expect(document.activeElement).toBe(
    screen.getByRole("combobox", { name: "Search situations and strategies" }),
  );
  expect(
    screen
      .getByRole("button", { name: "EAL lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
