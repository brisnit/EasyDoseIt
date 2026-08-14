import { MapPin, Mail, Clock } from "lucide-react";

import { site, confirmedVisitDetails } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { StylizedMap } from "./StylizedMap";
import { OpenNowPill } from "./OpenNowPill";

export function Visit() {
  return (
    <section
      id="visit"
      className="grain relative scroll-mt-24 overflow-hidden bg-oat/45 py-20 sm:py-28"
      aria-labelledby="visit-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ------------------------------------------------------- info */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-clay-ink">Come by</p>
              <h2 id="visit-heading" className="mt-4 text-display text-espresso">
                Visit
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              {/*
                dt/dd must sit directly inside the <dl> or a <div> child of it —
                one more wrapper and the list stops being a valid description
                list. The icon lives inside the <dt>, which keeps it legal and
                reads fine to a screen reader (it's aria-hidden).
              */}
              <dl className="mt-9 space-y-7">
                <div>
                  <dt className="eyebrow flex items-center gap-2.5 text-ash">
                    <MapPin
                      className="size-[18px] shrink-0 text-clay"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    Where
                  </dt>
                  <dd className="mt-2 pl-[30px]">
                    <address className="font-display text-xl not-italic leading-snug text-espresso sm:text-2xl">
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postalCode}
                    </address>
                    <p className="mt-1.5 text-sm text-ash">
                      {site.address.neighborhood}
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow flex items-center gap-2.5 text-ash">
                    <Clock
                      className="size-[18px] shrink-0 text-clay"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    When
                  </dt>
                  <dd className="mt-2 pl-[30px]">
                    <p className="font-display text-xl leading-snug text-espresso sm:text-2xl">
                      {site.hours.label}, {site.hours.display}
                    </p>
                    <p className="mt-2 text-sm">
                      <OpenNowPill className="text-ash" />
                    </p>
                  </dd>
                </div>

                <div>
                  <dt className="eyebrow flex items-center gap-2.5 text-ash">
                    <Mail
                      className="size-[18px] shrink-0 text-clay"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    Say hello
                  </dt>
                  <dd className="mt-2 pl-[30px]">
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline font-display text-xl text-espresso transition-colors duration-300 hover:text-clay-ink sm:text-2xl"
                    >
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-9 flex flex-wrap gap-3">
                <ButtonLink href={site.directionsUrl} variant="solid" size="lg">
                  Get Directions
                </ButtonLink>
                <ButtonLink href="/menu" variant="outline" size="lg">
                  See the Menu
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          {/* -------------------------------------------------- map + info */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`Open directions to ${site.name} in Google Maps`}
              >
                <StylizedMap className="aspect-[4/3] w-full transition-shadow duration-500 group-hover:shadow-[0_8px_30px_rgba(74,59,49,0.12)] sm:aspect-[16/10]" />
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {confirmedVisitDetails.map((detail) => (
                  <li
                    key={detail.label}
                    className="border-t border-sand pt-3.5"
                  >
                    <p className="font-display text-lg text-espresso">
                      {detail.label}
                    </p>
                    <p className="mt-1 text-pretty text-sm leading-relaxed text-ash">
                      {detail.note}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
