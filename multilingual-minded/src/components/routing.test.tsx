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
  Element.prototype.scrollIntoView = vi.fn();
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
it("navigates sections without losing the shared lens and opens a strategy from the picker", () => {
  window.history.replaceState(null, "", "#/notice");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "EAL lens" }));
  fireEvent.click(
    screen.getByRole("button", { name: /Make the first step visible/ }),
  );
  expect(screen.getByRole("dialog", { name: "Strategy" })).toBeTruthy();
  fireEvent.keyDown(screen.getByRole("button", { name: "Close Strategy" }), {
    key: "Escape",
  });
  expect(window.location.hash).toBe("#/notice");
  fireEvent.click(screen.getAllByRole("link", { name: "Strategies" })[0]);
  expect(document.title).toContain("Strategies");
  expect(
    screen
      .getByRole("button", { name: "EAL lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
});

it("links from unspoken ideas to open primers even with the EAL lens active", async () => {
  window.history.replaceState(null, "", "#/notice");
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "EAL lens" }));
  fireEvent.click(screen.getByRole("button", { name: "Ideas stay unspoken" }));
  expect(screen.getByRole("link", { name: "Silent period or selective mutism?" }).getAttribute("href"))
    .toBe("#/learn?primer=silent-period-or-sm");
  fireEvent.click(screen.getByRole("link", { name: "Autism across languages and cultures" }));
  const section = await screen.findByRole("heading", { name: "Keep family languages" });
  const details = section.closest("details")!;
  expect(details.open).toBe(true);
  const main = screen.getByRole("main");
  expect(within(main).getByRole("link", { name: "How we know" }).getAttribute("href")).toBe("#/evidence");
  expect(within(details).getByRole("link", { name: "Related evidence in How we know" }).getAttribute("href"))
    .toBe("#/evidence?source=gilhuber");
  expect(screen.getAllByText("5-minute planning reads")).toHaveLength(2);
});
it("handles an unknown route and unknown strategy safely", () => {
  expect(parseRoute("#/missing").page).toBe("/");
  window.history.replaceState(null, "", "#/strategies/not-real");
  render(<App />);
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(screen.getByRole("heading", { name: "Find a strategy" })).toBeTruthy();
});
