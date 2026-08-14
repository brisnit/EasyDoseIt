import { site } from "@/data/site";
import { menuCategories, activeMenuItems } from "@/data/menu";
import { upcomingEvents, type EDIEvent } from "@/data/events";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Schema payloads are built from our own static data, never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

const BUSINESS_ID = `${site.url}/#cafe`;

/** CafeOrCoffeeShop + address + opening hours. Rendered once, in the layout. */
export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "CafeOrCoffeeShop",
        "@id": BUSINESS_ID,
        name: site.name,
        description: site.description,
        url: site.url,
        email: site.email,
        image: `${site.url}/images/interior-day.jpg`,
        logo: `${site.url}/images/edi-logo.png`,
        priceRange: "$",
        servesCuisine: ["Coffee", "Tea", "Matcha", "Pastries"],
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: site.geo.lat,
          longitude: site.geo.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.hours.days,
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        ],
        sameAs: [site.social.instagram.url, site.social.tiktok.url],
        hasMenu: `${site.url}/menu`,
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Beer and wine", value: true },
          { "@type": "LocationFeatureSpecification", name: "Indoor seating", value: true },
        ],
      }}
    />
  );
}

/** Full Menu graph — one MenuSection per category. */
export function MenuSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Menu",
        name: `${site.name} Menu`,
        url: `${site.url}/menu`,
        inLanguage: "en-US",
        hasMenuSection: menuCategories.map((cat) => ({
          "@type": "MenuSection",
          name: cat.label,
          description: cat.blurb,
          hasMenuItem: activeMenuItems
            .filter((i) => i.category === cat.id)
            .map((item) => ({
              "@type": "MenuItem",
              name: item.name,
              ...(item.description ? { description: item.description } : {}),
              ...(item.price
                ? {
                    offers: {
                      "@type": "Offer",
                      price: item.price.replace("$", ""),
                      priceCurrency: "USD",
                    },
                  }
                : {}),
            })),
        })),
      }}
    />
  );
}

/** Event graph. Renders nothing when there's nothing on the books. */
export function EventsSchema({ events = upcomingEvents }: { events?: EDIEvent[] }) {
  if (events.length === 0) return null;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": events.map((event) => ({
          "@type": "Event",
          name: event.title,
          description: event.description,
          startDate: event.startTime ?? event.date,
          ...(event.endTime ? { endDate: event.endTime } : {}),
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          image: event.image ? `${site.url}${event.image.src}` : undefined,
          location: {
            "@type": "Place",
            name: site.name,
            address: {
              "@type": "PostalAddress",
              streetAddress: site.address.street,
              addressLocality: site.address.city,
              addressRegion: site.address.region,
              postalCode: site.address.postalCode,
              addressCountry: site.address.country,
            },
          },
          organizer: { "@type": "Organization", name: site.name, url: site.url },
          ...(event.rsvpUrl
            ? {
                offers: {
                  "@type": "Offer",
                  url: event.rsvpUrl,
                  price: event.price?.replace("$", "") ?? "0",
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                },
              }
            : {}),
        })),
      }}
    />
  );
}

/** Breadcrumbs for the inner pages. */
export function BreadcrumbSchema({ page }: { page: { name: string; path: string } }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          {
            "@type": "ListItem",
            position: 2,
            name: page.name,
            item: `${site.url}${page.path}`,
          },
        ],
      }}
    />
  );
}
