import { useState } from "react";
import {
  ArrowRight,
  Bookmark,
  Eye,
  GraduationCap,
  House,
  Library,
  Lightbulb,
  Microscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLens, type Lens } from "./Lens";
import { IconBadge, type Tone } from "./Visuals";

type Intent = {
  id: string;
  icon: LucideIcon;
  tone: Tone;
  title: string;
  desc: string;
};
const INTENTS: Intent[] = [
  {
    id: "noticing",
    icon: Eye,
    tone: "both",
    title: "Something happened in class",
    desc: "Find what might be behind it and one thing to try.",
  },
  {
    id: "planning",
    icon: Lightbulb,
    tone: "both",
    title: "I’m planning a lesson",
    desc: "Browse strategies by lesson moment and need.",
  },
  {
    id: "colleague",
    icon: Users,
    tone: "learning",
    title: "I’m meeting a colleague",
    desc: "Run a short planning meeting and agree next steps.",
  },
  {
    id: "family",
    icon: House,
    tone: "eal",
    title: "I’m talking with a family",
    desc: "Conversation starters in five languages.",
  },
  {
    id: "learn",
    icon: GraduationCap,
    tone: "both",
    title: "I want to learn the other side",
    desc: "Five-minute reads for EAL and learning support.",
  },
  {
    id: "evidence",
    icon: Microscope,
    tone: "learning",
    title: "I want to check the research",
    desc: "What we know, and how strongly.",
  },
  {
    id: "library",
    icon: Library,
    tone: "both",
    title: "I want to explore the Library",
    desc: "Browse collections and find resources as they are reviewed.",
  },
];
const ROLES: { id: string; label: string; lens: Lens; note: string }[] = [
  {
    id: "eal",
    label: "I teach EAL",
    lens: "learning",
    note: "Starts you on learning support basics.",
  },
  {
    id: "learning",
    label: "I work in learning support",
    lens: "eal",
    note: "Starts you on multilingual learning basics.",
  },
  {
    id: "classroom",
    label: "I’m a classroom teacher",
    lens: "both",
    note: "Shows both sets of readings.",
  },
];

export function TodayGuide({
  onGo,
  planCount,
  savedCount,
  onOpenPlan,
}: {
  onGo: (path: string, anchor?: string) => void;
  planCount: number;
  savedCount: number;
  onOpenPlan: () => void;
}) {
  const { setLens } = useLens();
  const [asking, setAsking] = useState(false);
  function choose(id: string) {
    setAsking(false);
    if (id === "noticing") onGo("/notice");
    else if (id === "planning") onGo("/strategies");
    else if (id === "colleague") onGo("/plan-together", "plan-meeting");
    else if (id === "family") onGo("/families");
    else if (id === "evidence") onGo("/evidence");
    else if (id === "library") onGo("/library");
    else if (id === "learn") setAsking(true);
  }
  function pickRole(role: (typeof ROLES)[number]) {
    try {
      localStorage.setItem("mm.role", role.id);
    } catch {
      /* the choice still applies for this visit */
    }
    setLens(role.lens);
    onGo("/learn");
  }
  const welcome = planCount + savedCount > 0;
  return (
    <section
      className="today-guide container"
      id="today-guide"
      aria-labelledby="today-title"
    >
      <p className="guide-kicker">Start here</p>
      <h2 id="today-title">What brings you here today?</h2>
      <p className="guide-lead">
        Choose the one that fits best. We’ll take you to the right place.
      </p>
      {welcome && (
        <div className="welcome-back">
          <IconBadge icon={Bookmark} tone="eal" />
          <p>
            <strong>Welcome back.</strong> You have {planCount}{" "}
            {planCount === 1 ? "strategy" : "strategies"} in your plan
            {savedCount > 0 &&
              ` and ${savedCount} saved ${savedCount === 1 ? "idea" : "ideas"}`}
            .
          </p>
          <button type="button" className="text-link" onClick={onOpenPlan}>
            Open my plan <ArrowRight size={16} />
          </button>
        </div>
      )}
      <div className="intent-grid">
        {INTENTS.map((intent, i) => (
          <button
            type="button"
            key={intent.id}
            id={i === 0 ? "intent-first" : undefined}
            className={`intent-card tone-${intent.tone}`}
            aria-expanded={intent.id === "learn" ? asking : undefined}
            onClick={() => choose(intent.id)}
          >
            <IconBadge icon={intent.icon} tone={intent.tone} size={22} />
            <span className="intent-text">
              <strong>{intent.title}</strong>
              <span>{intent.desc}</span>
            </span>
            <ArrowRight className="intent-arrow" size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      {asking && (
        <div className="role-ask" role="group" aria-labelledby="role-title">
          <h3 id="role-title">Which best describes you?</h3>
          <p>We’ll start you on the other perspective.</p>
          <div className="role-options">
            {ROLES.map((role) => (
              <button
                type="button"
                key={role.id}
                className="role-option"
                onClick={() => pickRole(role)}
              >
                <strong>{role.label}</strong>
                <span>{role.note}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
