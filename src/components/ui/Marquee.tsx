import type { ReactNode } from "react";

/**
 * A slow scrolling ribbon. Used sparingly — twice on the whole site.
 * Duplicates its children once and translates -50%, so the loop is seamless.
 */
export function Marquee({
  children,
  duration = 48,
  className = "",
  separator = "✳",
}: {
  children: ReactNode[];
  duration?: number;
  className?: string;
  separator?: string;
}) {
  const track = (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {children.map((child, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span className="px-6 sm:px-9">{child}</span>
          <span className="text-[0.6em] opacity-45">{separator}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div
        className="animate-marquee flex w-max"
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {track}
        {track}
      </div>
    </div>
  );
}
