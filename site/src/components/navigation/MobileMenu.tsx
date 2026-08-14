"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

import { site } from "@/data/site";
import { Frog } from "@/components/ui/Frog";
import { navLinks } from "./Nav";

/**
 * Full-screen mobile panel. Espresso ground, oversized serif links that rise in
 * one after another, and the frog waiting at the bottom.
 *
 * The wipe and the staggered links are CSS (`.panel` / `.panel-item`) rather
 * than Framer Motion — this component is imported by the nav on every page, so
 * anything it pulls in lands on the critical path. `open` is driven by the nav
 * so the exit transition can play before unmount.
 */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Mount closed, then flip on the next frame so the transition actually runs.
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setEntered(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Lock the page behind the panel.
  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // Focus in, escape out, and keep tab inside the panel.
  useEffect(() => {
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const shown = open && entered;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className={`panel${shown ? " panel-open" : ""} on-dark grain grain-light fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-espresso text-cream lg:hidden`}
    >
      <div className="relative z-[2] flex min-h-full flex-col">
        {/* Bar */}
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/" onClick={onClose} aria-label={`${site.name} — home`}>
            <Image
              src="/images/edi-logo-cream.png"
              alt={site.name}
              width={978}
              height={246}
              sizes="132px"
              className="h-[30px] w-auto"
            />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex size-11 items-center justify-center rounded-full text-cream/70 transition-colors duration-300 hover:bg-cream/10 hover:text-cream"
          >
            <X className="size-5" strokeWidth={1.6} aria-hidden="true" />
          </button>
        </div>

        {/* Links */}
        <nav aria-label="Mobile" className="px-5 pt-6">
          <ul>
            {navLinks.map((link, i) => (
              <li
                key={link.href}
                className="overflow-hidden border-b border-cream/12"
              >
                <div
                  className="panel-item"
                  style={{ transitionDelay: `${0.14 + i * 0.06}s` }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="group flex items-baseline justify-between py-5"
                  >
                    <span className="font-display text-[clamp(2.5rem,13vw,4rem)] leading-[1.02] tracking-tight">
                      {link.label}
                    </span>
                    <ArrowUpRight
                      className="size-6 shrink-0 self-center text-cream/40 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-butter"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer of the panel */}
        <div
          className="panel-item mt-auto px-5 pb-10 pt-12"
          style={{ transitionDelay: "0.4s" }}
        >
          <div className="flex items-end justify-between gap-6">
            <div className="space-y-4">
              <div>
                <p className="eyebrow text-butter">{site.hours.label}</p>
                <p className="mt-1 font-display text-2xl">{site.hours.display}</p>
              </div>
              <address className="text-sm not-italic leading-relaxed text-cream/70">
                {site.address.street}
                <br />
                {site.address.city}, {site.address.region}{" "}
                {site.address.postalCode}
              </address>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-cream/70">
                <a
                  href={site.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  Instagram
                </a>
                <a
                  href={site.social.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  TikTok
                </a>
                <a href={`mailto:${site.email}`} className="link-underline">
                  Email
                </a>
              </div>
            </div>

            <Frog size={92} tone="cream" className="shrink-0" />
          </div>
        </div>
      </div>
    </div>
  );
}
