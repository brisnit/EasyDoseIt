/**
 * EVENTS
 *
 * EDI's calendar page currently reads "Coming Soon! We'll be adding more
 * events to our calendar as our back space comes together." So `upcomingEvents`
 * is intentionally empty — the site renders the "Something's Brewing" state.
 *
 * Add an object to `upcomingEvents` and it appears on the homepage and the
 * events page, complete with Event structured data for Google. Dates are
 * ISO-8601 so they sort and serialise cleanly.
 */

export type EDIEvent = {
  id: string;
  title: string;
  /** ISO date, e.g. "2026-09-12" */
  date: string;
  /** Human time, e.g. "6:00 – 9:00PM" */
  time: string;
  /** ISO times for structured data. */
  startTime?: string;
  endTime?: string;
  description: string;
  image?: { src: string; alt: string };
  imageWanted?: string;
  rsvpUrl?: string;
  availability?: "open" | "limited" | "full" | "walk-in";
  price?: string;
};

/**
 * Nothing on the books right now. Drop events in here as they're booked.
 *
 * Example:
 * {
 *   id: "mahjong-september",
 *   title: "Mahjong Night",
 *   date: "2026-09-18",
 *   time: "6:00 – 9:00PM",
 *   startTime: "2026-09-18T18:00:00-07:00",
 *   endTime: "2026-09-18T21:00:00-07:00",
 *   description: "Tables, tiles, and someone who'll teach you. Beginners very welcome.",
 *   availability: "open",
 *   price: "Free",
 * }
 */
export const upcomingEvents: EDIEvent[] = [];

/**
 * The kinds of things that have actually happened here — all six are listed
 * on EDI's calendar page.
 */
export type Gathering = {
  id: string;
  title: string;
  blurb: string;
  image?: { src: string; alt: string };
  imageWanted?: string;
  tilt: number;
};

export const pastGatherings: Gathering[] = [
  {
    id: "mahjong",
    title: "Mahjong Nights",
    blurb: "Tiles clacking until close. Louder than you’d expect from a café.",
    image: {
      src: "/images/interior-night.jpg",
      alt: "Easy Does It packed with people at night, warm red lighting and a lit tree in the corner",
    },
    tilt: -2.5,
  },
  {
    id: "holiday-markets",
    title: "Holiday Markets",
    blurb: "The room fills with local makers and everybody leaves with a bag.",
    imageWanted:
      "Photo needed: holiday market vendors set up inside EDI, wide shot. 4:5 or 3:4.",
    tilt: 1.8,
  },
  {
    id: "birthday",
    title: "100 Day Birthday Party",
    blurb: "A whole family, a whole afternoon, the back room to themselves.",
    imageWanted:
      "Photo needed: a private party in the back space — balloons, table settings. 4:5.",
    tilt: -1.2,
  },
  {
    id: "business-parties",
    title: "Holiday Business Parties",
    blurb: "Teams who wanted somewhere that wasn’t a conference room.",
    imageWanted: "Photo needed: an evening company gathering at EDI. 3:2 landscape.",
    tilt: 2.2,
  },
  {
    id: "nail-workshop",
    title: "Nail Workshop",
    blurb: "Press-ons, iced matcha, and two hours of nobody checking their phone.",
    imageWanted: "Photo needed: hands mid-manicure at a workshop table. Close crop, 1:1.",
    tilt: -2,
  },
  {
    id: "ikebana",
    title: "Ikebana Workshop",
    blurb: "Japanese flower arranging. Slow by design — very on brand for us.",
    imageWanted: "Photo needed: ikebana arrangements in progress on the table. 4:5.",
    tilt: 1.4,
  },
];

/** What EDI will host in the back space. Drives the Host Your Thing section. */
export const hostingTypes = [
  "Private events",
  "Workshops",
  "Creative gatherings",
  "Brand activations",
  "Pop-ups",
  "Markets",
  "Community events",
];
