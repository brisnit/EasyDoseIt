import Image from "next/image";
import { Camera, Clock } from "lucide-react";

import type { EDIEvent } from "@/data/events";
import { formatEventDate } from "@/lib/hours";
import { ButtonLink } from "@/components/ui/Button";

const availabilityCopy: Record<
  NonNullable<EDIEvent["availability"]>,
  { label: string; tone: string }
> = {
  open: { label: "Spots open", tone: "bg-matcha/12 text-matcha-ink" },
  limited: { label: "Almost full", tone: "bg-butter/35 text-bark" },
  full: { label: "Full", tone: "bg-bark/10 text-ash" },
  "walk-in": { label: "Walk in", tone: "bg-navy/10 text-navy" },
};

export function EventCard({ event }: { event: EDIEvent }) {
  const availability = event.availability
    ? availabilityCopy[event.availability]
    : null;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand/80 bg-paper transition-shadow duration-500 hover:shadow-[0_8px_28px_rgba(74,59,49,0.1)]">
      <div className="relative aspect-[16/10] overflow-hidden bg-oat">
        {event.image ? (
          <Image
            src={event.image.src}
            alt={event.image.alt}
            fill
            loading="lazy"
            fetchPriority="low"
            sizes="(max-width: 640px) 90vw, 32vw"
            className="object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Camera className="size-5 text-bark/30" strokeWidth={1.4} aria-hidden="true" />
            <p className="max-w-[30ch] text-[0.6875rem] leading-relaxed text-ash/75">
              {event.imageWanted ?? `Photography needed for ${event.title}.`}
            </p>
          </div>
        )}

        {availability && (
          <span
            className={`eyebrow absolute left-3 top-3 rounded-full px-2.5 py-1 text-[0.5625rem] ${availability.tone}`}
          >
            {availability.label}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <time dateTime={event.date} className="eyebrow text-clay-ink">
            {formatEventDate(event.date)}
          </time>
          <span className="inline-flex items-center gap-1.5 text-xs text-ash">
            <Clock className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
            {event.time}
          </span>
        </div>

        <h4 className="mt-3 font-display text-[1.5rem] leading-tight text-espresso">
          {event.title}
        </h4>
        <p className="mt-2 text-pretty text-sm leading-relaxed text-ash">
          {event.description}
        </p>

        <div className="mt-5 flex items-center gap-3 pt-1">
          {event.rsvpUrl ? (
            <ButtonLink href={event.rsvpUrl} variant="solid" size="sm">
              RSVP
            </ButtonLink>
          ) : (
            <ButtonLink href="/contact?intent=general" variant="outline" size="sm">
              Ask about it
            </ButtonLink>
          )}
          {event.price && (
            <span className="text-sm text-ash">{event.price}</span>
          )}
        </div>
      </div>
    </article>
  );
}
