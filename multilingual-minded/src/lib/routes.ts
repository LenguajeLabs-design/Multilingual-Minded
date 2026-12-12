import { useEffect, useState } from "react";
export const PAGES = [
  "/",
  "/strategies",
  "/plan-together",
  "/families",
  "/learn",
  "/about",
  "/evidence",
] as const;
export function parseRoute(hash: string) {
  const path = hash.replace(/^#/, "") || "/";
  const match = path.match(/^\/strategies\/([a-z0-9-]+)$/);
  if (match) return { page: "/strategies", strategy: match[1] };
  const [page, params] = path.split("?");
  return {
    page: PAGES.includes(page as (typeof PAGES)[number]) ? page : "/",
    strategy: "",
    situation: new URLSearchParams(params).get("situation") || "",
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
