// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { NoticeHome } from "./NoticeHome";
import { LensProvider } from "./Lens";
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
it("focuses search with slash and selects grouped results using the keyboard", () => {
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {} });
  const open = vi.fn();
  render(
    <LensProvider>
      <NoticeHome onStrategy={open} />
    </LensProvider>,
  );
  fireEvent.keyDown(document.body, { key: "/" });
  const input = screen.getByRole("combobox", {
    name: "Search situations and strategies",
  });
  expect(document.activeElement).toBe(input);
  fireEvent.change(input, { target: { value: "writing" } });
  expect(screen.getByRole("group", { name: "Situations" })).toBeTruthy();
  expect(screen.getByRole("group", { name: "Strategies" })).toBeTruthy();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(
    screen.getByRole("heading", { name: "A blank page feels too much" }),
  ).toBeTruthy();
  expect(open).not.toHaveBeenCalled();
  fireEvent.click(
    screen.getByRole("button", { name: /Sort ideas before writing/ }),
  );
  expect(open).toHaveBeenCalledWith("organize-ideas");
});
