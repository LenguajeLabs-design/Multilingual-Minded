import { useState } from "react";
import {
  ChartColumn,
  Clock,
  ClipboardList,
  GraduationCap,
  House,
  ListChecks,
  MessageSquare,
  Search,
  Shapes,
  Tag,
  Volume2,
  type LucideIcon,
} from "lucide-react";
import { IconBadge, PageHero, VennMark } from "./Visuals";
const PRIMER_ICONS: Record<string, LucideIcon> = {
  "wida-levels": ChartColumn,
  "task-language": Search,
  "scores-profile": ClipboardList,
  "home-languages": House,
  "time-opportunity": Clock,
  "executive-function": ListChecks,
  "sensory-load": Volume2,
  aac: MessageSquare,
  udl: Shapes,
  labels: Tag,
};
import { PRIMERS } from "../data/primers";
import { useLens, LensSwitch, type Lens } from "./Lens";
import { EvidenceChip, EvidenceGuide } from "./Evidence";
export function Learn() {
  const { lens } = useLens();
  const [other, setOther] = useState<Lens | null>(null);
  const track = (v: "eal" | "learning") => (
    <section className={`primer-track ${v}`} key={v}>
      <div className="track-heading">
        <VennMark size={20} />
        <h2>
          {v === "eal"
            ? "Multilingual learning basics"
            : "Learning support basics"}
        </h2>
        <p>
          {v === "eal"
            ? "For learning support colleagues"
            : "For EAL colleagues"}
        </p>
      </div>
      {PRIMERS.filter((p) => p.track === v).map((p) => (
        <details className="primer" key={p.id}>
          <summary>
            <IconBadge icon={PRIMER_ICONS[p.id] || GraduationCap} tone={v} />
            <span className="primer-summary-text">
              {p.title}
              <span>5-minute planning read</span>
            </span>
          </summary>
          <div>
            {p.evidence.map((e) => (
              <EvidenceChip label={e} key={e} />
            ))}
            {p.sections.map((s) => (
              <section key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </section>
            ))}
            <aside className="try-week">
              <h3>Try this week</h3>
              <p>{p.tryThis}</p>
            </aside>
            <section>
              <h3>Ask your colleague</h3>
              <p>{p.ask}</p>
            </section>
            <a
              className="text-link"
              href={p.source.url}
              target="_blank"
              rel="noreferrer"
            >
              {p.source.label}
            </a>
          </div>
        </details>
      ))}
    </section>
  );
  return (
    <section className="workspace container">
      <PageHero
        icon={GraduationCap}
        title="Learn from the other perspective"
        desc="Short readings to use with a real lesson and a colleague."
      />
      <LensSwitch />
      <div className={`primer-tracks ${lens === "both" ? "both" : ""}`}>
        {lens === "both" ? (
          <>
            {track("eal")}
            {track("learning")}
          </>
        ) : (
          <>
            {track(lens)}
            {other === lens ? (
              track(lens === "eal" ? "learning" : "eal")
            ) : (
              <button className="other-lens" onClick={() => setOther(lens)}>
                Show {lens === "eal" ? "learning" : "EAL"} lens
              </button>
            )}
          </>
        )}
      </div>
      <EvidenceGuide />
    </section>
  );
}
