"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

import { upcomingEvents } from "@/data/events";
import {
  isBakemellowDay,
  sanDiegoDateLabel,
  sanDiegoMinutes,
} from "@/lib/hours";

type Entry = {
  when: string;
  what: string;
  detail: string;
  /** Minutes-since-midnight window this entry is "live" in. */
  from: number;
  to: number;
  accent?: boolean;
};

function buildEntries(weekendVendor: boolean): Entry[] {
  const entries: Entry[] = [
    {
      when: "7AM",
      what: "Coffee starts pouring",
      detail: "Batch brew, espresso, and the first matcha of the day.",
      from: 7 * 60,
      to: 11 * 60,
    },
    {
      when: "All day",
      what: "Desperado Bagels",
      detail: "In the door before we open. Split Bakehouse pastries too.",
      from: 7 * 60,
      to: 19 * 60,
    },
    {
      when: weekendVendor ? "Today" : "Fri – Sun",
      what: "Bakemellow egg tarts",
      detail: weekendVendor
        ? "They’re here. They won’t be for long."
        : "Back at the weekend, and worth planning around.",
      from: 8 * 60,
      to: 14 * 60,
      accent: weekendVendor,
    },
    {
      when: "Afternoon on",
      what: "Beer + wine",
      detail: "When the coffee shop quietly turns into something else.",
      from: 16 * 60,
      to: 19 * 60,
    },
  ];

  const next = upcomingEvents[0];
  if (next) {
    entries.push({
      when: next.time.split("–")[0].trim(),
      what: next.title,
      detail: next.description,
      from: 17 * 60,
      to: 19 * 60,
      accent: true,
    });
  }

  return entries;
}

/**
 * A strip that makes the café feel like it's actually open right now — the
 * entry matching the current San Diego hour lifts and warms.
 */
export function TodayStrip() {
  const [now, setNow] = useState<{ minutes: number; date: string; weekend: boolean } | null>(
    null,
  );

  useEffect(() => {
    const tick = () =>
      setNow({
        minutes: sanDiegoMinutes(),
        date: sanDiegoDateLabel(),
        weekend: isBakemellowDay(),
      });
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const entries = buildEntries(now?.weekend ?? false);
  const liveIndex = now
    ? entries.findIndex((e) => now.minutes >= e.from && now.minutes < e.to)
    : -1;

  return (
    <section
      className="grain relative border-y border-sand/70 bg-oat/60 py-12 sm:py-16"
      aria-labelledby="today-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h2 id="today-heading" className="font-display text-3xl text-espresso sm:text-4xl">
            Today at Easy Does It
          </h2>
          <p className="eyebrow text-ash" suppressHydrationWarning>
            {now?.date ?? "Open every day"}
          </p>
        </div>

        {/* Rail on mobile, grid from md up */}
        {/* tabIndex/role: the rail scrolls horizontally but holds no links, so
            without this a keyboard user could never reach the cards past the
            first one on a narrow screen. */}
        <ul
          tabIndex={0}
          aria-label="What’s on today"
          className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 focus-visible:outline-2 sm:-mx-8 sm:scroll-pl-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:px-0 lg:grid-cols-4"
        >
          {entries.map((entry, i) => {
            const live = i === liveIndex;
            return (
              <Reveal
                as="li"
                key={entry.what}
                delay={i * 0.06}
                className={`relative flex min-w-[76vw] snap-start flex-col rounded-2xl border p-5 transition-colors duration-500 sm:min-w-[45vw] md:min-w-0 ${
                  live
                    ? "border-matcha/45 bg-paper shadow-[0_2px_18px_rgba(74,59,49,0.07)]"
                    : entry.accent
                      ? "border-clay/30 bg-paper/70"
                      : "border-sand/80 bg-paper/45"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`eyebrow ${live ? "text-matcha-ink" : entry.accent ? "text-clay-ink" : "text-ash"}`}
                  >
                    {entry.when}
                  </span>
                  {live && (
                    <span className="eyebrow rounded-full bg-matcha/15 px-2 py-0.5 text-[0.5625rem] text-matcha-ink">
                      Now
                    </span>
                  )}
                </div>

                <p className="mt-3 font-display text-[1.375rem] leading-tight text-espresso">
                  {entry.what}
                </p>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-ash">
                  {entry.detail}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
