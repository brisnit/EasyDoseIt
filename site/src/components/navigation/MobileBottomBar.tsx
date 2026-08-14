"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin, NotebookText } from "lucide-react";

import { site } from "@/data/site";

/**
 * The two things someone arriving from Instagram or Maps actually wants.
 * Slides in once you're past the hero, hides again at the very bottom so it
 * never covers the footer.
 *
 * Always mounted and toggled with a CSS class (`.bottom-bar-shown`) rather
 * than mount/unmount through an animation library — it renders on every page,
 * so keeping it dependency-free keeps the critical path small.
 */
export function MobileBottomBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const atBottom =
        y + window.innerHeight >= document.documentElement.scrollHeight - 220;
      setVisible(y > window.innerHeight * 0.7 && !atBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={`bottom-bar${visible ? " bottom-bar-shown" : ""} fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden`}
      aria-hidden={!visible}
    >
      <nav
        aria-label="Quick actions"
        className="mx-auto flex max-w-sm overflow-hidden rounded-full border border-cream/12 bg-espresso/95 shadow-[0_8px_30px_rgba(46,38,32,0.28)] backdrop-blur-xl"
      >
        <Link
          href="/menu"
          tabIndex={visible ? undefined : -1}
          className="flex min-h-14 flex-1 items-center justify-center gap-2 text-sm font-medium text-cream transition-colors duration-300 active:bg-cream/10"
        >
          <NotebookText
            className="size-[17px]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          Menu
        </Link>
        <span aria-hidden="true" className="my-3 w-px bg-cream/15" />
        <a
          href={site.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? undefined : -1}
          className="flex min-h-14 flex-1 items-center justify-center gap-2 text-sm font-medium text-cream transition-colors duration-300 active:bg-cream/10"
        >
          <MapPin className="size-[17px]" strokeWidth={1.6} aria-hidden="true" />
          Directions
        </a>
      </nav>
    </div>
  );
}
