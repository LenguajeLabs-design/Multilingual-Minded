import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Copy, Printer, Save } from "lucide-react";
import { SITUATIONS } from "../data/situations";
import { meetingText, type Meeting, type useMeetings } from "../lib/meetings";
import { Drawer } from "./Drawer";
import { Button } from "./ui/button";
import { VennMark } from "./Visuals";
const titles = [
  "Learner strengths",
  "Shared learning goal",
  "What we’re noticing",
  "One access change",
  "One language support",
  "Classroom observations",
  "Learner and family perspectives",
  "Review date",
];
export function Meetings({
  model,
  copy,
  print,
  feedback,
  onOpenChange,
  openRequest,
}: {
  model: ReturnType<typeof useMeetings>;
  copy: (s: string) => void;
  print: (title: string, text: string) => void;
  feedback?: ReactNode;
  onOpenChange?: (open: boolean) => void;
  /** Bump `n` to open the meeting from elsewhere, with an optional notice. */
  openRequest?: { n: number; notice: string };
}) {
  const [open, setOpen] = useState(false),
    [step, setStep] = useState(0),
    [summary, setSummary] = useState(false),
    [message, setMessage] = useState(""),
    [notice, setNotice] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    onOpenChange?.(open);
    return () => onOpenChange?.(false);
  }, [open, onOpenChange]);
  useEffect(() => {
    if (!openRequest?.n) return;
    setStep(0);
    setSummary(false);
    setMessage("");
    setNotice(openRequest.notice);
    setOpen(true);
  }, [openRequest]);
  useEffect(() => {
    if (open) heading.current?.focus();
  }, [step, summary, open]);
  const m = model.draft;
  function begin() {
    if (m.id) model.start();
    setStep(0);
    setSummary(false);
    setMessage("");
    setNotice("");
    setOpen(true);
  }
  const field = (
    key: keyof Omit<Meeting, "situations">,
    label: string,
    placeholder = "",
  ) => (
    <label className="meeting-field" key={key}>
      <span>{label}</span>
      <textarea
        rows={key === "goal" ? 3 : 2}
        value={m[key]}
        placeholder={placeholder}
        onChange={(e) => model.patch({ [key]: e.target.value })}
      />
    </label>
  );
  const save = () =>
    setMessage(
      model.save()
        ? "Meeting saved in this browser."
        : "Meeting is kept for this session only. Couldn’t save in this browser. Copy or print it before leaving.",
    );
  return (
    <div className="meetings-workspace">
      <div className="meeting-launch">
        <div className="meeting-art" aria-hidden="true">
          <VennMark size={40} />
        </div>
        <div>
          <h2>Make a shared plan</h2>
          <p>
            Agree one language support, one access change, who does what, and a
            review date.
          </p>
        </div>
        <Button onClick={begin}>
          {!m.id && (m.goal || m.strengths)
            ? "Continue planning draft"
            : "Start a planning meeting"}
          <ArrowRight size={18} />
        </Button>
      </div>
      {!model.available && (
        <div className="storage-warning" role="status">
          <p>
            Meeting changes are for this session only. Copy or print them before
            leaving.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              model.retry();
            }}
          >
            Retry saving meetings
          </Button>
        </div>
      )}
      {model.meetings.length > 0 && (
        <section className="saved-meetings">
          <h2>Saved meetings</h2>
          {model.meetings.map((meeting, i) => (
            <article className="plain-card" key={meeting.id}>
              <h3>
                {meeting.initials || `Meeting ${i + 1}`}
                {meeting.reviewDate ? ` · Review ${meeting.reviewDate}` : ""}
              </h3>
              <p>{meeting.goal || "Shared plan"}</p>
              <Button
                variant="outline"
                onClick={() => {
                  model.load(meeting);
                  setStep(0);
                  setSummary(true);
                  setMessage("");
                  setOpen(true);
                }}
              >
                View meeting
              </Button>
            </article>
          ))}
        </section>
      )}
      {open && (
        <Drawer
          title={summary ? "Meeting summary" : "Planning meeting"}
          onClose={() => setOpen(false)}
          fullscreen
        >
          <div className="meeting-body">
            {summary ? (
              <>
                <h2 ref={heading} tabIndex={-1}>
                  Your shared plan
                </h2>
                <p>
                  Keep participation, comfort and attainment as separate
                  observations.
                </p>
                <pre className="meeting-summary">{meetingText(m)}</pre>
                <div className="action-row">
                  <Button
                    variant="outline"
                    onClick={() => copy(meetingText(m))}
                  >
                    <Copy size={18} /> Copy meeting summary
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => print("Shared plan", meetingText(m))}
                  >
                    <Printer size={18} /> Print meeting summary
                  </Button>
                  <Button onClick={save}>
                    <Save size={18} /> Save to this browser
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSummary(false);
                      setStep(0);
                    }}
                  >
                    Edit meeting
                  </Button>
                </div>
                <p role="status">{message}</p>
              </>
            ) : (
              <>
                <p className="small-note">Step {step + 1} of 8</p>
                {notice && step === 0 && (
                  <p className="meeting-notice" role="status">
                    {notice}
                  </p>
                )}
                <h2 ref={heading} tabIndex={-1}>
                  {titles[step]}
                </h2>
                {step === 0 && (
                  <>
                    <p className="privacy-reminder">
                      Use initials only, never names. Describe supports and
                      classroom observations; leave out identifying, health and
                      sensitive details. Notes are unencrypted in this browser.
                      Learners and families may decline sensitive questions.
                    </p>
                    <label className="meeting-field">
                      <span>Learner initials (optional)</span>
                      <input
                        maxLength={3}
                        autoComplete="off"
                        value={m.initials}
                        onChange={(e) =>
                          model.patch({ initials: e.target.value })
                        }
                      />
                    </label>
                    {field(
                      "strengths",
                      "Strengths and interests",
                      "Where is the learner already successful?",
                    )}
                  </>
                )}
                {step === 1 &&
                  field(
                    "goal",
                    "Shared learning goal",
                    "What meaningful learning are we keeping visible?",
                  )}
                {step === 2 && (
                  <fieldset className="meeting-situations">
                    <legend>Choose any relevant situations (optional)</legend>
                    {SITUATIONS.map((s) => (
                      <label key={s.id}>
                        <input
                          type="checkbox"
                          checked={m.situations.includes(s.id)}
                          onChange={() =>
                            model.patch({
                              situations: m.situations.includes(s.id)
                                ? m.situations.filter((v) => v !== s.id)
                                : [...m.situations, s.id],
                            })
                          }
                        />
                        <span>{s.title}</span>
                      </label>
                    ))}
                  </fieldset>
                )}
                {step === 3 && (
                  <>
                    {field(
                      "access",
                      "One access change",
                      "What will change in the task or environment?",
                    )}
                    {field(
                      "accessWho",
                      "Who checks it (learning support)",
                      "Role or initials only",
                    )}
                  </>
                )}
                {step === 4 && (
                  <>
                    {field(
                      "language",
                      "One language support",
                      "What useful language will be modelled and taught?",
                    )}
                    {field(
                      "languageWho",
                      "Who models it (EAL)",
                      "Role or initials only",
                    )}
                  </>
                )}
                {step === 5 && (
                  <>
                    {field(
                      "observe",
                      "What the classroom teacher will observe",
                      "Describe the task, support and response.",
                    )}
                    {field("participation", "Participation notes")}
                    {field("comfort", "Comfort notes")}
                    {field("attainment", "Attainment notes")}
                  </>
                )}
                {step === 6 && (
                  <>
                    <p>
                      Ask the learner directly in their preferred mode. Keep
                      their account distinct from the family’s. Either may
                      decline sensitive questions.
                    </p>
                    {field(
                      "learner",
                      "What the learner said",
                      "Include what feels helpful, tiring or stigmatising.",
                    )}
                    {field(
                      "family",
                      "What the family said",
                      "Relevant context and agreed support, without sensitive details.",
                    )}
                  </>
                )}
                {step === 7 && (
                  <>
                    <label className="meeting-field">
                      <span>Review date</span>
                      <input
                        type="date"
                        value={m.reviewDate}
                        onChange={(e) =>
                          model.patch({ reviewDate: e.target.value })
                        }
                      />
                    </label>
                    <p>
                      Never wait a set number of weeks before discussing a
                      concern through school processes.
                    </p>
                    {field(
                      "review",
                      "At review",
                      "Who did it help? Under what conditions? What did the learner say? Was the learning goal still visible?",
                    )}
                  </>
                )}
                <div className="meeting-navigation">
                  <Button
                    variant="outline"
                    disabled={step === 0}
                    onClick={() => setStep((v) => v - 1)}
                  >
                    <ArrowLeft size={18} /> Back
                  </Button>
                  <Button
                    onClick={() =>
                      step === 7 ? setSummary(true) : setStep((v) => v + 1)
                    }
                  >
                    {step === 7 ? "Finish meeting" : "Next"}
                    <ArrowRight size={18} />
                  </Button>
                </div>
                <p className="small-note" role="status">
                  {model.available
                    ? "Draft changes save in this browser. The final summary has a separate Save action."
                    : "Draft changes are for this session only. Copy the summary before leaving."}
                </p>
              </>
            )}
            {feedback}
          </div>
        </Drawer>
      )}
    </div>
  );
}
