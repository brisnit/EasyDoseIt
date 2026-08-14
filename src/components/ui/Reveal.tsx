"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Seconds. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
};

/**
 * The house scroll reveal: a short rise + fade as an element enters the
 * viewport.
 *
 * Deliberately NOT "render hidden, then animate in". Doing it that way means
 * every reveal — including the ones above the fold — stays invisible until
 * React has hydrated, which on a throttled phone pushed our largest text
 * several seconds past first paint and wrecked LCP. It also leaves a
 * JS-disabled visitor staring at a blank page.
 *
 * Instead: the server renders everything visible. After hydration we measure,
 * and only elements still below the fold get armed (hidden) and then released
 * when they scroll into view. Nothing above the fold is ever hidden, so it
 * paints at FCP.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) return;

    // Already on screen? Leave it alone — it's already painted.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    setArmed(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setArmed(false);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      className={`reveal${armed ? " reveal-armed" : ""}${className ? ` ${className}` : ""}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}

/**
 * Masked line-by-line rise, for display headlines. Each line sits inside its
 * own overflow-hidden box and slides up from behind the mask.
 *
 * Pure CSS, for two reasons:
 *
 * 1. It can't be scroll-triggered. IntersectionObserver clips a target's rect
 *    by any ancestor overflow, so a line that starts translated fully below its
 *    own mask reports zero visible area — a viewport trigger would never fire
 *    and the headline would stay hidden forever.
 * 2. Every use is above the fold, and a JS animation can't start until
 *    hydration. On a throttled phone that visibly delays the largest text on
 *    the page. CSS paints on the first frame instead.
 *
 * `prefers-reduced-motion` is handled globally in globals.css.
 */
export function RevealLines({
  lines,
  className,
  lineClassName,
  delay = 0,
}: {
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
}) {
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.06em]">
          <span
            className={`anim-rise block ${lineClassName ?? ""}`}
            style={{ animationDelay: `${delay + i * 0.09}s` }}
          >
            {line}
          </span>
        </span>
      ))}
    </span>
  );
}
