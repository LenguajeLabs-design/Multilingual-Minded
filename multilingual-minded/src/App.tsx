import { useEffect, useId, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Eye,
  HeartHandshake,
  Info,
  Languages,
  Layers3,
  Lightbulb,
  Menu,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  BRAND,
  FAMILY,
  MOMENTS,
  NEEDS,
  PROMPTS,
  SOURCES,
  STATUSES,
} from "./data/content";
import { STRATEGIES } from "./data/strategies";
import { SITUATIONS } from "./data/situations";
import type { Status } from "./data/types";
import { filterStrategies } from "./lib/state";
import { useSavedState } from "./lib/useSavedState";
import { Button } from "./components/ui/button";
import { StrategyCard } from "./components/StrategyCard";
import { Reflection } from "./components/Reflection";
import { LensExplorer } from "./components/LensExplorer";
import { StorageNotice } from "./components/StorageNotice";

type PlanView = "plan" | "saved";
type Toast = {
  message: string;
  kind: "success" | "warning";
  action?: { label: string; view: PlanView };
};

const nav = [
  ["Find support", "finder"],
  ["Strategies", "strategies"],
  ["Both perspectives", "perspectives"],
  ["Reflect together", "reflect"],
];
function Mark() {
  const clipId = useId();
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 60 40">
        <defs>
          <clipPath id={clipId}>
            <circle cx="21" cy="20" r="18" />
          </clipPath>
        </defs>
        <circle className="mark-language" cx="21" cy="20" r="18" />
        <circle className="mark-learning" cx="39" cy="20" r="18" />
        <circle
          className="mark-both"
          cx="39"
          cy="20"
          r="18"
          clipPath={`url(#${clipId})`}
        />
      </svg>
    </span>
  );
}
export default function App() {
  const { state, storageAvailable, update } = useSavedState();
  const [situationId, setSituationId] = useState(SITUATIONS[0].id);
  const [query, setQuery] = useState("");
  const [need, setNeed] = useState("");
  const [moment, setMoment] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [opened, setOpened] = useState<string[]>([]);
  const [highlighted, setHighlighted] = useState("");
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [planView, setPlanView] = useState<PlanView>("plan");
  const [copyFallback, setCopyFallback] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const highlightTimer = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  );
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const fallbackDialog = useRef<HTMLDialogElement>(null);
  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
      clearTimeout(highlightTimer.current);
    },
    [],
  );
  useEffect(() => {
    if (copyFallback) {
      fallbackDialog.current?.showModal();
      fallbackRef.current?.focus();
      fallbackRef.current?.select();
    }
  }, [copyFallback]);
  function notify(
    message: string,
    action?: Toast["action"],
    kind: Toast["kind"] = "success",
  ) {
    setToast({ message, action, kind });
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 7000);
  }
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      notify("Copied. Ready to paste.");
    } catch {
      setCopyFallback(text);
    }
  }
  const situation = SITUATIONS.find((s) => s.id === situationId)!;
  const filtered = filterStrategies(
    STRATEGIES,
    query,
    need,
    moment,
    savedOnly,
    state.fav,
  );
  const planCount = STRATEGIES.filter((s) => state.stat[s.id]).length;
  const savedIdeas = STRATEGIES.filter((s) => state.fav.includes(s.id));
  const firstStrategy = STRATEGIES.find(
    (s) => s.id === situation.strategies[0],
  )!;
  function jump(id: string) {
    setQuery("");
    setNeed("");
    setMoment("");
    setSavedOnly(false);
    setOpened((s) => (s.includes(id) ? s : [...s, id]));
    setHighlighted(id);
    clearTimeout(highlightTimer.current);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const el = document.getElementById(`strategy-${id}`);
        el?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "instant"
            : "smooth",
          block: "start",
        });
        el?.focus({ preventScroll: true });
      }),
    );
    highlightTimer.current = setTimeout(() => setHighlighted(""), 3000);
  }
  function save(id: string) {
    const result = update((s) => ({
      ...s,
      fav: s.fav.includes(id) ? s.fav.filter((x) => x !== id) : [...s.fav, id],
    }));
    const added = result.state.fav.includes(id);
    notify(
      result.available
        ? added
          ? "Idea saved on this device."
          : "Saved idea removed on this device."
        : added
          ? "Idea kept for this session. Couldn’t save on this device."
          : "Removed for this session. Couldn’t save the change on this device.",
      { label: "View saved ideas", view: "saved" },
      result.available ? "success" : "warning",
    );
  }
  function addToPlan(id: string) {
    const result = update((s) => ({
      ...s,
      stat: { ...s.stat, [id]: s.stat[id] || "want" },
    }));
    const label = STATUSES.find((s) => s.id === result.state.stat[id])!.label;
    notify(
      result.available
        ? `Added to ${label}. Saved on this device.`
        : `Added to ${label} for this session. Couldn’t save on this device.`,
      { label: "View plan", view: "plan" },
      result.available ? "success" : "warning",
    );
  }
  function status(id: string, value: Status | "") {
    const result = update((s) => {
      const stat = { ...s.stat };
      if (value) stat[id] = value;
      else delete stat[id];
      return { ...s, stat };
    });
    notify(
      result.available
        ? value
          ? "Plan updated on this device."
          : "Removed from plan on this device. Your saved ideas are separate."
        : "Plan changed for this session. Couldn’t save on this device.",
      { label: "View plan", view: "plan" },
      result.available ? "success" : "warning",
    );
  }
  function retrySave() {
    const result = update((s) => s);
    notify(
      result.available
        ? "Your ideas, plan, and reflections are saved on this device."
        : "Still unable to save. Keep a copy before leaving or reloading.",
      undefined,
      result.available ? "success" : "warning",
    );
  }
  function copyIdeas() {
    copy(
      [
        `${BRAND.name} — saved ideas`,
        ...savedIdeas.map(
          (s) =>
            `${s.title}\n${s.description}\n${s.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}\nNotice: ${s.observe}`,
        ),
      ].join("\n\n"),
    );
  }
  function copyPlan() {
    copy(
      [
        BRAND.name + " — my teaching plan",
        ...STATUSES.flatMap((status) => [
          "",
          status.label.toUpperCase(),
          ...STRATEGIES.filter((s) => state.stat[s.id] === status.id).map(
            (s) =>
              `${s.title}\n${s.steps.map((step, i) => `${i + 1}. ${step}`).join("\n")}\nNotice: ${s.observe}`,
          ),
        ]),
        "",
        "Choose a context and review with the learner. A teaching aid, not a diagnostic tool.",
      ].join("\n"),
    );
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="#" aria-label={`${BRAND.name} home`}>
            <Mark />
            <span>{BRAND.name}</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map(([label, id]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button variant="outline" asChild className="plan-nav">
              <a href="#plan" onClick={() => setPlanView("plan")}>
                <Bookmark size={17} /> My plan{" "}
                <span className="count">{planCount}</span>
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              aria-expanded={menu}
              aria-controls="mobile-navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menu && (
          <nav
            id="mobile-navigation"
            className="mobile-nav container"
            aria-label="Mobile navigation"
          >
            {[
              ...nav,
              ["Family talk", "families"],
              ["AI prompts", "prompts"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {label}
                <ChevronRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">
        <section className="hero container">
          <div className="hero-copy">
            <p className="eyebrow">EAL + learning support</p>
            <h1>
              Many languages.
              <br />
              Different minds.
              <br />
              <span className="hero-language">Learning</span>{" "}
              <span className="hero-learning">together.</span>
            </h1>
            <p className="hero-lead">{BRAND.subtitle}</p>
            <p className="hero-description">
              Two areas of expertise. One shared learner. Find something to try,
              understand why it may help, and bring a new perspective to your
              next lesson.
            </p>
            <div className="hero-buttons">
              <Button asChild>
                <a href="#finder">
                  Find a starting point <ChevronRight size={17} />
                </a>
              </Button>
              <a className="text-link" href="#perspectives">
                Learn from the other perspective <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="trust-row">
              <span>
                <ShieldCheck size={16} /> A teaching aid, not a diagnosis
              </span>
              <span>
                <Check size={16} /> No account needed
              </span>
            </div>
          </div>
          <LensExplorer
            situation={situation}
            strategy={firstStrategy}
            onTry={jump}
          />
        </section>
        <div className="intro-strip">
          <div className="container">
            <span>
              <Languages size={20} /> For EAL teachers
            </span>
            <span className="strip-plus">+</span>
            <span>
              <Layers3 size={20} /> For learning support teachers
            </span>
            <p>
              Build on what you know.
              <br className="strip-break" /> Explore what the other perspective
              adds.
            </p>
          </div>
        </div>
        <section id="finder" className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Start with the classroom</p>
              <h2>What are you noticing?</h2>
            </div>
            <p>
              Choose a familiar moment. Explore possible barriers and a few
              supports to try together.
            </p>
          </div>
          <div
            className="situation-chips"
            role="group"
            aria-label="Classroom situations"
          >
            {SITUATIONS.map((s) => (
              <button
                key={s.id}
                aria-pressed={s.id === situationId}
                onClick={() => setSituationId(s.id)}
              >
                {s.title}
              </button>
            ))}
          </div>
          <div className="finder-result" aria-live="polite" aria-atomic="true">
            <div className="finder-context" key={situation.id}>
              <div className="result-title">
                <Eye size={20} />
                <h3>{situation.title}</h3>
              </div>
              <div className="finder-lenses">
                <div className="lens-box language">
                  <h4>
                    <Languages size={18} /> Consider the language demands
                  </h4>
                  <p>{situation.language}</p>
                </div>
                <div className="lens-box attention">
                  <h4>
                    <Layers3 size={18} /> Consider learning & access
                  </h4>
                  <p>{situation.learning}</p>
                </div>
              </div>
              <p className="watch-note">
                <Eye size={18} />
                <span>
                  <strong>Notice before concluding</strong>
                  {situation.watch}
                </span>
              </p>
              <blockquote className="family-question">
                <MessageCircle size={19} />
                <span>
                  <span className="small-label">Ask the family</span>“
                  {situation.family}”
                </span>
              </blockquote>
            </div>
            <aside className="try-today">
              <span className="small-label">Small moves, shared purpose</span>
              <h3>Something to try today</h3>
              <p className="muted">Start with one. See what changes.</p>
              {situation.strategies.map((id) => {
                const s = STRATEGIES.find((s) => s.id === id)!;
                return (
                  <button key={id} className="try-row" onClick={() => jump(id)}>
                    <span className={`icon-tile ${s.needs[0]}`}>
                      <Lightbulb size={18} />
                    </span>
                    <span>{s.title}</span>
                    <ChevronRight size={17} />
                  </button>
                );
              })}
              <p className="finder-note">
                These are possibilities to explore, not explanations of a
                learner’s behaviour.
              </p>
            </aside>
          </div>
        </section>
        <section id="strategies" className="section section-soft">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Your classroom toolkit</p>
                <h2>One strategy. Both perspectives.</h2>
              </div>
              <p>
                Practical steps, the thinking behind them, and a question to
                help you review what works in context.
              </p>
            </div>
            {!storageAvailable && <StorageNotice onRetry={retrySave} />}
            <div className="library-controls">
              <div className="search-row">
                <label className="search-input">
                  <Search size={20} />
                  <span className="sr-only">Search strategies</span>
                  <input
                    type="search"
                    placeholder="Search an idea, a barrier, a strategy…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </label>
                <label className="moment-filter">
                  <span className="sr-only">Lesson moment</span>
                  <select
                    value={moment}
                    onChange={(e) => setMoment(e.target.value)}
                  >
                    <option value="">Any lesson moment</option>
                    {MOMENTS.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
                <button
                  className={`saved-toggle ${savedOnly ? "active" : ""}`}
                  aria-pressed={savedOnly}
                  onClick={() => setSavedOnly(!savedOnly)}
                >
                  <Bookmark
                    size={17}
                    fill={savedOnly ? "currentColor" : "none"}
                  />{" "}
                  Saved only
                </button>
              </div>
              <div
                className="need-filters"
                role="group"
                aria-label="Filter by area of support"
              >
                <button
                  className={`filter-chip ${!need ? "selected" : ""}`}
                  aria-pressed={!need}
                  onClick={() => setNeed("")}
                >
                  All areas
                </button>
                {NEEDS.map((n) => (
                  <button
                    className={`filter-chip ${n.id} ${need === n.id ? "selected" : ""}`}
                    key={n.id}
                    aria-pressed={need === n.id}
                    onClick={() => setNeed(need === n.id ? "" : n.id)}
                  >
                    {n.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="results-meta">
              <p role="status">
                Showing <strong>{filtered.length}</strong> of{" "}
                {STRATEGIES.length} strategies
              </p>
              {(query || need || moment || savedOnly) && (
                <button
                  className="text-link"
                  onClick={() => {
                    setQuery("");
                    setNeed("");
                    setMoment("");
                    setSavedOnly(false);
                  }}
                >
                  Clear filters <X size={15} />
                </button>
              )}
              <span className="muted save-hint">
                Save ideas for later. Add to your plan when you’re ready to try
                one.
              </span>
            </div>
            <div className="strategy-grid">
              {filtered.map((s) => (
                <StrategyCard
                  key={s.id}
                  strategy={s}
                  saved={state.fav.includes(s.id)}
                  storageAvailable={storageAvailable}
                  status={state.stat[s.id]}
                  open={opened.includes(s.id)}
                  highlighted={highlighted === s.id}
                  onSave={() => save(s.id)}
                  onAddToPlan={() => addToPlan(s.id)}
                  onViewPlan={() => setPlanView("plan")}
                  onStatus={(value) => status(s.id, value)}
                  onOpen={(open) =>
                    setOpened((prev) =>
                      open ? [...prev, s.id] : prev.filter((x) => x !== s.id),
                    )
                  }
                />
              ))}
            </div>
            {!filtered.length && (
              <div className="empty-state">
                <Search size={28} />
                <h3>
                  {savedOnly && !savedIdeas.length
                    ? "No saved ideas yet"
                    : "No strategies match yet"}
                </h3>
                <p>
                  {savedOnly && !savedIdeas.length
                    ? "Use Save idea on a strategy to keep it for later. You can add it to your plan when you’re ready."
                    : "Try a broader word or remove a filter."}
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery("");
                    setNeed("");
                    setMoment("");
                    setSavedOnly(false);
                  }}
                >
                  Show all strategies
                </Button>
              </div>
            )}
          </div>
        </section>
        <section id="perspectives" className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Fill your cup</p>
              <h2>Your expertise has a neighbour.</h2>
            </div>
            <p>
              You do not need to become the other specialist. A little shared
              understanding can change the next conversation.
            </p>
          </div>
          <div className="perspective-grid">
            <article className="perspective-card">
              <span className="icon-tile language">
                <Languages size={24} />
              </span>
              <p className="small-label">Coming from EAL?</p>
              <h3>Explore learning support</h3>
              <p>
                Language scaffolds matter. So do the demands of planning,
                sensory access, communication, and recording a response.
              </p>
              <ul>
                <li>
                  Look at the task and environment as well as the learner’s
                  English.
                </li>
                <li>
                  Ask the learner which supports help; a diagnostic label does
                  not prescribe a classroom strategy.
                </li>
                <li>
                  Notice participation and agency, rather than equating success
                  with quietness or stillness.
                </li>
              </ul>
              <div className="colleague-question">
                <span className="small-label">
                  Ask a learning support colleague
                </span>
                “What demands might I be missing, and how could we make this
                task more accessible?”
              </div>
            </article>
            <article className="perspective-card">
              <span className="icon-tile attention">
                <Layers3 size={24} />
              </span>
              <p className="small-label">Coming from learning support?</p>
              <h3>Explore multilingual learning</h3>
              <p>
                A learner’s English is one part of their language repertoire.
                Language development and learning needs deserve attention
                together.
              </p>
              <ul>
                <li>
                  Explore language use, schooling, and opportunities to learn
                  before interpreting a difficulty.
                </li>
                <li>
                  Invite home-language resources and family knowledge;
                  multilingualism is an asset.
                </li>
                <li>
                  Teach the language of the task explicitly while keeping access
                  to meaningful, challenging ideas.
                </li>
              </ul>
              <div className="colleague-question">
                <span className="small-label">Ask an EAL colleague</span>“Which
                language demands are hidden here, and how could we teach them
                more explicitly?”
              </div>
            </article>
          </div>
          <p className="perspective-note">
            <HeartHandshake size={18} />
            <span>
              Neurodiversity describes human variation. This resource explores
              classroom access without assuming a learner has, or needs, a
              diagnosis.
            </span>
          </p>
        </section>
        <Reflection
          state={state}
          update={update}
          copy={copy}
          storageAvailable={storageAvailable}
          onRetry={retrySave}
        />
        <section id="families" className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Partnership, in plain language</p>
              <h2>Make space for family knowledge.</h2>
            </div>
            <p>
              Start with strengths, describe what you have noticed, and invite a
              fuller picture. Ask which language and interpretation support the
              family prefers.
            </p>
          </div>
          <div className="family-grid">
            {FAMILY.map((f) => (
              <article className="family-card" key={f.title}>
                <MessageCircle size={22} />
                <h3>{f.title}</h3>
                <blockquote>“{f.say}”</blockquote>
                <p>
                  <span className="small-label">Avoid</span>
                  {f.avoid}
                </p>
                <Button variant="ghost" onClick={() => copy(f.say)}>
                  <Copy size={16} /> Copy conversation starter
                </Button>
              </article>
            ))}
          </div>
        </section>
        <section id="prompts" className="section prompt-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Optional planning support</p>
                <h2>A thoughtful starting prompt.</h2>
              </div>
              <p>
                Copy into an AI tool approved by your school. Use task
                information only, leave out student details, and review every
                suggestion.
              </p>
            </div>
            <div className="prompt-grid">
              {PROMPTS.map((p) => (
                <article className="prompt-card" key={p.title}>
                  <div className="prompt-icon">
                    <Sparkles size={18} />
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <Button variant="outline" onClick={() => copy(p.text)}>
                    <Copy size={16} /> Copy prompt
                  </Button>
                </article>
              ))}
            </div>
            <p className="prompt-note">
              These are editable planning prompts. AI output needs professional
              review and is not evidence about an individual learner.
            </p>
          </div>
        </section>
        <section id="plan" className="section container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A small plan, a useful next step</p>
              <h2>Take an idea into your classroom.</h2>
            </div>
            <div>
              <p>
                Save ideas for later. Add one to your plan when you’re ready to
                try it, then review it with the learner and team.
              </p>
              <Button
                variant="outline"
                onClick={planView === "plan" ? copyPlan : copyIdeas}
                disabled={planView === "plan" ? !planCount : !savedIdeas.length}
              >
                <Copy size={17} />{" "}
                {planView === "plan" ? "Copy my plan" : "Copy saved ideas"}
              </Button>
            </div>
          </div>
          <div
            className="plan-views"
            role="group"
            aria-label="Your ideas and plan"
          >
            <button
              aria-pressed={planView === "plan"}
              onClick={() => setPlanView("plan")}
            >
              My plan <span>{planCount}</span>
            </button>
            <button
              aria-pressed={planView === "saved"}
              onClick={() => setPlanView("saved")}
            >
              Saved ideas <span>{savedIdeas.length}</span>
            </button>
          </div>
          {!storageAvailable && <StorageNotice onRetry={retrySave} />}
          {planView === "plan" ? (
            <>
              {!planCount && (
                <div className="plan-start">
                  <p>
                    <strong>Your plan starts with one strategy.</strong> Choose
                    Add to plan on a strategy to start in Want to try. You can
                    change its status any time.
                  </p>
                  <Button asChild variant="outline">
                    <a href="#finder">
                      Find your first strategy <ChevronRight size={17} />
                    </a>
                  </Button>
                </div>
              )}
              <div className="plan-board">
                {STATUSES.map((column, i) => {
                  const cards = STRATEGIES.filter(
                    (s) => state.stat[s.id] === column.id,
                  );
                  return (
                    <div
                      className={`plan-column plan-${column.id}`}
                      key={column.id}
                    >
                      <div className="plan-column-heading">
                        <span className={`plan-dot dot-${i}`} />
                        <h3>{column.label}</h3>
                        <span>{cards.length}</span>
                      </div>
                      {cards.length ? (
                        cards.map((s) => (
                          <button
                            className="plan-item"
                            key={s.id}
                            onClick={() => jump(s.id)}
                          >
                            <span>{s.title}</span>
                            <ChevronRight size={16} />
                          </button>
                        ))
                      ) : (
                        <p className="plan-empty">
                          {
                            [
                              "An idea you want to explore.",
                              "A support you are testing.",
                              "Helpful here. Worth reviewing.",
                              "Useful information for your next try.",
                            ][i]
                          }
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="saved-ideas">
              {savedIdeas.length ? (
                savedIdeas.map((s) => (
                  <article className="saved-idea" key={s.id}>
                    <div className="saved-idea-title">
                      <span className="small-label">{s.moment}</span>
                      <h3>{s.title}</h3>
                      <button className="text-link" onClick={() => jump(s.id)}>
                        Read strategy <ChevronRight size={16} />
                      </button>
                    </div>
                    <div className="saved-idea-actions">
                      {state.stat[s.id] ? (
                        <a
                          className="text-link"
                          href="#plan"
                          onClick={() => setPlanView("plan")}
                        >
                          View plan <ChevronRight size={16} />
                        </a>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => addToPlan(s.id)}
                          aria-label={`Add to plan: ${s.title}`}
                        >
                          Add to plan
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => save(s.id)}
                        aria-label={`Remove saved idea: ${s.title}`}
                      >
                        <Bookmark size={18} fill="currentColor" />
                      </Button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="empty-state">
                  <Bookmark size={28} />
                  <h3>No saved ideas yet</h3>
                  <p>
                    Choose Save idea on any strategy to keep it here. Saving an
                    idea doesn’t add it to your plan.
                  </p>
                  <Button variant="outline" asChild>
                    <a href="#strategies">Browse strategies</a>
                  </Button>
                </div>
              )}
            </div>
          )}
          <div className="storage-note" role="status">
            <ShieldCheck size={17} />
            <p>
              {storageAvailable
                ? "Your plan and reflections stay in this browser. They do not sync between devices and may be cleared with browser data."
                : "Latest changes are kept for this session only. Copy your ideas, plan, and reflections before leaving or reloading."}
            </p>
          </div>
        </section>
        <section id="sources" className="section section-soft">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Keep learning</p>
                <h2>Good questions have foundations.</h2>
              </div>
              <p>
                These sources inform the principles behind this prototype. The
                classroom examples are editorial adaptations, not independently
                evaluated interventions.
              </p>
            </div>
            <div className="source-grid">
              {SOURCES.map((s) => (
                <a
                  className="source-card"
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  key={s.id}
                >
                  <span className="source-org">
                    {s.org}
                    <ExternalLink size={17} />
                  </span>
                  <h3>{s.title}</h3>
                  <p>{s.description}</p>
                  <span className="source-link">
                    Explore the original guidance <ArrowUpRight size={17} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="about-section container">
          <span className="icon-tile">
            <BookOpen size={23} />
          </span>
          <div>
            <p className="eyebrow">
              From classroom questions to shared practice
            </p>
            <h2>
              Built from curiosity.
              <br />
              Made for collaboration.
            </h2>
            <p>
              Multilingual Minded began with a question from nearly 20 years of
              classroom experience: how can EAL and learning support teachers
              learn more from each other? This is a growing collection of
              practical starting points, with room for reflection, family
              knowledge, and professional judgment.
            </p>
            <p className="about-credit">
              Federico Orozco{" "}
              <span>· EAL educator and multilingual learning designer</span>
            </p>
          </div>
        </section>
      </main>
      <footer>
        <div className="container footer-top">
          <a className="brand" href="#">
            <Mark />
            <span>{BRAND.name}</span>
          </a>
          <p>Language. Learning. Together.</p>
          <a href="mailto:hello@federicoorozco.co">
            Say hello <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="container footer-bottom">
          <span>Made by Federico Orozco</span>
          <span>A teaching aid, not a diagnostic tool.</span>
          <a href="https://scaffolded.app" target="_blank" rel="noreferrer">
            From the maker of Scaffold <ExternalLink size={14} />
          </a>
          <a
            href="https://github.com/LenguajeLabs-design/Multilingual-Minded"
            target="_blank"
            rel="noreferrer"
          >
            View the project <ExternalLink size={14} />
          </a>
        </div>
      </footer>
      <div
        className={`toast ${toast ? "visible" : ""}`}
        onMouseEnter={() => clearTimeout(toastTimer.current)}
        onFocusCapture={() => clearTimeout(toastTimer.current)}
        onMouseLeave={() => {
          toastTimer.current = setTimeout(() => setToast(null), 7000);
        }}
      >
        {toast &&
          (toast.kind === "warning" ? <Info size={19} /> : <Check size={19} />)}
        <p role="status" aria-live="polite">
          {toast?.message}
        </p>
        {toast?.action && (
          <a
            className="text-link"
            href="#plan"
            onClick={() => setPlanView(toast.action!.view)}
          >
            {toast.action.label} <ChevronRight size={16} />
          </a>
        )}
        {toast && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Dismiss notification"
            onClick={() => {
              clearTimeout(toastTimer.current);
              setToast(null);
            }}
          >
            <X size={18} />
          </Button>
        )}
      </div>
      <dialog
        ref={fallbackDialog}
        className="copy-dialog"
        aria-labelledby="copy-title"
        onCancel={() => setCopyFallback("")}
        onClose={() => setCopyFallback("")}
      >
        <h2 id="copy-title">Copy your text</h2>
        <p>
          Your browser could not copy automatically. Select the text below and
          use your device’s copy command.
        </p>
        <textarea
          ref={fallbackRef}
          value={copyFallback}
          readOnly
          rows={10}
          aria-label="Text to copy"
        />
        <Button onClick={() => fallbackDialog.current?.close()}>Done</Button>
      </dialog>
    </>
  );
}
