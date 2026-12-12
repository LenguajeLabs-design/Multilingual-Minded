import { useRef, useState } from "react";
import type { SavedState } from "../data/types";
import { readState, writeState } from "./state";

/** Persist in the event handler, before reporting success, never inside a React updater. */
export function useSavedState() {
  const [snapshot, setSnapshot] = useState(readState);
  const latest = useRef(snapshot);

  function update(updater: (state: SavedState) => SavedState) {
    const state = updater(latest.current.state);
    const available = writeState(state);
    const next = { state, available };
    latest.current = next;
    setSnapshot(next);
    return next;
  }

  return {
    state: snapshot.state,
    storageAvailable: snapshot.available,
    update,
  };
}
