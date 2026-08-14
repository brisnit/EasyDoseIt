"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type FrogProps = {
  /** Rendered width in px (height follows the 498:580 aspect). */
  size?: number;
  /** `cream` uses the light-ink frog, for espresso-coloured sections. */
  tone?: "ink" | "cream";
  /** Steam curling out of his little cup. */
  steam?: boolean;
  /** Gentle idle bob. */
  float?: boolean;
  /** He hops when you poke him. */
  interactive?: boolean;
  className?: string;
  priority?: boolean;
};

/**
 * The Easy Does It frog. He sits, he sips, he does not hurry.
 *
 * Decorative, so he's aria-hidden and kept out of the tab order — note that
 * Framer Motion injects tabindex="0" for tap handlers, which would put a
 * focusable node inside an aria-hidden subtree. That's one reason he's plain
 * React + CSS; the other is that he appears on every page, and the animation
 * library isn't worth putting on the critical path for a hop.
 */
export function Frog({
  size = 140,
  tone = "ink",
  steam = true,
  float = true,
  interactive = false,
  className = "",
  priority = false,
}: FrogProps) {
  const [hopping, setHopping] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const height = Math.round((size * 580) / 498);
  const steamColor =
    tone === "cream" ? "rgba(247,242,231,0.75)" : "rgba(74,59,49,0.5)";

  const hop = () => {
    if (hopping) return;
    setHopping(true);
    timer.current = window.setTimeout(() => setHopping(false), 640);
  };

  return (
    <div
      className={`relative select-none ${hopping ? "frog-hop" : ""} ${className}`}
      style={{ width: size, height }}
      aria-hidden="true"
      tabIndex={-1}
      onMouseEnter={interactive ? hop : undefined}
      onPointerDown={interactive ? hop : undefined}
    >
      <div className={float ? "animate-float h-full w-full" : "h-full w-full"}>
        <Image
          src={tone === "cream" ? "/images/frog-cream.png" : "/images/frog.png"}
          alt=""
          width={498}
          height={580}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          fetchPriority={priority ? undefined : "low"}
          sizes={`${size}px`}
          className="h-full w-full object-contain"
        />

        {/* Steam, rising off the espresso cup he's holding */}
        {steam && (
          <div className="pointer-events-none absolute inset-0">
            {[
              { left: "44%", delay: "0s", dur: "3.2s" },
              { left: "50%", delay: "0.9s", dur: "3.8s" },
              { left: "56%", delay: "1.7s", dur: "3.4s" },
            ].map((w, i) => (
              <span
                key={i}
                className="absolute block rounded-full"
                style={{
                  left: w.left,
                  top: "30%",
                  width: Math.max(3, size * 0.028),
                  height: Math.max(9, size * 0.085),
                  background: `linear-gradient(to top, ${steamColor}, transparent)`,
                  animation: `edi-steam ${w.dur} ease-out ${w.delay} infinite`,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Frog peeking up over the bottom edge of a section as you scroll to it.
 */
export function PeekingFrog({
  size = 120,
  tone = "ink",
  className = "",
}: Pick<FrogProps, "size" | "tone" | "className">) {
  const ref = useRef<HTMLDivElement>(null);
  const [up, setUp] = useState(false);
  const height = Math.round((size * 580) / 498);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // No reduced-motion branch needed: globals.css collapses every transition
    // to ~0ms under that preference, so he simply appears in place.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setUp(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute overflow-hidden ${className}`}
      style={{ width: size, height: Math.round(height * 0.52) }}
    >
      <div
        style={{
          width: size,
          height,
          transform: up ? "translateY(0)" : `translateY(${height * 0.55}px)`,
          transition: "transform 1.1s cubic-bezier(0.22,1,0.36,1) 0.15s",
        }}
      >
        <Image
          src={tone === "cream" ? "/images/frog-cream.png" : "/images/frog.png"}
          alt=""
          width={498}
          height={580}
          loading="lazy"
          fetchPriority="low"
          sizes={`${size}px`}
          className="h-full w-full object-contain"
        />
      </div>
    </div>
  );
}
