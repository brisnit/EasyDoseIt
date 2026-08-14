"use client";

import { useId, useState } from "react";
import { Check } from "lucide-react";

/**
 * Front-end only for now — there's no list provider wired up yet.
 *
 * `onSubmit` is the single integration point: swap the simulated await for a
 * POST to /api/subscribe (or Mailchimp / Buttondown / Klaviyo) and everything
 * else here keeps working.
 */
export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  const dark = tone === "dark";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");

    try {
      // TODO: POST to the real list provider.
      await new Promise((r) => setTimeout(r, 700));
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-lg">
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>

      <div
        className={`flex flex-col gap-2.5 sm:flex-row ${dark ? "" : ""}`}
      >
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-describedby={`${id}-status`}
          className={`min-h-12 flex-1 rounded-full border px-5 text-base outline-none transition-colors duration-300 sm:min-h-14 sm:px-6 ${
            dark
              ? "border-cream/25 bg-transparent text-cream placeholder:text-cream/40 focus:border-cream/60"
              : "border-bark/25 bg-paper text-espresso placeholder:text-ash/60 focus:border-bark/60"
          }`}
        />

        <button
          type="submit"
          disabled={status === "sending"}
          className={`inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full px-7 font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.975] disabled:opacity-60 sm:min-h-14 sm:px-8 ${
            dark
              ? "bg-butter text-espresso hover:bg-cream"
              : "bg-espresso text-cream hover:bg-bark"
          }`}
        >
          {status === "sending" ? "One sec…" : "Keep Me Posted"}
        </button>
      </div>

      <div
        id={`${id}-status`}
        role="status"
        aria-live="polite"
        className="min-h-6 pt-3"
      >
        {status === "done" && (
          <p
            className={`anim-fade-up inline-flex items-center gap-2 text-sm ${dark ? "text-butter" : "text-matcha-ink"}`}
          >
            <Check className="size-4" strokeWidth={2} aria-hidden="true" />
            You&rsquo;re on the list. Talk soon.
          </p>
        )}
        {status === "error" && (
          <p
            className={`anim-fade-up text-sm ${dark ? "text-butter" : "text-clay-ink"}`}
          >
            That didn&rsquo;t go through. Try again, or just email us.
          </p>
        )}
      </div>
    </form>
  );
}
