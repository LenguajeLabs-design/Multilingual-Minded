// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LensBlocks, LensProvider, LensSwitch } from "./Lens";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("persists an explicit lens choice without changing existing saved work", () => {
  const data: Record<string, string> = { "multilingual-minded.v1": "original" };
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  });
  const mount = () =>
    render(
      <LensProvider>
        <LensSwitch />
        <LensBlocks eal="Language example" learning="Access example" />
      </LensProvider>,
    );
  const app = mount();
  fireEvent.click(screen.getByRole("button", { name: "EAL lens" }));
  expect(data["mm.lens"]).toBe("eal");
  expect(data["multilingual-minded.v1"]).toBe("original");
  expect(screen.queryByText("Access example")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Show learning lens" }));
  expect(screen.getByText("Access example")).toBeTruthy();
  app.unmount();
  mount();
  expect(
    screen
      .getByRole("button", { name: "EAL lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  fireEvent.keyDown(screen.getByRole("button", { name: "EAL lens" }), {
    key: "ArrowRight",
  });
  expect(data["mm.lens"]).toBe("both");
});
it("keeps a chosen lens usable when storage is blocked", () => {
  vi.stubGlobal("localStorage", {
    getItem: () => {
      throw Error("blocked");
    },
    setItem: () => {
      throw Error("blocked");
    },
  });
  render(
    <LensProvider>
      <LensSwitch />
    </LensProvider>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Learning lens" }));
  expect(
    screen
      .getByRole("button", { name: "Learning lens" })
      .getAttribute("aria-pressed"),
  ).toBe("true");
  expect(screen.getByRole("status").textContent).toContain("session only");
});
