// The share of a part, from 0 to 1, that must be on the screen before its entrance starts:
// a distance in pixels, or 20% of the part if that is less.
export const startShare = (height: number, pixels = 80) => (height > 0 ? Math.min(0.2, pixels / height) : 0.2);

// Resolves when the entrance of the first screen has ended, or as soon as the visitor
// scrolls. A page with no such entrance resolves at once.
export function firstScreenDone(signal: AbortSignal): Promise<unknown> {
  const parts = [...document.querySelectorAll('[data-reveal="load"]')].flatMap((section) => section.getAnimations({ subtree: true }));
  const ended = Promise.allSettled(parts.map((part) => part.finished));
  // The router also sends a scroll event when it opens a page at its top, so only a change
  // of the position counts.
  const top = window.scrollY;
  const scrolled = new Promise<void>((resolve) => {
    window.addEventListener("scroll", () => window.scrollY !== top && resolve(), { passive: true, signal });
  });
  return Promise.race([ended, scrolled]);
}
