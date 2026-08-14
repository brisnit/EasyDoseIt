import type { Metadata } from "next";

import { site } from "@/data/site";
import { PageHero } from "@/components/ui/PageHero";
import { MenuExplorer } from "@/components/menu/MenuExplorer";
import { MenuSchema, BreadcrumbSchema } from "@/components/StructuredData";
import { OpenNowPill } from "@/components/home/OpenNowPill";
import { ButtonLink } from "@/components/ui/Button";
import { Frog } from "@/components/ui/Frog";

export const metadata: Metadata = {
  title: "Menu — Coffee, Matcha, Tea & Specialty Drinks",
  description:
    "The full Easy Does It menu: espresso and batch brew, matcha and hojicha clouds, loose leaf tea, yuzu tonics, bagels and pastries from local bakers, plus beer and wine. Kearny Mesa, San Diego.",
  alternates: { canonical: "/menu" },
  openGraph: {
    title: `Menu · ${site.name}`,
    description:
      "Espresso, matcha, hojicha, yuzu tonics and food from local bakers in Kearny Mesa, San Diego.",
    url: `${site.url}/menu`,
    images: ["/images/drinks-tray.jpg"],
  },
};

export default function MenuPage() {
  return (
    <>
      <MenuSchema />
      <BreadcrumbSchema page={{ name: "Menu", path: "/menu" }} />

      <PageHero
        eyebrow="Everything we make"
        lines={["The Menu."]}
        intro="Espresso pulled all day, matcha whisked to order, tea by the leaf, and whatever the bakers brought over this morning. Prices are what you pay at the counter."
      >
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
          <span className="eyebrow text-ash">
            <OpenNowPill />
          </span>
          <ButtonLink href={site.directionsUrl} variant="outline" size="sm">
            Get Directions
          </ButtonLink>
        </div>
      </PageHero>

      <MenuExplorer />

      {/* --------------------------------------------------------- closing */}
      <section className="grain relative overflow-hidden bg-oat/50 py-16 sm:py-20">
        <div className="relative z-[2] mx-auto flex max-w-[1600px] flex-col items-center gap-6 px-5 text-center sm:px-8">
          <Frog size={92} interactive className="cursor-pointer" />
          <h2 className="font-display text-[clamp(1.75rem,4.5vw,2.75rem)] leading-tight text-espresso">
            Menu changes with the seasons.
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-ash">
            Seasonal drinks rotate on and off the board, and the food menu keeps
            growing. Instagram gets the news first.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink href={site.social.instagram.url} variant="solid" size="md">
              Follow along
            </ButtonLink>
            <ButtonLink href="/#newsletter" variant="outline" size="md">
              Join the list
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
