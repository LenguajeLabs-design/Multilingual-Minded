import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookA,
  BookOpenCheck,
  Footprints,
  Image,
  Lightbulb,
  ListChecks,
  MessagesSquare,
  ScanSearch,
  TextQuote,
  type LucideIcon,
} from "lucide-react";
import { FAMILY, QUESTIONS, SOURCES } from "../data/content";
import { STRATEGIES } from "../data/strategies";
import { useLens, type Lens } from "./Lens";
import { scrollToSection } from "../lib/scroll";

/** Example supports floating on the Venn: decorative, so hidden from screen readers. */
const VENN_CHIPS: { label: string; icon: LucideIcon; spot: string; tone: string }[] = [
  { label: "Word banks", icon: BookA, spot: "lt", tone: "eal" },
  { label: "Sentence frames", icon: TextQuote, spot: "lb", tone: "eal" },
  { label: "Visual supports", icon: Image, spot: "mt", tone: "both" },
  { label: "Chunked steps", icon: ListChecks, spot: "rt", tone: "learning" },
  { label: "Movement breaks", icon: Footprints, spot: "rb", tone: "learning" },
];

const LOOK_FORS = QUESTIONS.length;
const INSIDE: { n: number; label: string; href: string; icon: LucideIcon; tone: string }[] = [
  { n: STRATEGIES.length, label: "Strategies to try", href: "#/strategies", icon: Lightbulb, tone: "eal" },
  { n: LOOK_FORS, label: "Look-fors to notice", href: "#/plan-together", icon: ScanSearch, tone: "both" },
  { n: FAMILY.length, label: "Family starters, 3 languages", href: "#/families", icon: MessagesSquare, tone: "learning" },
  { n: SOURCES.length, label: "Research sources", href: "#/evidence", icon: BookOpenCheck, tone: "eal" },
];

/** Opening section on Home: the two-lens Venn motif, which also sets the lens. */
export function Splash() {
  const { lens, setLens } = useLens();
  const focusTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(focusTimer.current), []);
  function start(next?: Lens) {
    if (!next) {
      scrollToSection("today-guide", "intent-first");
      return;
    }
    setLens(next);
    const tool = document.getElementById("notice-tool");
    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    tool?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
    const focusSearch = () =>
      document.getElementById("notice-search")?.focus({ preventScroll: true });
    window.clearTimeout(focusTimer.current);
    if (reducedMotion) focusSearch();
    else focusTimer.current = window.setTimeout(focusSearch, 450);
  }
  const lensButton = (value: Lens, label: string, className: string) => (
    <button
      type="button"
      className={`venn-label ${className}`}
      aria-pressed={lens === value}
      onClick={() => start(value)}
    >
      {label}
    </button>
  );
  return (
    <section className="splash" aria-labelledby="splash-title">
      <div className="splash-glow" aria-hidden="true" />
      <div className="splash-inner container">
        <div className="splash-copy">
          <p className="splash-kicker">// Multilingual Minded v1.0</p>
          <p className="splash-audience">For EAL and learning support teachers</p>
          <h1 id="splash-title">
            Many languages.
            <br />
            Different minds.
            <br />
            <span className="eal-word">Learning</span>{" "}
            <span className="learning-word">together.</span>
          </h1>
          <p className="splash-lead">
            Two specialties, one learner. Find something to try, see it through
            both lenses, and plan it together.
          </p>
          <div className="splash-actions">
            <button
              type="button"
              className="splash-cta"
              onClick={() => start()}
            >
              Get started <ArrowDown size={18} aria-hidden="true" />
            </button>
            <a className="text-link" href="#/learn">
              Learn from the other perspective
            </a>
          </div>
        </div>
        <div
          className="venn"
          role="group"
          aria-label="Choose a lens to start with"
        >
          <div className="venn-stage">
            <svg viewBox="0 0 400 280" aria-hidden="true" focusable="false">
              <circle className="venn-eal" cx="145" cy="140" r="118" />
              <circle className="venn-learning" cx="255" cy="140" r="118" />
            </svg>
            {VENN_CHIPS.map(({ label, icon: Icon, spot, tone }) => (
              <span
                key={label}
                className={`venn-chip chip-${spot} tone-${tone}`}
                aria-hidden="true"
              >
                <Icon size={14} />
                {label}
              </span>
            ))}
            {lensButton("eal", "Language", "left")}
            {lensButton("both", "Both", "middle")}
            {lensButton("learning", "Learning", "right")}
          </div>
          <p className="venn-caption">Tap a lens to start there.</p>
        </div>
      </div>
      <div className="container splash-inside">
        <p className="mono-tag">// What&rsquo;s inside</p>
        <ul className="inside-grid">
          {INSIDE.map(({ n, label, href, icon: Icon, tone }) => (
            <li key={href}>
              <a className={`inside-card tone-${tone}`} href={href}>
                <span className="inside-icon" aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className="inside-number">{n}</span>
                <span className="inside-label">{label}</span>
                <ArrowRight className="inside-arrow" size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
