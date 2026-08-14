import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

const beats = [
  {
    n: "01",
    title: "Four friends",
    copy: "Talked about it since college. Kept talking about it. Then actually did it.",
  },
  {
    n: "02",
    title: `Opened ${site.opened}`,
    copy: "A soft start on Kearny Villa Rd, learning the neighborhood one regular at a time.",
  },
  {
    n: "03",
    title: "Still growing",
    copy: "Beer and wine came later. The food menu keeps stretching. Some things are still figuring themselves out.",
  },
];

export function StoryTeaser() {
  return (
    <section
      className="grain relative overflow-hidden bg-cream py-20 sm:py-28"
      aria-labelledby="story-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ------------------------------------------------------ photo */}
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-oat sm:aspect-[894/954]">
                <Image
                  src="/images/founders.jpg"
                  alt="The four founders of Easy Does It behind the counter, holding up the café's health inspection A grade"
                  fill
                  loading="lazy"
                  fetchPriority="low"
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>

              {/* Overlapping caption chip that breaks the frame */}
              <p className="absolute -bottom-4 -right-3 max-w-[15rem] rotate-[-1.5deg] rounded-xl bg-paper px-4 py-3 text-[0.8125rem] leading-snug text-ash shadow-[0_4px_20px_rgba(74,59,49,0.1)] sm:-right-6">
                Opening day, and the health grade that made it official.
              </p>
            </div>
          </Reveal>

          {/* ------------------------------------------------------- copy */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal>
              <p className="eyebrow text-clay-ink">Our story</p>
              <h2 id="story-heading" className="mt-4 text-display text-espresso">
                Four friends.
                <span className="block italic">One neighborhood café.</span>
              </h2>
              <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-ash">
                Easy Does It was dreamed up by four girls who&rsquo;d been
                imagining it since college. In {site.opened}, it stopped being a
                conversation and turned into a room you can walk into.
              </p>
            </Reveal>

            <ol className="mt-10 space-y-0 border-t border-sand">
              {beats.map((beat, i) => (
                <Reveal as="li" key={beat.n} delay={i * 0.08}>
                  <div className="flex gap-5 border-b border-sand py-5 sm:gap-8">
                    <span
                      aria-hidden="true"
                      className="eyebrow shrink-0 pt-1.5 tabular-nums text-clay"
                    >
                      {beat.n}
                    </span>
                    <div>
                      <h3 className="font-display text-xl text-espresso sm:text-2xl">
                        {beat.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-pretty text-[0.9375rem] leading-relaxed text-ash">
                        {beat.copy}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>

            <Reveal delay={0.1}>
              <Link
                href="/story"
                className="group mt-9 inline-flex items-center gap-2 text-[1.0625rem] text-bark transition-colors duration-300 hover:text-clay-ink"
              >
                <span className="link-underline">Meet Easy Does It</span>
                <ArrowRight
                  className="size-[18px] transition-transform duration-300 group-hover:translate-x-1.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
