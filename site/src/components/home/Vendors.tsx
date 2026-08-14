import Image from "next/image";
import { Camera } from "lucide-react";

import { vendors } from "@/data/vendors";
import { Reveal } from "@/components/ui/Reveal";

const accentRing: Record<string, string> = {
  matcha: "bg-matcha/12 text-matcha-ink",
  clay: "bg-clay/12 text-clay-ink",
  navy: "bg-navy/10 text-navy",
  butter: "bg-butter/25 text-bark",
};

/** Alternating editorial rows — deliberately not a tidy three-up card grid. */
export function Vendors() {
  return (
    <section
      className="grain relative overflow-hidden bg-cream py-20 sm:py-28"
      aria-labelledby="vendors-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="eyebrow text-matcha-ink">The neighbors</p>
          <h2 id="vendors-heading" className="mt-4 text-display text-espresso">
            Good people making
            <span className="italic"> good things.</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-ash">
            We don&rsquo;t bake. Other people around here do it better, so we buy
            from them and put it on the counter.
          </p>
        </Reveal>

        <ul className="mt-14 space-y-14 sm:mt-20 sm:space-y-24">
          {vendors.map((vendor, i) => {
            const flip = i % 2 === 1;
            return (
              <Reveal as="li" key={vendor.id} className="group block">
                <div
                  className={`grid items-center gap-6 sm:grid-cols-12 sm:gap-10 ${
                    flip ? "sm:[direction:rtl]" : ""
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`sm:col-span-6 lg:col-span-5 ${flip ? "lg:col-start-8" : ""} [direction:ltr]`}
                  >
                    <div
                      className={`relative aspect-[5/4] overflow-hidden rounded-2xl bg-oat ${
                        i % 2 === 0 ? "rotate-[-1.2deg]" : "rotate-[1.4deg]"
                      } transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:rotate-0`}
                    >
                      {vendor.image ? (
                        <Image
                          src={vendor.image.src}
                          alt={vendor.image.alt}
                          fill
                          loading="lazy"
                          fetchPriority="low"
                          sizes="(max-width: 640px) 90vw, 42vw"
                          className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-8 text-center">
                          <Camera
                            className="size-6 text-bark/35"
                            strokeWidth={1.4}
                            aria-hidden="true"
                          />
                          <p className="max-w-[32ch] text-[0.6875rem] leading-relaxed text-ash/80">
                            {vendor.imageWanted}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Copy */}
                  <div
                    className={`sm:col-span-6 lg:col-span-6 ${flip ? "lg:col-start-2" : "lg:col-start-7"} [direction:ltr]`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`eyebrow rounded-full px-2.5 py-1 text-[0.5625rem] ${accentRing[vendor.accent]}`}
                      >
                        {vendor.availability}
                      </span>
                      <span className="eyebrow text-ash">{vendor.makes}</span>
                    </div>

                    <h3 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] leading-[1.02] text-espresso">
                      {vendor.name}
                    </h3>
                    <p className="mt-4 max-w-md text-pretty leading-relaxed text-ash">
                      {vendor.blurb}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
