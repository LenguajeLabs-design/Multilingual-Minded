import published from "./published.json";
import { validResources } from "./validation";
import type { LibraryResource } from "./types";

export const PUBLIC_RESOURCES = validResources(published);
export const resourcesForSource = (
  sourceId: string,
  resources: LibraryResource[] = PUBLIC_RESOURCES,
) => resources.filter((r) => r.relatedResearchIds.includes(sourceId as never));

export async function loadLibraryResources(
  review: boolean,
): Promise<LibraryResource[]> {
  // Vite removes this branch AND the candidate import from production output.
  if (import.meta.env.DEV && review) {
    const candidates = await import("./candidates.json");
    return [
      ...PUBLIC_RESOURCES,
      ...validResources(candidates.default, false).filter(
        (r) => r.editorialStatus === "pending-review",
      ),
    ];
  }
  return PUBLIC_RESOURCES;
}
