import { useState } from "react";
import { Check, Copy, MessageCircle, Plus, Trash2 } from "lucide-react";
import { QUESTIONS } from "../data/content";
import type { Profile, SavedState } from "../data/types";
import { reflectionText } from "../lib/state";
import { Button } from "./ui/button";
import { StorageNotice } from "./StorageNotice";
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
  const answered = QUESTIONS.filter((q) => profile.answers[q.id]).length;
  const gaps = QUESTIONS.filter((q) => profile.answers[q.id] !== "yes");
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
            <h2>Stay curious. Look together.</h2>
          </div>
          <p>
            Gather perspectives before drawing conclusions. These questions
            guide a conversation; they do not score or classify a learner.
          </p>
        </div>
        {!storageAvailable && <StorageNotice onRetry={onRetry} />}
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
                <legend>{group}</legend>
                {QUESTIONS.filter((q) => q.group === group).map((q) => (
                  <div className="question" key={q.id}>
                    <p id={`question-${q.id}`}>{q.text}</p>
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
            <div aria-live="polite">
              <div className="progress-label">
                <span>Reflection progress</span>
                <span>
                  {answered} / {QUESTIONS.length}
                </span>
              </div>
              <progress
                value={answered}
                max={QUESTIONS.length}
                aria-label="Questions considered"
              />
              <p className="summary-message">
                {answered === 0
                  ? "Start anywhere. Notice what you already know and what you could explore together."
                  : gaps.length === 0
                    ? "You have considered all eight areas. Bring the examples together with the learner, family, and team, then agree a support and review date."
                    : `${answered} question${answered === 1 ? " has" : "s have"} been considered. Choose one information gap to explore next.`}
              </p>
            </div>
            {answered > 0 && gaps.length > 0 && (
              <p className="next-question">
                <strong>One place to return to</strong>
                <br />
                {gaps[0].text}
              </p>
            )}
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
