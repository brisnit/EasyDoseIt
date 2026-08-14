"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/Reveal";

import {
  activeMenuItems,
  adjustments,
  menuCategories,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/menu";

/**
 * The whole menu on one page, with a sticky category bar that scroll-spies.
 *
 * Everything stays in the DOM rather than filtering to one category at a time:
 * people scan a café menu, and it keeps the page linkable and searchable.
 */
export function MenuExplorer() {
  const [active, setActive] = useState<MenuCategoryId>(menuCategories[0].id);
  const sectionRefs = useRef(new Map<MenuCategoryId, HTMLElement>());

  // Scroll-spy: whichever section owns the band under the sticky bar wins.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) {
          setActive(visible.target.id as MenuCategoryId);
        }
      },
      { rootMargin: "-140px 0px -62% 0px", threshold: 0 },
    );

    sectionRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = (id: MenuCategoryId) => {
    const el = sectionRefs.current.get(id);
    if (!el) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const top = el.getBoundingClientRect().top + window.scrollY - 128;
    window.scrollTo({ top, behavior: smooth ? "smooth" : "auto" });
  };

  return (
    <>
      {/*
        Sticky category bar. top-[66px] is the compact nav's height (py-3 around
        a 44px tap target) less a pixel, so it tucks under the nav with no seam
        for menu rows to show through as they scroll past.
      */}
      <div className="sticky top-[66px] z-30 border-y border-sand/80 bg-cream/95 backdrop-blur-xl">
        <nav aria-label="Menu categories" className="mx-auto max-w-[1600px]">
          <ul className="no-scrollbar flex gap-1 overflow-x-auto px-3 py-2.5 sm:px-6">
            {menuCategories.map((cat) => {
              const isActive = active === cat.id;
              return (
                <li key={cat.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(cat.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative min-h-10 rounded-full px-4 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-cream"
                        : "text-ash hover:text-espresso"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="menu-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-espresso"
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    {cat.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* -------------------------------------------------------- the sections */}
      <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8">
        {menuCategories.map((cat) => {
          const items = activeMenuItems.filter((i) => i.category === cat.id);
          if (items.length === 0) return null;

          return (
            <section
              key={cat.id}
              id={cat.id}
              ref={(el) => {
                if (el) sectionRefs.current.set(cat.id, el);
                else sectionRefs.current.delete(cat.id);
              }}
              aria-labelledby={`${cat.id}-heading`}
              className="scroll-mt-32 border-b border-sand py-14 last:border-b-0 sm:py-20"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-36">
                    <h2
                      id={`${cat.id}-heading`}
                      className="text-[clamp(2.25rem,6vw,3.75rem)] font-display leading-[0.98] text-espresso"
                    >
                      {cat.label}
                    </h2>
                    <p className="mt-3 max-w-xs text-pretty leading-relaxed text-ash">
                      {cat.blurb}
                    </p>
                  </div>
                </div>

                <ul className="lg:col-span-8">
                  {items.map((item, i) => (
                    <MenuRow key={item.id} item={item} index={i} />
                  ))}
                </ul>
              </div>
            </section>
          );
        })}

        {/* ---------------------------------------------------- adjustments */}
        <section
          aria-labelledby="adjustments-heading"
          className="border-t border-sand py-14 sm:py-20"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2
                id="adjustments-heading"
                className="text-[clamp(1.75rem,4vw,2.5rem)] font-display leading-tight text-espresso"
              >
                Adjustments
              </h2>
              <p className="mt-3 max-w-xs text-pretty leading-relaxed text-ash">
                Add these to anything.
              </p>
            </div>

            <ul className="lg:col-span-8">
              {adjustments.map((adj) => (
                <li
                  key={adj.name}
                  className="flex items-baseline gap-4 border-b border-sand/70 py-4 last:border-b-0"
                >
                  <span className="text-[1.0625rem] text-bark">
                    {adj.name}
                    {adj.note && (
                      <span className="ml-2 text-sm text-ash">({adj.note})</span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mx-1 min-w-6 flex-1 translate-y-[-0.25rem] border-b border-dotted border-sand"
                  />
                  <span className="shrink-0 tabular-nums text-[1.0625rem] text-espresso">
                    {adj.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}

function MenuRow({ item, index }: { item: MenuItem; index: number }) {
  return (
    <Reveal
      as="li"
      className="group border-b border-sand/70 py-5 last:border-b-0"
      delay={Math.min(index * 0.04, 0.24)}
    >
      <div className="flex items-start gap-5">
        {item.image && (
          <div className="relative size-[68px] shrink-0 overflow-hidden rounded-xl bg-oat sm:size-20">
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              loading="lazy"
              fetchPriority="low"
              sizes="80px"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-[1.375rem] leading-tight text-espresso sm:text-2xl">
              {item.name}
              {item.note && (
                <span className="ml-2 font-sans text-xs font-normal uppercase tracking-wider text-ash">
                  {item.note}
                </span>
              )}
            </h3>

            <span
              aria-hidden="true"
              className="mx-1 hidden min-w-6 flex-1 translate-y-[-0.3rem] border-b border-dotted border-sand sm:block"
            />

            {item.price && (
              <span className="ml-auto shrink-0 tabular-nums text-[1.0625rem] text-espresso sm:ml-0">
                {item.price}
              </span>
            )}
          </div>

          {item.description && (
            <p className="mt-1.5 max-w-prose text-pretty text-[0.9375rem] leading-relaxed text-ash">
              {item.description}
            </p>
          )}

          {item.badge && (
            <span
              className={`eyebrow mt-2.5 inline-block rounded-full px-2.5 py-1 text-[0.5625rem] ${
                item.badge === "seasonal"
                  ? "bg-clay/12 text-clay-ink"
                  : "bg-matcha/12 text-matcha-ink"
              }`}
            >
              {item.badge === "seasonal" ? "Seasonal" : "EDI Favorite"}
            </span>
          )}
        </div>
      </div>
    </Reveal>
  );
}
