import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon, TikTokIcon } from "@/components/ui/BrandIcons";

/**
 * Not a social widget — the photographs are laid out as editorial content and
 * the whole block points at Instagram.
 */
const shots = [
  {
    src: "/images/cortado.jpg",
    alt: "A cortado with rosetta latte art on a brushed steel table",
    span: "lg:col-span-4 lg:row-span-2",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/interior-night.jpg",
    alt: "Easy Does It full of people on a winter evening",
    span: "lg:col-span-5",
    ratio: "aspect-[16/10]",
  },
  {
    src: "/images/egg-tarts.jpg",
    alt: "Two Bakemellow egg tarts on a white plate",
    span: "lg:col-span-3",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/drinks-tray.jpg",
    alt: "Iced matcha, iced hojicha and a hot latte on a green Easy Does It tray",
    span: "lg:col-span-3",
    ratio: "aspect-[4/5]",
  },
  {
    src: "/images/interior-day.jpg",
    alt: "The espresso bar and menu boards at Easy Does It during the day",
    span: "lg:col-span-5",
    ratio: "aspect-[16/10]",
  },
];

export function SocialGrid() {
  return (
    <section
      className="grain relative overflow-hidden bg-cream pb-20 pt-16 sm:pb-28 sm:pt-20"
      aria-labelledby="social-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-matcha-ink">On the internet</p>
            <h2 id="social-heading" className="mt-4 text-display text-espresso">
              See what&rsquo;s
              <span className="italic"> brewing.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
            >
              <InstagramIcon className="size-[18px]" />
              <span className="link-underline">{site.social.instagram.handle}</span>
              <ArrowUpRight
                className="size-4 text-ash transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
            <a
              href={site.social.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[0.9375rem] text-bark transition-colors duration-300 hover:text-clay-ink"
            >
              <TikTokIcon className="size-[15px]" />
              <span className="link-underline">{site.social.tiktok.handle}</span>
              <ArrowUpRight
                className="size-4 text-ash transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        {/* Rail on mobile, asymmetric grid on desktop */}
        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory scroll-pl-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-pl-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-12 lg:gap-4 lg:px-0">
          {shots.map((shot, i) => (
            <Reveal
              as="li"
              key={shot.src + i}
              delay={(i % 3) * 0.06}
              className={`w-[68vw] shrink-0 snap-start sm:w-[40vw] lg:w-auto ${shot.span}`}
            >
              <a
                href={site.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                aria-label={`${shot.alt} — see more on Instagram`}
              >
                <div
                  className={`relative overflow-hidden rounded-2xl bg-oat ${shot.ratio} lg:aspect-auto lg:h-full lg:min-h-[220px]`}
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    loading="lazy"
                    fetchPriority="low"
                    sizes="(max-width: 640px) 68vw, (max-width: 1024px) 40vw, 30vw"
                    className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-end justify-end bg-espresso/0 p-4 opacity-0 transition-all duration-500 group-hover:bg-espresso/25 group-hover:opacity-100 group-focus-visible:bg-espresso/25 group-focus-visible:opacity-100"
                  >
                    <span className="flex size-9 items-center justify-center rounded-full bg-cream/95 text-espresso">
                      <ArrowUpRight className="size-4" strokeWidth={1.8} />
                    </span>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
