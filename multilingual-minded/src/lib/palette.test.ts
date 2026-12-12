import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const css = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const colors = Object.fromEntries(
  [...tokens.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/gi)].map((m) => [
    m[1],
    m[2],
  ]),
);

function luminance(hex: string) {
  const channels = hex
    .slice(1)
    .match(/../g)!
    .map((channel) => {
      const value = parseInt(channel, 16) / 255;
      return value <= 0.04045
        ? value / 12.92
        : ((value + 0.055) / 1.055) ** 2.4;
    });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

function contrast(first: string, second: string) {
  const [low, high] = [luminance(first), luminance(second)].sort(
    (a, b) => a - b,
  );
  return (high + 0.05) / (low + 0.05);
}

describe("tool palette contrast", () => {
  const textPairs = [
    ["ink", "page"],
    ["ink", "section"],
    ["muted", "page"],
    ["muted", "section"],
    ["eal-text", "eal-tint"],
    ["learning-text", "learning-tint"],
    ["eal-text", "page"],
    ["learning-text", "page"],
    ["page", "both"],
    ["ink", "eal-tint"],
    ["ink", "learning-tint"],
    ["page", "eal"],
    ["page", "learning-text"],
    ["ink", "canvas"],
    ["muted", "canvas"],
    ["eal-text", "canvas"],
  ];
  it.each(textPairs)(
    "%s text on %s meets AA for normal text",
    (foreground, background) => {
      expect(
        contrast(colors[foreground], colors[background]),
      ).toBeGreaterThanOrEqual(4.5);
    },
  );
  it.each(["page", "section"])(
    "interactive boundaries on %s meet 3:1",
    (background) => {
      expect(
        contrast(colors["control-line"], colors[background]),
      ).toBeGreaterThanOrEqual(3);
    },
  );
  it("disables the introductory motion for reduced-motion preferences", () => {
    expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)/);
    expect(css).toContain("animation: none !important");
  });
});
