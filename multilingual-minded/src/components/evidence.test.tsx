// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { EvidenceChip } from "./Evidence";
afterEach(() => cleanup());
it("makes evidence explanations available on focus and dismissible with Escape", () => {
  render(<EvidenceChip label="Direct" />);
  const chip = screen.getByLabelText(/^Direct:/);
  fireEvent.focus(chip);
  expect(screen.getByRole("tooltip").textContent).toContain(
    "Does not mean “proven”",
  );
  fireEvent.keyDown(chip, { key: "Escape" });
  expect(screen.queryByRole("tooltip")).toBeNull();
});
