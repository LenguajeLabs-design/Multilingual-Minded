import { useEffect, useRef, type ReactNode } from "react";
import { ArrowRight, Bookmark, Check, Copy, Link, Printer, Users } from "lucide-react";
import type { Strategy, Status } from "../data/types";
import { SOURCES, STATUSES } from "../data/content";
import { DEFAULT_SOURCE_NOTE, STRATEGIES } from "../data/strategies";
import { SITUATIONS } from "../data/situations";
import { IconBadge, NEED_VISUAL } from "./Visuals";
import { Drawer } from "./Drawer";
import { LensBlocks } from "./Lens";
import { EvidenceChip } from "./Evidence";
import { Button } from "./ui/button";
export function strategyText(s: Strategy) {
  return [
    s.title,
    s.description,
    `EAL: ${s.eal}`,
    `Learning support: ${s.support}`,
    `Say this: ${s.sayThis}`,
    ...s.steps.map((v, i) => `${i + 1}. ${v}`),
    `Two-minute version: ${s.twoMinute}`,
    `Fictional example — ${s.example.grade} ${s.example.subject}: ${s.example.text}`,
    `Notice together: ${s.observe}`,
    `Where this comes from (${s.evidence.join(" + ")}): ${s.sourceNote || DEFAULT_SOURCE_NOTE} Sources: ${s.sources
      .map((id) => SOURCES.find((x) => x.id === id)?.org)
      .filter(Boolean)
      .join("; ")}`,
  ].join("\n\n");
}
export function StrategyDrawer({
  strategy: s,
  saved,
  available,
  status,
  onClose,
  onSave,
  onAdd,
  onStatus,
  copy,
  onPrint,
  onViewPlan,
  feedback,
  onOpenStrategy,
  onPlanMeeting,
}: {
  onOpenStrategy?: (id: string) => void;
  onPlanMeeting?: () => void;
  strategy: Strategy;
  saved: boolean;
  available: boolean;
  status?: Status;
  onClose: () => void;
  onSave: () => void;
  onAdd: () => void;
  onStatus: (v: Status | "") => void;
  copy: (v: string) => void;
  onPrint?: (s: Strategy) => void;
  onViewPlan?: () => void;
  feedback?: ReactNode;
}) {
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    top.current?.scrollIntoView?.({ block: "start" });
  }, [s.id]);
  // Other strategies suggested for the same classroom moments.
  const related = [
    ...new Set(
      SITUATIONS.filter((x) => x.strategies.includes(s.id)).flatMap(
        (x) => x.strategies,
      ),
    ),
  ]
    .filter((id) => id !== s.id)
    .map((id) => STRATEGIES.find((x) => x.id === id))
    .filter((x): x is Strategy => !!x)
    .slice(0, 3);
  return (
    <Drawer title="Strategy" onClose={onClose}>
      <div className="drawer-content" ref={top}>
        <h2>{s.title}</h2>
        <p className="muted">{s.description}</p>
        <div className="badges">
          <span className="badge">{s.time}</span>
          <span className="badge">{s.grades}</span>
          {s.evidence.map((label) => (
            <EvidenceChip label={label} key={label} />
          ))}
        </div>
        <LensBlocks eal={s.eal} learning={s.support} />
        <section className="say-this">
          <div>
            <h3>Say this</h3>
            <Button
              variant="ghost"
              aria-label="Copy Say this"
              onClick={() => copy(s.sayThis)}
            >
              <Copy size={16} /> Copy
            </Button>
          </div>
          <blockquote>{s.sayThis}</blockquote>
        </section>
        <section>
          <h3>How to try it</h3>
          <ol>
            {s.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        <section>
          <h3>Two-minute version</h3>
          <p>{s.twoMinute}</p>
        </section>
        <section>
          <h3>Classroom example</h3>
          <p className="small-note">
            Fictional · {s.example.grade} · {s.example.subject}
          </p>
          <p>{s.example.text}</p>
        </section>
        <section>
          <h3>Notice together</h3>
          <p>{s.observe}</p>
        </section>
        {(onOpenStrategy || onPlanMeeting) && (
          <section className="what-next" aria-labelledby={`next-${s.id}`}>
            <h3 id={`next-${s.id}`}>What next?</h3>
            {onPlanMeeting && (
              <button type="button" className="next-action" onClick={onPlanMeeting}>
                <IconBadge icon={Users} tone="learning" size={18} />
                <span>
                  <strong>Plan it with a colleague</strong>
                  <span>Agree who tries it and when you’ll review it.</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            )}
            {onOpenStrategy && related.length > 0 && (
              <>
                <p className="small-note">Often tried alongside this:</p>
                {related.map((r) => (
                  <button
                    type="button"
                    key={r.id}
                    className="next-action"
                    onClick={() => onOpenStrategy(r.id)}
                  >
                    <IconBadge
                      icon={NEED_VISUAL[r.needs[0]].icon}
                      tone={NEED_VISUAL[r.needs[0]].tone}
                      size={18}
                    />
                    <span>
                      <strong>{r.title}</strong>
                      <span>{r.description}</span>
                    </span>
                    <ArrowRight size={18} aria-hidden="true" />
                  </button>
                ))}
              </>
            )}
          </section>
        )}
        <section className="source-section" aria-labelledby={`sources-${s.id}`}>
          <h3 id={`sources-${s.id}`}>Where this comes from</h3>
          <div className="badges">
            {s.evidence.map((label) => (
              <EvidenceChip key={label} label={label} />
            ))}
          </div>
          <p>{s.sourceNote || DEFAULT_SOURCE_NOTE}</p>
          <ul className="source-list">
            {s.sources.map((id) => {
              const source = SOURCES.find((x) => x.id === id)!;
              return (
                <li key={id}>
                  {source.url ? (
                    <a href={source.url} target="_blank" rel="noreferrer">
                      {source.org}
                    </a>
                  ) : (
                    source.org
                  )}
                  <span> · {source.kind}.</span> {source.description}
                </li>
              );
            })}
          </ul>
          <p className="small-note">
            Classroom examples are fictional and have not been evaluated as
            interventions. <a href="#/evidence">How we know</a>
          </p>
        </section>
        {feedback}
        <div className="drawer-actions">
          {status ? (
            <label>
              Plan status
              <select
                value={status}
                onChange={(e) => onStatus(e.target.value as Status | "")}
              >
                <option value="">Remove from plan</option>
                {STATUSES.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.label}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <Button onClick={onAdd}>
              <Check size={18} /> Add to plan
            </Button>
          )}
          <Button variant="outline" aria-pressed={saved} onClick={onSave}>
            <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
            {saved ? (available ? "Saved idea" : "Kept for now") : "Save idea"}
          </Button>
          <Button
            variant="outline"
            onClick={() => (onPrint ? onPrint(s) : window.print())}
          >
            <Printer size={17} /> Print card
          </Button>
          <Button variant="outline" onClick={() => copy(strategyText(s))}>
            <Copy size={17} /> Copy card
          </Button>
          <Button
            variant="outline"
            onClick={() =>
              copy(`${window.location.href.split("#")[0]}#/strategies/${s.id}`)
            }
          >
            <Link size={17} /> Share · copy link
          </Button>
        </div>
        {status && onViewPlan && (
          <Button variant="outline" onClick={onViewPlan}>
            View plan
          </Button>
        )}
      </div>
    </Drawer>
  );
}
