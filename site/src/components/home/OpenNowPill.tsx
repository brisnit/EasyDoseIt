"use client";

import { useEffect, useState } from "react";

import { site } from "@/data/site";
import { getOpenState, type OpenState } from "@/lib/hours";

/**
 * Live open/closed status in San Diego time.
 *
 * Renders the static hours on the server and swaps to the live state after
 * mount — otherwise the server's clock and the visitor's would disagree and
 * React would flag a hydration mismatch.
 */
export function OpenNowPill({ className = "" }: { className?: string }) {
  const [state, setState] = useState<OpenState | null>(null);

  useEffect(() => {
    const tick = () => setState(getOpenState());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden="true"
        className={`relative flex size-1.5 rounded-full transition-colors duration-500 ${
          state?.isOpen === false ? "bg-clay" : "bg-matcha"
        }`}
      >
        {state?.isOpen && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-matcha opacity-60" />
        )}
      </span>
      {state ? (
        <span>
          {state.label}
          <span className="text-sand" aria-hidden="true">
            {" · "}
          </span>
          <span className="text-ash/80">{state.detail}</span>
        </span>
      ) : (
        <span>
          {site.hours.label}
          <span className="text-sand" aria-hidden="true">
            {" · "}
          </span>
          <span className="text-ash/80">{site.hours.display}</span>
        </span>
      )}
    </span>
  );
}
