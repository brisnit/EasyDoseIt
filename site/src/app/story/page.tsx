import type { Metadata } from "next";
import Image from "next/image";

import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Marquee } from "@/components/ui/Marquee";
import { Frog, PeekingFrog } from "@/components/ui/Frog";
import { BreadcrumbSchema } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Our Story — Four Friends, One Neighborhood Café",
  description:
    "Easy Does It was dreamed up by four friends who’d been imagining it since college. It opened in Kearny Mesa, San Diego in June 2025 and has been growing slowly on purpose ever since.",
  alternates: { canonical: "/story" },
  openGraph: {
    title: `Our Story · ${site.name}`,
    description:
      "Four friends, one neighborhood café in Kearny Mesa, San Diego. Open since June 2025.",
    url: `${site.url}/story`,
    images: ["/images/founders.jpg"],
  },
};

/**
 * The About copy from easydoesit-sd.com, broken into chapters and given room to
 * breathe. Facts are theirs; the pacing is ours.
 */
const chapters = [
  {
    n: "01",
    kicker: "Four friends",
    heading: "It started as a conversation that wouldn’t go away.",
    body: [
      "Four girls who’d been imagining this since college. The kind of plan that gets brought up every time everyone’s in the same room, year after year, until somebody finally says it out loud with a date attached.",
    ],
    image: {
      src: "/images/founders.jpg",
      alt: "The four founders of Easy Does It behind the counter on opening day, holding up their health inspection A grade",
    },
    caption: "Opening day, and the grade that made it official.",
    layout: "image-right",
  },
  {
    n: "02",
    kicker: "The idea",
    heading: "A place you could come to daily.",
    body: [
      "Not a destination. A local spot — somewhere faces become familiar, where the person making your drink starts it before you order.",
      "At the heart of it: quality coffee and tea, and an actual desire to serve it to our own neighborhood.",
    ],
    image: {
      src: "/images/interior-day.jpg",
      alt: "The espresso bar at Easy Does It, with the hand-lettered menu boards above the counter",
    },
    caption: "Kearny Villa Rd, most mornings.",
    layout: "image-left",
  },
  {
    n: "03",
    kicker: `Opened ${site.opened}`,
    heading: "A soft beginning.",
    body: [
      "The dream officially became real in June 2025. Not with a grand opening — with a quiet one, and a lot of learning in public.",
    ],
    image: null,
    caption: null,
    layout: "quote",
    quote: "Some things are still evolving — and that’s part of the beauty.",
  },
  {
    n: "04",
    kicker: "Coffee + tea",
    heading: "Espresso, matcha, hojicha, and whatever’s in season.",
    body: [
      "Classic espresso drinks off the La Marzocco. Matcha and hojicha whisked to order, with a sea salt cream cap if you want one. Loose leaf tea. Yuzu tonics when it’s hot.",
      "Bagels from Desperado, pastries from Split Bakehouse, and Bakemellow’s egg tarts on the weekend.",
    ],
    image: {
      src: "/images/drinks-tray.jpg",
      alt: "An iced matcha, an iced hojicha and a hot latte on a green Easy Does It tray",
    },
    caption: "Three of the regulars.",
    layout: "image-right",
  },
  {
    n: "05",
    kicker: "Community",
    heading: "Then the room started filling up.",
    body: [
      "Beer and wine came after opening. The back space turned into mahjong nights, holiday markets, workshops, birthdays. None of that was on the original plan; all of it is the point now.",
    ],
    image: {
      src: "/images/interior-night.jpg",
      alt: "Easy Does It full of people in the evening, warm low light across the room",
    },
    caption: "A regular evening in the back room.",
    layout: "image-left",
  },
  {
    n: "06",
    kicker: "What’s next",
    heading: "More food. More nights. Same pace.",
    body: [
      "The food menu keeps expanding. The calendar keeps filling. Easy Does It has always been about taking things at a thoughtful pace — your support and feedback shape what comes next.",
      "Thanks for being here. Thanks for taking it slow with us.",
    ],
    image: null,
    caption: null,
    layout: "closing",
  },
];

export default function StoryPage() {
  return (
    <>
      <BreadcrumbSchema page={{ name: "Our Story", path: "/story" }} />

      <PageHero
        eyebrow="Our story"
        lines={["Four friends.", <em key="2">One neighborhood café.</em>]}
        intro={`Easy Does It opened on Kearny Villa Rd in ${site.opened}. Here’s how it got there, and where it’s going.`}
      />

      {/* Full-bleed opening image */}
      <Reveal>
        <div className="relative mx-auto aspect-[16/10] w-full max-w-[1600px] overflow-hidden px-5 sm:aspect-[21/9] sm:px-8">
          <div className="relative h-full w-full overflow-hidden rounded-3xl">
            <Image
              src="/images/interior-night.jpg"
              alt="Easy Does It packed with people on a winter evening in Kearny Mesa"
              fill
              priority
              sizes="(max-width: 1600px) 100vw, 1600px"
              className="object-cover object-[center_55%]"
            />
          </div>
        </div>
      </Reveal>

      {/* ------------------------------------------------------- CHAPTERS */}
      <div className="grain relative overflow-hidden bg-cream">
        <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
          {chapters.map((chapter, i) => {
            if (chapter.layout === "quote") {
              return (
                <Reveal key={chapter.n}>
                  <section className="border-y border-sand py-20 text-center sm:py-28">
                    <p className="eyebrow text-clay-ink">{chapter.kicker}</p>
                    <blockquote className="mx-auto mt-7 max-w-3xl">
                      <p className="text-balance font-display text-[clamp(1.75rem,4.5vw,3.25rem)] italic leading-[1.12] text-espresso">
                        &ldquo;{chapter.quote}&rdquo;
                      </p>
                    </blockquote>
                    <p className="mx-auto mt-7 max-w-md text-pretty leading-relaxed text-ash">
                      {chapter.body[0]}
                    </p>
                  </section>
                </Reveal>
              );
            }

            if (chapter.layout === "closing") {
              return (
                <Reveal key={chapter.n}>
                  <section className="relative py-20 sm:py-28">
                    <div className="mx-auto max-w-2xl text-center">
                      <p className="eyebrow text-clay-ink">{chapter.kicker}</p>
                      <h2 className="mt-5 text-display text-espresso">
                        {chapter.heading}
                      </h2>
                      {chapter.body.map((p, k) => (
                        <p
                          key={k}
                          className="mt-5 text-pretty text-lg leading-relaxed text-ash"
                        >
                          {p}
                        </p>
                      ))}

                      <p className="mt-10 font-display text-2xl text-espresso">
                        With love,
                        <span className="block italic">The Easy Does It crew</span>
                      </p>

                      <div className="mt-10 flex justify-center">
                        <Frog size={124} interactive className="cursor-pointer" />
                      </div>
                    </div>
                  </section>
                </Reveal>
              );
            }

            const imageLeft = chapter.layout === "image-left";

            return (
              <section
                key={chapter.n}
                className="border-b border-sand py-16 sm:py-24"
              >
                <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
                  {/* copy */}
                  <Reveal
                    className={`lg:col-span-5 ${imageLeft ? "lg:order-2 lg:col-start-8" : "lg:order-1"}`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        aria-hidden="true"
                        className="eyebrow tabular-nums text-clay"
                      >
                        {chapter.n}
                      </span>
                      <p className="eyebrow text-ash">{chapter.kicker}</p>
                    </div>

                    <h2 className="mt-5 text-balance font-display text-[clamp(1.875rem,3.6vw,3rem)] leading-[1.04] text-espresso">
                      {chapter.heading}
                    </h2>

                    {chapter.body.map((p, k) => (
                      <p
                        key={k}
                        className="mt-5 max-w-md text-pretty leading-relaxed text-ash"
                      >
                        {p}
                      </p>
                    ))}
                  </Reveal>

                  {/* image */}
                  <Reveal
                    delay={0.1}
                    className={`lg:col-span-6 ${imageLeft ? "lg:order-1 lg:col-start-1" : "lg:order-2 lg:col-start-7"}`}
                  >
                    <figure className="relative">
                      <div
                        className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-oat ${
                          i % 2 === 0 ? "rotate-[-1deg]" : "rotate-[1deg]"
                        }`}
                      >
                        {chapter.image && (
                          <Image
                            src={chapter.image.src}
                            alt={chapter.image.alt}
                            fill
                            loading="lazy"
                            fetchPriority="low"
                            sizes="(max-width: 1024px) 90vw, 46vw"
                            className="object-cover"
                          />
                        )}
                      </div>
                      {chapter.caption && (
                        <figcaption className="mt-3.5 text-sm text-ash/85">
                          {chapter.caption}
                        </figcaption>
                      )}
                    </figure>
                  </Reveal>
                </div>
              </section>
            );
          })}
        </div>

        <PeekingFrog size={110} className="bottom-0 left-6 z-[2] hidden sm:block" />
      </div>

      <Marquee
        duration={54}
        className="border-y border-sand/70 bg-oat/50 py-3 font-display text-[1.25rem] text-bark/80 sm:text-[1.5rem]"
      >
        {[
          "Sip Slow",
          "Stay Awhile",
          `Open since ${site.opened}`,
          "Kearny Mesa, San Diego",
        ]}
      </Marquee>

      {/* ------------------------------------------------------------ CTA */}
      <section className="grain relative overflow-hidden bg-cream py-20 sm:py-24">
        <div className="relative z-[2] mx-auto flex max-w-[1600px] flex-col items-center gap-7 px-5 text-center sm:px-8">
          <h2 className="text-balance text-display text-espresso">
            Come find out the rest in person.
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.directionsUrl} variant="solid" size="lg">
              Get Directions
            </ButtonLink>
            <ButtonLink href="/menu" variant="outline" size="lg">
              See the Menu
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
