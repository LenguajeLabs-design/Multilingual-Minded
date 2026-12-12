import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Ear,
  FileText,
  Focus,
  HelpCircle,
  MessageCircle,
  MoveRight,
  Search,
  Shuffle,
  Volume2,
  Users,
  Waypoints,
  Plus,
} from "lucide-react";
import { SITUATIONS } from "../data/situations";
import { STRATEGIES } from "../data/strategies";
import { LensBlocks, LensSwitch } from "./Lens";
import { Splash } from "./Splash";
import { TodayGuide } from "./TodayGuide";
import { scrollToSection } from "../lib/scroll";
import { IconBadge, NEED_VISUAL } from "./Visuals";
import { Eye, House as FamilyIcon, Lightbulb } from "lucide-react";
export const situationIcons = [
  Waypoints,
  Ear,
  MessageCircle,
  BookOpen,
  FileText,
  BookOpen,
  Users,
  Focus,
  Shuffle,
  Volume2,
  HelpCircle,
  Brain,
];
export function NoticeHome({
  onStrategy,
  onAll,
  onGo = () => {},
  planCount = 0,
  savedCount = 0,
  onOpenPlan = () => {},
}: {
  onStrategy: (id: string) => void;
  onAll?: (id: string) => void;
  onGo?: (path: string, anchor?: string) => void;
  planCount?: number;
  savedCount?: number;
  onOpenPlan?: () => void;
}) {
  const [selected, setSelected] = useState(SITUATIONS[0].id);
  const [more, setMore] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(-1);
  const [show, setShow] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const chipLabels = [
    "Getting started",
    "Instructions",
    "Sharing ideas",
    "New words",
    "Starting writing",
    "Reading",
    "Group work",
    "Attention",
    "Changes",
    "Busy room",
    "Asking for help",
    "Across settings",
  ];
  const situation = SITUATIONS.find((s) => s.id === selected)!;
  const descriptions: Record<string, string> = {
    starting:
      "Find a clear first action while keeping the full learning goal visible.",
    instructions: "Check the message, memory demands and available cues.",
    quiet: "Explore preparation time and ways to communicate ideas.",
    words: "Teach useful words through meaningful, repeated use.",
    writing: "Separate ideas, organisation and the language of writing.",
    reading: "Keep content accessible while teaching specific reading skills.",
    group: "Make roles, interaction language and participation options clear.",
    attention: "Review the task and environment with the learner.",
    change: "Offer an accessible preview and a route to support.",
    busy: "Ask which environmental conditions help or hinder access.",
    help: "Make an established help or pause cue easy to use.",
    different: "Compare demands and supports across contexts.",
  };
  const normalize = (v: string) => v.toLowerCase().replace(/[’']/g, "");
  const words = normalize(q).trim().split(/\s+/).filter(Boolean);
  const matches = (s: string) => words.every((w) => normalize(s).includes(w));
  const situations = words.length
    ? SITUATIONS.filter((s) =>
        matches(
          [
            s.title,
            s.language,
            s.learning,
            s.id === "writing" ? "can't start writing blank freezes" : "",
            s.id === "group" ? "freezes group work" : "",
          ].join(" "),
        ),
      ).slice(0, 5)
    : [];
  const strategies = words.length
    ? STRATEGIES.filter((s) =>
        matches(
          [s.title, s.description, s.eal, s.support, ...s.steps].join(" "),
        ),
      ).slice(0, 5)
    : [];
  const results = [
    ...situations.map((s) => ({ id: s.id, title: s.title, type: "situation" })),
    ...strategies.map((s) => ({ id: s.id, title: s.title, type: "strategy" })),
  ];
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (
        !document.querySelector("dialog[open]") &&
        e.key === "/" &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) &&
        !el.isContentEditable
      ) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  function choose(i: number) {
    const r = results[i];
    if (!r) return;
    if (r.type === "situation") setSelected(r.id);
    else onStrategy(r.id);
    setQ("");
    setShow(false);
    setActive(-1);
  }
  return (
    <>
    <Splash />
    <TodayGuide
      onNotice={() => scrollToSection("notice-tool", "notice-search")}
      onGo={onGo}
      planCount={planCount}
      savedCount={savedCount}
      onOpenPlan={onOpenPlan}
    />
    <section className="notice-home container" id="notice-tool">
      <div className="page-intro">
        <h2 className="tool-title">What are you noticing today?</h2>
        <p>Choose a classroom moment. Find one thing to try together.</p>
      </div>
      <div className="notice-search">
        <label htmlFor="notice-search" className="sr-only">
          Search situations and strategies
        </label>
        <Search size={20} />
        <input
          ref={input}
          id="notice-search"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={show && !!words.length}
          aria-controls="notice-results"
          aria-activedescendant={
            active >= 0 ? `notice-option-${active}` : undefined
          }
          placeholder="Can’t start writing, freezes in group work…"
          value={q}
          onFocus={() => setShow(true)}
          onBlur={() => setShow(false)}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(-1);
            setShow(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              if (results.length)
                setActive((v) =>
                  e.key === "ArrowDown"
                    ? (v + 1) % results.length
                    : v < 0
                      ? results.length - 1
                      : (v + results.length - 1) % results.length,
                );
            }
            if (e.key === "Enter") {
              e.preventDefault();
              choose(active < 0 ? 0 : active);
            }
            if (e.key === "Escape") setShow(false);
          }}
        />
        <kbd>/</kbd>
        {show && !!words.length && (
          <div
            id="notice-results"
            role="listbox"
            aria-label="Search results"
            className="search-results"
          >
            {["situation", "strategy"].map((type) => (
              <div
                key={type}
                role="group"
                aria-label={type === "situation" ? "Situations" : "Strategies"}
              >
                <h2>{type === "situation" ? "Situations" : "Strategies"}</h2>
                {results.map(
                  (r, i) =>
                    r.type === type && (
                      <button
                        id={`notice-option-${i}`}
                        key={r.id}
                        role="option"
                        aria-selected={active === i}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => choose(i)}
                      >
                        {r.title}
                        <ArrowRight size={16} />
                      </button>
                    ),
                )}
              </div>
            ))}
            {!results.length && (
              <p>No match yet. Try “writing”, “group” or “instructions”.</p>
            )}
          </div>
        )}
      </div>
      <div
        className="notice-chips"
        role="group"
        aria-label="Classroom situations"
      >
        {SITUATIONS.slice(0, more ? 12 : 6).map((s, i) => {
          const Icon = situationIcons[i];
          return (
            <button
              key={s.id}
              aria-label={s.title}
              aria-pressed={selected === s.id}
              onClick={() => setSelected(s.id)}
            >
              <Icon size={20} />
              <span className="chip-full">{s.title}</span>
              <span className="chip-short">{chipLabels[i]}</span>
            </button>
          );
        })}
        <button aria-expanded={more} onClick={() => setMore(!more)}>
          <Plus size={20} />
          {more ? "Fewer" : "More"}
        </button>
      </div>
      <LensSwitch />
      <div className="notice-panel" aria-live="polite">
        <div className="panel-intro">
          <h2>{situation.title}</h2>
          <p>{descriptions[situation.id]}</p>
        </div>
        <LensBlocks
          situation
          eal={situation.language}
          learning={situation.learning}
        />
        <div className="notice-detail">
          <div>
            <h3 className="icon-heading">
              <IconBadge icon={Lightbulb} size={16} /> Try first
            </h3>
            {situation.strategies.slice(0, 3).map((id) => {
              const s = STRATEGIES.find((s) => s.id === id)!;
              return (
                <button
                  className="strategy-row"
                  key={id}
                  onClick={() => onStrategy(id)}
                >
                  <IconBadge
                    icon={NEED_VISUAL[s.needs[0]].icon}
                    tone={NEED_VISUAL[s.needs[0]].tone}
                    size={16}
                  />
                  <span>{s.title}</span>
                  <span className="badge">{s.time}</span>
                  <ArrowRight size={18} />
                </button>
              );
            })}
            <button
              className="text-link"
              onClick={() =>
                onAll
                  ? onAll(situation.id)
                  : document.getElementById("strategies")?.scrollIntoView()
              }
            >
              See all strategies for this <MoveRight size={16} />
            </button>
          </div>
          <div className="notice-observe">
            <h3 className="icon-heading">
              <IconBadge icon={Eye} size={16} /> Watch for
            </h3>
            <ul>
              <li>{situation.watch}</li>
              <li>Ask what felt easier and what still needs teaching.</li>
            </ul>
            <div className="family-ask">
              <h3 className="icon-heading">
                <IconBadge icon={FamilyIcon} tone="eal" size={16} /> Ask the
                family
              </h3>
              <p>{situation.family}</p>
            </div>
          </div>
        </div>
      </div>
      <p className="purpose">
        Practical support where multilingual learning and neurodiversity meet. A
        teaching aid, not a diagnosis.
      </p>
    </section>
    </>
  );
}
