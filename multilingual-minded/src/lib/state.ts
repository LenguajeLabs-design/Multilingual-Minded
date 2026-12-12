import type { Profile, SavedState, Status, Strategy } from "../data/types";
import { QUESTIONS } from "../data/content";
export const STORAGE_KEY = "multilingual-minded.v1";
/** Plain-language labels for where a team is with each look-for. */
export const ANSWER_LABEL = {
  yes: "Discussed",
  no: "Not yet",
  unsure: "Find out more",
} as const;
export const emptyState = (): SavedState => ({
  fav: [],
  stat: {},
  profs: [{ id: "reflection-1", initials: "", answers: {}, notes: "" }],
  cur: "reflection-1",
});
const statuses = new Set(["want", "trying", "worked", "rethink"]);
export function sanitizeState(value: unknown): SavedState {
  const base = emptyState();
  if (!value || typeof value !== "object") return base;
  const data = value as Record<string, unknown>;
  base.fav = Array.isArray(data.fav)
    ? [...new Set(data.fav.filter((x): x is string => typeof x === "string"))]
    : [];
  if (data.stat && typeof data.stat === "object")
    base.stat = Object.fromEntries(
      Object.entries(data.stat).filter(
        (entry): entry is [string, Status] =>
          typeof entry[1] === "string" && statuses.has(entry[1]),
      ),
    );
  if (Array.isArray(data.profs)) {
    const profiles: Profile[] = [];
    for (const raw of data.profs) {
      if (
        !raw ||
        typeof raw !== "object" ||
        typeof raw.id !== "string" ||
        profiles.some((p) => p.id === raw.id)
      )
        continue;
      const lookNotes =
        raw.lookNotes && typeof raw.lookNotes === "object"
          ? Object.fromEntries(
              Object.entries(raw.lookNotes as Record<string, unknown>).filter(
                (entry): entry is [string, string] =>
                  QUESTIONS.some((q) => q.id === entry[0]) &&
                  typeof entry[1] === "string" &&
                  entry[1].trim() !== "",
              ),
            )
          : {};
      profiles.push({
        ...(Object.keys(lookNotes).length ? { lookNotes } : {}),
        id: raw.id,
        initials:
          typeof raw.initials === "string"
            ? raw.initials
                .replace(/[^a-z]/gi, "")
                .slice(0, 3)
                .toUpperCase()
            : "",
        notes: typeof raw.notes === "string" ? raw.notes : "",
        answers:
          raw.answers && typeof raw.answers === "object"
            ? (Object.fromEntries(
                Object.entries(raw.answers).filter(
                  ([key, val]) =>
                    QUESTIONS.some((q) => q.id === key) &&
                    ["yes", "no", "unsure"].includes(String(val)),
                ),
              ) as Profile["answers"])
            : {},
      });
    }
    if (profiles.length) base.profs = profiles;
  }
  base.cur =
    typeof data.cur === "string" && base.profs.some((p) => p.id === data.cur)
      ? data.cur
      : base.profs[0].id;
  return base;
}
export function readState(): { state: SavedState; available: boolean } {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return {
      state: raw ? sanitizeState(JSON.parse(raw)) : emptyState(),
      available: true,
    };
  } catch {
    return { state: emptyState(), available: false };
  }
}
export function writeState(state: SavedState): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}
export function filterStrategies(
  strategies: Strategy[],
  query: string,
  need: string,
  moment: string,
  savedOnly: boolean,
  favs: string[],
) {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return strategies.filter(
    (s) =>
      (!need || s.needs.includes(need as Strategy["needs"][number])) &&
      (!moment || s.moment === moment) &&
      (!savedOnly || favs.includes(s.id)) &&
      words.every((word) =>
        [
          s.title,
          s.description,
          ...s.steps,
          s.frame,
          s.eal,
          s.support,
          s.observe,
        ]
          .join(" ")
          .toLocaleLowerCase()
          .includes(word),
      ),
  );
}
export function reflectionText(profile: Profile): string {
  return [
    "Multilingual Minded — shared reflection",
    profile.initials
      ? `Learner initials: ${profile.initials}`
      : "Learner: not specified",
    "This is a planning conversation, not an assessment or diagnostic result.",
    "",
    ...QUESTIONS.map((q) => {
      const status = profile.answers[q.id];
      const note = profile.lookNotes?.[q.id]?.trim();
      return [
        q.text,
        q.detail,
        status ? ANSWER_LABEL[status] : "Not answered",
        note ? `Note: ${note}` : "",
      ]
        .filter(Boolean)
        .join("\n");
    }),
    "",
    `Notes and shared next step:\n${profile.notes || "No notes added."}`,
  ].join("\n");
}

/** Fields a reflection can pre-fill in a planning meeting draft. */
export function reflectionToMeeting(profile: Profile): {
  initials: string;
  strengths: string;
  family: string;
  observe: string;
} {
  const note = (id: string) => profile.lookNotes?.[id]?.trim() || "";
  const findOut = QUESTIONS.filter((q) => profile.answers[q.id] === "unsure").map(
    (q) => `Find out more: ${q.text}${note(q.id) ? ` (${note(q.id)})` : ""}`,
  );
  const noted = QUESTIONS.filter(
    (q) =>
      !["strengths", "family"].includes(q.id) &&
      profile.answers[q.id] !== "unsure" &&
      note(q.id),
  ).map((q) => `${q.text} ${note(q.id)}`);
  const observe = [
    ...findOut,
    ...noted,
    profile.notes.trim() ? `Agreed next step: ${profile.notes.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return {
    initials: profile.initials,
    strengths: note("strengths"),
    family: note("family"),
    observe,
  };
}
