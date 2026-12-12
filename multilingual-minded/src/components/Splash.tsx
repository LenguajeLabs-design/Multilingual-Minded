import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";
import { useLens, type Lens } from "./Lens";
import { scrollToSection } from "../lib/scroll";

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
          <svg viewBox="0 0 400 280" aria-hidden="true" focusable="false">
            <circle className="venn-eal" cx="145" cy="140" r="118" />
            <circle className="venn-learning" cx="255" cy="140" r="118" />
          </svg>
          {lensButton("eal", "Language", "left")}
          {lensButton("both", "Both", "middle")}
          {lensButton("learning", "Learning", "right")}
          <p className="venn-caption">Tap a lens to start there.</p>
        </div>
      </div>
    </section>
  );
}
