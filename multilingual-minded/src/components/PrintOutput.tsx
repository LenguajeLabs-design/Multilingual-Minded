import qrcode from "qrcode-generator";
import type { Strategy, SavedState } from "../data/types";
import { ALL_STRATEGIES } from "../data/strategies";
import { STATUSES } from "../data/content";
export type PrintJob =
  | { kind: "strategy"; strategy: Strategy }
  | { kind: "plan"; state: SavedState }
  | { kind: "text"; title: string; text: string };
function QR({ id }: { id?: string }) {
  const url = `${window.location.href.split("#")[0]}#${id ? `/strategies/${id}` : "/plan-together"}`;
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount();
  return (
    <a href={url} className="print-qr">
      <svg
        viewBox={`-4 -4 ${n + 8} ${n + 8}`}
        role="img"
        aria-label={
          id ? "QR link to this strategy" : "QR link to Plan together"
        }
      >
        {Array.from({ length: n }, (_, y) =>
          Array.from({ length: n }, (_, x) =>
            qr.isDark(y, x) ? (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
            ) : null,
          ),
        )}
      </svg>
      <span>{url}</span>
    </a>
  );
}
export function PrintOutput({ job }: { job: PrintJob | null }) {
  return (
    <div className="print-output">
      {job?.kind === "strategy" ? (
        <>
          <h1>{job.strategy.title}</h1>
          <p>{job.strategy.description}</p>
          <div className="print-lenses">
            <section>
              <h2>EAL lens</h2>
              <p>{job.strategy.eal}</p>
            </section>
            <section>
              <h2>Learning lens</h2>
              <p>{job.strategy.support}</p>
            </section>
          </div>
          <h2>Say this</h2>
          <blockquote>{job.strategy.sayThis}</blockquote>
          <h2>How to try it</h2>
          <ol>
            {job.strategy.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <h2>Notice together</h2>
          <p>{job.strategy.observe}</p>
          <QR id={job.strategy.id} />
        </>
      ) : job?.kind === "plan" ? (
        <>
          <h1>My teaching plan</h1>
          {STATUSES.map((status) => (
            <section key={status.id}>
              <h2>{status.label}</h2>
              {ALL_STRATEGIES.filter(
                (s) => job.state.stat[s.id] === status.id,
              ).map((s) => (
                <article key={s.id}>
                  <h3>{s.title}</h3>
                  <p>{s.twoMinute}</p>
                  <p>Say this: {s.sayThis}</p>
                  <p>Review: {s.observe}</p>
                </article>
              ))}
            </section>
          ))}
          <QR />
          <p className="print-note">
            Opens Plan together. Saved browser notes are not included in the
            link.
          </p>
        </>
      ) : job?.kind === "text" ? (
        <>
          <h1>{job.title}</h1>
          <div className="print-summary-grid">
            {job.text.split("\n\n").map((part, i) => (
              <p key={i}>{part}</p>
            ))}
          </div>
          <QR />
          <p className="print-note">
            Opens Plan together. Saved browser notes are not included in the
            link.
          </p>
        </>
      ) : null}
      <footer>multilingual minded · not a diagnostic tool</footer>
    </div>
  );
}
