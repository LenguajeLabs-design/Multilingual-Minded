// @vitest-environment jsdom
import { useState } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { StrategyDrawer } from "./StrategyDrawer";
import { STRATEGIES } from "../data/strategies";
beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => cleanup());
it("opens without touching the clipboard, traps keyboard focus and restores it after Escape", () => {
  const copy = vi.fn();
  function Fixture() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open strategy</button>
        {open && (
          <StrategyDrawer
            strategy={STRATEGIES[0]}
            saved={false}
            available
            onClose={() => setOpen(false)}
            onAdd={() => {}}
            onSave={() => {}}
            onStatus={() => {}}
            copy={copy}
          />
        )}
      </>
    );
  }
  render(<Fixture />);
  const opener = screen.getByRole("button", { name: "Open strategy" });
  opener.focus();
  fireEvent.click(opener);
  expect(screen.getByRole("dialog", { name: "Strategy" })).toBeTruthy();
  expect(copy).not.toHaveBeenCalled();
  const close = screen.getByRole("button", { name: "Close Strategy" }),
    last = screen.getByRole("button", { name: "Share · copy link" });
  expect(document.activeElement).toBe(close);
  fireEvent.keyDown(close, { key: "Tab", shiftKey: true });
  expect(document.activeElement).toBe(last);
  fireEvent.keyDown(last, { key: "Tab" });
  expect(document.activeElement).toBe(close);
  fireEvent.click(screen.getByRole("button", { name: "Copy Say this" }));
  expect(copy).toHaveBeenCalledWith(STRATEGIES[0].sayThis);
  fireEvent.keyDown(close, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(document.activeElement).toBe(opener);
});
it("every strategy has reviewable concrete content and a calibrated evidence label", () => {
  expect(STRATEGIES).toHaveLength(35);
  for (const s of STRATEGIES) {
    expect(s.twoMinute.length).toBeGreaterThan(30);
    expect(s.example.text.length).toBeGreaterThan(50);
    expect(s.sayThis).toBe(s.frame);
    expect(s.reviewStatus).toBe("draft");
    expect(s.evidence.length).toBeGreaterThan(0);
  }
});
