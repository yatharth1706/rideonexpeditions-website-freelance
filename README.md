# Ride-On Expeditions

Marketing site for a motorcycle expedition company — a single-page, fully
responsive landing page built with Next.js and Tailwind CSS.

## Stack

| | |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first config in `app/globals.css`) |
| Fonts | Oswald (display) + Inter (body), self-hosted via `next/font` |
| Output | Fully static — every route prerenders, so it deploys to any host |

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
npm run lint
```

## Where things live

```
app/
  layout.tsx        Fonts, metadata, skip link, header + footer shell
  page.tsx          Section order + JSON-LD structured data
  globals.css       Design tokens, base styles, custom utilities
components/         One file per section, plus shared ui.tsx / reveal.tsx
lib/content.ts      ALL copy, pricing, expeditions, FAQs, contact details
public/img/         Artwork
scripts/            Placeholder artwork generator
```

## Editing the site

**Copy, prices, routes, FAQs, contact details** — all of it is in
`lib/content.ts`. Nothing in that file is hardcoded into a component, so the
client can change any text without touching layout code.

**Colours, type scale, spacing rhythm** — the `@theme` block at the top of
`app/globals.css`. Change `--color-ember` and the whole accent system follows.

**Images** — `public/img/`. The files currently there are generated
placeholders (`node scripts/gen-placeholders.mjs` recreates them). Replace them
with real photography using the same filenames and these aspect ratios:

| File | Ratio | Used by |
| --- | --- | --- |
| `hero.svg` | 16:9 | Hero background |
| `exp-*.svg` | 4:3 | Expedition cards |
| `about.svg` | 6:7 | About section |
| `gallery-*.svg` | 4:5 tall / 10:7 wide | Gallery |

Swapping in `.jpg`/`.webp` files means updating the paths in `lib/content.ts` —
`next/image` handles the rest, including responsive `srcset` generation.

## Responsive behaviour

Mobile-first throughout, verified with no horizontal overflow at 320, 390, 744,
1024, 1440 and 1920px.

- **Fluid type** — headings use `clamp()` rather than per-breakpoint sizes, so
  text scales continuously instead of jumping at breakpoints.
- **Navigation** — full-width drawer under 1024px with scroll lock, Escape to
  close, and auto-close when a resize or rotation crosses into desktop.
- **Hero** — sized with `svh` so mobile browser chrome never crops it, capped so
  it doesn't become empty space on tall monitors.
- **Cards** — 1 / 2 / 3 columns; card footers align via `mt-auto`.
- **Testimonials** — edge-bleeding snap carousel on touch, 2-up grid from 1024px.
- **Gallery** — CSS multi-column masonry that reflows at any width; captions are
  always visible on touch, hover-revealed on pointer devices.
- **Touch targets** — 44px minimum on every interactive element; form inputs are
  16px so iOS doesn't zoom on focus.

## Accessibility

Skip link, semantic landmarks, visible focus rings, labelled form fields with
`aria-invalid`/`aria-describedby` error wiring, native `<details>` accordions,
`prefers-reduced-motion` support, and zoom left unlocked in the viewport config.

## Contact form

Client-side validated, but not wired to a backend — submitting shows the
success state and sends nothing. Search for `TODO(client)` in
`components/contact.tsx` for the one place to add a POST to a form endpoint,
CRM, or a Next.js route handler.
