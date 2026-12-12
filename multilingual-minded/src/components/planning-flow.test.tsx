// @vitest-environment jsdom
import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import App from "../App";
import { emptyState, STORAGE_KEY } from "../lib/state";

let stored: string | null;
let write: ReturnType<typeof vi.fn>;
const strategyTitle = "Make the first step visible";
const firstCard = () =>
  document.querySelector("#strategy-first-step") as HTMLElement;
const toast = () => document.querySelector(".toast") as HTMLElement;
const mount = () =>
  render(
    <StrictMode>
      <App />
    </StrictMode>,
  );

beforeEach(() => {
  window.history.replaceState(null, "", "#/strategies");
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  stored = null;
  write = vi.fn((_key: string, value: string) => {
    stored = value;
  });
  vi.stubGlobal("localStorage", { getItem: () => stored, setItem: write });
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("saving ideas and making a teaching plan", () => {
  it("does not write or overwrite browser data just by opening the app", () => {
    const prior = emptyState();
    prior.fav = ["first-step"];
    prior.stat["first-step"] = "worked";
    prior.profs[0].notes = "Keep the original reflection.";
    stored = JSON.stringify(prior);
    mount();
    expect(write).not.toHaveBeenCalled();
    expect(
      within(firstCard())
        .getByRole("button", { name: /^Saved idea:/ })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(
      (
        within(firstCard()).getByRole("combobox", {
          name: /Plan status/,
        }) as HTMLSelectElement
      ).value,
    ).toBe("worked");
    expect(JSON.parse(stored!).profs[0].notes).toBe(prior.profs[0].notes);
  });

  it("saves an idea separately, adds it from Saved ideas, and opens the plan", () => {
    mount();
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Save idea: ${strategyTitle}`,
      }),
    );
    expect(
      within(toast()).getByText("Idea saved on this device."),
    ).toBeTruthy();
    expect(JSON.parse(stored!).fav).toEqual(["first-step"]);
    expect(JSON.parse(stored!).stat).toEqual({});

    fireEvent.click(
      within(toast()).getByRole("button", { name: "View saved ideas" }),
    );
    const ideas = document.querySelector(".saved-ideas") as HTMLElement;
    expect(
      within(ideas).getByRole("heading", { name: strategyTitle }),
    ).toBeTruthy();
    fireEvent.click(
      within(ideas).getByRole("button", {
        name: `Add to plan: ${strategyTitle}`,
      }),
    );
    expect(
      within(toast()).getByText("Added to Want to try. Saved on this device."),
    ).toBeTruthy();
    fireEvent.click(within(toast()).getByRole("button", { name: "View plan" }));
    expect(document.querySelector(".saved-ideas")).toBeNull();
    expect(
      within(document.querySelector(".plan-want") as HTMLElement).getByRole(
        "button",
        { name: strategyTitle },
      ),
    ).toBeTruthy();
    expect(JSON.parse(stored!).stat).toEqual({ "first-step": "want" });
    expect(write).toHaveBeenLastCalledWith(STORAGE_KEY, expect.any(String));
  });

  it("lets teachers add directly, change status, and remove a plan item without removing a saved idea", () => {
    mount();
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Save idea: ${strategyTitle}`,
      }),
    );
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Add to plan: ${strategyTitle}`,
      }),
    );
    expect(
      (
        within(firstCard()).getByRole("combobox", {
          name: /Plan status/,
        }) as HTMLSelectElement
      ).value,
    ).toBe("want");
    fireEvent.change(
      within(firstCard()).getByRole("combobox", { name: /Plan status/ }),
      { target: { value: "worked" } },
    );
    expect(JSON.parse(stored!).stat["first-step"]).toBe("worked");
    expect(
      within(firstCard()).queryByRole("button", { name: /^Add to plan:/ }),
    ).toBeNull();
    fireEvent.change(
      within(firstCard()).getByRole("combobox", { name: /Plan status/ }),
      { target: { value: "" } },
    );
    expect(JSON.parse(stored!).stat).toEqual({});
    expect(JSON.parse(stored!).fav).toEqual(["first-step"]);
    expect(
      within(firstCard()).getByRole("button", { name: /^Add to plan:/ }),
    ).toBeTruthy();
  });

  it("restores both collections and the chosen plan status after reopening", () => {
    const app = mount();
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Save idea: ${strategyTitle}`,
      }),
    );
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Add to plan: ${strategyTitle}`,
      }),
    );
    fireEvent.change(
      within(firstCard()).getByRole("combobox", { name: /Plan status/ }),
      { target: { value: "trying" } },
    );
    app.unmount();
    mount();
    expect(
      within(firstCard())
        .getByRole("button", { name: /^Saved idea:/ })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    expect(
      (
        within(firstCard()).getByRole("combobox", {
          name: /Plan status/,
        }) as HTMLSelectElement
      ).value,
    ).toBe("trying");
  });

  it("reports session-only changes when writes fail and retries the complete current state", () => {
    write.mockImplementation(() => {
      throw new Error("Storage blocked");
    });
    mount();
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Save idea: ${strategyTitle}`,
      }),
    );
    expect(
      within(toast()).getByText(
        "Idea kept for this session. Couldn’t save on this device.",
      ),
    ).toBeTruthy();
    expect(
      within(firstCard()).getByRole("button", { name: /^Kept for now:/ }),
    ).toBeTruthy();
    fireEvent.click(
      within(firstCard()).getByRole("button", {
        name: `Add to plan: ${strategyTitle}`,
      }),
    );
    expect(
      within(toast()).getByText(
        "Added to Want to try for this session. Couldn’t save on this device.",
      ),
    ).toBeTruthy();
    fireEvent.click(screen.getAllByRole("link", { name: "Plan together" })[0]);
    fireEvent.change(
      screen.getByRole("textbox", { name: "Notes & agreed next step" }),
      { target: { value: "Review the visual cue together." } },
    );
    expect(stored).toBeNull();

    write.mockImplementation((_key: string, value: string) => {
      stored = value;
    });
    fireEvent.click(screen.getAllByRole("button", { name: "Retry saving" })[0]);
    expect(
      within(toast()).getByText(
        "Your ideas, plan, and reflections are saved on this device.",
      ),
    ).toBeTruthy();
    const restored = JSON.parse(stored!);
    expect(restored.fav).toEqual(["first-step"]);
    expect(restored.stat).toEqual({ "first-step": "want" });
    expect(restored.profs[0].notes).toBe("Review the visual cue together.");
    expect(screen.queryByRole("button", { name: "Retry saving" })).toBeNull();
    fireEvent.click(screen.getAllByRole("link", { name: "Strategies" })[0]);
    expect(
      within(firstCard()).getByRole("button", { name: /^Saved idea:/ }),
    ).toBeTruthy();
  });

  it("explains empty collections and offers an immediate route to a strategy", () => {
    mount();
    fireEvent.click(screen.getByRole("button", { name: "Plan 0" }));
    expect(
      screen.getByRole("button", { name: "Find your first strategy" }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Saved ideas 0" }));
    expect(
      screen.getByRole("heading", { name: "No saved ideas yet" }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Browse strategies" }));
    expect(window.location.hash).toBe("#/strategies");
  });
});
