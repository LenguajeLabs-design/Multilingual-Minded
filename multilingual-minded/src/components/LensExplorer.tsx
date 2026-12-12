import { useState } from "react";
import { ChevronRight, Languages, Layers3, Merge } from "lucide-react";
import type { Situation, Strategy } from "../data/types";

type Lens = "language" | "learning" | "both";

export function LensExplorer({
  situation,
  strategy,
  onTry,
}: {
  situation: Situation;
  strategy: Strategy;
  onTry: (id: string) => void;
}) {
  const [lens, setLens] = useState<Lens>("both");
  const examples = {
    language: {
      label: "The language lens",
      text: situation.language,
      icon: Languages,
    },
    learning: {
      label: "The learning lens",
      text: situation.learning,
      icon: Layers3,
    },
    both: {
      label: "Connected support",
      text: strategy.description,
      icon: Merge,
    },
  };
  const example = examples[lens];
  const Icon = example.icon;

  return (
    <div className={`lens-explorer lens-selected-${lens}`}>
      <p className="lens-invitation">One learner. Explore both perspectives.</p>
      <div
        className="lens-circles"
        role="group"
        aria-label="Explore a teaching perspective"
      >
        <svg className="lens-art" viewBox="0 0 660 360" aria-hidden="true">
          <defs>
            <clipPath id="lens-language-clip">
              <circle cx="248" cy="180" r="165" />
            </clipPath>
          </defs>
          <circle className="art-language" cx="248" cy="180" r="165" />
          <circle className="art-learning" cx="412" cy="180" r="165" />
          <circle
            className="art-overlap"
            cx="412"
            cy="180"
            r="165"
            clipPath="url(#lens-language-clip)"
          />
        </svg>
        <button
          className="lens-choice lens-choice-language"
          aria-pressed={lens === "language"}
          aria-controls="lens-example"
          onClick={() => setLens("language")}
        >
          <Languages size={25} />
          <span>Language</span>
        </button>
        <button
          className="lens-choice lens-choice-both"
          aria-pressed={lens === "both"}
          aria-controls="lens-example"
          onClick={() => setLens("both")}
        >
          <Merge size={25} />
          <span>Both</span>
        </button>
        <button
          className="lens-choice lens-choice-learning"
          aria-pressed={lens === "learning"}
          aria-controls="lens-example"
          onClick={() => setLens("learning")}
        >
          <Layers3 size={25} />
          <span>Learning</span>
        </button>
      </div>
      <p className="lens-caption">Different perspectives. Connected support.</p>
      <div
        id="lens-example"
        className={`lens-example ${lens}`}
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="lens-example-heading">
          <span className={`icon-tile ${lens}`}>
            <Icon size={21} />
          </span>
          <span className="small-label">{example.label}</span>
        </div>
        <h2>{situation.title}</h2>
        <p>{example.text}</p>
        <button
          className="lens-example-action"
          onClick={() => onTry(strategy.id)}
        >
          <span>
            <span className="small-label">A place to begin</span>
            <strong>{strategy.title}</strong>
          </span>
          <ChevronRight size={19} />
        </button>
      </div>
      <p className="lens-footnote">Notice the barrier. Open a possibility.</p>
    </div>
  );
}
