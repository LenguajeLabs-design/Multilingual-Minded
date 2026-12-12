import type { ReactNode } from "react";
import { Bookmark, Check, Copy, Link, Printer } from "lucide-react";
import type { Strategy, Status } from "../data/types";
import { SOURCES, STATUSES } from "../data/content";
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
}: {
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
  return (
    <Drawer title="Strategy" onClose={onClose}>
      <div className="drawer-content">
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
        <div className="source-links">
          {s.sources.map((id) => {
            const source = SOURCES.find((x) => x.id === id)!;
            return (
              <a key={id} href={source.url} target="_blank" rel="noreferrer">
                {source.org}
              </a>
            );
          })}
          <p>
            Sources inform principles. These classroom examples have not been
            evaluated as interventions.
          </p>
        </div>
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
