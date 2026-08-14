"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { site } from "@/data/site";
import { MobileMenu } from "./MobileMenu";

export const navLinks = [
  { label: "Menu", href: "/menu" },
  { label: "Events", href: "/events" },
  { label: "Our Story", href: "/story" },
  { label: "Visit", href: "/#visit" },
];

/** How long the panel's wipe-out takes; keep in sync with `.panel` in CSS. */
const PANEL_EXIT_MS = 620;

export function Nav() {
  const [compact, setCompact] = useState(false);
  /**
   * closed -> open -> closing -> closed. The "closing" step keeps the panel
   * mounted while its exit transition plays, which is all AnimatePresence was
   * doing for us.
   */
  const [menu, setMenu] = useState<"closed" | "open" | "closing">("closed");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const exitTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();

  useEffect(() => () => window.clearTimeout(exitTimer.current), []);

  // Send focus back to the trigger when the panel closes, so a keyboard user
  // lands where they left off instead of at the top of the document.
  const closeMenu = useCallback(() => {
    setMenu("closing");
    menuButtonRef.current?.focus();
    exitTimer.current = window.setTimeout(() => setMenu("closed"), PANEL_EXIT_MS);
  }, []);

  // Compact the bar once you're past the fold-ish.
  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Note: the panel closes itself — every link inside MobileMenu calls
  // onClose — so there's no route-change effect to run here.

  const isActive = (href: string) =>
    href.startsWith("/#") ? false : pathname === href || pathname.startsWith(`${href}/`);

  const ctaLabel = site.orderUrl ? "Order" : "View Menu";
  const ctaHref = site.orderUrl ?? "/menu";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <header className="anim-drop-in fixed inset-x-0 top-0 z-50">
        {/* Cream veil that fades in as you scroll, so the bar stays legible */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 -z-10 border-b transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            compact
              ? "border-bark/10 bg-cream/92 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        />

        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-8 ${
            compact ? "py-3" : "py-5 sm:py-7"
          }`}
        >
          {/* ------------------------------------------------------- LEFT */}
          <Link
            href="/"
            className="relative z-10 shrink-0"
            aria-label={`${site.name} — home`}
          >
            <Image
              src="/images/edi-logo.png"
              alt={site.name}
              width={978}
              height={246}
              priority
              sizes="(max-width: 640px) 132px, 168px"
              className={`w-auto transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                compact ? "h-[26px] sm:h-[30px]" : "h-[32px] sm:h-[42px]"
              }`}
            />
          </Link>

          {/* ----------------------------------------------------- CENTER */}
          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`link-underline font-sans text-[0.9375rem] text-bark transition-colors duration-300 hover:text-espresso ${
                    isActive(link.href) ? "link-underline-active" : ""
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* ------------------------------------------------------ RIGHT */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={site.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Easy Does It on Instagram, ${site.social.instagram.handle}`}
              className="hidden size-10 items-center justify-center rounded-full text-bark transition-colors duration-300 hover:bg-bark/8 hover:text-espresso sm:inline-flex"
            >
              <InstagramIcon className="size-[18px]" />
            </a>

            <Link
              href={ctaHref}
              {...(site.orderUrl
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="hidden min-h-11 items-center rounded-full bg-espresso px-5 font-sans text-sm font-medium text-cream transition-colors duration-300 hover:bg-bark sm:inline-flex"
            >
              {ctaLabel}
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenu("open")}
              aria-label="Open menu"
              aria-expanded={menu === "open"}
              className="inline-flex size-11 items-center justify-center rounded-full text-bark transition-colors duration-300 hover:bg-bark/8 lg:hidden"
            >
              <span className="sr-only">Open menu</span>
              <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
                <span className="block h-[1.5px] w-full rounded-full bg-current" />
                <span className="block h-[1.5px] w-full rounded-full bg-current" />
                <span className="block h-[1.5px] w-3/5 rounded-full bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {menu !== "closed" && (
        <MobileMenu open={menu === "open"} onClose={closeMenu} />
      )}
    </>
  );
}
