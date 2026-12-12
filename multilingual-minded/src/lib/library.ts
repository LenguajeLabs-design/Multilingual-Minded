import { useCallback, useEffect, useRef, useState } from "react";
import {
  AUDIENCES,
  RELEVANCE,
  RESOURCE_TYPES,
  TOPICS,
} from "../data/library/taxonomy";
import type { LibraryResource } from "../data/library/types";

export const LIBRARY_STORAGE_KEY = "mm.library.v1";
export interface LibraryFilters {
  query: string;
  topic: string;
  audience: string;
  type: string;
  language: string;
  duration: string;
  relevance: string;
}
export const EMPTY_FILTERS: LibraryFilters = {
  query: "",
  topic: "",
  audience: "",
  type: "",
  language: "",
  duration: "",
  relevance: "",
};
export interface LibraryState {
  saved: string[];
  viewed: { id: string; at: string }[];
  completed: string[];
  filters: LibraryFilters;
}
const cleanIds = (value: unknown): string[] =>
  Array.isArray(value)
    ? [
        ...new Set(
          value.filter(
            (id): id is string =>
              typeof id === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id),
          ),
        ),
      ].slice(0, 250)
    : [];
const blank = (): LibraryState => ({
  saved: [],
  viewed: [],
  completed: [],
  filters: { ...EMPTY_FILTERS },
});
export function parseLibraryState(raw: string | null): LibraryState {
  if (!raw) return blank();
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data))
      return blank();
    const f = data.filters ?? {},
      filters = { ...EMPTY_FILTERS };
    filters.query = typeof f.query === "string" ? f.query.slice(0, 250) : "";
    filters.topic = TOPICS.some((t) => t.id === f.topic) ? f.topic : "";
    filters.audience = AUDIENCES.some((a) => a.id === f.audience)
      ? f.audience
      : "";
    filters.type = Object.hasOwn(RESOURCE_TYPES, f.type ?? "") ? f.type : "";
    filters.relevance = Object.hasOwn(RELEVANCE, f.relevance ?? "")
      ? f.relevance
      : "";
    filters.language =
      typeof f.language === "string" &&
      f.language.length <= 80 &&
      !/[\u0000-\u001f]/.test(f.language)
        ? f.language
        : "";
    filters.duration = ["short", "medium", "long", "unknown"].includes(
      f.duration,
    )
      ? f.duration
      : "";
    const viewed = Array.isArray(data.viewed)
      ? data.viewed.filter(
          (v: unknown): v is { id: string; at: string } =>
            !!v &&
            typeof v === "object" &&
            "id" in v &&
            cleanIds([v.id]).length === 1 &&
            "at" in v &&
            typeof v.at === "string" &&
            !Number.isNaN(Date.parse(v.at)),
        )
      : [];
    const seen = new Set<string>();
    return {
      saved: cleanIds(data.saved),
      completed: cleanIds(data.completed),
      viewed: viewed
        .filter((v: { id: string }) => {
          if (seen.has(v.id)) return false;
          seen.add(v.id);
          return true;
        })
        .slice(0, 100),
      filters,
    };
  } catch {
    return blank();
  }
}
function read() {
  try {
    return {
      state: parseLibraryState(
        window.localStorage.getItem(LIBRARY_STORAGE_KEY),
      ),
      available: true,
    };
  } catch {
    return { state: blank(), available: false };
  }
}
export function useLibraryState() {
  const [initial] = useState(read);
  const [state, setState] = useState(initial.state),
    [available, setAvailable] = useState(initial.available);
  const current = useRef(state);
  const update = useCallback((change: (s: LibraryState) => LibraryState) => {
    const next = change(current.current);
    current.current = next;
    setState(next);
    try {
      window.localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(next));
      setAvailable(true);
      return true;
    } catch {
      setAvailable(false);
      return false;
    }
  }, []);
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === LIBRARY_STORAGE_KEY || event.key === null) {
        const next = read();
        current.current = next.state;
        setState(next.state);
        setAvailable(next.available);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  return { state, available, update };
}
export function filterResources(
  resources: LibraryResource[],
  filters: LibraryFilters,
  research = "",
) {
  const terms = filters.query
    .trim()
    .toLocaleLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  return resources.filter((r) => {
    const haystack = [
      r.title,
      r.creator,
      r.publisher,
      r.description,
      r.whyItMatters,
      ...r.topics.map((id) => TOPICS.find((t) => t.id === id)?.label),
      ...r.audiences.map((id) => AUDIENCES.find((a) => a.id === id)?.label),
    ]
      .join(" ")
      .toLocaleLowerCase();
    return (
      terms.every((term) => haystack.includes(term)) &&
      (!filters.topic || r.topics.includes(filters.topic)) &&
      (!filters.audience || r.audiences.includes(filters.audience)) &&
      (!filters.type || r.resourceType === filters.type) &&
      (!filters.language || r.language === filters.language) &&
      (!filters.relevance || r.relevance === filters.relevance) &&
      (!research || r.relatedResearchIds.some((id) => id === research)) &&
      (!filters.duration ||
        (filters.duration === "unknown"
          ? r.durationSeconds === null
          : r.durationSeconds !== null &&
            (filters.duration === "short"
              ? r.durationSeconds < 600
              : filters.duration === "medium"
                ? r.durationSeconds >= 600 && r.durationSeconds <= 1800
                : r.durationSeconds > 1800)))
    );
  });
}
export function durationLabel(seconds: number | null) {
  if (seconds === null) return "Duration unverified";
  const minutes = Math.floor(seconds / 60),
    remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
}
export function libraryUrl(path = "", review = false) {
  return `#/library${path}${review ? "?review=1" : ""}`;
}
export function shareLibraryUrl(path = "") {
  return `${window.location.origin}${window.location.pathname}#/library${path}`;
}
