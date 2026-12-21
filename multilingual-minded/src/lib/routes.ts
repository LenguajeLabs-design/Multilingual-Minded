import { useEffect, useState } from "react";
export const PAGES = [
  "/",
  "/notice",
  "/strategies",
  "/plan-together",
  "/families",
  "/learn",
  "/about",
  "/evidence",
  "/library",
] as const;
export interface Route {
  page: string;
  strategy: string;
  situation: string;
  libraryView: string;
  resourceId: string;
  collectionId: string;
  review: boolean;
  research: string;
  sourceId: string;
  primerId: string;
}
export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, "") || "/";
  const [page, params] = path.split("?");
  const search = new URLSearchParams(params);
  const base = {
    strategy: "",
    situation: search.get("situation") || "",
    libraryView: "discover",
    resourceId: "",
    collectionId: "",
    review: search.get("review") === "1",
    research: search.get("research") || "",
    sourceId: search.get("source") || "",
    primerId: search.get("primer") || "",
  };
  const match = page.match(/^\/strategies\/([a-z0-9-]+)$/);
  if (match) return { ...base, page: "/strategies", strategy: match[1] };
  if (page === "/library" || page.startsWith("/library/")) {
    const watch = page.match(/^\/library\/watch\/([a-z0-9-]+)$/);
    const collection = page.match(/^\/library\/collections\/([a-z0-9-]+)$/);
    const view =
      page === "/library"
        ? "discover"
        : page === "/library/collections"
          ? "collections"
          : page === "/library/saved"
            ? "saved"
            : page === "/library/history"
              ? "history"
              : watch
                ? "watch"
                : collection
                  ? "collection"
                  : "missing";
    return {
      ...base,
      page: "/library",
      libraryView: view,
      resourceId: watch?.[1] || "",
      collectionId: collection?.[1] || "",
    };
  }
  return {
    ...base,
    page: PAGES.includes(page as (typeof PAGES)[number]) ? page : "/",
  };
}
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));
  useEffect(() => {
    const change = () => setRoute(parseRoute(window.location.hash));
    window.addEventListener("hashchange", change);
    window.addEventListener("popstate", change);
    return () => {
      window.removeEventListener("hashchange", change);
      window.removeEventListener("popstate", change);
    };
  }, []);
  function navigate(path: string, replace = false) {
    window.history[replace ? "replaceState" : "pushState"](
      null,
      "",
      `#${path}`,
    );
    setRoute(parseRoute(`#${path}`));
  }
  return { route, navigate };
}
