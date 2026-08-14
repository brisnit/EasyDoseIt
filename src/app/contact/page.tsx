import type { Metadata } from "next";
import { Suspense } from "react";

import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { InquiryFlow } from "@/components/forms/InquiryFlow";
import { StylizedMap } from "@/components/home/StylizedMap";
import { OpenNowPill } from "@/components/home/OpenNowPill";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Contact & Collaborate — Events, Pop-Ups and Hellos",
  description:
    "Host an event, bring a pop-up, become a vendor, or just say hello. Easy Does It is at 5375 Kearny Villa Rd #112, San Diego, open every day 7am to 7pm.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact · ${site.name}`,
    description:
      "Host an event, bring a pop-up, become a vendor, or just say hello.",
    url: `${site.url}/contact`,
    images: ["/images/interior-day.jpg"],
  },
};

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema page={{ name: "Contact", path: "/contact" }} />

      <PageHero
        eyebrow="Say hello"
        lines={["Let’s talk."]}
        intro="Have a question, an idea, or something you’d love to collaborate on? We’d love to hear from you."
      />

      <section className="grain relative overflow-hidden bg-cream pb-24 pt-6 sm:pb-32">
        <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* ------------------------------------------------ the flow */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="h-[420px] animate-pulse rounded-3xl bg-oat/60" />
                }
              >
                <InquiryFlow />
              </Suspense>
            </div>

            {/* --------------------------------------------- the details */}
            <aside className="lg:col-span-4 lg:col-start-9">
              <Reveal>
                <div className="rounded-3xl border border-sand bg-paper/70 p-6 sm:p-8">
                  <p className="eyebrow text-clay-ink">Come by instead</p>

                  <address className="mt-5 not-italic">
                    <a
                      href={site.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline font-display text-xl leading-snug text-espresso transition-colors duration-300 hover:text-clay-ink"
                    >
                      {site.address.street}
                      <br />
                      {site.address.city}, {site.address.region}{" "}
                      {site.address.postalCode}
                    </a>
                  </address>

                  <div className="mt-6 border-t border-sand pt-5">
                    <p className="eyebrow text-ash">Hours</p>
                    <p className="mt-2 font-display text-xl text-espresso">
                      {site.hours.label}, {site.hours.display}
                    </p>
                    <p className="mt-2 text-sm">
                      <OpenNowPill className="text-ash" />
                    </p>
                  </div>

                  <div className="mt-6 border-t border-sand pt-5">
                    <p className="eyebrow text-ash">Email</p>
                    <a
                      href={`mailto:${site.email}`}
                      className="link-underline mt-2 inline-block font-display text-xl text-espresso transition-colors duration-300 hover:text-clay-ink"
                    >
                      {site.email}
                    </a>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-sand pt-5">
                    <a
                      href={site.social.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
                    >
                      <InstagramIcon className="size-[17px]" />
                      <span className="link-underline">
                        {site.social.instagram.handle}
                      </span>
                    </a>
                    <a
                      href={site.social.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
                    >
                      <TikTokIcon className="size-[14px]" />
                      <span className="link-underline">TikTok</span>
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href={site.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-5 block"
                  aria-label={`Open directions to ${site.name} in Google Maps`}
                >
                  <StylizedMap className="aspect-[4/3] w-full transition-shadow duration-500 group-hover:shadow-[0_8px_30px_rgba(74,59,49,0.12)]" />
                </a>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
