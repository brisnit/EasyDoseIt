"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowDown } from "lucide-react";

import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { OpenNowPill } from "./OpenNowPill";

/**
 * Full-viewport opener.
 *
 * The photograph is anchored to the right edge as an arch and the headline runs
 * over it — "Stay Awhile." deliberately crosses into the picture rather than
 * stopping politely at a column boundary.
 *
 * Entrance animations are CSS (see globals.css) — that's what keeps mobile LCP
 * down, since the hero photograph paints on the first frame instead of waiting
 * for hydration.
 *
 * The scroll parallax is a hand-rolled rAF loop that writes transforms straight
 * to the nodes. It's a dozen lines, it never re-renders React, and it keeps the
 * animation library off the critical path of the busiest page on the site.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const section = ref.current;
      if (!section) return;

      // 0 at the top of the hero, 1 once it has scrolled fully out of view.
      const { top, height } = section.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -top / Math.max(1, height)));

      if (imageRef.current) {
        imageRef.current.style.transform = `translate3d(0, ${p * 12}%, 0)`;
      }
      if (typeRef.current) {
        typeRef.current.style.transform = `translate3d(0, ${p * -4}%, 0)`;
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = String(Math.max(0, 1 - p / 0.4));
      }
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-cream pb-16 pt-28 sm:pb-20 lg:pb-0 lg:pt-24"
      aria-labelledby="hero-heading"
    >
      {/* ------------------------------------------------- THE PHOTOGRAPH */}
      <div
        ref={imageRef}
        className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-[76vh] w-[40vw] max-w-[620px] will-change-transform lg:block"
      >
        <ArchImage priority />
      </div>

      {/* ------------------------------------------------------- THE TYPE */}
      <div
        ref={typeRef}
        className="relative z-10 mx-auto w-full max-w-[1600px] px-5 will-change-transform sm:px-8"
      >
        <p
          className="eyebrow anim-fade-up flex flex-wrap items-center gap-x-3 gap-y-2 text-ash"
          style={{ animationDelay: "0.45s" }}
        >
          <OpenNowPill />
          <span aria-hidden="true" className="text-sand">
            /
          </span>
          <span>{site.address.neighborhood}, San Diego</span>
        </p>

        <h1 id="hero-heading" className="mt-5 text-mega text-espresso sm:mt-7">
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="anim-rise block" style={{ animationDelay: "0.06s" }}>
              Sip Slow,
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.07em]">
            <span
              className="anim-rise block italic sm:pl-[6%] lg:pl-[14%]"
              style={{
                animationDelay: "0.17s",
                fontVariationSettings: '"SOFT" 70, "WONK" 1',
              }}
            >
              Stay Awhile.
            </span>
          </span>
        </h1>

        {/* -------------------------- mobile photograph, bleeding off-right */}
        <div className="relative z-0 -mr-5 ml-auto mt-7 h-[30vh] min-h-[200px] w-[70%] sm:-mr-8 sm:w-[52%] lg:hidden">
          <ArchImage priority />
        </div>

        {/* ------------------------------------------- support + the CTAs */}
        <div
          className="anim-fade-up relative z-10 mt-8 max-w-md lg:mt-12 lg:max-w-lg"
          style={{ animationDelay: "0.6s" }}
        >
          <p className="text-pretty text-[1.0625rem] leading-relaxed text-ash sm:text-lg">
            Coffee, tea, food and good company in San Diego.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7">
            <ButtonLink href="/menu" variant="solid" size="lg">
              Explore the Menu
            </ButtonLink>
            <ButtonLink href="/#visit" variant="outline" size="lg">
              Come Hang
            </ButtonLink>
          </div>
        </div>

        {/* ------------------------------------------------------ scroll cue */}
        <div
          ref={cueRef}
          className="anim-fade-up pointer-events-none mt-16 hidden items-center gap-3 text-ash lg:flex"
        >
          <ArrowDown className="size-4 animate-float" strokeWidth={1.5} aria-hidden="true" />
          <span className="eyebrow">Have a look around</span>
        </div>
      </div>
    </section>
  );
}

/**
 * The arch — a doorway shape, which is roughly what it is.
 *
 * Rendered twice (absolute on desktop, in flow on mobile) but with ONE shared
 * `sizes`, deliberately: differing values make the two copies resolve to
 * different srcset URLs, and the phone then downloads a second crop for the
 * display:none desktop copy. Same value, same URL, one request.
 */
function ArchImage({ priority = false }: { priority?: boolean }) {
  return (
    <div className="anim-arch relative h-full w-full overflow-hidden rounded-t-[999px]">
      <div className="anim-zoom absolute inset-0">
        <Image
          src="/images/matcha-passionfruit-tonic.jpg"
          alt="A layered matcha passionfruit tonic in an Easy Does It cup on a table outside the café"
          fill
          priority={priority}
          fetchPriority={priority ? "high" : undefined}
          quality={68}
          sizes="(max-width: 1024px) 70vw, 40vw"
          className="object-cover object-[center_38%]"
        />
      </div>
    </div>
  );
}
