import { useEffect, useState } from "react";
import {
  ChartColumn,
  Clock,
  ClipboardList,
  GraduationCap,
  Brain,
  House,
  ListChecks,
  MessageSquare,
  MessageCircleOff,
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
  "silent-period-or-sm": MessageCircleOff,
  "autism-across-languages": Brain,
};
import { PRIMERS } from "../data/primers";
import { useLens, LensSwitch, type Lens } from "./Lens";
import { EvidenceChip, EvidenceGuide } from "./Evidence";
export function Learn({ primerId = "" }: { primerId?: string }) {
  const { lens } = useLens();
  const [other, setOther] = useState<Lens | null>(null);
  const primer = PRIMERS.find((p) => p.id === primerId);
  const otherTrack = lens === "eal" ? "learning" : "eal";
  useEffect(() => {
    if (!primer) return;
    const summary = document.getElementById(`primer-${primer.id}`);
    summary?.focus({ preventScroll: true });
    summary?.scrollIntoView({ block: "center" });
  }, [primer]);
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
        <p className="track-duration">5-minute planning reads</p>
      </div>
      {PRIMERS.filter((p) => p.track === v).map((p) => (
        <details className="primer" key={p.id} open={p === primer || undefined}>
          <summary id={`primer-${p.id}`}>
            <IconBadge icon={PRIMER_ICONS[p.id] || GraduationCap} tone={v} />
            <span>{p.title}</span>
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
            {p.relatedSourceId && (
              <p className="small-note">
                <a className="text-link" href={`#/evidence?source=${p.relatedSourceId}`}>
                  Related evidence in How we know
                </a>
              </p>
            )}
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
      <p className="start-hint">
        <a className="text-link" href="#/evidence">How we know</a>
      </p>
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
            {other === lens || primer?.track === otherTrack ? (
              track(otherTrack)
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
