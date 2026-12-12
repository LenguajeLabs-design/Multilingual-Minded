// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { Meetings } from "./Meetings";
import { useMeetings, MEETINGS_KEY, DRAFT_KEY } from "../lib/meetings";
let data: Record<string, string>;
beforeEach(() => {
  data = {};
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data[k] ?? null,
    setItem: (k: string, v: string) => {
      data[k] = v;
    },
  });
  HTMLDialogElement.prototype.showModal = function () {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function () {
    this.removeAttribute("open");
  };
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
function Fixture() {
  return <Meetings model={useMeetings()} copy={() => {}} print={() => {}} />;
}
it("keeps steps editable, produces separate perspectives and saves a meeting without changing old data", () => {
  data["multilingual-minded.v1"] = "original";
  render(<Fixture />);
  fireEvent.click(
    screen.getByRole("button", { name: "Start a planning meeting" }),
  );
  fireEvent.change(screen.getByLabelText("Learner initials (optional)"), {
    target: { value: "a12b" },
  });
  fireEvent.change(screen.getByLabelText("Strengths and interests"), {
    target: { value: "Explains with models" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.change(screen.getByLabelText("Shared learning goal"), {
    target: { value: "Explain a cause" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Back" }));
  expect(
    (screen.getByLabelText("Strengths and interests") as HTMLTextAreaElement)
      .value,
  ).toBe("Explains with models");
  for (let i = 0; i < 7; i++)
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
  fireEvent.click(screen.getByRole("button", { name: "Finish meeting" }));
  expect(
    screen.getByText(/Shared learning goal: Explain a cause/),
  ).toBeTruthy();
  expect(screen.getByText(/Participation: Not noted/)).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Save to this browser" }));
  const saved = JSON.parse(data[MEETINGS_KEY]);
  expect(saved[0].initials).toBe("AB");
  expect(saved[0].goal).toBe("Explain a cause");
  expect(data["multilingual-minded.v1"]).toBe("original");
  expect(JSON.parse(data[DRAFT_KEY]).goal).toBe("Explain a cause");
});
it("preserves valid saved meetings when only the draft is corrupt", () => {
  data[MEETINGS_KEY] = JSON.stringify([
    { id: "saved-1", initials: "AB", goal: "Keep this goal" },
  ]);
  data[DRAFT_KEY] = "{bad";
  render(<Fixture />);
  expect(screen.getByText("Keep this goal")).toBeTruthy();
  expect(
    screen.getByRole("button", { name: "Retry saving meetings" }),
  ).toBeTruthy();
});
