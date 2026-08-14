import { site } from "@/data/site";

export const TIMEZONE = "America/Los_Angeles";

/** Minutes since midnight, in San Diego, whatever timezone the visitor is in. */
export function sanDiegoMinutes(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  // Intl can emit "24" for midnight in some engines.
  return (hour % 24) * 60 + minute;
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export const OPENS = toMinutes(site.hours.opens); // 07:00 → 420
export const CLOSES = toMinutes(site.hours.closes); // 19:00 → 1140

export type OpenState = {
  isOpen: boolean;
  /** Short human status, e.g. "Open now" / "Opens at 7am". */
  label: string;
  /** Secondary line, e.g. "Until 7pm". */
  detail: string;
};

export function getOpenState(now: Date = new Date()): OpenState {
  const mins = sanDiegoMinutes(now);

  if (mins >= OPENS && mins < CLOSES) {
    const minsLeft = CLOSES - mins;
    return {
      isOpen: true,
      label: "Open now",
      detail:
        minsLeft <= 60
          ? `Closing in ${minsLeft} min`
          : `Until ${site.hours.display.split("–")[1].trim()}`,
    };
  }

  return {
    isOpen: false,
    label: "Closed right now",
    detail: mins < OPENS ? "Opens at 7am" : "Back at 7am tomorrow",
  };
}

/** Which part of the day it is — drives the Coffee → Matcha → Wine section. */
export type DayPart = "morning" | "afternoon" | "evening";

export function getDayPart(now: Date = new Date()): DayPart {
  const mins = sanDiegoMinutes(now);
  if (mins < 11 * 60) return "morning";
  if (mins < 16 * 60) return "afternoon";
  return "evening";
}

/** Today's date in San Diego, formatted like "Friday, August 14". */
export function sanDiegoDateLabel(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now);
}

/** Is it a Bakemellow day? (Fri–Sun, per EDI's vendor listing.) */
export function isBakemellowDay(now: Date = new Date()): boolean {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
  }).format(now);
  return weekday === "Fri" || weekday === "Sat" || weekday === "Sun";
}

/** Pretty-print an ISO date as "Thu, Sep 18". */
export function formatEventDate(iso: string): string {
  const d = new Date(`${iso}T12:00:00-07:00`);
  return new Intl.DateTimeFormat("en-US", {
    timeZone: TIMEZONE,
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(d);
}
