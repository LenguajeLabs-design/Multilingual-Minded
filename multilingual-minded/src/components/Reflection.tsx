import { useState } from "react";
import { ArrowRight, Check, Copy, MessageCircle, Plus, Trash2 } from "lucide-react";
import { QUESTIONS } from "../data/content";
import type { Profile, SavedState } from "../data/types";
import { ANSWER_LABEL, reflectionText } from "../lib/state";
import { Button } from "./ui/button";
import { StorageNotice } from "./StorageNotice";
import { IconBadge } from "./Visuals";
import {
  Ear as GEar,
  Languages as GLang,
  ListChecks as GList,
  Search as GSearch,
  Sparkles,
  Star,
  Target,
  Users as GUsers,
  type LucideIcon,
} from "lucide-react";
const GROUP_ICONS: Record<string, LucideIcon> = {
  "Start with strengths": Star,
  "Check access": GEar,
  "Understand the task": GSearch,
  "Review access together": GList,
  "Keep the goal visible": Target,
  "Listen to the learner and family": GUsers,
  "Understand the language context": GLang,
};

export function Reflection({
  state,
  update,
  copy,
  storageAvailable,
  onRetry,
  onSendToMeeting,
}: {
  state: SavedState;
  update: (updater: (s: SavedState) => SavedState) => void;
  copy: (text: string) => void;
  storageAvailable: boolean;
  onRetry: () => void;
  onSendToMeeting: (profile: Profile) => void;
}) {
  const [initials, setInitials] = useState("");
  const [adding, setAdding] = useState(false);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const profile = state.profs.find((p) => p.id === state.cur) || state.profs[0];
  const patch = (changes: Partial<Profile>) =>
    update((s) => ({
      ...s,
      profs: s.profs.map((p) =>
        p.id === profile.id ? { ...p, ...changes } : p,
      ),
    }));
  function addProfile() {
    const value = initials
      .replace(/[^a-z]/gi, "")
      .toUpperCase()
      .slice(0, 3);
    if (!value) return;
    const id = crypto.randomUUID();
    update((s) => ({
      ...s,
      cur: id,
      profs: [...s.profs, { id, initials: value, answers: {}, notes: "" }],
    }));
    setInitials("");
    setAdding(false);
    setConfirmRemove(false);
  }
  function removeProfile() {
    update((s) => {
      const profs = s.profs.filter((p) => p.id !== profile.id);
      if (!profs.length)
        profs.push({
          id: crypto.randomUUID(),
          initials: "",
          answers: {},
          notes: "",
        });
      return { ...s, profs, cur: profs[0].id };
    });
    setConfirmRemove(false);
  }
  return (
    <section id="reflect" className="section section-soft">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A fuller picture</p>
            <h2>Explore eight look-fors</h2>
          </div>
          <p>
            These optional, descriptive look-fors guide a conversation; they do
            not score or classify a learner.
          </p>
        </div>
        {!storageAvailable && <StorageNotice onRetry={onRetry} />}
        <ol className="lookfor-how">
          <li>
            <span className="how-step">1</span>
            <span>
              <strong>Talk through a look-for</strong> together, in any order.
            </span>
          </li>
          <li>
            <span className="how-step">2</span>
            <span>
              <strong>Mark where you are:</strong> Discussed, Not yet or Find
              out more. Add a short note if it helps.
            </span>
          </li>
          <li>
            <span className="how-step">3</span>
            <span>
              <strong>Your summary builds on the right.</strong> Send it to a
              planning meeting or copy it.
            </span>
          </li>
        </ol>
        <div className="profile-bar">
          <label htmlFor="profile">Reflection for</label>
          <select
            id="profile"
            value={profile.id}
            onChange={(e) => {
              update((s) => ({ ...s, cur: e.target.value }));
              setConfirmRemove(false);
            }}
          >
            {state.profs.map((p, i) => (
              <option key={p.id} value={p.id}>
                {p.initials || `Reflection ${i + 1}`}
              </option>
            ))}
          </select>
          <Button
            variant="outline"
            onClick={() => setAdding(!adding)}
            aria-expanded={adding}
          >
            <Plus size={17} /> Add initials
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setConfirmRemove(!confirmRemove)}
            aria-label="Remove current reflection"
          >
            <Trash2 size={18} />
          </Button>
          <span className="muted profile-privacy">
            Optional initials only.{" "}
            {storageAvailable
              ? "Changes save in this browser."
              : "Latest changes are for this session only."}
          </span>
        </div>
        {adding && (
          <form
            className="inline-form"
            onSubmit={(e) => {
              e.preventDefault();
              addProfile();
            }}
          >
            <label htmlFor="initials">Initials only (1–3 letters)</label>
            <input
              id="initials"
              autoFocus
              value={initials}
              onChange={(e) =>
                setInitials(
                  e.target.value
                    .replace(/[^a-z]/gi, "")
                    .slice(0, 3)
                    .toUpperCase(),
                )
              }
              maxLength={3}
              required
              pattern="[A-Za-z]{1,3}"
              autoComplete="off"
            />
            <Button type="submit">Add reflection</Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setAdding(false)}
            >
              Cancel
            </Button>
          </form>
        )}
        {confirmRemove && (
          <div className="inline-form" role="alert">
            <p>Remove this reflection and its notes from this device?</p>
            <Button variant="outline" onClick={removeProfile}>
              Remove reflection
            </Button>
            <Button variant="ghost" onClick={() => setConfirmRemove(false)}>
              Keep it
            </Button>
          </div>
        )}
        <div className="reflection-grid">
          <div>
            {[...new Set(QUESTIONS.map((q) => q.group))].map((group) => (
              <fieldset className="question-group" key={group}>
                <legend>
                  <IconBadge icon={GROUP_ICONS[group] || Sparkles} size={16} />
                  {group}
                </legend>
                {QUESTIONS.filter((q) => q.group === group).map((q) => (
                  <div className="question" key={q.id}>
                    <p id={`question-${q.id}`}>
                      <strong>{q.text}</strong>
                    </p>
                    <p className="lookfor-detail">{q.detail}</p>
                    <div
                      className="segments"
                      role="group"
                      aria-labelledby={`question-${q.id}`}
                    >
                      {(["yes", "no", "unsure"] as const).map((answer) => (
                        <button
                          key={answer}
                          className={`segment-${answer}`}
                          aria-pressed={profile.answers[q.id] === answer}
                          onClick={() => {
                            const answers = { ...profile.answers };
                            if (answers[q.id] === answer) delete answers[q.id];
                            else answers[q.id] = answer;
                            patch({ answers });
                          }}
                        >
                          {ANSWER_LABEL[answer]}
                        </button>
                      ))}
                    </div>
                    {(profile.answers[q.id] || profile.lookNotes?.[q.id]) && (
                      <label className="lookfor-note">
                        <span>Note (optional)</span>
                        <input
                          type="text"
                          maxLength={200}
                          autoComplete="off"
                          value={profile.lookNotes?.[q.id] || ""}
                          placeholder="What did you notice or agree? No names."
                          onChange={(e) =>
                            patch({
                              lookNotes: {
                                ...profile.lookNotes,
                                [q.id]: e.target.value,
                              },
                            })
                          }
                        />
                      </label>
                    )}
                  </div>
                ))}
              </fieldset>
            ))}
          </div>
          <aside className="reflection-summary" aria-live="polite">
            <span className="icon-tile">
              <MessageCircle size={22} />
            </span>
            <h3>Your summary</h3>
            {Object.keys(profile.answers).length === 0 ? (
              <p className="summary-empty">
                Mark a look-for and it will appear here. There are no totals or
                scores: this is a conversation, not a verdict.
              </p>
            ) : (
              (["unsure", "no", "yes"] as const).map((status) => {
                const items = QUESTIONS.filter(
                  (q) => profile.answers[q.id] === status,
                );
                if (!items.length) return null;
                return (
                  <div className={`summary-group status-${status}`} key={status}>
                    <h4>{ANSWER_LABEL[status]}</h4>
                    <ul>
                      {items.map((q) => (
                        <li key={q.id}>
                          {q.text}
                          {profile.lookNotes?.[q.id]?.trim() && (
                            <span className="summary-note">
                              {profile.lookNotes[q.id]}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })
            )}
            <label htmlFor="reflection-notes">Agreed next step</label>
            <p className="summary-hint" id="note-hint">
              Avoid names or identifying details. This browser stores notes as
              plain text.
            </p>
            <textarea
              id="reflection-notes"
              aria-describedby="note-hint"
              value={profile.notes}
              onChange={(e) => patch({ notes: e.target.value })}
              rows={4}
              placeholder="We will try… We will ask… We will review on…"
            />
            <Button
              className="summary-send"
              onClick={() => onSendToMeeting(profile)}
            >
              Send to a planning meeting <ArrowRight size={17} />
            </Button>
            <Button
              variant="outline"
              className="summary-copy"
              onClick={() => copy(reflectionText(profile))}
            >
              <Copy size={17} /> Copy reflection
            </Button>
            <p className="summary-hint">
              <Check size={13} /> Use your school’s support processes whenever
              concerns need further discussion.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
