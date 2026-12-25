import { useEffect, useRef, type ComponentProps } from "react";
import { cn } from "cn";
import { firstScreenDone, startShare } from "@/lib/reveal";

interface RevealProps extends ComponentProps<"section"> {
  // "load": the entrance runs when the page loads, with no JavaScript needed. Use it for the
  // first screen of a page, and give each part its delay with the `delay` helper.
  // "scroll": the entrance runs the first time the section scrolls into view. A section that
  // is in view at page load waits for the entrance of the first screen to end.
  mode?: "load" | "scroll";
  dots?: boolean;
}

// The delay of one part of a section. Parts start 90 ms apart.
export const delay = (order: number) => ({ "--d": `${order * 90}ms` }) as React.CSSProperties;

// A section whose parts (each element with data-m) enter one time.
export function Reveal({ mode = "scroll", dots, className, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || mode !== "scroll") return;
    // In the phone layout, each element with data-part starts on its own. Its value is the
    // distance in pixels that must be on the screen. Otherwise the section starts as one.
    const phone = window.matchMedia("not all and (min-width: 768px)").matches;
    const own = phone ? [...section.querySelectorAll<HTMLElement>("[data-part]")] : [];
    const groups = own.length ? own : [section];
    const stop = new AbortController();
    const ready = firstScreenDone(stop.signal);

    const observers = groups.map((group) => {
      // Parts start one after another, in the order they are in the page.
      group.querySelectorAll<HTMLElement>("[data-m]").forEach((part, order) => {
        if (!part.style.getPropertyValue("--d")) part.style.setProperty("--d", `${order * 90}ms`);
      });
      const share = startShare(group.offsetHeight, Number(group.dataset.part) || undefined);
      const observer = new IntersectionObserver(
        (entries) => {
          // Some browsers call a part "intersecting" from its first pixel, so compare the
          // share. The small margin covers the rounding of the browser.
          if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= share - 0.0001)) return;
          observer.disconnect();
          ready.then(() => {
            if (!stop.signal.aborted) group.classList.add("go");
          });
        },
        { threshold: share }
      );
      observer.observe(group);
      return observer;
    });
    return () => {
      stop.abort();
      observers.forEach((observer) => observer.disconnect());
    };
  }, [mode]);

  return (
    <section ref={ref} data-reveal={mode} className={cn(dots && "dots", className)} {...rest}>
      {children}
    </section>
  );
}
