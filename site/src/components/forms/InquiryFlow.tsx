"use client";

import { useId, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, Check } from "lucide-react";

import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";

/* -------------------------------------------------------------------------- */

type IntentId = "event" | "popup" | "vendor" | "work" | "general";

type Intent = {
  id: IntentId;
  label: string;
  blurb: string;
  /** Extra fields revealed once this intent is picked. */
  extras: Field[];
};

type Field = {
  name: string;
  label: string;
  type: "text" | "date" | "number" | "url" | "textarea";
  placeholder?: string;
  required?: boolean;
  half?: boolean;
};

const INTENTS: Intent[] = [
  {
    id: "event",
    label: "Host an Event",
    blurb: "Birthday, team night, workshop, launch.",
    extras: [
      {
        name: "eventType",
        label: "What kind of event?",
        type: "text",
        placeholder: "Birthday, workshop, team dinner…",
        required: true,
        half: true,
      },
      { name: "eventDate", label: "Date you have in mind", type: "date", half: true },
      {
        name: "guests",
        label: "Roughly how many people?",
        type: "number",
        placeholder: "25",
        half: true,
      },
    ],
  },
  {
    id: "popup",
    label: "Pop-Up at EDI",
    blurb: "Set up for a day or a weekend.",
    extras: [
      {
        name: "business",
        label: "Business name",
        type: "text",
        required: true,
        half: true,
      },
      {
        name: "link",
        label: "Website or Instagram",
        type: "text",
        placeholder: "@yourhandle",
        half: true,
      },
      {
        name: "makes",
        label: "What do you make?",
        type: "textarea",
        placeholder: "Tell us in a sentence or two.",
        required: true,
      },
    ],
  },
  {
    id: "vendor",
    label: "Become a Vendor",
    blurb: "Get your baking on our counter.",
    extras: [
      {
        name: "business",
        label: "Business name",
        type: "text",
        required: true,
        half: true,
      },
      {
        name: "link",
        label: "Website or Instagram",
        type: "text",
        placeholder: "@yourhandle",
        half: true,
      },
      {
        name: "makes",
        label: "What do you make?",
        type: "textarea",
        placeholder: "And how often could you deliver?",
        required: true,
      },
    ],
  },
  {
    id: "work",
    label: "Work With Us",
    blurb: "Barista, weekends, all of it.",
    extras: [
      {
        name: "link",
        label: "Résumé link or Instagram",
        type: "text",
        placeholder: "Optional, but helpful",
        half: true,
      },
      {
        name: "availability",
        label: "Availability",
        type: "text",
        placeholder: "Weekday mornings, weekends…",
        half: true,
      },
    ],
  },
  {
    id: "general",
    label: "General Question",
    blurb: "Anything else at all.",
    extras: [],
  },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* -------------------------------------------------------------------------- */

/**
 * Ask what someone wants before asking for their details.
 *
 * Front-end only for now. `handleSubmit` is the one integration point — swap
 * the simulated await for a POST to /api/inquiry and the whole flow keeps
 * working, payload shape included.
 */
export function InquiryFlow() {
  const params = useSearchParams();
  const reduce = useReducedMotion();
  const formId = useId();

  /**
   * Deep links from the Host / Pop-Up buttons: /contact?intent=event
   *
   * Derived as the initial state rather than applied in an effect, so the
   * chosen intent is there on the very first paint instead of flashing the
   * picker first. Safe from hydration mismatch because useSearchParams pushes
   * this subtree behind the <Suspense> boundary on the contact page — the
   * server renders the fallback, not this, so there's no server/client render
   * to disagree with.
   */
  const [intent, setIntent] = useState<Intent | null>(
    () => INTENTS.find((i) => i.id === params.get("intent")) ?? null,
  );
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending" || !intent) return;
    setStatus("sending");

    const payload = {
      intent: intent.id,
      ...Object.fromEntries(new FormData(e.currentTarget).entries()),
    };

    try {
      // TODO: POST `payload` to /api/inquiry (or Formspree / Resend / a sheet).
      // Shape is stable — the server just needs to read `intent` and the rest.
      console.info("Inquiry ready to send:", payload);
      await new Promise((r) => setTimeout(r, 800));
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  /* --------------------------------------------------------- SENT STATE */
  if (status === "done") {
    return (
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="rounded-3xl border border-matcha/35 bg-paper p-8 sm:p-12"
        role="status"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-matcha/15 text-matcha-ink">
          <Check className="size-6" strokeWidth={2} aria-hidden="true" />
        </span>
        <h2 className="mt-6 font-display text-[clamp(1.75rem,4vw,2.5rem)] leading-tight text-espresso">
          Got it. Thanks.
        </h2>
        <p className="mt-4 max-w-md text-pretty leading-relaxed text-ash">
          We read everything, usually within a day or two. If it&rsquo;s urgent,
          email us directly at{" "}
          <a
            href={`mailto:${site.email}`}
            className="link-underline text-bark transition-colors duration-300 hover:text-clay-ink"
          >
            {site.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setIntent(null);
          }}
          className="link-underline mt-7 text-sm text-ash transition-colors duration-300 hover:text-bark"
        >
          Send another
        </button>
      </motion.div>
    );
  }

  /* ------------------------------------------------------- INTENT PICKER */
  return (
    <div>
      <AnimatePresence mode="wait" initial={false}>
        {!intent ? (
          <motion.div
            key="picker"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <fieldset>
              <legend className="text-display font-display text-espresso">
                What are you thinking?
              </legend>

              <ul className="mt-9 grid gap-3 sm:grid-cols-2">
                {INTENTS.map((option, i) => (
                  <motion.li
                    key={option.id}
                    initial={reduce ? false : { opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: i * 0.05,
                      ease: EASE,
                    }}
                    className={option.id === "general" ? "sm:col-span-2" : ""}
                  >
                    <button
                      type="button"
                      onClick={() => setIntent(option)}
                      className="group flex min-h-[88px] w-full flex-col justify-center rounded-2xl border border-sand bg-paper px-6 py-5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-bark/45 hover:shadow-[0_6px_24px_rgba(74,59,49,0.09)]"
                    >
                      <span className="font-display text-[1.375rem] leading-tight text-espresso transition-colors duration-300 group-hover:text-clay-ink">
                        {option.label}
                      </span>
                      <span className="mt-1 text-sm text-ash">{option.blurb}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </fieldset>
          </motion.div>
        ) : (
          /* ------------------------------------------------------- THE FORM */
          <motion.form
            key={intent.id}
            onSubmit={handleSubmit}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: EASE }}
            noValidate={false}
          >
            <button
              type="button"
              onClick={() => setIntent(null)}
              className="group inline-flex items-center gap-2 text-sm text-ash transition-colors duration-300 hover:text-bark"
            >
              <ArrowLeft
                className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <span className="link-underline">Change</span>
            </button>

            <h2 className="mt-5 text-display font-display text-espresso">
              {intent.label}
            </h2>
            <p className="mt-3 text-ash">{intent.blurb}</p>

            <div className="mt-9 grid gap-x-5 gap-y-6 sm:grid-cols-2">
              <TextField
                id={`${formId}-name`}
                name="name"
                label="Your name"
                required
              />
              <TextField
                id={`${formId}-email`}
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                required
              />
              <TextField
                id={`${formId}-phone`}
                name="phone"
                label="Phone"
                type="tel"
                autoComplete="tel"
                hint="Optional"
              />
              <div className="hidden sm:block" aria-hidden="true" />

              {intent.extras.map((field) => (
                <div
                  key={field.name}
                  className={field.half ? "" : "sm:col-span-2"}
                >
                  {field.type === "textarea" ? (
                    <TextAreaField
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      label={field.label}
                      placeholder={field.placeholder}
                      required={field.required}
                      rows={3}
                    />
                  ) : (
                    <TextField
                      id={`${formId}-${field.name}`}
                      name={field.name}
                      label={field.label}
                      type={field.type === "number" ? "number" : field.type}
                      placeholder={field.placeholder}
                      required={field.required}
                    />
                  )}
                </div>
              ))}

              <div className="sm:col-span-2">
                <TextAreaField
                  id={`${formId}-message`}
                  name="message"
                  label="Anything else?"
                  placeholder="The more you tell us, the faster we can say yes."
                  rows={5}
                  required
                />
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send it over"}
              </Button>
              <p className="text-sm text-ash">
                Or email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline text-bark transition-colors duration-300 hover:text-clay-ink"
                >
                  {site.email}
                </a>
              </p>
            </div>

            <div role="status" aria-live="polite" className="min-h-6 pt-3">
              {status === "error" && (
                <p className="text-sm text-clay-ink">
                  That didn&rsquo;t send. Try again, or email us directly.
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ fields */

const inputClasses =
  "min-h-12 w-full rounded-xl border border-sand bg-paper px-4 text-base text-espresso outline-none transition-colors duration-300 placeholder:text-ash/55 focus:border-bark/60";

function FieldLabel({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-medium text-bark"
    >
      {children}
      {hint && <span className="ml-2 font-normal text-ash/75">{hint}</span>}
    </label>
  );
}

function TextField({
  id,
  label,
  hint,
  ...props
}: { id: string; label: string; hint?: string } & React.ComponentProps<"input">) {
  return (
    <div>
      <FieldLabel htmlFor={id} hint={hint}>
        {label}
      </FieldLabel>
      <input id={id} className={inputClasses} {...props} />
    </div>
  );
}

function TextAreaField({
  id,
  label,
  hint,
  ...props
}: { id: string; label: string; hint?: string } & React.ComponentProps<"textarea">) {
  return (
    <div>
      <FieldLabel htmlFor={id} hint={hint}>
        {label}
      </FieldLabel>
      <textarea id={id} className={`${inputClasses} py-3.5`} {...props} />
    </div>
  );
}
