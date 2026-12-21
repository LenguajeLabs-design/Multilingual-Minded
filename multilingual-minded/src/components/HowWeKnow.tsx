import { useEffect } from "react";
import { SOURCES } from "../data/content";
import { resourcesForSource } from "../data/library/catalog";
import { FINDINGS, MISSING_VOICES } from "../data/research";
import { EvidenceChip, EvidenceGuide } from "./Evidence";
import { IconBadge, PageHero, type Tone } from "./Visuals";
import {
  BookMarked,
  Compass,
  House,
  Languages,
  MessagesSquare,
  Microscope,
  Users,
  type LucideIcon,
} from "lucide-react";

export const LAST_REVIEWED = "December 2026";

const SUMMARY: { title: string; text: string; icon: LucideIcon; tone: Tone }[] = [
  {
    icon: Languages,
    tone: "eal",
    title: "Take language history seriously",
    text: "A low English score describes one task in one language. Before you interpret a difficulty, ask about exposure, schooling and chances to use each language. Compare like with like; a shared home language alone is not enough.",
  },
  {
    icon: House,
    tone: "eal",
    title: "Keep family languages available",
    text: "Research with autistic children shows no harm from using more than one language. That is a reason not to impose English-only routines. It does not prescribe how much of each language to use.",
  },
  {
    icon: Compass,
    tone: "both",
    title: "Teach the language and keep the thinking demanding",
    text: "Name the content goal and the language students need. Model one example, teach a few useful words repeatedly, rehearse, then apply the same language to a new task.",
  },
  {
    icon: MessagesSquare,
    tone: "learning",
    title: "Separate access from learning",
    text: "Let the learning goal decide what counts as a response. Keep the learner’s own way of communicating available all lesson. Quiet sitting or a fast transition is not evidence of understanding.",
  },
  {
    icon: Users,
    tone: "both",
    title: "Plan together without treating roles as the same",
    text: "EAL explains language demands and opportunity to learn. Learning support identifies access barriers. The classroom teacher brings the curriculum, and the learner and family bring what they know. Agree one goal, one access change, one language support and a review date.",
  },
];

export function HowWeKnow({ sourceId = "" }: { sourceId?: string }) {
  useEffect(() => {
    if (!SOURCES.some((s) => s.id === sourceId)) return;
    const item = document.getElementById(`source-${sourceId}`);
    item?.focus({ preventScroll: true });
    item?.scrollIntoView({ block: "center" });
  }, [sourceId]);
  const research = SOURCES.filter((s) => s.kind === "Research");
  const guidance = SOURCES.filter((s) => s.kind === "Guidance");
  const list = (items: typeof SOURCES) => (
    <ul className="reference-list">
      {items.map((s) => (
        <li key={s.id} id={`source-${s.id}`} tabIndex={-1}>
          {s.url ? (
            <a href={s.url} target="_blank" rel="noreferrer">
              {s.org}
            </a>
          ) : (
            s.org
          )}
          . <em>{s.title}.</em> {s.description}
          {resourcesForSource(s.id).length > 0 && (
            <p>
              <a className="text-link" href={`#/library?research=${s.id}`}>
                Explore related library resources
              </a>
              <span className="small-note">
                {" "}
                · Further reading, not study validation of a video.
              </span>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="workspace container">
      <PageHero
        icon={Microscope}
        tone="learning"
        title="How we know"
        desc={`What the research says, how strong it is, and what it can’t tell us yet. Last reviewed: ${LAST_REVIEWED}.`}
      />
      <h2>In short</h2>
      <div className="summary-grid">
        {SUMMARY.map((p) => (
          <article className={`summary-card tone-${p.tone}`} key={p.title}>
            <IconBadge icon={p.icon} tone={p.tone} size={20} />
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </article>
        ))}
      </div>
      <EvidenceGuide />
      <p className="reading-column library-evidence-entry">
        <a className="text-link" href="#/library">
          Explore the Library
        </a>{" "}
        for videos and practical guidance as resources complete editorial
        review.
      </p>
      <h2>What the research says</h2>
      <div className="research-list">
        {FINDINGS.map((f) => (
          <article className="research-finding" key={f.title}>
            <EvidenceChip label={f.label} />
            {f.qualifier && <span className="small-note">{f.qualifier}</span>}
            <p>
              <strong>{f.title}</strong> {f.text}
            </p>
            <div className="research-links">
              {f.links.map((l) => (
                <a
                  key={l.url}
                  className="text-link"
                  href={l.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {l.title}
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
      <aside className="missing-voices">
        <h2>What the research can’t tell us yet</h2>
        <p>{MISSING_VOICES}</p>
        <p>
          Most studies involve primary-age learners. For ages 11–18, treat
          suggestions as adaptations to review with students.
        </p>
      </aside>
      <section className="reading-column">
        <h2>References</h2>
        <p className="small-note">
          Strategy cards link to the sources that inform them. That does not
          mean a study tested the strategy itself.
        </p>
        <h3 className="icon-heading">
          <IconBadge icon={Microscope} tone="learning" size={16} /> Research
        </h3>
        {list(research)}
        <h3 className="icon-heading">
          <IconBadge icon={BookMarked} tone="eal" size={16} /> Professional
          guidance
        </h3>
        {list(guidance)}
        <p>
          Know a source we should read?{" "}
          <a
            className="text-link"
            href="mailto:hello@federicoorozco.co?subject=Multilingual%20Minded%3A%20suggested%20source"
          >
            Suggest a source
          </a>{" "}
          (hello@federicoorozco.co).
        </p>
      </section>
    </section>
  );
}
