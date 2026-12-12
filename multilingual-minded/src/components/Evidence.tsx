import { useId, useRef, useState } from "react";
import type { Evidence } from "../data/types";
export const EVIDENCE: Record<Evidence, string> = {
  Direct:
    "Studied learners who are both multilingual and disabled or neurodivergent, on a relevant question. Does not mean “proven”.",
  Indirect:
    "Evidence from EAL-only, diagnosis-only or general school populations, or covering only part of the claim.",
  Guidance:
    "Professional guidance or a design framework (WIDA, Bell Foundation, CAST, ASHA).",
  Illustrative: "A local example with no comparison group.",
};
export function EvidenceChip({ label }: { label: Evidence }) {
  const id = useId(),
    ref = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false),
    [position, setPosition] = useState({ left: 16, top: 16 });
  function show() {
    const rect = ref.current!.getBoundingClientRect();
    setPosition({
      left: Math.max(
        16,
        Math.min(rect.left, document.documentElement.clientWidth - 246),
      ),
      top: Math.max(16, Math.min(rect.bottom + 6, window.innerHeight - 180)),
    });
    setOpen(true);
  }
  return (
    <span
      ref={ref}
      className={`evidence-chip ev-${label.toLowerCase()}`}
      tabIndex={0}
      aria-label={`${label}: ${EVIDENCE[label]}`}
      aria-describedby={open ? id : undefined}
      onFocus={show}
      onBlur={() => setOpen(false)}
      onMouseEnter={show}
      onMouseLeave={() => {
        if (document.activeElement !== ref.current) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      {label}
      {open && (
        <span role="tooltip" id={id} style={position}>
          {EVIDENCE[label]}
        </span>
      )}
    </span>
  );
}
export function EvidenceGuide() {
  return (
    <details className="evidence-guide">
      <summary>How to read the evidence</summary>
      <div>
        {Object.entries(EVIDENCE).map(([label, text]) => (
          <p key={label}>
            <strong>{label}.</strong> {text}
          </p>
        ))}
        <p>
          Most research comes from primary-age learners, often Spanish–English
          in the US. For ages 11–18, treat suggestions as adaptations to review
          with students.
        </p>
      </div>
    </details>
  );
}
