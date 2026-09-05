'use client';

/**
 * A real button, not a styled anchor. `href="#"` is not a navigable address —
 * it fails accessibility checks and, more to the point, it would not have
 * printed anything.
 *
 * Printing is how a CV actually reaches a recruiter's inbox, so the page has a
 * print stylesheet and this affordance to reach it.
 */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden rounded-[var(--radius-md)] border border-[var(--border)] px-3 py-1.5 text-[0.8125rem] text-[var(--fg-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--fg)]"
    >
      Print / save as PDF
    </button>
  );
}
