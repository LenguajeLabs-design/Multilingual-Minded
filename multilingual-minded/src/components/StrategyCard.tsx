import {
  Bookmark,
  Check,
  ChevronDown,
} from "lucide-react";
import { NEEDS, STATUSES } from "../data/content";
import type { Strategy, Status } from "../data/types";
import { EvidenceChip } from "./Evidence";
import { LensSummary } from "./Lens";
import { Button } from "./ui/button";
export function StrategyCard({
  strategy: s,
  saved,
  storageAvailable,
  status,
  open,
  highlighted,
  onSave,
  onAddToPlan,
  onViewPlan,
  onStatus,
  onOpen,
}: {
  strategy: Strategy;
  saved: boolean;
  storageAvailable: boolean;
  status?: Status;
  open: boolean;
  highlighted: boolean;
  onSave: () => void;
  onAddToPlan: () => void;
  onViewPlan: () => void;
  onStatus: (status: Status | "") => void;
  onOpen: (open: boolean) => void;
}) {
  return (
    <article
      id={`strategy-${s.id}`}
      tabIndex={-1}
      className={`strategy-card ${highlighted ? "highlighted" : ""}`}
    >
      <div className="card-eyebrow">
        <span>{s.moment}</span>
        <Button
          variant="ghost"
          className="save-idea"
          onClick={onSave}
          aria-label={`${saved ? (storageAvailable ? "Saved idea" : "Kept for now") : "Save idea"}: ${s.title}${saved ? ". Remove saved idea" : ""}`}
          aria-pressed={saved}
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
          {saved
            ? storageAvailable
              ? "Saved idea"
              : "Kept for now"
            : "Save idea"}
        </Button>
      </div>
      <h3><button className="card-title-button" onClick={()=>onOpen(true)}>{s.title}</button></h3>
      <p className="muted card-description">{s.description}</p>
      <div className="badges"><span className="badge">{s.time}</span>{s.evidence.map(label=><EvidenceChip key={label} label={label}/>)}</div>
      <div className="tags">
        {s.needs.map((n) => (
          <span className={`tag ${n}`} key={n}>
            {NEEDS.find((x) => x.id === n)?.short}
          </span>
        ))}
      </div>
      <LensSummary eal={s.eal} learning={s.support} />
      <div className="strategy-bottom">
        <button
          className="disclosure"
          aria-expanded={open}
          aria-controls={`details-${s.id}`}
          onClick={() => onOpen(!open)}
        >
          How to try it{" "}
          <ChevronDown size={18} className={open ? "rotated" : ""} />
        </button>
        {status ? (
          <div className="card-plan-controls">
            <label className="status-label" htmlFor={`status-${s.id}`}>
              <span>
                <Check size={15} /> Plan status
              </span>
              <select
                id={`status-${s.id}`}
                value={status || ""}
                onChange={(e) => onStatus(e.target.value as Status | "")}
              >
                <option value="">Remove from plan</option>
                {STATUSES.map((x) => (
                  <option value={x.id} key={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
            </label>
            <a
              className="text-link card-view-plan"
              href="#plan"
              onClick={onViewPlan}
            >
              View plan <ChevronDown size={15} />
            </a>
          </div>
        ) : (
          <div className="card-plan-controls">
            <Button
              className="add-to-plan"
              variant="outline"
              onClick={onAddToPlan}
              aria-label={`Add to plan: ${s.title}`}
            >
              <Check size={16} /> Add to plan
            </Button>
          </div>
        )}
      </div>
    </article>
  );
}
