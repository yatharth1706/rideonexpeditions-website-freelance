/**
 * Single source of truth for every piece of copy on the site.
 *
 * The client can rewrite this file without touching a component. Images are
 * referenced by path from /public/img — swap the file, keep the aspect ratio
 * noted next to each group, and the layout holds.
 */

export const site = {
  name: "Ride-On Expeditions",
  shortName: "Ride-On",
  tagline: "Motorcycle expeditions across the Indian Himalaya",
  description:
    "Small-group, fully supported motorcycle expeditions across the Indian Himalaya and beyond — expert road captains, mechanic-backed convoys, and routes we have ridden for over a decade.",
  url: "https://rideonexpeditions.com",
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "ride@rideonexpeditions.com",
  address: "2nd Floor, Mall Road, Manali, Himachal Pradesh 175131, India",
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
} as const;

export const nav = [
  { label: "Expeditions", href: "#expeditions" },
  { label: "About", href: "#about" },
  { label: "Why us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
] as const;

export const hero = {
  eyebrow: "Est. 2013 · Manali, India",
  titleLines: ["Ride where", "the road ends"],
  body:
    "Fifteen riders. One mechanic-backed convoy. Passes above 18,000 feet. We run small-group motorcycle expeditions across Ladakh, Spiti and the far Northeast — routes we have ridden every season since 2013.",
  primaryCta: { label: "See expeditions", href: "#expeditions" },
  secondaryCta: { label: "Plan a custom ride", href: "#contact" },
  image: "/img/hero.svg",
  stats: [
    { value: "12", label: "Seasons riding" },
    { value: "2,400+", label: "Riders led" },
    { value: "18,380 ft", label: "Highest pass" },
    { value: "1:5", label: "Guide to rider" },
  ],
};

/** Expedition card artwork is 4:3. */
export type Expedition = {
  slug: string;
  name: string;
  region: string;
  days: number;
  distanceKm: number;
  difficulty: "Moderate" | "Challenging" | "Expert";
  priceFrom: string;
  season: string;
  image: string;
  blurb: string;
  highlights: string[];
  featured?: boolean;
};

export const expeditions: Expedition[] = [
  {
    slug: "ladakh-high-passes",
    name: "Ladakh High Passes",
    region: "Ladakh & Zanskar",
    days: 11,
    distanceKm: 1850,
    difficulty: "Challenging",
    priceFrom: "₹92,000",
    season: "Jun – Sep",
    image: "/img/exp-ladakh.svg",
    blurb:
      "The classic. Manali to Leh over Baralacha La and Tanglang La, with rest days at Pangong and a run up to Umling La.",
    highlights: ["Umling La at 19,024 ft", "Pangong Tso camp", "Nubra dunes", "2 acclimatisation days"],
    featured: true,
  },
  {
    slug: "spiti-winter-loop",
    name: "Spiti Winter Loop",
    region: "Himachal Pradesh",
    days: 8,
    distanceKm: 1120,
    difficulty: "Expert",
    priceFrom: "₹78,000",
    season: "Jan – Feb",
    image: "/img/exp-spiti.svg",
    blurb:
      "Frozen waterfalls, studded tyres and homestays at 12,000 feet. Our most technical ride, capped at eight riders.",
    highlights: ["Studded-tyre training day", "Key Monastery stay", "Chandratal viewpoint", "Max 8 riders"],
  },
  {
    slug: "great-himalaya-traverse",
    name: "Great Himalaya Traverse",
    region: "Uttarakhand & Himachal",
    days: 14,
    distanceKm: 2380,
    difficulty: "Challenging",
    priceFrom: "₹1,24,000",
    season: "May – Oct",
    image: "/img/exp-himalaya.svg",
    blurb:
      "Two weeks tracing the range west to east — Rishikesh to Manali the long way, through valleys most convoys skip.",
    highlights: ["Six river valleys", "Sangla & Chitkul", "Bike swap mid-route", "Support truck throughout"],
    featured: true,
  },
  {
    slug: "rann-desert-run",
    name: "Rann Desert Run",
    region: "Gujarat",
    days: 6,
    distanceKm: 940,
    difficulty: "Moderate",
    priceFrom: "₹54,000",
    season: "Nov – Feb",
    image: "/img/exp-rann.svg",
    blurb:
      "Salt flats to the edge of the Arabian Sea. Flat, fast and warm — the right first expedition if the Himalaya feels like a lot.",
    highlights: ["White Rann full moon", "Bhuj craft villages", "Beginner friendly", "Salt-flat photo run"],
  },
  {
    slug: "northeast-seven",
    name: "Northeast Seven",
    region: "Assam to Arunachal",
    days: 12,
    distanceKm: 2060,
    difficulty: "Challenging",
    priceFrom: "₹1,08,000",
    season: "Oct – Apr",
    image: "/img/exp-northeast.svg",
    blurb:
      "Rainforest switchbacks, Sela Pass and the Tawang valley, with permits and paperwork handled before you land.",
    highlights: ["Sela Pass crossing", "Tawang monastery", "All permits included", "Brahmaputra ferry"],
  },
  {
    slug: "konkan-coast-cruise",
    name: "Konkan Coast Cruise",
    region: "Maharashtra & Goa",
    days: 5,
    distanceKm: 760,
    difficulty: "Moderate",
    priceFrom: "₹42,000",
    season: "Nov – Mar",
    image: "/img/exp-konkan.svg",
    blurb:
      "Long weekend on the coast road — creek crossings by ferry, sea forts, and a beach shack at the end of every day.",
    highlights: ["Four sea forts", "Two ferry crossings", "Weekend friendly", "Seafood every night"],
  },
];

export const about = {
  eyebrow: "Who we are",
  title: "Run by road captains, not a call centre",
  body: [
    "Ride-On started in 2013 with three friends, two Royal Enfields and a borrowed Bolero as a support vehicle. We still ride every route ourselves before we sell a seat on it.",
    "Every convoy goes out with a lead captain, a sweep rider and a mechanic in the backup vehicle carrying spares, oxygen and a stretcher. Groups are capped so nobody is riding alone at the back of a line of thirty bikes.",
  ],
  image: "/img/about.svg",
  imageAlt: "Ridge line at dusk on the Manali–Leh highway",
  credentials: [
    { value: "0", label: "Serious injuries in 12 seasons" },
    { value: "97%", label: "Riders who finish the route" },
    { value: "41", label: "Repeat riders in 2025" },
  ],
};

export const features = [
  {
    title: "Mechanic in every convoy",
    body:
      "A trained Royal Enfield and KTM mechanic rides the backup vehicle with a full spares crate. Punctures and clutch cables are handled roadside, not at the end of the day.",
  },
  {
    title: "Altitude taken seriously",
    body:
      "Acclimatisation days are built into the itinerary, not optional. Oxygen cylinders, a pulse oximeter and evacuation plans travel with the group.",
  },
  {
    title: "Small groups, always",
    body:
      "Twelve riders on Himalayan routes, eight in winter. One guide per five riders so the pace suits the group instead of the schedule.",
  },
  {
    title: "Permits handled",
    body:
      "Inner line permits, protected area permits and Arunachal paperwork are filed before you arrive. You send documents once, we do the queuing.",
  },
  {
    title: "Bikes you can trust",
    body:
      "Himalayan 450s and KTM 390 Adventures serviced before every departure, with fresh tyres, luggage racks and a spare bike on longer routes.",
  },
  {
    title: "Honest itineraries",
    body:
      "Daily distances, road surface and riding hours published upfront. If weather closes a pass we say so and reroute — no silent substitutions.",
  },
];

/** Gallery artwork alternates 4:5 portrait and 10:7 landscape. */
export const gallery = [
  { src: "/img/gallery-1.svg", alt: "Snow wall on the approach to Baralacha La", tall: true },
  { src: "/img/gallery-2.svg", alt: "Convoy crossing the salt flats at sunset" },
  { src: "/img/gallery-3.svg", alt: "Night camp under the stars at Sarchu" },
  { src: "/img/gallery-4.svg", alt: "Rainforest switchbacks in Arunachal Pradesh", tall: true },
  { src: "/img/gallery-5.svg", alt: "Coast road above the Arabian Sea" },
  { src: "/img/gallery-6.svg", alt: "Last light over the Zanskar range" },
];

export const testimonials = [
  {
    quote:
      "I had never ridden above 10,000 feet. The acclimatisation days made the difference — by Tanglang La I was actually enjoying it instead of surviving it.",
    name: "Meera Raghunathan",
    detail: "Ladakh High Passes, 2025",
  },
  {
    quote:
      "My clutch cable went at 4,600 metres. Mechanic had it replaced in eleven minutes and we were moving before the group got cold. That is what you are paying for.",
    name: "Daniel Okonkwo",
    detail: "Great Himalaya Traverse, 2024",
  },
  {
    quote:
      "Third trip with this crew. They will tell you honestly when a route is beyond you, which is the only reason I trust them when they say I am ready.",
    name: "Arjun Bhatia",
    detail: "Spiti Winter Loop, 2025",
  },
  {
    quote:
      "Solo woman rider, and at no point did I feel like an afterthought. Rooming was sorted, the sweep rider stayed with me on the hard days.",
    name: "Ana Ferreira",
    detail: "Northeast Seven, 2024",
  },
];

export const faqs = [
  {
    q: "How much riding experience do I need?",
    a: "For Moderate routes: a licence and a season of comfortable highway riding. For Challenging and Expert routes we ask for at least 5,000 km on a 350cc or larger bike, including some unpaved riding. We will talk it through on a call before confirming your seat — and we will say no if a route is not right for you yet.",
  },
  {
    q: "Can I bring my own motorcycle?",
    a: "Yes, on every route. You get a ₹14,000 reduction on the rental portion, and our mechanic will still carry spares for common models. Send us your make, model and service history a month out so the right parts are in the crate.",
  },
  {
    q: "What is actually included in the price?",
    a: "Motorcycle and fuel, twin-share accommodation, breakfast and dinner, support vehicle, mechanic, guides, permits, oxygen and first aid. Not included: flights to the start point, lunches, personal riding gear, and anything you break through your own doing.",
  },
  {
    q: "What happens if a pass is closed?",
    a: "We reroute. Our itineraries carry one buffer day for exactly this, and we publish the alternate route before departure so nothing is a surprise. If a route is cut short by more than two days for reasons outside your control, the unused portion is refunded.",
  },
  {
    q: "Is there a support vehicle for luggage?",
    a: "Always. One backup vehicle per convoy carries luggage, spares, fuel reserve and medical kit, and sweeps behind the last rider. You ride with a tank bag and nothing else if you like.",
  },
  {
    q: "How do I book, and what is the cancellation policy?",
    a: "A 25% deposit holds your seat, balance due 30 days before departure. Full refund of the deposit up to 60 days out, 50% up to 30 days, and we will happily move you to another departure in the same season at no cost if something comes up.",
  },
];

export const contact = {
  eyebrow: "Get in touch",
  title: "Tell us where you want to ride",
  body:
    "Send this and one of the road captains — not a sales desk — will reply within two working days, usually with a couple of questions about your riding history.",
  interests: [
    "Ladakh High Passes",
    "Spiti Winter Loop",
    "Great Himalaya Traverse",
    "Rann Desert Run",
    "Northeast Seven",
    "Konkan Coast Cruise",
    "A custom / private group ride",
    "Not sure yet",
  ],
  experienceLevels: [
    "First long ride",
    "A few thousand km, mostly tarmac",
    "Comfortable off tarmac",
    "Very experienced",
  ],
};
