import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera } from "lucide-react";

import { pastGatherings, upcomingEvents } from "@/data/events";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EventCard } from "@/components/events/EventCard";
import { Frog } from "@/components/ui/Frog";

/**
 * The part of Easy Does It that isn't the coffee. Gatherings are pinned up
 * like a wall of photos rather than laid out in a grid.
 */
export function Community() {
  return (
    <section
      className="grain relative overflow-hidden bg-oat/45 py-20 sm:py-28"
      aria-labelledby="community-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-clay-ink">Community</p>
            <h2 id="community-heading" className="mt-4 text-jumbo text-espresso">
              More Than
              <span className="italic"> Coffee.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 lg:pb-3">
            <p className="max-w-md text-pretty leading-relaxed text-ash">
              The back space has held mahjong nights, holiday markets, a
              hundred-day birthday, and a workshop where nobody looked at their
              phone for two hours. It keeps turning into things we didn&rsquo;t
              plan.
            </p>
          </Reveal>
        </div>

        {/* ------------------------------------------------- the photo wall */}
        <ul className="mt-14 grid gap-5 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {pastGatherings.map((g, i) => (
            <Reveal
              as="li"
              key={g.id}
              delay={(i % 3) * 0.07}
              className={`group ${i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}`}
            >
              <div
                className="h-full rounded-2xl bg-paper p-3 shadow-[0_2px_16px_rgba(74,59,49,0.07)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0 group-hover:shadow-[0_8px_28px_rgba(74,59,49,0.12)]"
                style={{ transform: `rotate(${g.tilt}deg)` }}
              >
                <div
                  className={`relative overflow-hidden rounded-xl bg-oat ${
                    i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  {g.image ? (
                    <Image
                      src={g.image.src}
                      alt={g.image.alt}
                      fill
                      loading="lazy"
                      fetchPriority="low"
                      sizes={
                        i === 0
                          ? "(max-width: 640px) 90vw, 62vw"
                          : "(max-width: 640px) 90vw, 30vw"
                      }
                      className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
                      <Camera
                        className="size-5 text-bark/30"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                      <p className="max-w-[30ch] text-[0.6875rem] leading-relaxed text-ash/75">
                        {g.imageWanted}
                      </p>
                    </div>
                  )}
                </div>

                <div className="px-1 pb-1 pt-3.5">
                  <h3 className="font-display text-xl leading-tight text-espresso">
                    {g.title}
                  </h3>
                  <p className="mt-1.5 text-pretty text-sm leading-relaxed text-ash">
                    {g.blurb}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        {/* ------------------------------------------------ what's upcoming */}
        <div className="mt-16 sm:mt-24">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h3 className="font-display text-3xl text-espresso sm:text-4xl">
              What&rsquo;s coming up
            </h3>
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
            >
              <span className="link-underline">All events</span>
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </div>

          {upcomingEvents.length > 0 ? (
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.slice(0, 3).map((event, i) => (
                <Reveal as="li" key={event.id} delay={i * 0.07}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <SomethingsBrewing />
          )}
        </div>

        {/* ------------------------------------------------------------ CTA */}
        <Reveal className="mt-14 flex justify-center sm:mt-20">
          <ButtonLink href="/contact?intent=event" variant="solid" size="lg">
            Host Something Here
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

/** The empty state, which should feel like a room rather than a 404. */
function SomethingsBrewing() {
  return (
    <Reveal className="mt-8">
      <div className="relative overflow-hidden rounded-3xl border border-dashed border-bark/25 bg-paper/60 px-6 py-14 text-center sm:px-12 sm:py-20">
        <div className="mx-auto flex max-w-lg flex-col items-center">
          <Frog size={104} interactive className="cursor-pointer" />

          <h4 className="mt-6 font-display text-[clamp(2rem,6vw,3rem)] leading-tight text-espresso">
            Something&rsquo;s Brewing.
          </h4>
          <p className="mt-4 text-pretty leading-relaxed text-ash">
            Nothing on the calendar this second — the back space is still coming
            together. The next one always turns up on Instagram first.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href={site.social.instagram.url} variant="outline" size="md">
              Follow {site.social.instagram.handle}
            </ButtonLink>
            <ButtonLink href="/#newsletter" variant="ghost" size="md">
              <span className="link-underline">Join the email list</span>
            </ButtonLink>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
