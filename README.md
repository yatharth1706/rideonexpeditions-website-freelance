# Ride-On Expeditions

Motorcycle rentals and Himalayan expeditions from Bhuntar, Himachal Pradesh.

An implementation of the `Ride-On Expeditions Website.dc.html` Claude Design
project, rebuilt as a responsive Next.js site. The design is desktop-only —
it renders 911px wide in a 390px viewport — so the work here is a faithful port
plus the responsive behaviour it was missing.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config in `app/globals.css`) |
| Fonts | Barlow Condensed (display) + Geist (UI), self-hosted via `next/font` |
| Output | Fully static — all 7 routes prerender, so it deploys anywhere |

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Routes

The design is a single-file SPA that switches screens in component state. Here
each screen is a real route, so pages are linkable, shareable and indexable.

| Route | Screen |
| --- | --- |
| `/` | Hero slider, availability search, stats, fleet preview, flagship expedition, why-us, reviews, gallery strip, CTA |
| `/fleet` | Six bikes with filters, specs and rates, plus rental terms |
| `/expeditions` | Spiti Valley full circuit — day-by-day itinerary, pricing, inclusions, packing list, departures |
| `/gallery` | Twelve-photo mosaic |
| `/about` | Story, stats, the team |
| `/contact` | Enquiry form, contact details, map link |
| `/book` | Three-step booking flow with a live total |

Deep links prefill the booking flow: `/book?bike=h450&step=2` from a fleet
card, `/book?mode=tour&tour=spiti&departure=1` from the expedition page.

## Where things live

```
app/
  layout.tsx        Fonts, metadata, header + footer shell
  globals.css       Design tokens, base styles, custom utilities
  <route>/page.tsx  One file per screen
components/         Header, footer, hero slider, search bar, fleet grid,
                    itinerary, departure picker, booking flow, contact form
lib/content.ts      ALL copy, prices, bikes, tours, itinerary, reviews, team
lib/format.ts       ₹ formatting (Indian digit grouping) and date maths
public/img/         The twelve photographs from the design
public/logo.png     Brand mark
```

## Editing the site

**Copy, prices, bikes, itinerary, reviews, contact details** — all in
`lib/content.ts`. Nothing is hardcoded in a component.

**Colours and type** — the `@theme` block at the top of `app/globals.css`.
Values are the design's literal hex codes: `#0A0A0B` page, `#DFE327` acid
yellow, `#F5F5F4` type. Change `--color-acid` and the whole accent follows.

**Photography** — `public/img/`, referenced from `lib/content.ts`. All twelve
are 1500px wide. `next/image` handles resizing and `srcset`.

## What changed from the design, and why

The design is a fixed 1280px layout. Everything below is the responsive
behaviour it needed, not a redesign — desktop output matches the source.

- **Navigation** — six links plus two buttons overflow below ~1100px. Under
  `lg` they move into a full-width drawer with scroll lock, Escape to close,
  and auto-close on route change or a resize past the breakpoint.
- **Availability search** — the five-column row clipped "Drop-off" off screen
  on a phone. Now one column, two from `sm`, the design's single row from `xl`.
- **Typography** — the fixed 88/72/52/40px display sizes are `clamp()`, so they
  scale continuously instead of jumping at breakpoints.
- **Hero** — sized in `svh` so mobile browser chrome can't crop it, capped so
  it isn't a void on a tall monitor. Crop biased right, where the riders are.
- **Pricing table** — three columns cannot fit 390px, so below `sm` the same
  data renders as stacked cards; the table returns from `sm` up.
- **Expedition sidebar** — the 380px sticky booking panel moves above the
  itinerary on mobile and drops sticky positioning in one column.
- **Gallery mosaic** — the 4-column spans would produce slivers on a phone, so
  spans apply from `lg`; below that it's an even 2- then 3-column grid.
- **Stat band** — four columns became 2×2 below `sm`, where "1,400+" was
  wrapping onto three lines.
- **Touch targets** — the design's 32–40px controls are 44px minimum. Form
  inputs are 16px so iOS doesn't zoom the page on focus.

Verified with Chromium at 320, 390, 768, 1024, 1440 and 1920px across all seven
routes: no horizontal overflow, no console errors, no undersized tap targets.

## Accessibility

Skip link, semantic landmarks, `aria-current` on the active nav item, labelled
form fields with `aria-invalid`/`aria-describedby` error wiring, focus rings,
`prefers-reduced-motion` support (the hero slider stops auto-advancing), and
pinch-zoom left unlocked.

## Not wired up

The contact form and the booking flow validate and show their success states
but do not send anything — there is no backend. Search for `TODO(client)` in
`components/contact-form.tsx` and `components/booking-flow.tsx` for the two
places to add a POST to a form endpoint, CRM or route handler.
