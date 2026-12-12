import { useRef, useState } from "react";
import { SITUATIONS } from "../data/situations";
export interface Meeting {
  id: string;
  initials: string;
  strengths: string;
  goal: string;
  situations: string[];
  access: string;
  accessWho: string;
  language: string;
  languageWho: string;
  observe: string;
  learner: string;
  family: string;
  reviewDate: string;
  participation: string;
  comfort: string;
  attainment: string;
  review: string;
}
export const MEETINGS_KEY = "mm.meetings.v1",
  DRAFT_KEY = "mm.meeting-draft.v1";
export const emptyMeeting = (): Meeting => ({
  id: "",
  initials: "",
  strengths: "",
  goal: "",
  situations: [],
  access: "",
  accessWho: "",
  language: "",
  languageWho: "",
  observe: "",
  learner: "",
  family: "",
  reviewDate: "",
  participation: "",
  comfort: "",
  attainment: "",
  review: "",
});
function clean(value: unknown): Meeting {
  const base = emptyMeeting();
  if (!value || typeof value !== "object") return base;
  const raw = value as Record<string, unknown>;
  for (const key of Object.keys(base) as (keyof Meeting)[]) {
    if (key === "situations")
      base.situations = Array.isArray(raw.situations)
        ? raw.situations.filter(
            (s): s is string =>
              typeof s === "string" && SITUATIONS.some((v) => v.id === s),
          )
        : [];
    else if (typeof raw[key] === "string") base[key] = raw[key] as string;
  }
  base.initials = base.initials
    .replace(/[^a-z]/gi, "")
    .slice(0, 3)
    .toUpperCase();
  return base;
}
function read() {
  let available = true;
  let saved: unknown = [];
  let draft: unknown = null;
  try {
    saved = JSON.parse(localStorage.getItem(MEETINGS_KEY) || "[]");
  } catch {
    available = false;
  }
  try {
    draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
  } catch {
    available = false;
  }
  return {
    meetings: Array.isArray(saved) ? saved.map(clean).filter((m) => m.id) : [],
    draft: clean(draft),
    available,
  };
}
function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
export function useMeetings() {
  const [snapshot, setSnapshot] = useState(read);
  const current = useRef(snapshot);
  function patch(changes: Partial<Meeting>) {
    const draft = clean({ ...current.current.draft, ...changes });
    const available = write(DRAFT_KEY, draft);
    const next = { ...current.current, draft, available };
    current.current = next;
    setSnapshot(next);
  }
  function save() {
    const draft = {
      ...current.current.draft,
      id: current.current.draft.id || crypto.randomUUID(),
    };
    const meetings = [
      draft,
      ...current.current.meetings.filter((m) => m.id !== draft.id),
    ];
    const meetingSaved = write(MEETINGS_KEY, meetings);
    const draftSaved = write(DRAFT_KEY, draft);
    const available = meetingSaved && draftSaved;
    const next = { meetings, draft, available };
    current.current = next;
    setSnapshot(next);
    return available;
  }
  function load(meeting: Meeting) {
    patch(meeting);
  }
  function start() {
    patch(emptyMeeting());
  }
  function retry() {
    const meetingsSaved = write(MEETINGS_KEY, current.current.meetings);
    const draftSaved = write(DRAFT_KEY, current.current.draft);
    const next = { ...current.current, available: meetingsSaved && draftSaved };
    current.current = next;
    setSnapshot(next);
    return next.available;
  }
  return { ...snapshot, patch, save, load, start, retry };
}
export function meetingText(m: Meeting) {
  return [
    "Multilingual Minded — shared plan",
    `Learner initials: ${m.initials || "Not specified"}`,
    `Strengths: ${m.strengths || "Not added"}`,
    `Shared learning goal: ${m.goal || "Not added"}`,
    `What we’re noticing: ${m.situations.map((id) => SITUATIONS.find((s) => s.id === id)?.title).join("; ") || "Not selected"}`,
    `One access change: ${m.access || "Not agreed"}`,
    `Who checks it (learning support): ${m.accessWho || "Not agreed"}`,
    `One language support: ${m.language || "Not agreed"}`,
    `Who models it (EAL): ${m.languageWho || "Not agreed"}`,
    `Classroom teacher will observe: ${m.observe || "Not added"}`,
    `Learner said: ${m.learner || "Not added or declined"}`,
    `Family said: ${m.family || "Not added or declined"}`,
    `Review date: ${m.reviewDate || "Not agreed"}`,
    `Participation: ${m.participation || "Not noted"}`,
    `Comfort: ${m.comfort || "Not noted"}`,
    `Attainment: ${m.attainment || "Not noted"}`,
    `At review: ${m.review || "Who did it help? Under what conditions? What did the learner say? Was the learning goal still visible?"}`,
    "A teaching aid, not a diagnosis. Initials only. No names or sensitive details.",
  ].join("\n\n");
}
