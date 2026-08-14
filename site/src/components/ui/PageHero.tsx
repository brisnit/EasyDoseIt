import type { ReactNode } from "react";

import { Reveal, RevealLines } from "@/components/ui/Reveal";

/**
 * Shared opener for the inner pages. Same rhythm each time — eyebrow, oversized
 * display line, one paragraph — so the pages feel like one publication.
 */
export function PageHero({
  eyebrow,
  lines,
  intro,
  children,
  tone = "cream",
}: {
  eyebrow: string;
  lines: ReactNode[];
  intro?: ReactNode;
  children?: ReactNode;
  tone?: "cream" | "oat";
}) {
  return (
    <section
      className={`grain relative overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-40 ${
        tone === "oat" ? "bg-oat/50" : "bg-cream"
      }`}
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <Reveal>
          <p className="eyebrow text-clay-ink">{eyebrow}</p>
        </Reveal>

        <h1 className="mt-5 text-jumbo text-espresso">
          <RevealLines lines={lines} delay={0.05} />
        </h1>

        {intro && (
          <Reveal delay={0.18}>
            <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-ash">
              {intro}
            </p>
          </Reveal>
        )}

        {children && <Reveal delay={0.24}>{children}</Reveal>}
      </div>
    </section>
  );
}
