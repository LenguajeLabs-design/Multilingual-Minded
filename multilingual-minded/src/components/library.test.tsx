// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { LibraryResource } from "../data/library/types";
import candidates from "../data/library/candidates.json";
import { LIBRARY_STORAGE_KEY } from "../lib/library";
import { parseRoute } from "../lib/routes";
import Library from "./Library";
import App from "../App";

const { catalog } = vi.hoisted(() => ({
  catalog: { resources: [] as LibraryResource[] },
}));
vi.mock("../data/library/catalog", () => ({
  PUBLIC_RESOURCES: [],
  loadLibraryResources: async () => catalog.resources,
  resourcesForSource: () => [],
}));
let values: Map<string, string>;
let setItem: ReturnType<typeof vi.fn>;
const copy = vi.fn(async (_text: string) => {});
beforeEach(() => {
  values = new Map();
  setItem = vi.fn((key: string, value: string) => {
    values.set(key, value);
  });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem,
    removeItem: (key: string) => values.delete(key),
  });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  catalog.resources = [
    candidates[0],
    candidates.find((r) => r.id === "understood-adhd-executive")!,
    candidates.find((r) => r.id === "asan-start-here")!,
  ] as LibraryResource[];
  window.history.replaceState(null, "", "#/library");
  copy.mockClear();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("combines discovery controls and recovers from an empty result", async () => {
  render(<Library route={parseRoute("#/library")} copy={copy} />);
  await screen.findByRole("heading", { name: "All resources 3" });
  expect(setItem).not.toHaveBeenCalled();
  fireEvent.change(screen.getByRole("searchbox", { name: "Search library" }), {
    target: { value: "assets" },
  });
  expect(screen.getByRole("heading", { name: "Search results" })).toBeTruthy();
  expect(
    screen.getAllByRole("heading", { name: "Student Assets" }),
  ).toHaveLength(1);
  fireEvent.change(screen.getByLabelText("Topic"), {
    target: { value: "adhd" },
  });
  expect(
    screen.getByRole("heading", { name: "No matching resources" }),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("heading", { name: "All resources 3" })).toBeTruthy();
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).filters.query).toBe("");
});

it("persists bookmarks across remounts without changing existing teaching plans", async () => {
  values.set(
    "multilingual-minded.v1",
    '{"fav":["first-step"],"stat":{},"profs":[],"cur":""}',
  );
  const existing = values.get("multilingual-minded.v1");
  const first = render(<Library route={parseRoute("#/library")} copy={copy} />);
  const save = (
    await screen.findAllByRole("button", { name: "Save Student Assets" })
  )[0];
  fireEvent.click(save);
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).saved).toEqual([
    "wida-assets",
  ]);
  first.unmount();
  render(<Library route={parseRoute("#/library/saved")} copy={copy} />);
  await screen.findByRole("heading", { name: "Student Assets" });
  expect(
    screen
      .getByRole("button", { name: "Unsave Student Assets" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  fireEvent.click(
    screen.getByRole("button", { name: "Unsave Student Assets" }),
  );
  expect(
    screen.getByRole("heading", { name: "Keep something for later" }),
  ).toBeTruthy();
  expect(values.get("multilingual-minded.v1")).toBe(existing);
});

it("retains session changes after storage failure and retries the complete state", async () => {
  render(<Library route={parseRoute("#/library")} copy={copy} />);
  const save = (
    await screen.findAllByRole("button", { name: "Save Student Assets" })
  )[0];
  setItem.mockImplementation(() => {
    throw new Error("Quota exceeded");
  });
  fireEvent.click(save);
  expect(
    screen.getAllByRole("button", { name: "Unsave Student Assets" }).length,
  ).toBeGreaterThan(0);
  expect(screen.getByText(/Change kept for this session/)).toBeTruthy();
  setItem.mockImplementation((key: string, value: string) =>
    values.set(key, value),
  );
  fireEvent.click(screen.getByRole("button", { name: "Retry saving" }));
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).saved).toEqual([
    "wida-assets",
  ]);
});

it("tracks detail visits separately from completion, shares a route, and keeps external media unloaded", async () => {
  render(
    <Library route={parseRoute("#/library/watch/wida-assets")} copy={copy} />,
  );
  await screen.findByRole("heading", { name: "Student Assets" });
  await waitFor(() =>
    expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).viewed[0].id).toBe(
      "wida-assets",
    ),
  );
  expect(document.title).toBe("Student Assets · Multilingual Minded");
  expect(document.activeElement?.textContent).toBe("Student Assets");
  expect(document.querySelector("iframe")).toBeNull();
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).completed).toEqual([]);
  expect(
    screen.getByRole("link", { name: /Open video/ }).getAttribute("href"),
  ).toContain("player.vimeo.com/video/1109373301");
  expect(
    screen.getByRole("link", { name: /Open publisher transcript/ }),
  ).toBeTruthy();
  expect(
    screen.getByText("Not verified; check the original player"),
  ).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Mark complete" }));
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).completed).toEqual([
    "wida-assets",
  ]);
  fireEvent.click(screen.getByRole("button", { name: "Copy link" }));
  expect(copy.mock.calls[0][0]).toContain("#/library/watch/wida-assets");
});

it("clears viewed and completed history only after an explicit action, preserving bookmarks", async () => {
  values.set(
    LIBRARY_STORAGE_KEY,
    JSON.stringify({
      saved: ["wida-assets"],
      completed: ["wida-assets"],
      viewed: [{ id: "wida-assets", at: "2026-12-12T00:00:00Z" }],
    }),
  );
  render(<Library route={parseRoute("#/library/history")} copy={copy} />);
  await screen.findByRole("heading", { name: "Marked complete" });
  fireEvent.click(screen.getByRole("button", { name: "Clear history" }));
  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!).viewed).toHaveLength(1);
  fireEvent.click(screen.getByRole("button", { name: "Clear history" }));
  fireEvent.click(screen.getByRole("button", { name: "Yes, clear history" }));
  expect(JSON.parse(values.get(LIBRARY_STORAGE_KEY)!)).toMatchObject({
    saved: ["wida-assets"],
    viewed: [],
    completed: [],
  });
  expect(screen.getByRole("heading", { name: "A fresh start" })).toBeTruthy();
});

it("shows ordered available collection resources and handles unavailable deep links", async () => {
  const view = render(
    <Library
      route={parseRoute(
        "#/library/collections/multilingual-neurodivergent-child",
      )}
      copy={copy}
    />,
  );
  await screen.findByRole("heading", { name: "Student Assets" });
  const sequence = screen.getByRole("list", {
    name: "Recommended resource sequence",
  });
  expect(sequence).toBeTruthy();
  const titles = [...document.querySelectorAll(".collection-sequence h3")].map(
    (h) => h.textContent,
  );
  expect(titles).toEqual([
    "Start Here: a guide for parents of autistic kids",
    "Student Assets",
  ]);
  view.rerender(
    <Library
      route={parseRoute("#/library/watch/does-not-exist")}
      copy={copy}
    />,
  );
  expect(
    screen.getByRole("heading", { name: "Resource not available" }),
  ).toBeTruthy();
});

it("offers Library on desktop and through About and the footer while keeping five phone tabs", async () => {
  render(<App />);
  await screen.findByRole("heading", { name: "All resources 3" });
  expect(
    within(screen.getByRole("navigation", { name: "Main navigation" }))
      .getByRole("link", { name: "Library" })
      .getAttribute("aria-current"),
  ).toBe("page");
  const phone = within(screen.getByRole("navigation", { name: "Main navigation on phones" }));
  expect(phone.getAllByRole("link")).toHaveLength(5);
  expect(phone.queryByRole("link", { name: "Library" })).toBeNull();
  const footer = within(screen.getByRole("link", { name: "About" }).closest("footer")!);
  expect(footer.getByRole("link", { name: "Library" }).getAttribute("href"))
    .toBe("#/library");
  fireEvent.click(screen.getByRole("link", { name: "Saved" }));
  // Native anchors dispatch hashchange in jsdom, just as in a browser.
  await screen.findByRole("heading", { name: "Your saved resources" });
  fireEvent.click(footer.getByRole("link", { name: "About" }));
  fireEvent.click(screen.getByRole("link", { name: "Explore the Library" }));
  await screen.findByRole("heading", { name: "All resources 3" });
  fireEvent.click(screen.getAllByRole("link", { name: "Strategies" })[0]);
  expect(screen.getByRole("heading", { name: "Find a strategy" })).toBeTruthy();
});

it("supports browsing and session saves when browser storage cannot be read or written", async () => {
  vi.stubGlobal("localStorage", {
    getItem: () => {
      throw new Error("Unavailable");
    },
    setItem: () => {
      throw new Error("Unavailable");
    },
  });
  render(<Library route={parseRoute("#/library")} copy={copy} />);
  const save = (
    await screen.findAllByRole("button", { name: "Save Student Assets" })
  )[0];
  fireEvent.click(save);
  expect(
    screen.getAllByRole("button", { name: "Unsave Student Assets" }).length,
  ).toBeGreaterThan(0);
  expect(screen.getByRole("button", { name: "Retry saving" })).toBeTruthy();
});

it("loads a permitted player only after a click and removes it when unloaded", async () => {
  catalog.resources = [
    {
      ...catalog.resources[0],
      embedUrl: "https://player.vimeo.com/video/123",
      verification: {
        ...catalog.resources[0].verification,
        embedPermission: "publisher-authorized",
      },
    },
  ];
  render(
    <Library route={parseRoute("#/library/watch/wida-assets")} copy={copy} />,
  );
  const load = await screen.findByRole("button", { name: "Load video here" });
  expect(document.querySelector("iframe")).toBeNull();
  fireEvent.click(load);
  expect(document.querySelector("iframe")?.getAttribute("src")).toBe(
    "https://player.vimeo.com/video/123",
  );
  expect(document.querySelector("iframe")?.getAttribute("allow")).not.toContain(
    "autoplay",
  );
  fireEvent.click(screen.getByRole("button", { name: "Unload video" }));
  expect(document.querySelector("iframe")).toBeNull();
});
