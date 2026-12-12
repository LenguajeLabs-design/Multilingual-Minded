/** Scroll to a section, respecting reduced motion, then optionally move focus. */
export function scrollToSection(id: string, focusId?: string) {
  const reducedMotion =
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  document.getElementById(id)?.scrollIntoView({
    behavior: reducedMotion ? "instant" : "smooth",
    block: "start",
  });
  if (!focusId) return;
  const focus = () =>
    document.getElementById(focusId)?.focus({ preventScroll: true });
  if (reducedMotion) focus();
  else window.setTimeout(focus, 450);
}
