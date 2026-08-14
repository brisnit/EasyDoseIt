# Easy Does It — website

Neighborhood coffee, tea, food and wine bar in Kearny Mesa, San Diego.
Next.js 16 · React 19 · TypeScript · Tailwind v4 · Framer Motion · Lucide.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
```

## Editing content

All copy that changes regularly lives in `src/data/`. Nothing in
`src/components/` needs touching to update the café.

| File | What's in it |
| --- | --- |
| `src/data/site.ts` | Address, hours, email, socials, directions link |
| `src/data/menu.ts` | Every drink and food item, prices, badges, categories |
| `src/data/events.ts` | Upcoming events, past gatherings, what we'll host |
| `src/data/vendors.ts` | Bakemellow, Desperado Bagels, Split Bakehouse |

The data files are deliberately CMS-shaped — each exports plain typed objects,
so moving to a CMS later means swapping the export, not rewriting components.

### Adding an event

Drop an object into `upcomingEvents` in `src/data/events.ts`. It appears on the
homepage and `/events` and generates `Event` structured data for Google
automatically. While the array is empty, both places render the
"Something's Brewing" state instead.

### Seasonal drinks

Winter items (Honey Cinnamon Latte, Coconut Coffee Cloud, Peppermint Mocha) are
in `menu.ts` with `active: false` — they were on the board when the old site was
captured but aren't current. Flip `active` to `true` when they come back; no
other change needed.

## Things to confirm with EDI

Two items are deliberately parked rather than guessed at:

1. **Suite number.** easydoesit-sd.com says `#112`; the counter signage in
   their own photo and some third-party listings say `#113`. The site uses
   `#112`. One line in `src/data/site.ts` if that's wrong.
2. **Amenities.** WiFi, parking, pet-friendly and wheelchair access are widely
   reported on Yelp/Google but stated nowhere on EDI's own site, so they sit in
   `visitDetails` with `confirmed: false` and are **not rendered**. Flip the
   flag and they appear in the Visit section.

## Not yet wired to a backend

Both forms are complete front-end flows with a single integration point each:

- `src/components/forms/InquiryFlow.tsx` → `handleSubmit` builds a stable
  `payload` and logs it. Point it at `/api/inquiry`, Formspree, Resend, etc.
- `src/components/forms/NewsletterForm.tsx` → `onSubmit`, same idea.

If EDI has an online-ordering URL (Joe Coffee, Square…), set `site.orderUrl` and
the nav CTA switches from "View Menu" to "Order" on its own. Until then it
doesn't claim ordering exists.

## Photography

Eight real EDI photographs are in `public/images/`, pulled from the current site
at full resolution. The original logo and frog artwork live in `brand-assets/`;
the web-ready versions in `public/images/` are derived from them (background
keyed out, plus cream-ink variants for the dark sections). Where a genuine photo doesn't exist yet, the component
renders a designed placeholder stating the shot needed rather than substituting
stock. To list them all:

```bash
grep -rn "imageWanted" src/data
```

## Notes for whoever picks this up

- **Animation.** Framer Motion is used only where the interaction is genuinely
  stateful (the day-arc scroll sequence, the menu category pill, the contact
  form). Everything on the critical path — nav, hero, scroll reveals, the frog,
  the mobile bar — is CSS. This is on purpose: a JS-driven reveal can't start
  until hydration, which hid the hero behind a clip path and cost seconds of LCP
  on a throttled phone.
- **`Reveal`** (`src/components/ui/Reveal.tsx`) renders content *visible* and
  only arms elements still below the fold after hydration. Don't invert it back
  to "hidden by default" — that regresses LCP and breaks the no-JS case.
- **Lighthouse (mobile, simulated slow 4G):** menu 92, events 95, story 93,
  contact 94, home 88. Desktop home is 100/100/100/100. Accessibility, best
  practices and SEO are 100 on every page. The homepage sits lower because of
  the full-viewport photographic hero; shrinking or cropping it is the remaining
  lever if that score matters more than the art direction.
- **Accessibility:** zero axe violations (WCAG 2.1 A/AA) across all five pages
  at 390px and 1440px, including the mobile menu and the contact form.
