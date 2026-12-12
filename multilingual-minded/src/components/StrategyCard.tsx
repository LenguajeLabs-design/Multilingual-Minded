import {
  Bookmark,
  Check,
  ChevronDown,
  Eye,
  Languages,
  Layers3,
} from "lucide-react";
import { NEEDS, SOURCES, STATUSES } from "../data/content";
import type { Strategy, Status } from "../data/types";
import { Button } from "./ui/button";
export function StrategyCard({
  strategy: s,
  saved,
  status,
  open,
  highlighted,
  onSave,
  onStatus,
  onOpen,
}: {
  strategy: Strategy;
  saved: boolean;
  status?: Status;
  open: boolean;
  highlighted: boolean;
  onSave: () => void;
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
          size="icon"
          onClick={onSave}
          aria-label={`${saved ? "Unsave" : "Save"} ${s.title}`}
          aria-pressed={saved}
        >
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
        </Button>
      </div>
      <h3>{s.title}</h3>
      <p className="muted card-description">{s.description}</p>
      <div className="tags">
        {s.needs.map((n) => (
          <span className={`tag ${n}`} key={n}>
            {NEEDS.find((x) => x.id === n)?.short}
          </span>
        ))}
      </div>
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
        {open && (
          <div id={`details-${s.id}`} className="strategy-details">
            <ol>
              {s.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <blockquote>
              <span className="small-label">Language to use</span>“{s.frame}”
            </blockquote>
            <div className="lens-explanation">
              <h4>
                <Languages size={16} /> EAL perspective
              </h4>
              <p>{s.eal}</p>
              <h4>
                <Layers3 size={16} /> Learning support perspective
              </h4>
              <p>{s.support}</p>
            </div>
            <p className="observe">
              <Eye size={17} />
              <span>
                <strong>Notice together</strong>
                <br />
                {s.observe}
              </span>
            </p>
            <p className="source-inline">
              Informed by{" "}
              {s.sources.map((id, i) => {
                const source = SOURCES.find((x) => x.id === id)!;
                return (
                  <span key={id}>
                    {i > 0 ? " · " : ""}
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.org}
                    </a>
                  </span>
                );
              })}
              . Classroom adaptations, not a prescribed intervention.
            </p>
          </div>
        )}
        <label className="status-label" htmlFor={`status-${s.id}`}>
          <span>
            <Check size={15} /> My plan
          </span>
          <select
            id={`status-${s.id}`}
            value={status || ""}
            onChange={(e) => onStatus(e.target.value as Status | "")}
          >
            <option value="">Choose a status</option>
            {STATUSES.map((x) => (
              <option value={x.id} key={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </article>
  );
}
