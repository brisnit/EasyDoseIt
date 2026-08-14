import { site } from "@/data/site";
import { Frog } from "@/components/ui/Frog";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center overflow-hidden bg-cream px-5 py-32 sm:px-8">
      <div className="relative z-[2] mx-auto flex max-w-lg flex-col items-center text-center">
        <Frog size={132} interactive className="cursor-pointer" />
        <p className="eyebrow mt-8 text-clay-ink">404</p>
        <h1 className="mt-4 text-display text-espresso">
          Nothing brewing here.
        </h1>
        <p className="mt-5 text-pretty leading-relaxed text-ash">
          That page has wandered off. The coffee hasn&rsquo;t — we&rsquo;re open
          every day, {site.hours.display}.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="solid" size="lg">
            Back home
          </ButtonLink>
          <ButtonLink href="/menu" variant="outline" size="lg">
            See the Menu
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
