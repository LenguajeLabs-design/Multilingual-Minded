import { Bookmark, Check, ChevronRight } from "lucide-react";
import { IconBadge, NEED_VISUAL } from "./Visuals";
import { NEEDS, STATUSES } from "../data/content";
import type { Strategy, Status } from "../data/types";
import { Button } from "./ui/button";
import { LensSummary } from "./Lens";
import { EvidenceChip } from "./Evidence";
export function StrategyCard({
  strategy: s,
  saved,
  storageAvailable,
  status,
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
  onSave: () => void;
  onAddToPlan: () => void;
  onViewPlan: () => void;
  onStatus: (v: Status | "") => void;
  onOpen: () => void;
}) {
  const label = saved
    ? storageAvailable
      ? "Saved idea"
      : "Kept for now"
    : "Save idea";
  return (
    <article
      className="strategy-card"
      id={`strategy-${s.id}`}
      onClick={(e) => {
        if (
          !(e.target as HTMLElement).closest(
            "button,a,input,select,textarea,[tabindex]",
          )
        )
          onOpen();
      }}
    >
      <div className="card-top">
        <IconBadge
          icon={NEED_VISUAL[s.needs[0]].icon}
          tone={NEED_VISUAL[s.needs[0]].tone}
          size={20}
        />
        <Button
          variant="ghost"
          className="save-idea"
          onClick={onSave}
          aria-label={`${label}: ${s.title}${saved ? ". Remove saved idea" : ""}`}
          aria-pressed={saved}
        >
          <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
          <span>{label}</span>
        </Button>
      </div>
      <button className="card-title-button" onClick={onOpen}>
        <h3>{s.title}</h3>
        <p>{s.description}</p>
      </button>
      <div className="badges">
        <span className="badge">{s.time}</span>
        {s.evidence.map((label) => (
          <EvidenceChip label={label} key={label} />
        ))}
      </div>
      <div className="tags">
        {s.needs.map((n) => (
          <span className={`tag tone-${NEED_VISUAL[n].tone}`} key={n}>
            {NEEDS.find((x) => x.id === n)?.label}
          </span>
        ))}
      </div>
      <LensSummary eal={s.eal} learning={s.support} />
      <button className="text-link" onClick={onOpen}>
        How to try it <ChevronRight size={16} />
      </button>
      <div className="card-plan-controls">
        {status ? (
          <>
            <label htmlFor={`status-${s.id}`}>
              Plan status
              <select
                id={`status-${s.id}`}
                value={status}
                onChange={(e) => onStatus(e.target.value as Status | "")}
              >
                <option value="">Remove from plan</option>
                {STATUSES.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.label}
                  </option>
                ))}
              </select>
            </label>
            <button className="text-link" onClick={onViewPlan}>
              View plan
            </button>
          </>
        ) : (
          <Button
            variant="outline"
            onClick={onAddToPlan}
            aria-label={`Add to plan: ${s.title}`}
          >
            <Check size={16} /> Add to plan
          </Button>
        )}
      </div>
    </article>
  );
}
