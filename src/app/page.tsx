import { Hero } from "@/components/home/Hero";
import { TodayStrip } from "@/components/home/TodayStrip";
import { FeaturedDrinks } from "@/components/home/FeaturedDrinks";
import dynamic from "next/dynamic";

// Heaviest client component on the page (three full-bleed layers + scroll
// listeners) and four sections below the fold — split it out of the initial
// bundle. Still server-rendered, so it stays in the HTML for crawlers.
const DayArc = dynamic(() =>
  import("@/components/home/DayArc").then((m) => m.DayArc),
);
import { Vendors } from "@/components/home/Vendors";
import { Community } from "@/components/home/Community";
import { HostYourThing } from "@/components/home/HostYourThing";
import { StoryTeaser } from "@/components/home/StoryTeaser";
import { SocialGrid } from "@/components/home/SocialGrid";
import { Visit } from "@/components/home/Visit";
import { Newsletter } from "@/components/home/Newsletter";
import { EventsSchema } from "@/components/StructuredData";

export default function Home() {
  return (
    <>
      <EventsSchema />
      <Hero />
      <TodayStrip />
      <FeaturedDrinks />
      <DayArc />
      {/* Everything past the day-arc is well below the fold on any viewport —
          let the browser skip its layout and paint until it's needed. */}
      <div className="defer-paint">
        <Vendors />
      </div>
      <div className="defer-paint">
        <Community />
      </div>
      <div className="defer-paint">
        <HostYourThing />
      </div>
      <div className="defer-paint">
        <StoryTeaser />
      </div>
      <div className="defer-paint">
        <SocialGrid />
      </div>
      <div className="defer-paint">
        <Visit />
      </div>
      <div className="defer-paint">
        <Newsletter />
      </div>
    </>
  );
}
