import { hostingTypes } from "@/data/events";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { PeekingFrog } from "@/components/ui/Frog";

export function HostYourThing() {
  return (
    <section
      className="on-dark grain grain-light relative overflow-hidden bg-espresso py-20 text-cream sm:py-28"
      aria-labelledby="host-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-butter">The back space</p>
            <h2 id="host-heading" className="mt-4 text-jumbo text-cream">
              Have an idea?
              <span className="block italic">Let&rsquo;s make it happen.</span>
            </h2>

            <p className="mt-7 max-w-lg text-pretty leading-relaxed text-cream/75 sm:text-lg">
              We have a room, an espresso machine, beer and wine, and a soft spot
              for people trying something. Tell us what you&rsquo;re picturing
              and we&rsquo;ll tell you if it fits.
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

          {/* Hand-set list rather than a row of identical cards */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <p className="eyebrow text-cream/45">What we&rsquo;ve said yes to</p>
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

      <PeekingFrog
        size={120}
        tone="cream"
        className="bottom-0 right-6 z-[2] hidden sm:block lg:right-16"
      />
    </section>
  );
}
