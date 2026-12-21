import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  GraduationCap,
  Home,
  Info,
  Library as LibraryIcon,
  MessageCircle,
  Search,
  Users,
  X,
} from "lucide-react";
import { flushSync } from "react-dom";
import {
  BRAND,
  MOMENTS,
  NEEDS,
  PROMPTS,
  SOURCES,
  STATUSES,
} from "./data/content";
import { STRATEGIES, ALL_STRATEGIES } from "./data/strategies";
import { PUBLIC_RESOURCES } from "./data/library/catalog";
import { SITUATIONS } from "./data/situations";
import type { Profile, Status } from "./data/types";
import { filterStrategies, reflectionToMeeting } from "./lib/state";
import { useSavedState } from "./lib/useSavedState";
import { useHashRoute } from "./lib/routes";
import { Button } from "./components/ui/button";
import { NoticeHome } from "./components/NoticeHome";
import { Splash } from "./components/Splash";
import { TodayGuide } from "./components/TodayGuide";
import { LensProvider, LensSwitch } from "./components/Lens";
import { StrategyCard } from "./components/StrategyCard";
import { StrategyDrawer, strategyText } from "./components/StrategyDrawer";
import { Drawer } from "./components/Drawer";
import { PlanContent, type PlanView } from "./components/PlanContent";
import { PrintOutput, type PrintJob } from "./components/PrintOutput";
import { Reflection } from "./components/Reflection";
import { StorageNotice } from "./components/StorageNotice";
import { Families } from "./components/Families";
import { About } from "./components/About";
import { HowWeKnow } from "./components/HowWeKnow";
import { scrollToSection } from "./lib/scroll";
import { IconBadge, PageHero, VennMark, type Tone } from "./components/Visuals";
import { Bookmark as PlanBookmark, SearchCheck, Sparkles } from "lucide-react";
import { Lightbulb as HeroLightbulb, Users as HeroUsers } from "lucide-react";
import { Learn } from "./components/Learn";
import { PRIMERS } from "./data/primers";
import { Meetings } from "./components/Meetings";
import { emptyMeeting, useMeetings } from "./lib/meetings";
import { EvidenceGuide } from "./components/Evidence";
const Library = lazy(() => import("./components/Library"));
type Toast = {
  message: string;
  kind: "success" | "warning";
  action?: { label: string; view: PlanView };
};
// The desktop Library menu item appears once at least one resource is approved.
// It always shows in local development so editors can review candidates.
const SHOW_LIBRARY = PUBLIC_RESOURCES.length > 0 || import.meta.env.DEV;
const navigation = [
  { path: "/", label: "Notice", icon: Home },
  { path: "/strategies", label: "Strategies", icon: BookOpen },
  { path: "/plan-together", label: "Plan together", icon: Users },
  { path: "/families", label: "Families", icon: MessageCircle },
  { path: "/learn", label: "Learn", icon: GraduationCap },
  { path: "/library", label: "Library", icon: LibraryIcon },
].filter((item) => item.path !== "/library" || SHOW_LIBRARY);
const phoneNavigation = navigation.filter((item) => item.path !== "/library");
export default function App() {
  return (
    <LensProvider>
      <Application />
    </LensProvider>
  );
}
function Application() {
  const meetings = useMeetings();
  const { state, storageAvailable, update } = useSavedState();
  const { route, navigate } = useHashRoute();
  const navPage = route.page === "/notice" ? "/" : route.page;
  const [query, setQuery] = useState(""),
    [need, setNeed] = useState(""),
    [moment, setMoment] = useState(""),
    [savedOnly, setSavedOnly] = useState(false),
    [showAll, setShowAll] = useState(false);
  const [meetingOpen, setMeetingOpen] = useState(false);
  const [meetingRequest, setMeetingRequest] = useState({ n: 0, notice: "" });
  function sendToMeeting(profile: Profile) {
    const from = reflectionToMeeting(profile);
    if (meetings.draft.id) meetings.start();
    const d = meetings.draft.id ? emptyMeeting() : meetings.draft;
    const join = (a: string, b: string) => [a.trim(), b].filter(Boolean).join("\n");
    meetings.patch({
      initials: d.initials || from.initials,
      strengths: join(d.strengths, from.strengths),
      family: join(d.family, from.family),
      observe: join(d.observe, from.observe),
    });
    const filled = [
      from.strengths && "Strengths (step 1)",
      from.observe && "What the classroom teacher will observe (step 6)",
      from.family && "What the family said (step 7)",
    ].filter(Boolean);
    setMeetingRequest((r) => ({
      n: r.n + 1,
      notice: filled.length
        ? `Your look-for notes are in: ${filled.join(", ")}. Check and edit them as you go.`
        : "Nothing to carry over yet. Mark look-fors or add notes, or plan from here.",
    }));
  }
  const [planOpen, setPlanOpen] = useState(false),
    [planView, setPlanView] = useState<PlanView>("plan");
  const [toast, setToast] = useState<Toast | null>(null),
    [copyFallback, setCopyFallback] = useState(""),
    [printJob, setPrintJob] = useState<PrintJob | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const fallbackRef = useRef<HTMLTextAreaElement>(null);
  const fallbackDialog = useRef<HTMLDialogElement>(null);
  const returnPage = useRef("/strategies");
  const previousPage = useRef(route.page);
  const planCount = ALL_STRATEGIES.filter((s) => state.stat[s.id]).length;
  const savedIdeas = ALL_STRATEGIES.filter((s) => state.fav.includes(s.id));
  const drawerStrategy = ALL_STRATEGIES.find((s) => s.id === route.strategy);
  const displayPage = drawerStrategy ? returnPage.current : route.page;
  const situation = route.situation
    ? SITUATIONS.find((s) => s.id === route.situation)
    : undefined;
  const filtered = filterStrategies(
    savedOnly ? ALL_STRATEGIES : STRATEGIES,
    query,
    need,
    moment,
    savedOnly,
    state.fav,
  ).filter((s) => !situation || situation.strategies.includes(s.id));
  useEffect(() => () => clearTimeout(toastTimer.current), []);
  useEffect(() => {
    const name =
      navigation.find((n) => n.path === navPage)?.label ||
      (route.page === "/evidence" ? "How we know" : "About");
    if (route.page !== "/library")
      document.title = `${drawerStrategy?.title || name} · ${BRAND.name}`;
    if (!route.strategy && previousPage.current !== route.page) {
      const anchoredDestination =
        (route.page === "/evidence" &&
          SOURCES.some((s) => s.id === route.sourceId)) ||
        (route.page === "/learn" &&
          PRIMERS.some((p) => p.id === route.primerId));
      if (!anchoredDestination)
        window.scrollTo({ top: 0, behavior: "instant" });
      previousPage.current = route.page;
    }
  }, [route.page, route.sourceId, route.primerId, navPage, drawerStrategy]);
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
    clearTimeout(toastTimer.current);
    setToast({ message, action, kind });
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
    const label = STATUSES.find((v) => v.id === result.state.stat[id])!.label;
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
  function openStrategy(id: string) {
    returnPage.current = route.page;
    setPlanOpen(false);
    navigate(`/strategies/${id}`);
  }
  function closeStrategy() {
    navigate(returnPage.current, true);
  }
  /** Move to a page and, once it has rendered, bring a section into view. */
  function go(path: string, anchor?: string, focusId?: string) {
    navigate(path);
    if (anchor) window.setTimeout(() => scrollToSection(anchor, focusId), 80);
  }
  function openPlan(view: PlanView = "plan") {
    if (route.strategy) navigate("/strategies", true);
    setPlanView(view);
    setPlanOpen(true);
  }
  function print(job: PrintJob) {
    flushSync(() => setPrintJob(job));
    window.print();
  }
  function copyPlan() {
    copy(
      planView === "saved"
        ? [`${BRAND.name} — saved ideas`, ...savedIdeas.map(strategyText)].join(
            "\n\n",
          )
        : [
            `${BRAND.name} — my teaching plan`,
            ...STATUSES.flatMap((status) => [
              status.label,
              ...ALL_STRATEGIES.filter(
                (s) => state.stat[s.id] === status.id,
              ).map(strategyText),
            ]),
          ].join("\n\n"),
    );
  }
  function Feedback() {
    return (
      <div
        className={`toast ${toast ? "visible" : ""}`}
        onMouseEnter={() => clearTimeout(toastTimer.current)}
        onFocusCapture={() => clearTimeout(toastTimer.current)}
        onMouseLeave={() => {
          clearTimeout(toastTimer.current);
          toastTimer.current = setTimeout(() => setToast(null), 7000);
        }}
      >
        {toast &&
          (toast.kind === "warning" ? <Info size={19} /> : <Check size={19} />)}
        <p role="status" aria-live="polite">
          {toast?.message}
        </p>
        {toast?.action && (
          <button
            className="text-link"
            onClick={() => openPlan(toast.action!.view)}
          >
            {toast.action.label}
            <ChevronRight size={16} />
          </button>
        )}
        {toast && (
          <Button
            size="icon"
            variant="ghost"
            aria-label="Dismiss notification"
            onClick={() => setToast(null)}
          >
            <X size={18} />
          </Button>
        )}
      </div>
    );
  }
  const heading = (title: string, desc: string) => (
    <PageHero
      icon={title === "Plan together" ? HeroUsers : HeroLightbulb}
      title={title}
      desc={desc}
    />
  );
  let page: ReactNode;
  if (displayPage === "/")
    page = (
      <>
        <Splash onNotice={() => go("/notice", "notice-tool", "notice-search")} />
        <TodayGuide
          onGo={go}
          planCount={planCount}
          savedCount={savedIdeas.length}
          onOpenPlan={() => openPlan()}
        />
      </>
    );
  else if (displayPage === "/notice")
    page = (
      <NoticeHome
        onStrategy={openStrategy}
        onAll={(id) => navigate(`/strategies?situation=${id}`)}
      />
    );
  else if (displayPage === "/strategies")
    page = (
      <section className="workspace container">
        {heading(
          "Find a strategy",
          "Choose one support. Try it with the learner, then review what changed.",
        )}
        <p className="start-hint">
          Not sure where to start?{" "}
          <a className="text-link" href="#/notice">
            Start from a classroom moment
          </a>
        </p>
        <LensSwitch />
        {!storageAvailable && <StorageNotice onRetry={retrySave} />}
        <div className="library-controls">
          <div className="search-row">
            <label className="search-input">
              <Search size={20} />
              <span className="sr-only">Search strategies</span>
              <input
                type="search"
                placeholder="Search a strategy or classroom demand…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowAll(false);
                }}
              />
            </label>
            <label>
              <span className="sr-only">Lesson moment</span>
              <select
                value={moment}
                onChange={(e) => {
                  setMoment(e.target.value);
                  setShowAll(false);
                }}
              >
                <option value="">Any lesson moment</option>
                {MOMENTS.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </label>
            <button
              className="saved-toggle"
              aria-pressed={savedOnly}
              onClick={() => {
                setSavedOnly(!savedOnly);
                setShowAll(false);
              }}
            >
              <Bookmark size={17} /> Saved only
            </button>
          </div>
          <div
            className="need-filters"
            role="group"
            aria-label="Filter by area of support"
          >
            <button
              className="filter-chip"
              aria-pressed={!need}
              onClick={() => setNeed("")}
            >
              All areas
            </button>
            {NEEDS.map((n) => (
              <button
                key={n.id}
                className="filter-chip"
                aria-pressed={need === n.id}
                onClick={() => {
                  setNeed(need === n.id ? "" : n.id);
                  setShowAll(false);
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
          {situation && (
            <p>
              Strategies for {situation.title}.{" "}
              <button
                className="text-link"
                onClick={() => navigate("/strategies")}
              >
                Clear situation
              </button>
            </p>
          )}
        </div>
        <div className="results-meta" role="status">
          Showing {Math.min(filtered.length, showAll ? filtered.length : 9)} of{" "}
          {filtered.length} strategies
          <p className="save-hint">
            Save ideas for later. Add to your plan when you’re ready to try one.
          </p>
        </div>
        <div className="strategy-grid">
          {filtered.slice(0, showAll ? filtered.length : 9).map((s) => (
            <StrategyCard
              key={s.id}
              strategy={s}
              saved={state.fav.includes(s.id)}
              storageAvailable={storageAvailable}
              status={state.stat[s.id]}
              onOpen={() => openStrategy(s.id)}
              onSave={() => save(s.id)}
              onAddToPlan={() => addToPlan(s.id)}
              onStatus={(v) => status(s.id, v)}
              onViewPlan={() => openPlan()}
            />
          ))}
        </div>
        {!showAll && filtered.length > 9 && (
          <Button
            className="show-all"
            variant="outline"
            onClick={() => setShowAll(true)}
          >
            Show all {filtered.length}
          </Button>
        )}
        {!filtered.length && (
          <div className="empty-state">
            <h2>
              {savedOnly && !savedIdeas.length
                ? "No saved ideas yet"
                : "No strategies match yet"}
            </h2>
            <p>Try a broader word or remove a filter.</p>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setNeed("");
                setMoment("");
                setSavedOnly(false);
                navigate("/strategies");
              }}
            >
              Show all strategies
            </Button>
          </div>
        )}
        <EvidenceGuide />
      </section>
    );
  else if (displayPage === "/plan-together")
    page = (
      <section className="workspace">
        {" "}
        <div className="container">
          {heading(
            "Plan together",
            "Compare observations. Agree who will try one language support and one access change.",
          )}
          <nav className="choice-grid" aria-label="Choose what you need">
            {[
              {
                id: "plan-meeting",
                icon: HeroUsers,
                tone: "learning",
                title: "Run a planning meeting",
                desc: "Eight short steps to one shared plan.",
              },
              {
                id: "reflect",
                icon: SearchCheck,
                tone: "both",
                title: "Think through one learner",
                desc: "Eight look-fors to guide the conversation.",
              },
              {
                id: "ai-prompts",
                icon: Sparkles,
                tone: "eal",
                title: "Draft materials with AI",
                desc: "Copyable prompts with no student details.",
              },
              {
                id: "",
                icon: PlanBookmark,
                tone: "eal",
                title: `Review my plan${planCount ? ` (${planCount})` : ""}`,
                desc: "See what you’re trying and update it.",
              },
            ].map((c) => (
              <button
                type="button"
                key={c.title}
                className={`choice-card tone-${c.tone}`}
                onClick={() => (c.id ? scrollToSection(c.id) : openPlan())}
              >
                <IconBadge icon={c.icon} tone={c.tone as Tone} size={20} />
                <strong>{c.title}</strong>
                <span>{c.desc}</span>
              </button>
            ))}
          </nav>
          <div id="plan-meeting" className="anchor-section">
          <Meetings
            feedback={<Feedback />}
            onOpenChange={setMeetingOpen}
            openRequest={meetingRequest}
            model={meetings}
            copy={copy}
            print={(title, text) => print({ kind: "text", title, text })}
          />
          </div>
        </div>
        <Reflection
          state={state}
          update={update}
          copy={copy}
          storageAvailable={storageAvailable}
          onRetry={retrySave}
          onSendToMeeting={sendToMeeting}
        />
        <div className="container prompt-section" id="ai-prompts">
          <h2>Optional AI planning prompts</h2>
          <p>
            Use task information only in a tool approved by your school. Leave
            out student details and review every suggestion.
          </p>
          <div className="content-grid">
            {PROMPTS.map((p) => (
              <article className="plain-card" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <Button variant="outline" onClick={() => copy(p.text)}>
                  <Copy size={16} /> Copy prompt
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  else if (displayPage === "/families") page = <Families copy={copy} />;
  else if (displayPage === "/learn")
    page = <Learn key={route.primerId} primerId={route.primerId} />;
  else if (displayPage === "/library")
    page = (
      <Suspense
        fallback={
          <p className="workspace container" role="status">
            Loading library…
          </p>
        }
      >
        <Library route={route} copy={copy} />
      </Suspense>
    );
  else if (displayPage === "/evidence")
    page = <HowWeKnow sourceId={route.sourceId} />;
  else page = <About />;
  return (
    <>
      <div className="app-shell">
        <a
          className="skip-link"
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main")?.focus();
            document.getElementById("main")?.scrollIntoView();
          }}
        >
          Skip to content
        </a>
        <header className="site-header">
          <div className="container header-inner">
            <a
              className="brand"
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
            >
              <span className="small-mark" aria-hidden="true">
                <VennMark size={22} />
              </span>
              <span>Multilingual Minded</span>
            </a>
            <nav className="desktop-nav" aria-label="Main navigation">
              {navigation.map((n) => (
                <a
                  key={n.path}
                  href={`#${n.path}`}
                  aria-current={navPage === n.path ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(n.path);
                  }}
                >
                  {n.label}
                </a>
              ))}
            </nav>
            <Button
              variant="outline"
              className="plan-nav"
              onClick={() => openPlan()}
            >
              <Bookmark size={17} />
              Plan <span>{planCount}</span>
            </Button>
          </div>
        </header>
        <main id="main" tabIndex={-1}>
          {page}
        </main>
        <footer className="site-footer container">
          <VennMark size={18} />
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              navigate("/about");
            }}
          >
            About
          </a>
          <a
            href="#/evidence"
            onClick={(e) => {
              e.preventDefault();
              navigate("/evidence");
            }}
          >
            How we know
          </a>
          <a href="#/library">Library</a>
          <a href="mailto:hello@federicoorozco.co">hello@federicoorozco.co</a>
          <a href="mailto:hello@federicoorozco.co?subject=Multilingual%20Minded%20feedback">
            Send feedback
          </a>
          <a href="https://scaffolded.app" target="_blank" rel="noreferrer">
            From the maker of Scaffold
          </a>
          <p>A teaching aid, not a diagnosis</p>
          <span className="mono-tag">v1.0</span>
        </footer>
        <nav className="bottom-nav" aria-label="Main navigation on phones">
          {phoneNavigation.map((n) => {
            const Icon = n.icon;
            return (
              <a
                key={n.path}
                href={`#${n.path}`}
                aria-current={navPage === n.path ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(n.path);
                }}
              >
                <Icon size={20} />
                <span>{n.label}</span>
              </a>
            );
          })}
        </nav>
      </div>
      {!planOpen && !drawerStrategy && !meetingOpen && <Feedback />}
      {drawerStrategy && (
        <StrategyDrawer
          strategy={drawerStrategy}
          saved={state.fav.includes(drawerStrategy.id)}
          available={storageAvailable}
          status={state.stat[drawerStrategy.id]}
          onClose={closeStrategy}
          onSave={() => save(drawerStrategy.id)}
          onAdd={() => addToPlan(drawerStrategy.id)}
          onStatus={(v) => status(drawerStrategy.id, v)}
          copy={copy}
          onPrint={(s) => print({ kind: "strategy", strategy: s })}
          onViewPlan={() => openPlan()}
          feedback={<Feedback />}
          onOpenStrategy={(id) => navigate(`/strategies/${id}`, true)}
          onPlanMeeting={() => go("/plan-together", "plan-meeting")}
        />
      )}
      {planOpen && (
        <Drawer title="My plan" onClose={() => setPlanOpen(false)} wide>
          <div className="drawer-content">
            {!storageAvailable && <StorageNotice onRetry={retrySave} />}
            <PlanContent
              state={state}
              view={planView}
              setView={setPlanView}
              onOpen={openStrategy}
              onSave={save}
              onAdd={addToPlan}
              onStatus={status}
              onBrowse={() => {
                setPlanOpen(false);
                navigate("/strategies");
              }}
              copy={copyPlan}
              print={() => print({ kind: "plan", state })}
            />
            <section className="plan-shared">
              <h3>Shared plan</h3>
              <p>
                Agree a learning goal, one access change, one language support,
                responsibilities and a review date.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setPlanOpen(false);
                  navigate("/plan-together");
                }}
              >
                Plan together <ChevronRight size={17} />
              </Button>
            </section>
            <Feedback />
          </div>
        </Drawer>
      )}
      <dialog
        ref={fallbackDialog}
        className="copy-dialog"
        aria-labelledby="copy-title"
        onCancel={() => setCopyFallback("")}
        onClose={() => setCopyFallback("")}
      >
        <h2 id="copy-title">Copy your text</h2>
        <p>
          Your browser could not copy automatically. Select the text and use
          your device’s copy command.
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
      <PrintOutput job={printJob} />
    </>
  );
}
