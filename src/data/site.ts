/**
 * Single source of truth for business facts.
 *
 * Everything here is taken from easydoesit-sd.com or Easy Does It's own
 * signage/menu photography. Anything NOT verifiable from those sources is
 * marked `needsConfirmation` and is not rendered until someone at EDI
 * confirms it. Please keep it that way.
 */

export const site = {
  name: "Easy Does It",
  shortName: "EDI",
  tagline: "Sip Slow, Stay Awhile.",
  description:
    "A neighborhood coffee, tea and wine bar in Kearny Mesa, San Diego. Espresso, matcha, food from local bakers, beer and wine — open every day, 7am to 7pm.",

  /**
   * NOTE: easydoesit-sd.com lists suite #112. The counter signage in their own
   * photo and some third-party listings read #113. Using #112 (the official
   * site). Worth a one-line confirmation from the owners.
   */
  address: {
    street: "5375 Kearny Villa Rd #112",
    city: "San Diego",
    region: "CA",
    postalCode: "92123",
    country: "US",
    neighborhood: "Kearny Mesa",
  },

  // Approximate storefront coordinates for Kearny Villa Rd — used for the map
  // link and structured data only.
  geo: { lat: 32.8237, lng: -117.1394 },

  email: "hello@edicoffee.co",

  hours: {
    label: "Open Daily",
    display: "7AM – 7PM",
    opens: "07:00",
    closes: "19:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },

  social: {
    instagram: {
      handle: "@easydoesit.sd",
      url: "https://www.instagram.com/easydoesit.sd/",
    },
    tiktok: {
      handle: "@easydoesit.sd",
      url: "https://www.tiktok.com/@easydoesit.sd",
    },
  },

  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Easy+Does+It+5375+Kearny+Villa+Rd+%23112+San+Diego+CA+92123",

  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Easy+Does+It+5375+Kearny+Villa+Rd+San+Diego+CA+92123",

  url: "https://www.easydoesit-sd.com",

  opened: "June 2025",

  /**
   * No online-ordering link is published on easydoesit-sd.com, so the primary
   * CTA reads "View Menu" rather than "Order". Drop a URL in here (Joe Coffee,
   * Square, Toast, whatever they use) and the nav CTA switches to "Order"
   * automatically — see components/navigation/Nav.tsx.
   */
  orderUrl: null as string | null,
} as const;

/**
 * Visit details. Only `confirmed: true` entries render on the site.
 *
 * The unconfirmed ones are widely reported on third-party listings (Yelp,
 * Google) but are not stated anywhere on easydoesit-sd.com. Flip `confirmed`
 * to true once EDI verifies and they appear in the Visit section automatically.
 */
export type VisitDetail = {
  label: string;
  note: string;
  confirmed: boolean;
};

export const visitDetails: VisitDetail[] = [
  {
    label: "Indoor seating",
    note: "Room to spread out, plus a back space for gatherings.",
    confirmed: true,
  },
  {
    label: "Beer + wine",
    note: "Added after opening. Pours start in the afternoon.",
    confirmed: true,
  },
  {
    label: "Food from local bakers",
    note: "Bagels and pastries daily from neighbors we like.",
    confirmed: true,
  },
  {
    label: "Open every day",
    note: "Seven days a week, 7am to 7pm. No exceptions so far.",
    confirmed: true,
  },
  // --- Reported by third parties, not yet confirmed by EDI ------------------
  { label: "Free WiFi", note: "Bring the laptop.", confirmed: false },
  { label: "Parking", note: "Lot parking out front.", confirmed: false },
  { label: "Pet friendly", note: "Patio pups welcome.", confirmed: false },
  {
    label: "Wheelchair accessible",
    note: "Step-free entry and restroom.",
    confirmed: false,
  },
];

export const confirmedVisitDetails = visitDetails.filter((d) => d.confirmed);
