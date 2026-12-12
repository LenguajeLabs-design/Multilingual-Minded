import { Bookmark, ChevronRight, Copy, Printer } from "lucide-react";
import { ALL_STRATEGIES } from "../data/strategies";
import { STATUSES } from "../data/content";
import type { SavedState, Status } from "../data/types";
import { Button } from "./ui/button";
export type PlanView = "plan" | "saved";
export function PlanContent({
  state,
  view,
  setView,
  onOpen,
  onSave,
  onAdd,
  onStatus,
  onBrowse,
  copy,
  print,
}: {
  state: SavedState;
  view: PlanView;
  setView: (v: PlanView) => void;
  onOpen: (id: string) => void;
  onSave: (id: string) => void;
  onAdd: (id: string) => void;
  onStatus: (id: string, v: Status | "") => void;
  onBrowse: () => void;
  copy: () => void;
  print: () => void;
}) {
  const saved = ALL_STRATEGIES.filter((s) => state.fav.includes(s.id)),
    count = ALL_STRATEGIES.filter((s) => state.stat[s.id]).length;
  return (
    <div className="plan-content">
      <div className="plan-views" role="group" aria-label="Your ideas and plan">
        <button aria-pressed={view === "plan"} onClick={() => setView("plan")}>
          My plan <span>{count}</span>
        </button>
        <button
          aria-pressed={view === "saved"}
          onClick={() => setView("saved")}
        >
          Saved ideas <span>{saved.length}</span>
        </button>
      </div>
      <p className="small-note">
        Save ideas for later. Add one to your plan when you’re ready to try it.
      </p>
      <div className="action-row">
        <Button
          variant="outline"
          onClick={copy}
          disabled={view === "plan" ? !count : !saved.length}
        >
          <Copy size={17} />
          {view === "plan" ? "Copy my plan" : "Copy saved ideas"}
        </Button>
        <Button variant="outline" onClick={print} disabled={!count}>
          <Printer size={17} /> Print my plan
        </Button>
      </div>
      {view === "saved" ? (
        <div className="saved-ideas">
          {saved.length ? (
            saved.map((s) => (
              <article key={s.id} className="saved-idea">
                <h3>{s.title}</h3>
                <button className="text-link" onClick={() => onOpen(s.id)}>
                  Read strategy <ChevronRight size={16} />
                </button>
                <div className="action-row">
                  {state.stat[s.id] ? (
                    <button
                      className="text-link"
                      onClick={() => setView("plan")}
                    >
                      View plan
                    </button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => onAdd(s.id)}
                      aria-label={`Add to plan: ${s.title}`}
                    >
                      Add to plan
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onSave(s.id)}
                    aria-label={`Remove saved idea: ${s.title}`}
                  >
                    <Bookmark size={18} fill="currentColor" />
                  </Button>
                </div>
              </article>
            ))
          ) : (
            <div className="empty-state">
              <h3>No saved ideas yet</h3>
              <p>
                Choose Save idea on any strategy to keep it here. Saving an idea
                doesn’t add it to your plan.
              </p>
              <button className="text-link" onClick={onBrowse}>
                Browse strategies
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          {!count && (
            <div className="plan-start">
              <h3>Your plan starts with one strategy.</h3>
              <p>
                Choose Add to plan on a strategy to start in Want to try. You
                can change its status any time.
              </p>
              <button className="text-link" onClick={onBrowse}>
                Find your first strategy <ChevronRight size={16} />
              </button>
            </div>
          )}
          <div className="plan-board">
            {STATUSES.map((status) => (
              <section
                className={`plan-column plan-${status.id}`}
                key={status.id}
              >
                <h3>{status.label}</h3>
                {ALL_STRATEGIES.filter(
                  (s) => state.stat[s.id] === status.id,
                ).map((s) => (
                  <article className="plan-item" key={s.id}>
                    <button onClick={() => onOpen(s.id)}>
                      {s.title}
                      <ChevronRight size={16} />
                    </button>
                    <label className="sr-only" htmlFor={`plan-status-${s.id}`}>
                      Plan status: {s.title}
                    </label>
                    <select
                      id={`plan-status-${s.id}`}
                      value={status.id}
                      onChange={(e) =>
                        onStatus(s.id, e.target.value as Status | "")
                      }
                    >
                      <option value="">Remove from plan</option>
                      {STATUSES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                  </article>
                ))}
                {!ALL_STRATEGIES.some(
                  (s) => state.stat[s.id] === status.id,
                ) && <p className="small-note">No strategies here yet.</p>}
              </section>
            ))}
          </div>
        </>
      )}
      <p className="small-note storage-note">
        Your ideas, plan and reflections stay in this browser. They do not sync
        between devices and may be cleared with browser data.
      </p>
    </div>
  );
}
