// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import App from "../App";
import { STORAGE_KEY } from "../lib/state";

let store: Record<string, string> = {};
beforeEach(() => {
  store = {};
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => {
      store[k] = v;
    },
  });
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

it("asks what brings the teacher here and routes each choice", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  expect(screen.getByRole("heading", { name: "What brings you here today?" })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: /talking with a family/ }));
  expect(window.location.hash).toBe("#/families");
  fireEvent.click(screen.getAllByRole("link", { name: "Notice" })[0]);
  fireEvent.click(screen.getByRole("button", { name: /explore the Library/ }));
  expect(window.location.hash).toBe("#/library");
});

it("asks for a role before Learn and starts on the other perspective", () => {
  window.history.replaceState(null, "", "#/");
  render(<App />);
  const learn = screen.getByRole("button", { name: /learn the other side/ });
  fireEvent.click(learn);
  expect(learn.getAttribute("aria-expanded")).toBe("true");
  fireEvent.click(screen.getByRole("button", { name: /I teach EAL/ }));
  expect(window.location.hash).toBe("#/learn");
  expect(store["mm.role"]).toBe("eal");
  expect(
    screen.getByRole("button", { name: "Learning lens" }).getAttribute("aria-pressed"),
  ).toBe("true");
});

it("welcomes a returning teacher back to their plan", () => {
  store[STORAGE_KEY] = JSON.stringify({
    fav: ["rehearse"],
    stat: { "first-step": "trying" },
    profs: [],
    cur: "",
  });
  window.history.replaceState(null, "", "#/");
  render(<App />);
  expect(screen.getByText(/Welcome back/)).toBeTruthy();
  expect(screen.getByText(/1 strategy in your plan/)).toBeTruthy();
});

it("offers clear choices at the top of Plan together", () => {
  window.history.replaceState(null, "", "#/plan-together");
  render(<App />);
  const nav = screen.getByRole("navigation", { name: "Choose what you need" });
  for (const name of [/Run a planning meeting/, /Think through one learner/, /Draft materials with AI/, /Review my plan/])
    expect(within(nav).getByRole("button", { name })).toBeTruthy();
  fireEvent.click(within(nav).getByRole("button", { name: /Run a planning meeting/ }));
  expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
});

it("suggests what to do next from a strategy", () => {
  window.history.replaceState(null, "", "#/strategies/first-step");
  render(<App />);
  const dialog = screen.getByRole("dialog", { name: "Strategy" });
  const next = within(dialog).getByRole("heading", { name: "What next?" }).closest("section")!;
  expect(within(next).getByRole("button", { name: /Plan it with a colleague/ })).toBeTruthy();
  const related = within(next).getAllByRole("button").filter((b) => !/colleague/.test(b.textContent || ""));
  expect(related.length).toBeGreaterThan(0);
  fireEvent.click(related[0]);
  expect(window.location.hash).toMatch(/^#\/strategies\/(?!first-step)/);
});

it("lists the five existing family languages and shows conversation stages", () => {
  window.history.replaceState(null, "", "#/families");
  render(<App />);
  expect(screen.getByText(
    "Conversation starters are available in English, Simplified Chinese, Korean, Japanese, and German.",
  )).toBeTruthy();
  const strip = screen.getByRole("list", { name: "A conversation in four parts" });
  expect(within(strip).getAllByRole("listitem")).toHaveLength(4);
  fireEvent.click(screen.getByRole("button", { name: "日本語" }));
  expect(screen.getByRole("heading", { name: "お子さんの得意なことから話す" })).toBeTruthy();
  expect(screen.getAllByRole("button", { name: "話し合いの例文をコピー" })).toHaveLength(10);
  fireEvent.click(screen.getByRole("button", { name: "Deutsch" }));
  expect(screen.getByRole("heading", { name: "Mit den Stärken des Kindes beginnen" })).toBeTruthy();
  expect(screen.getAllByRole("button", { name: "Gesprächsimpuls kopieren" })).toHaveLength(10);
});
