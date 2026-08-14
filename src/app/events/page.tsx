import type { Metadata } from "next";
import Image from "next/image";
import { Camera } from "lucide-react";

import { site } from "@/data/site";
import { upcomingEvents, pastGatherings, hostingTypes } from "@/data/events";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { EventCard } from "@/components/events/EventCard";
import { Frog } from "@/components/ui/Frog";
import { EventsSchema, BreadcrumbSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Events — Workshops, Mahjong Nights & Private Hire",
  description:
    "What’s happening at Easy Does It in Kearny Mesa, San Diego — workshops, mahjong nights, markets and pop-ups, plus a back space you can book for your own thing.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: `Events · ${site.name}`,
    description:
      "Workshops, mahjong nights, markets and pop-ups in Kearny Mesa, San Diego — and a space you can book.",
    url: `${site.url}/events`,
    images: ["/images/interior-night.jpg"],
  },
};

export default function EventsPage() {
  return (
    <>
      <EventsSchema />
      <BreadcrumbSchema page={{ name: "Events", path: "/events" }} />

      <PageHero
        eyebrow="The calendar"
        lines={["Things Are", <em key="2">Happening.</em>]}
        intro="Not every night — we’re a café first. But the back room keeps filling up with workshops, tile games, markets and people celebrating things."
      />

      {/* ----------------------------------------------------- UPCOMING */}
      <section
        className="grain relative overflow-hidden bg-cream py-16 sm:py-20"
        aria-labelledby="upcoming-heading"
      >
        <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
          <Reveal>
            <h2
              id="upcoming-heading"
              className="text-display text-espresso"
            >
              Upcoming
            </h2>
          </Reveal>

          {upcomingEvents.length > 0 ? (
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {upcomingEvents.map((event, i) => (
                <Reveal as="li" key={event.id} delay={i * 0.07}>
                  <EventCard event={event} />
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal delay={0.08}>
              <div className="mt-10 overflow-hidden rounded-3xl border border-dashed border-bark/25 bg-paper/60 px-6 py-16 text-center sm:px-12 sm:py-24">
                <div className="mx-auto flex max-w-lg flex-col items-center">
                  <Frog size={116} interactive className="cursor-pointer" />
                  <h3 className="mt-6 font-display text-[clamp(2.25rem,7vw,3.5rem)] leading-tight text-espresso">
                    Something&rsquo;s Brewing.
                  </h3>
                  <p className="mt-4 text-pretty leading-relaxed text-ash">
                    Nothing booked at this exact moment. The back space is still
                    coming together, and the next thing always lands on Instagram
                    before it lands here.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <ButtonLink
                      href={site.social.instagram.url}
                      variant="solid"
                      size="md"
                    >
                      Follow {site.social.instagram.handle}
                    </ButtonLink>
                    <ButtonLink href="/#newsletter" variant="outline" size="md">
                      Join the email list
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* -------------------------------------------- COMMUNITY GATHERINGS */}
      <section
        className="grain relative overflow-hidden bg-oat/45 py-16 sm:py-24"
        aria-labelledby="gatherings-heading"
      >
        <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-clay-ink">Community gatherings</p>
            <h2 id="gatherings-heading" className="mt-4 text-display text-espresso">
              What we&rsquo;ve
              <span className="italic"> hosted so far.</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-ash">
              Some of these come back around. If you want to know when, the email
              list is the move.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pastGatherings.map((g, i) => (
              <Reveal as="li" key={g.id} delay={(i % 3) * 0.07} className="group">
                <div
                  className="h-full rounded-2xl bg-paper p-3 shadow-[0_2px_16px_rgba(74,59,49,0.07)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0"
                  style={{ transform: `rotate(${g.tilt}deg)` }}
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-oat">
                    {g.image ? (
                      <Image
                        src={g.image.src}
                        alt={g.image.alt}
                        fill
                        loading="lazy"
                        fetchPriority="low"
                        sizes="(max-width: 640px) 90vw, 30vw"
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
        </div>
      </section>

      {/* ------------------------------------------------------ HOST YOURS */}
      <section
        className="on-dark grain grain-light relative overflow-hidden bg-espresso py-20 text-cream sm:py-28"
        aria-labelledby="host-yours-heading"
      >
        <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <p className="eyebrow text-butter">Host your own</p>
              <h2 id="host-yours-heading" className="mt-4 text-jumbo text-cream">
                Your thing,
                <span className="block italic">our room.</span>
              </h2>
              <p className="mt-7 max-w-lg text-pretty leading-relaxed text-cream/75 sm:text-lg">
                Birthdays, team nights, workshops, launches, markets. Tell us the
                date and roughly how many people and we&rsquo;ll take it from
                there.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href="/contact?intent=event" variant="cream" size="lg">
                  Host an Event
                </ButtonLink>
                <ButtonLink
                  href="/contact?intent=popup"
                  size="lg"
                  variant="outline"
                  className="border-cream/35 text-cream hover:border-cream hover:bg-cream hover:text-espresso"
                >
                  Bring Your Pop-Up
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <p className="eyebrow text-cream/45">Fair game</p>
              <ul className="mt-6 divide-y divide-cream/12 border-y border-cream/12">
                {hostingTypes.map((type, i) => (
                  <li
                    key={type}
                    className="flex items-baseline gap-4 py-3.5 transition-colors duration-300 hover:text-butter"
                  >
                    <span
                      aria-hidden="true"
                      className="font-sans text-[0.6875rem] tabular-nums text-cream/35"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-xl sm:text-2xl">{type}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
