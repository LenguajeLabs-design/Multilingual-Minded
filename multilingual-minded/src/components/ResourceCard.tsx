import { useState } from "react";
import { Bookmark, BookOpen, Check, Play } from "lucide-react";
import {
  AUDIENCES,
  RELEVANCE,
  RESOURCE_TYPES,
  TOPICS,
} from "../data/library/taxonomy";
import type { LibraryResource } from "../data/library/types";
import { durationLabel, libraryUrl } from "../lib/library";

type CardProps = {
  resource: LibraryResource;
  saved: boolean;
  completed?: boolean;
  review: boolean;
  onSave: () => void;
};

export function ResourceCard({
  resource: r,
  saved,
  completed,
  review,
  onSave,
}: CardProps) {
  const video = r.resourceType === "video" || r.resourceType === "webinar";
  const [imageFailed, setImageFailed] = useState(false);
  return (
    <article className="resource-card">
      <a
        className={`resource-media ${video ? "resource-media-video" : "resource-media-reading"}`}
        href={libraryUrl(`/watch/${r.id}`, review)}
        tabIndex={-1}
        aria-hidden="true"
      >
        {r.thumbnailUrl && !imageFailed ? (
          <img
            src={r.thumbnailUrl}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <>
            <span className="resource-publisher">{r.publisher}</span>
            <span className="resource-media-symbol">
              {video ? (
                <Play size={28} strokeWidth={1.5} />
              ) : (
                <BookOpen size={28} strokeWidth={1.5} />
              )}
            </span>
          </>
        )}
        <span className="resource-format">
          {RESOURCE_TYPES[r.resourceType]}
          {r.durationSeconds !== null
            ? ` · ${durationLabel(r.durationSeconds)}`
            : ""}
        </span>
      </a>
      <div className="resource-card-body">
        <div className="resource-card-top">
          <span className="resource-relevance">
            {RELEVANCE[r.relevance].label}
          </span>
          <button
            className="resource-save"
            aria-label={`${saved ? "Unsave" : "Save"} ${r.title}`}
            aria-pressed={saved}
            onClick={onSave}
          >
            <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
        <h3>
          <a href={libraryUrl(`/watch/${r.id}`, review)}>{r.title}</a>
        </h3>
        <p className="resource-byline">
          {r.creator || r.publisher}
          {r.creator && r.creator !== r.publisher ? ` · ${r.publisher}` : ""}
        </p>
        <p className="resource-description">{r.description}</p>
        <div className="resource-topics">
          {r.topics.slice(0, 2).map((id) => (
            <span key={id}>{TOPICS.find((t) => t.id === id)?.label}</span>
          ))}
        </div>
        <p className="resource-audience">
          {r.audiences
            .map((id) => AUDIENCES.find((a) => a.id === id)?.label)
            .join(" · ")}
        </p>
        {completed && (
          <span className="resource-completed">
            <Check size={14} /> Completed
          </span>
        )}
      </div>
    </article>
  );
}
