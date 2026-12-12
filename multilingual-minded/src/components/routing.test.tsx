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
import { parseRoute } from "../lib/routes";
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
it("opens a strategy deep link and closes to the library", () => {
  window.history.replaceState(null, "", "#/strategies/first-step");
  render(<App />);
  const dialog = screen.getByRole("dialog", { name: "Strategy" });
  expect(
    within(dialog).getByRole("heading", { name: "Say this" }),
  ).toBeTruthy();
  expect(document.title).toContain("Make the first step visible");
  fireEvent.click(
    within(dialog).getByRole("button", { name: "Close Strategy" }),
  );
  expect(window.location.hash).toBe("#/strategies");
  expect(screen.queryByRole("dialog")).toBeNull();
});
it("navigates sections without losing the shared lens and opens a strategy from home", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "EAL lens" }));
  fireEvent.click(
    screen.getByRole("button", { name: /Make the first step visible/ }),
  );
  expect(screen.getByRole("dialog", { name: "Strategy" })).toBeTruthy();
  fireEvent.keyDown(screen.getByRole("button", { name: "Close Strategy" }), {
    key: "Escape",
  });
  expect(window.location.hash).toBe("#/");
  fireEvent.click(screen.getAllByRole("link", { name: "Strategies" })[0]);
  expect(document.title).toContain("Strategies");
  expect(
    screen
      .getByRole("button", { name: "EAL lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});
it("handles an unknown route and unknown strategy safely", () => {
  expect(parseRoute("#/missing").page).toBe("/");
  window.history.replaceState(null, "", "#/strategies/not-real");
  render(<App />);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("heading", { name: "Find a strategy" })).toBeTruthy();
});
