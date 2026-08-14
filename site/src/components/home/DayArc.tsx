"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

const ACTS = [
  {
    id: "morning",
    kicker: "7AM",
    line: "Morning coffee.",
    copy: "The La Marzocco is on before the door is. Batch brew for the people in a hurry, a cortado for the ones who aren’t.",
    image: "/images/interior-day.jpg",
    alt: "The espresso bar at Easy Does It in the morning, menu boards above the counter",
    position: "object-[center_45%]",
  },
  {
    id: "afternoon",
    kicker: "Midday",
    line: "Afternoon matcha.",
    copy: "Whisked to order, iced more often than not. Bagels and pastries from bakers a few miles away, until they run out.",
    image: "/images/drinks-tray.jpg",
    alt: "Iced matcha and hojicha in Easy Does It cups on a tray with a hot latte",
    position: "object-[center_55%]",
  },
  {
    id: "evening",
    kicker: "Til 7PM",
    line: "Evening wine.",
    copy: "The room gets darker, louder, fuller. Beer and wine, a table of people playing mahjong, nobody checking the time.",
    image: "/images/interior-night.jpg",
    alt: "Easy Does It full of people in the evening, warm low lighting across the room",
    position: "object-[center_50%]",
  },
] as const;

/**
 * Coffee → matcha → wine. One sticky frame, three acts that cross-fade as you
 * scroll past. Under reduced motion it degrades to three stacked panels.
 */
export function DayArc() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  if (reduce) return <DayArcStatic />;

  return (
    <section aria-labelledby="dayarc-heading" className="relative bg-espresso">
      <h2 id="dayarc-heading" className="sr-only">
        Easy Does It changes through the day — morning coffee, afternoon matcha,
        evening wine
      </h2>

      <div ref={ref} className="relative h-[240vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          {ACTS.map((act, i) => (
            <ActLayer
              key={act.id}
              act={act}
              index={i}
              total={ACTS.length}
              progress={scrollYProgress}
            />
          ))}

          {/* Fixed chrome over the top of all three acts */}
          <div className="on-dark pointer-events-none absolute inset-0 z-20 flex flex-col justify-between px-5 py-24 sm:px-8 sm:py-28">
            <p className="eyebrow text-butter">One room, all day</p>

            <div className="flex items-end justify-between gap-6">
              <p className="max-w-md text-pretty text-sm leading-relaxed text-cream/70 sm:text-base">
                Easy Does It isn&rsquo;t built to be a stop. It&rsquo;s built so
                you can arrive at seven and still be here at seven.
              </p>

              <ol className="hidden shrink-0 gap-2 text-right sm:flex sm:flex-col">
                {ACTS.map((act, i) => (
                  <ActTick
                    key={act.id}
                    label={act.kicker}
                    index={i}
                    total={ACTS.length}
                    progress={scrollYProgress}
                  />
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Opacity ramp for one act.
 *
 * Stops must be strictly increasing and inside [0,1], so the first act starts
 * already visible and the last one never fades back out — otherwise the ends
 * of the scroll show an empty frame.
 */
function useActRange(
  progress: MotionValue<number>,
  index: number,
  total: number,
) {
  const span = 1 / total;
  const start = index * span;
  const end = start + span;
  const fade = span * 0.22;

  const isFirst = index === 0;
  const isLast = index === total - 1;

  const stops = isFirst
    ? [0, end - fade, end + fade]
    : isLast
      ? [start - fade, start + fade, 1]
      : [start - fade, start + fade, end - fade, end + fade];

  const outputs = isFirst ? [1, 1, 0] : isLast ? [0, 1, 1] : [0, 1, 1, 0];

  const opacity = useTransform(progress, stops, outputs);

  return { opacity, start, end };
}

function ActLayer({
  act,
  index,
  total,
  progress,
}: {
  act: (typeof ACTS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const { opacity, start, end } = useActRange(progress, index, total);
  const scale = useTransform(
    progress,
    [Math.max(0, start - 0.1), Math.min(1, end + 0.1)],
    [1.09, 1],
  );
  const textY = useTransform(progress, [start, end], [26, -26]);

  return (
    <motion.div style={{ opacity }} className="absolute inset-0" aria-hidden="true">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={act.image}
          alt=""
          fill
          loading="lazy"
          fetchPriority="low"
          sizes="100vw"
          className={`object-cover ${act.position}`}
        />
      </motion.div>

      {/* Warm scrim so the type always clears AA */}
      <div className="absolute inset-0 bg-espresso/62" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-espresso/55" />

      <motion.div
        style={{ y: textY }}
        className="absolute inset-0 flex items-center justify-center px-5 text-center sm:px-8"
      >
        <div className="max-w-3xl">
          <p className="eyebrow text-butter">{act.kicker}</p>
          <p className="mt-4 text-jumbo font-display text-cream">{act.line}</p>
          <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-cream/80 sm:text-lg">
            {act.copy}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ActTick({
  label,
  index,
  total,
  progress,
}: {
  label: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const { opacity } = useActRange(progress, index, total);
  const dim = useTransform(opacity, [0, 1], [0.32, 1]);

  return (
    <motion.li style={{ opacity: dim }} className="eyebrow text-cream">
      {label}
    </motion.li>
  );
}

/** Reduced-motion fallback: the same three acts, simply stacked. */
function DayArcStatic() {
  return (
    <section aria-labelledby="dayarc-heading-static" className="bg-espresso">
      <div className="on-dark mx-auto max-w-[1600px] px-5 py-20 sm:px-8">
        <p className="eyebrow text-butter">One room, all day</p>
        <h2
          id="dayarc-heading-static"
          className="mt-4 text-display font-display text-cream"
        >
          Morning coffee. Afternoon matcha. Evening wine.
        </h2>

        <ul className="mt-12 grid gap-8 sm:grid-cols-3">
          {ACTS.map((act) => (
            <li key={act.id}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src={act.image}
                  alt={act.alt}
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 640px) 90vw, 30vw"
                  className={`object-cover ${act.position}`}
                />
              </div>
              <p className="eyebrow mt-4 text-butter">{act.kicker}</p>
              <p className="mt-2 font-display text-2xl text-cream">{act.line}</p>
              <p className="mt-2 text-sm leading-relaxed text-cream/75">{act.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
