import { useState } from "react";
import { Check, Copy, MessageCircle, Plus, Trash2 } from "lucide-react";
import { QUESTIONS } from "../data/content";
import type { Profile, SavedState } from "../data/types";
import { reflectionText } from "../lib/state";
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
}: {
  state: SavedState;
  update: (updater: (s: SavedState) => SavedState) => void;
  copy: (text: string) => void;
  storageAvailable: boolean;
  onRetry: () => void;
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
        <p className="small-note lookfor-update">
          The look-fors have been updated. Review any previously saved responses
          with your team.
        </p>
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
                          aria-pressed={profile.answers[q.id] === answer}
                          onClick={() => {
                            const answers = { ...profile.answers };
                            if (answers[q.id] === answer) delete answers[q.id];
                            else answers[q.id] = answer;
                            patch({ answers });
                          }}
                        >
                          {
                            {
                              yes: "Explored",
                              no: "Not yet",
                              unsure: "Need to check",
                            }[answer]
                          }
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </fieldset>
            ))}
          </div>
          <aside className="reflection-summary">
            <span className="icon-tile">
              <MessageCircle size={22} />
            </span>
            <h3>A shared next step</h3>
            <p className="summary-intro">
              Useful support starts with a fuller picture, not a verdict.
            </p>
            <p className="summary-message">
              Start anywhere. Use observations and the learner’s account to
              agree a next step. No totals or learner scores.
            </p>
            <label htmlFor="reflection-notes">Notes & agreed next step</label>
            <p className="summary-hint" id="note-hint">
              Record supports and observations. Avoid names or identifying
              details. This browser stores notes as plain text.
            </p>
            <textarea
              id="reflection-notes"
              aria-describedby="note-hint"
              value={profile.notes}
              onChange={(e) => patch({ notes: e.target.value })}
              rows={5}
              placeholder="We will try… We will ask… We will review on…"
            />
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
