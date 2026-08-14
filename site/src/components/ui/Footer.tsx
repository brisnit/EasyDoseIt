import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import { Frog } from "@/components/ui/Frog";

const columns = [
  {
    heading: "Wander",
    links: [
      { label: "Menu", href: "/menu" },
      { label: "Events", href: "/events" },
      { label: "Our Story", href: "/story" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="on-dark grain grain-light relative overflow-hidden bg-espresso text-cream">
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        {/* ------------------------------------------------- detail columns */}
        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow text-butter">Wander</p>
            <ul className="mt-5 space-y-3">
              {columns[0].links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="link-underline text-[1.0625rem] text-cream/85 transition-colors duration-300 hover:text-cream"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow text-butter">Follow</p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={site.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[1.0625rem] text-cream/85 transition-colors duration-300 hover:text-cream"
                >
                  <span className="link-underline">Instagram</span>
                  <ArrowUpRight
                    className="size-4 text-cream/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href={site.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[1.0625rem] text-cream/85 transition-colors duration-300 hover:text-cream"
                >
                  <span className="link-underline">TikTok</span>
                  <ArrowUpRight
                    className="size-4 text-cream/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li className="pt-1 text-sm text-cream/50">
                {site.social.instagram.handle}
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-butter">Find us</p>
            <address className="mt-5 not-italic">
              <a
                href={site.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-[1.0625rem] leading-relaxed text-cream/85 transition-colors duration-300 hover:text-cream"
              >
                {site.address.street}
                <br />
                {site.address.city} {site.address.region} {site.address.postalCode}
              </a>
              <p className="mt-4">
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-[1.0625rem] text-cream/85 transition-colors duration-300 hover:text-cream"
                >
                  {site.email}
                </a>
              </p>
            </address>
          </div>

          <div>
            <p className="eyebrow text-butter">{site.hours.label}</p>
            <p className="mt-5 font-display text-[2rem] leading-none">
              {site.hours.display}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-cream/55">
              Seven days a week.
              <br />
              Coffee from open, wine from the afternoon.
            </p>
          </div>
        </div>

        {/* ------------------------------------------------ oversized mark */}
        <div className="relative mt-20 sm:mt-28">
          <Frog
            size={104}
            tone="cream"
            interactive
            className="pointer-events-auto absolute -top-4 right-2 z-[3] cursor-pointer sm:right-8 sm:size-auto"
          />
          <h2
            aria-hidden="true"
            className="pointer-events-none select-none text-center font-display text-[clamp(3.5rem,17.5vw,15rem)] leading-[0.82] tracking-[-0.04em] text-cream/90"
          >
            EASY DOES IT
          </h2>
          {/* Accessible equivalent of the decorative wordmark above */}
          <span className="sr-only">Easy Does It</span>
        </div>

        {/* ----------------------------------------------------- baseline */}
        <div className="mt-12 flex flex-col gap-4 border-t border-cream/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg text-butter">Sip Slow. Stay Awhile.</p>
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} {site.name} · {site.address.neighborhood},
            San Diego
          </p>
        </div>
      </div>
    </footer>
  );
}
