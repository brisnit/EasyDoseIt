"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

import {
  activeMenuItems,
  featuredDrinkIds,
  menuCategories,
  type MenuItem,
} from "@/data/menu";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

const order = new Map(featuredDrinkIds.map((id, i) => [id, i]));

const drinks: MenuItem[] = activeMenuItems
  .filter((i) => order.has(i.id as (typeof featuredDrinkIds)[number]))
  .sort(
    (a, b) =>
      (order.get(a.id as (typeof featuredDrinkIds)[number]) ?? 0) -
      (order.get(b.id as (typeof featuredDrinkIds)[number]) ?? 0),
  );

const categoryLabel = (id: MenuItem["category"]) =>
  menuCategories.find((c) => c.id === id)?.label ?? id;

/** Cards sit at different heights so the rail reads as a composition. */
const offsets = ["lg:mt-0", "lg:mt-20", "lg:mt-6", "lg:mt-28", "lg:mt-12"];

export function FeaturedDrinks() {

  return (
    <>
      <section
        className="grain relative overflow-hidden bg-cream py-20 sm:py-28"
        aria-labelledby="drinks-heading"
      >
        <div className="relative z-[2]">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <p className="eyebrow text-clay-ink">What people order</p>
                <h2
                  id="drinks-heading"
                  className="mt-4 text-display text-espresso"
                >
                  The ones we&rsquo;re
                  <span className="italic"> known for.</span>
                </h2>
              </div>

              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
              >
                <span className="link-underline">See the full menu</span>
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* --------------------------------------------------- THE RAIL */}
          <ul
            className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-pl-8 sm:gap-6 sm:px-8 lg:mt-16 lg:items-start lg:pb-20"
          >
            {drinks.map((drink, i) => (
              <Reveal
                as="li"
                key={drink.id}
                delay={(i % 3) * 0.08}
                className={`group relative w-[74vw] shrink-0 snap-start sm:w-[46vw] lg:w-[26vw] lg:max-w-[380px] ${offsets[i % offsets.length]}`}
              >
                <Link href="/menu" className="block focus:outline-none">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-oat">
                    {drink.image ? (
                      <Image
                        src={drink.image.src}
                        alt={drink.image.alt}
                        fill
                        loading="lazy"
                        fetchPriority="low"
                        sizes="(max-width: 640px) 74vw, (max-width: 1024px) 46vw, 26vw"
                        className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
                      />
                    ) : (
                      <PhotoPlaceholder brief={drink.imageWanted} name={drink.name} />
                    )}

                    {/* Reveal panel */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-espresso/85 via-espresso/45 to-transparent p-5 pt-16 opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                    >
                      <p className="eyebrow text-butter">
                        {categoryLabel(drink.category)}
                      </p>
                      {drink.description && (
                        <p className="mt-2 text-pretty text-sm leading-relaxed text-cream/90">
                          {drink.description}
                        </p>
                      )}
                    </div>

                    {drink.badge === "favorite" && (
                      <span className="eyebrow absolute left-4 top-4 rounded-full bg-cream/92 px-2.5 py-1 text-[0.5625rem] text-espresso backdrop-blur-sm">
                        EDI Favorite
                      </span>
                    )}
                  </div>

                  <div className="mt-4 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-[1.5rem] leading-tight text-espresso">
                      {drink.name}
                    </h3>
                    {drink.price && (
                      <span className="shrink-0 font-sans text-sm text-ash">
                        {drink.price}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-ash/85 lg:hidden">
                    {drink.description}
                  </p>
                </Link>
              </Reveal>
            ))}

            {/* Tail card so the rail ends on a note, not a cliff */}
            <li className="flex w-[60vw] shrink-0 snap-start items-center sm:w-[34vw] lg:mt-16 lg:w-[20vw]">
              <Link
                href="/menu"
                className="group flex aspect-[4/5] w-full flex-col justify-end rounded-2xl border border-dashed border-bark/25 p-6 transition-colors duration-500 hover:border-bark/50 hover:bg-oat/50"
              >
                <ArrowRight
                  className="size-6 text-clay transition-transform duration-500 group-hover:translate-x-1.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="mt-4 font-display text-2xl leading-tight text-espresso">
                  Everything else
                </span>
                <span className="mt-1 text-sm text-ash">
                  Coffee, tea, specialty, food, beer &amp; wine.
                </span>
              </Link>
            </li>
          </ul>

          <p className="mx-auto max-w-[1600px] px-5 text-xs text-ash/70 sm:px-8 lg:hidden">
            Swipe for more →
          </p>
        </div>
      </section>

      {/* A single ribbon, used once, then we leave it alone */}
      <Marquee
        duration={54}
        className="border-y border-sand/70 bg-oat/50 py-3 font-display text-[1.25rem] text-bark/80 sm:text-[1.5rem]"
        separator="✳"
      >
        {[
          "Sip Slow",
          "Stay Awhile",
          "Open Daily 7–7",
          "Kearny Mesa",
          "Matcha whisked to order",
          "Beer + Wine",
        ]}
      </Marquee>
    </>
  );
}

function PhotoPlaceholder({ brief, name }: { brief?: string; name: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-oat p-6 text-center">
      <Camera className="size-6 text-bark/35" strokeWidth={1.4} aria-hidden="true" />
      <p className="font-display text-xl leading-tight text-bark/55">{name}</p>
      <p className="max-w-[24ch] text-[0.6875rem] leading-relaxed text-ash/75">
        {brief ?? `Photography needed for ${name}.`}
      </p>
    </div>
  );
}
