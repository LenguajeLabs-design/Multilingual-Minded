import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Clock3,
  ExternalLink,
  Library as LibraryIcon,
  Play,
  Search,
  Share2,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SOURCES } from "../data/content";
import { COLLECTIONS } from "../data/library/collections";
import {
  loadLibraryResources,
  PUBLIC_RESOURCES,
} from "../data/library/catalog";
import {
  AUDIENCES,
  RELEVANCE,
  RESOURCE_TYPES,
  TOPICS,
} from "../data/library/taxonomy";
import type { LibraryResource } from "../data/library/types";
import {
  durationLabel,
  EMPTY_FILTERS,
  filterResources,
  libraryUrl,
  shareLibraryUrl,
  useLibraryState,
} from "../lib/library";
import type { Route } from "../lib/routes";
import { Button } from "./ui/button";
import { ResourceCard } from "./ResourceCard";
import "./library.css";

interface Props {
  route: Route;
  copy: (text: string) => Promise<void>;
}
export default function Library({ route, copy }: Props) {
  const review = import.meta.env.DEV && route.review;
  const { state, update, available } = useLibraryState();
  const [loaded, setLoaded] = useState({
    review: false,
    resources: PUBLIC_RESOURCES,
  });
  const [loading, setLoading] = useState(true),
    [loadError, setLoadError] = useState(false),
    [message, setMessage] = useState("");
  const [confirmClear, setConfirmClear] = useState(false),
    [player, setPlayer] = useState("");
  const titleRef = useRef<HTMLHeadingElement>(null);
  const previousLocation = useRef("");
  const resources =
    loaded.review === review ? loaded.resources : PUBLIC_RESOURCES;
  const resource = resources.find((r) => r.id === route.resourceId);
  const collection = COLLECTIONS.find((c) => c.id === route.collectionId);
  const { libraryView: view } = route;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLoadError(false);
    loadLibraryResources(review)
      .then((data) => {
        if (active) setLoaded({ review, resources: data });
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [review]);
  useEffect(() => {
    const key = `${view}/${route.resourceId}/${route.collectionId}/${review}/${view === "watch" ? resource?.id || "unavailable" : ""}`;
    document.title = `${resource?.title || collection?.title || (view === "saved" ? "Saved resources" : view === "history" ? "Learning history" : "Library")} · Multilingual Minded`;
    if (previousLocation.current !== key) {
      window.scrollTo({ top: 0, behavior: "instant" });
      if (titleRef.current) {
        titleRef.current.focus({ preventScroll: true });
        previousLocation.current = key;
      }
      setPlayer("");
      setConfirmClear(false);
      setMessage("");
    }
  }, [
    view,
    route.resourceId,
    route.collectionId,
    review,
    resource?.title,
    collection?.title,
    loading,
  ]);
  useEffect(() => {
    if (!resource) return;
    // Record a visit to the detail page; this never marks a video as watched.
    update((s) => ({
      ...s,
      viewed: [
        { id: resource.id, at: new Date().toISOString() },
        ...s.viewed.filter((v) => v.id !== resource.id),
      ].slice(0, 100),
    }));
    // The updater is stable, so only opening a different resource records a visit.
  }, [resource?.id, update]);

  function save(r: LibraryResource) {
    const wasSaved = state.saved.includes(r.id);
    const persisted = update((s) => ({
      ...s,
      saved: wasSaved
        ? s.saved.filter((id) => id !== r.id)
        : [...s.saved, r.id],
    }));
    setMessage(
      persisted
        ? wasSaved
          ? "Resource removed from saved resources."
          : "Resource saved on this device."
        : "Change kept for this session. This browser could not save it.",
    );
  }
  function card(r: LibraryResource) {
    return (
      <ResourceCard
        key={r.id}
        resource={r}
        saved={state.saved.includes(r.id)}
        completed={state.completed.includes(r.id)}
        review={review}
        onSave={() => save(r)}
      />
    );
  }
  function grid(items: LibraryResource[]) {
    return <div className="resource-grid">{items.map(card)}</div>;
  }
  const selectedFilters =
    Object.values(state.filters).some(Boolean) || !!route.research;
  const filtered = filterResources(resources, state.filters, route.research);
  function setFilter(key: keyof typeof state.filters, value: string) {
    update((s) => ({ ...s, filters: { ...s.filters, [key]: value } }));
  }
  const collectionCards = (
    <div className="library-collection-grid">
      {COLLECTIONS.map((c, i) => {
        const count = c.resourceIds.filter((id) =>
          resources.some((r) => r.id === id),
        ).length;
        return (
          <article className="library-collection" key={c.id}>
            <span className="collection-number">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3>
              <a href={libraryUrl(`/collections/${c.id}`, review)}>
                {c.title}
                <ArrowRight size={19} />
              </a>
            </h3>
            <p>{c.introduction}</p>
            <span className="small-note">
              {count
                ? `${count} resources · Suggested sequence`
                : "Resources under editorial review"}
            </span>
          </article>
        );
      })}
    </div>
  );
  const heading = (title: string, text: string) => (
    <div className="page-intro">
      <h1 ref={titleRef} tabIndex={-1}>
        {title}
      </h1>
      <p>{text}</p>
    </div>
  );
  const empty = (title: string, text: string) => (
    <div className="library-empty">
      <BookOpen size={30} strokeWidth={1.5} />
      <h2>{title}</h2>
      <p>{text}</p>
      <a className="text-link" href={libraryUrl("", review)}>
        Explore the library <ArrowRight size={17} />
      </a>
    </div>
  );

  let content;
  if (loading && view === "watch" && !resource)
    content = <p role="status">Loading resource…</p>;
  else if (view === "watch" && resource) {
    const r = resource,
      isVideo = r.resourceType === "video" || r.resourceType === "webinar";
    const related = resources
      .filter(
        (other) =>
          other.id !== r.id &&
          (r.relatedResourceIds.includes(other.id) ||
            other.topics.some((t) => r.topics.includes(t))),
      )
      .slice(0, 3);
    content = (
      <>
        <a className="library-back text-link" href={libraryUrl("", review)}>
          <ArrowLeft size={17} /> All resources
        </a>
        <div className="library-detail-header">
          <span className="library-eyebrow">
            {RESOURCE_TYPES[r.resourceType]} · {r.publisher}
          </span>
          {heading(
            r.title,
            r.creator ? `By ${r.creator}` : `Published by ${r.publisher}`,
          )}
          <div className="library-actions">
            <Button
              variant="outline"
              aria-pressed={state.saved.includes(r.id)}
              onClick={() => save(r)}
            >
              <Bookmark
                size={17}
                fill={state.saved.includes(r.id) ? "currentColor" : "none"}
              />
              {state.saved.includes(r.id) ? "Saved" : "Save for later"}
            </Button>
            <Button
              variant="ghost"
              onClick={() =>
                copy(
                  `${shareLibraryUrl(`/watch/${r.id}`)}${review ? "?review=1" : ""}`,
                )
              }
            >
              <Share2 size={17} /> Copy link
            </Button>
            <Button
              variant="ghost"
              aria-pressed={state.completed.includes(r.id)}
              onClick={() => {
                const done = state.completed.includes(r.id);
                const ok = update((s) => ({
                  ...s,
                  completed: done
                    ? s.completed.filter((id) => id !== r.id)
                    : [...s.completed, r.id],
                }));
                setMessage(
                  ok
                    ? done
                      ? "Completion removed."
                      : "Marked complete on this device."
                    : "Completion changed for this session. This browser could not save it.",
                );
              }}
            >
              <Check size={17} />
              {state.completed.includes(r.id) ? "Completed" : "Mark complete"}
            </Button>
          </div>
        </div>
        <div className="library-detail-grid">
          <div>
            <div className="library-source-panel">
              {r.embedUrl && player === r.id ? (
                <>
                  <iframe
                    src={r.embedUrl}
                    title={r.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    allow="fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                  <Button variant="ghost" onClick={() => setPlayer("")}>
                    Unload video
                  </Button>
                </>
              ) : (
                <>
                  <span className="source-panel-icon">
                    {isVideo ? <Play size={30} /> : <BookOpen size={30} />}
                  </span>
                  <h2>
                    {isVideo
                      ? "Watch at the original source"
                      : "Read at the original source"}
                  </h2>
                  <p>
                    {r.sourceSection
                      ? `On the ${r.publisher} page, find “${r.sourceSection}” and select “${r.title}”.`
                      : isVideo
                        ? "The original player and any available captions are provided by the publisher."
                        : "Open the full resource on the publisher’s website."}
                  </p>
                  <Button asChild>
                    <a
                      href={r.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {isVideo
                        ? r.sourceSection
                          ? `Watch on ${r.publisher}`
                          : "Open video"
                        : "Open resource"}{" "}
                      <ExternalLink size={17} />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Button>
                  {r.embedUrl && (
                    <Button variant="outline" onClick={() => setPlayer(r.id)}>
                      Load video here
                    </Button>
                  )}
                  <p className="small-note">
                    {r.embedUrl
                      ? "Loading the player connects to the video provider."
                      : "No external player loads on this page."}{" "}
                    Availability varies by network and region.
                  </p>
                </>
              )}
            </div>
            <div className="library-editorial">
              <p className="library-eyebrow">
                {r.editorialStatus === "pending-review"
                  ? "Draft editorial notes · Awaiting human review"
                  : "Multilingual Minded editorial notes"}
              </p>
              <p className="small-note">
                Our summary and suggested applications are separate from the
                creator’s own words.
              </p>
              <section>
                <h2>About this resource</h2>
                <p>{r.description}</p>
              </section>
              <section>
                <h2>Why it matters</h2>
                <p>{r.whyItMatters}</p>
              </section>
              {[
                ["Points to consider", r.keyTakeaways],
                ["Try in the classroom", r.classroomApplications],
                ["Consider at home", r.familyApplications],
                ["Reflect together", r.reflectionQuestions],
              ].map(([title, items]) =>
                (items as string[]).length ? (
                  <section key={title as string}>
                    <h2>{title as string}</h2>
                    <ul>
                      {(items as string[]).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </section>
                ) : null,
              )}
            </div>
          </div>
          <aside className="library-resource-info">
            <h2>Before you begin</h2>
            <dl>
              <dt>Relevance</dt>
              <dd>
                {RELEVANCE[r.relevance].label}
                <p>{RELEVANCE[r.relevance].explanation}</p>
              </dd>
              <dt>For</dt>
              <dd>
                {r.audiences
                  .map((id) => AUDIENCES.find((a) => a.id === id)?.label)
                  .join(", ")}
              </dd>
              <dt>Language</dt>
              <dd>{r.language || "Not verified"}</dd>
              {isVideo && (
                <>
                  <dt>Duration</dt>
                  <dd>{durationLabel(r.durationSeconds)}</dd>
                  <dt>Captions</dt>
                  <dd>
                    {r.captionStatus === "verified"
                      ? r.captionLanguages.join(", ")
                      : r.captionStatus === "unavailable"
                        ? "Not available at last review"
                        : "Not verified; check the original player"}
                  </dd>
                  <dt>Transcript</dt>
                  <dd>
                    {r.transcriptUrl ? (
                      <a
                        className="text-link"
                        href={r.transcriptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Open publisher transcript <ExternalLink size={14} />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    ) : (
                      "Not verified"
                    )}
                  </dd>
                </>
              )}
              <dt>Published</dt>
              <dd>{r.publicationDate || "Date not verified"}</dd>
              <dt>Publisher page checked</dt>
              <dd>{r.lastVerified || "Not yet verified"}</dd>
            </dl>
            {review && (
              <details className="library-verification">
                <summary>Source verification notes</summary>
                <p>{r.verification.note}</p>
                <a
                  className="text-link"
                  href={r.verification.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Publisher verification page <ExternalLink size={14} />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </details>
            )}
            {r.collectionIds.length > 0 && (
              <section className="library-research">
                <h2>Continue with a collection</h2>
                <ul>
                  {r.collectionIds.map((id) => {
                    const c = COLLECTIONS.find((c) => c.id === id);
                    return c ? (
                      <li key={id}>
                        <a
                          className="text-link"
                          href={libraryUrl(`/collections/${id}`, review)}
                        >
                          {c.title}
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </section>
            )}
            {r.relatedResearchIds.length > 0 && (
              <section className="library-research">
                <h2>Related research and guidance</h2>
                <p>{r.researchConnectionNote}</p>
                <ul>
                  {r.relatedResearchIds.map((id) => {
                    const source = SOURCES.find((s) => s.id === id);
                    return source ? (
                      <li key={id}>
                        <a
                          className="text-link"
                          href={`#/evidence?source=${id}`}
                        >
                          {source.org}: {source.title}
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
                <p className="small-note">
                  Further reading, not evidence that a study tested this
                  resource or these applications.
                </p>
              </section>
            )}
          </aside>
        </div>
        {related.length > 0 && (
          <section className="library-section">
            <h2>Explore the same topic</h2>
            {grid(related)}
          </section>
        )}
      </>
    );
  } else if (view === "collections")
    content = (
      <>
        {heading(
          "Learn with a little direction",
          "Six collections to help you connect ideas, discuss what matters and choose one next step.",
        )}
        {collectionCards}
      </>
    );
  else if (view === "collection" && collection) {
    const sequence = collection.resourceIds.flatMap(
      (id) => resources.find((r) => r.id === id) || [],
    );
    const done = sequence.filter((r) => state.completed.includes(r.id)).length;
    content = (
      <>
        <a
          className="text-link library-back"
          href={libraryUrl("/collections", review)}
        >
          <ArrowLeft size={17} /> All collections
        </a>
        {heading(collection.title, collection.introduction)}
        <div className="library-collection-intro">
          <div>
            <h2>What you’ll explore</h2>
            <ul>
              {collection.goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="library-eyebrow">For</p>
            <p>
              {collection.audiences
                .map((id) => AUDIENCES.find((a) => a.id === id)?.label)
                .join(", ")}
            </p>
            <Button
              variant="outline"
              onClick={() =>
                copy(
                  `${shareLibraryUrl(`/collections/${collection.id}`)}${review ? "?review=1" : ""}`,
                )
              }
            >
              <Share2 size={17} /> Copy collection link
            </Button>
          </div>
        </div>
        <h2>Suggested sequence</h2>
        {sequence.length ? (
          <>
            <p className="small-note library-progress" role="status">
              {done} of {sequence.length} marked complete on this device.
            </p>
            <ol
              className="collection-sequence"
              aria-label="Recommended resource sequence"
            >
              {sequence.map((r) => (
                <li key={r.id}>{card(r)}</li>
              ))}
            </ol>
          </>
        ) : (
          empty(
            "This collection is being curated",
            "Its introduction and learning goals are ready. Resources appear here once their editorial review is complete.",
          )
        )}
      </>
    );
  } else if (view === "saved") {
    const saved = state.saved.flatMap(
      (id) => resources.find((r) => r.id === id) || [],
    );
    content = (
      <>
        {heading(
          "Your saved resources",
          "A few useful ideas, ready when you are. Saved in this browser, with no account needed.",
        )}
        {saved.length
          ? grid(saved)
          : empty(
              "Keep something for later",
              "Use the bookmark on any resource to find it here. Saves stay in this browser and do not sync across devices.",
            )}
      </>
    );
  } else if (view === "history") {
    const viewed = state.viewed.flatMap(
      (v) => resources.find((r) => r.id === v.id) || [],
    );
    const completed = resources.filter((r) => state.completed.includes(r.id));
    content = (
      <>
        {heading(
          "Your learning history",
          "Recently opened resources and items you marked complete. Opening a page does not mean you watched a video.",
        )}
        <div className="library-history-controls">
          <p className="small-note">
            Stored only in this browser. Clearing history keeps your bookmarks.
          </p>
          {!confirmClear ? (
            <Button
              variant="outline"
              disabled={!state.viewed.length && !state.completed.length}
              onClick={() => setConfirmClear(true)}
            >
              Clear history
            </Button>
          ) : (
            <div className="library-actions">
              <p>Clear recently viewed and completion history?</p>
              <Button
                onClick={() => {
                  const ok = update((s) => ({
                    ...s,
                    viewed: [],
                    completed: [],
                  }));
                  setConfirmClear(false);
                  setMessage(
                    ok
                      ? "Learning history cleared. Bookmarks kept."
                      : "History cleared for this session. This browser could not save the change.",
                  );
                }}
              >
                Yes, clear history
              </Button>
              <Button variant="outline" onClick={() => setConfirmClear(false)}>
                Cancel
              </Button>
            </div>
          )}
        </div>
        {viewed.length ? (
          <section className="library-section">
            <h2>Recently viewed</h2>
            {grid(viewed)}
          </section>
        ) : (
          empty(
            "A fresh start",
            "Resources you open will appear here, most recent first.",
          )
        )}
        {completed.length > 0 && (
          <section className="library-section">
            <h2>Marked complete</h2>
            {grid(completed)}
          </section>
        )}
      </>
    );
  } else if (view === "missing" || view === "watch" || view === "collection")
    content = (
      <>
        {heading(
          "Resource not available",
          "This link may be incorrect, awaiting editorial approval, or no longer in the library.",
        )}
        <a className="text-link" href={libraryUrl("", review)}>
          Return to the library <ArrowRight size={17} />
        </a>
      </>
    );
  else
    content = (
      <>
        <div className="library-hero">
          <div>
            <p className="library-eyebrow">Language. Learning. Together.</p>
            <h1 ref={titleRef} tabIndex={-1}>
              The Library
            </h1>
            <p>
              Videos, practical guidance and thoughtful perspectives where
              multilingual learning and neurodiversity meet.
            </p>
          </div>
          <aside className="library-hero-note">
            <LibraryIcon size={28} strokeWidth={1.5} />
            <h2>A considered place to learn</h2>
            <p>
              Start with a question. Follow a collection. Leave with one idea to
              explore with a learner, a family or a colleague.
            </p>
            <a className="text-link" href={libraryUrl("/collections", review)}>
              Find a starting point <ArrowRight size={17} />
            </a>
          </aside>
        </div>
        <section className="library-discovery" aria-label="Find resources">
          <label className="search-input">
            <Search size={21} />
            <span className="sr-only">Search library</span>
            <input
              type="search"
              value={state.filters.query}
              maxLength={250}
              placeholder="What would you like to understand?"
              onChange={(e) => setFilter("query", e.target.value)}
            />
          </label>
          <div className="library-primary-filters">
            <label>
              Topic
              <select
                value={state.filters.topic}
                onChange={(e) => setFilter("topic", e.target.value)}
              >
                <option value="">All topics</option>
                {TOPICS.map((t) => (
                  <option value={t.id} key={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              For
              <select
                value={state.filters.audience}
                onChange={(e) => setFilter("audience", e.target.value)}
              >
                <option value="">Everyone</option>
                {AUDIENCES.map((a) => (
                  <option value={a.id} key={a.id}>
                    {a.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Format
              <select
                value={state.filters.type}
                onChange={(e) => setFilter("type", e.target.value)}
              >
                <option value="">All formats</option>
                {Object.entries(RESOURCE_TYPES).map(([id, label]) => (
                  <option value={id} key={id}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <details className="library-more-filters">
            <summary>
              <SlidersHorizontal size={16} /> More filters
            </summary>
            <div className="library-primary-filters">
              <label>
                Language
                <select
                  value={state.filters.language}
                  onChange={(e) => setFilter("language", e.target.value)}
                >
                  <option value="">All languages</option>
                  {[
                    ...new Set(
                      resources
                        .map((r) => r.language)
                        .filter((l): l is string => !!l),
                    ),
                  ]
                    .sort()
                    .map((l) => (
                      <option key={l}>{l}</option>
                    ))}
                </select>
              </label>
              <label>
                Duration
                <select
                  value={state.filters.duration}
                  onChange={(e) => setFilter("duration", e.target.value)}
                >
                  <option value="">Any duration</option>
                  <option value="short">Under 10 minutes</option>
                  <option value="medium">10–30 minutes</option>
                  <option value="long">Over 30 minutes</option>
                  <option value="unknown">Duration unverified</option>
                </select>
              </label>
              <label>
                Relevance
                <select
                  value={state.filters.relevance}
                  onChange={(e) => setFilter("relevance", e.target.value)}
                >
                  <option value="">All relevance types</option>
                  {Object.entries(RELEVANCE).map(([id, info]) => (
                    <option value={id} key={id}>
                      {info.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </details>
          {selectedFilters && (
            <div className="library-filter-status">
              <p role="status">
                {filtered.length}{" "}
                {filtered.length === 1 ? "resource" : "resources"} found
                {route.research
                  ? " connected to the selected research or guidance"
                  : ""}
                .
              </p>
              <Button
                variant="ghost"
                onClick={() => {
                  update((s) => ({ ...s, filters: { ...EMPTY_FILTERS } }));
                  if (route.research)
                    window.location.hash = libraryUrl("", review);
                }}
              >
                <X size={15} /> Clear filters
              </Button>
            </div>
          )}
        </section>
        <details className="library-relevance-guide">
          <summary>How we describe relevance</summary>
          {Object.entries(RELEVANCE).map(([id, info]) => (
            <p key={id}>
              <strong>{info.label}.</strong> {info.explanation}
            </p>
          ))}
        </details>
        {selectedFilters ? (
          filtered.length ? (
            <section className="library-section">
              <h2>Search results</h2>
              {grid(filtered)}
            </section>
          ) : (
            empty(
              "No matching resources",
              "Try a broader phrase or clear a filter. Unknown durations and languages are not treated as verified metadata.",
            )
          )
        ) : resources.length ? (
          <>
            {[
              ["Start here", resources.filter((r) => r.featured).slice(0, 3)],
              [
                "Recently Added",
                [...resources]
                  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))
                  .slice(0, 3),
              ],
              [
                "Practical Classroom Strategies",
                resources
                  .filter((r) => r.topics.includes("classroom"))
                  .slice(0, 3),
              ],
              [
                "For Families",
                resources
                  .filter((r) => r.audiences.includes("families"))
                  .slice(0, 3),
              ],
              [
                "Research into Practice",
                resources
                  .filter((r) => r.topics.includes("research-practice"))
                  .slice(0, 3),
              ],
            ].map(
              ([title, items]) =>
                (items as LibraryResource[]).length > 0 && (
                  <section className="library-section" key={title as string}>
                    <h2>{title as string}</h2>
                    {grid(items as LibraryResource[])}
                  </section>
                ),
            )}
            <section className="library-section">
              <h2>
                All resources{" "}
                <span className="small-note">{resources.length}</span>
              </h2>
              {grid(resources)}
            </section>
          </>
        ) : (
          empty(
            "A thoughtful library is taking shape",
            "Resources will appear after a human editor has reviewed their quality, relevance and accessibility. Explore the collection introductions while we prepare the first selection.",
          )
        )}
        {!selectedFilters && (
          <section className="library-section">
            <div className="library-section-heading">
              <div>
                <p className="library-eyebrow">
                  One question, a few perspectives
                </p>
                <h2>Curated Collections</h2>
              </div>
              <a
                className="text-link"
                href={libraryUrl("/collections", review)}
              >
                Explore collections <ArrowRight size={17} />
              </a>
            </div>
            {collectionCards}
          </section>
        )}
      </>
    );

  return (
    <section className="workspace container library-workspace">
      <nav className="library-nav" aria-label="Library navigation">
        {[
          ["", "Discover", BookOpen],
          ["/collections", "Collections", LibraryIcon],
          ["/saved", "Saved", Bookmark],
          ["/history", "History", Clock3],
        ].map(([path, label, Icon]) => {
          const Glyph = Icon as typeof BookOpen;
          const current =
            path === ""
              ? ["discover", "watch", "missing"].includes(view)
              : path === "/collections"
                ? ["collections", "collection"].includes(view)
                : path === `/${view}`;
          return (
            <a
              key={path as string}
              href={libraryUrl(path as string, review)}
              aria-current={current ? "page" : undefined}
            >
              <Glyph size={17} />
              {label as string}
            </a>
          );
        })}
      </nav>
      {review && (
        <aside className="library-review-banner">
          <strong>Editorial preview</strong>
          <span>
            Candidates await human approval. Editorial notes are drafts. Local
            preview only.
          </span>
          <a className="text-link" href="#/library">
            View public library <ArrowRight size={15} />
          </a>
        </aside>
      )}
      {!available && (
        <div className="library-storage-warning" role="status">
          Your changes are available for this session, but this browser could
          not save them.{" "}
          <button
            className="text-link"
            onClick={() => {
              const ok = update((s) => s);
              setMessage(
                ok
                  ? "Library preferences and history saved on this device."
                  : "Still unable to save. Keep this tab open to retain session changes.",
              );
            }}
          >
            Retry saving
          </button>
        </div>
      )}
      {message && (
        <p role="status" className="library-feedback">
          {message}
        </p>
      )}
      {loadError && (
        <p role="alert">
          The editorial preview could not load. Refresh to try again. Published
          resources remain available.
        </p>
      )}
      {content}
      {import.meta.env.DEV && !review && (
        <aside className="library-dev-link">
          <a className="text-link" href="#/library?review=1">
            Preview candidates for editorial review <ArrowRight size={16} />
          </a>
        </aside>
      )}
    </section>
  );
}
