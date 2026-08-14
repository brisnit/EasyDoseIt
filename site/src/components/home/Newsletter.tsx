import { Reveal } from "@/components/ui/Reveal";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Frog } from "@/components/ui/Frog";

/**
 * The one place the navy from the EDI cup sleeve gets to be the whole room.
 */
export function Newsletter() {
  return (
    <section
      id="newsletter"
      className="on-dark grain grain-light relative scroll-mt-24 overflow-hidden bg-navy py-20 text-cream sm:py-28"
      aria-labelledby="newsletter-heading"
    >
      <div className="relative z-[2] mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow text-butter">The list</p>
            <h2 id="newsletter-heading" className="mt-4 text-display text-cream">
              Don&rsquo;t miss
              <span className="italic"> the good stuff.</span>
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-cream/75">
              Drinks, events, pop-ups and things happening around Easy Does It.
              Not often — we&rsquo;re busy making coffee.
            </p>

            <div className="mt-8">
              <NewsletterForm tone="dark" />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="hidden justify-center lg:col-span-5 lg:flex">
            <Frog size={190} tone="cream" interactive className="cursor-pointer" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
