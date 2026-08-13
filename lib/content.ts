/**
 * Every string, price and photo on the site.
 *
 * Ported verbatim from the Claude Design source so the build matches the
 * approved design. Edit here — no copy is hardcoded into a component.
 */

export const site = {
  name: "Ride-On Expeditions",
  tagline: "Motorcycle rentals & Himalayan expeditions from Bhuntar",
  description:
    "Self-drive Royal Enfield rentals and guided motorcycle expeditions across Spiti, Lahaul and Ladakh, run from our own workshop in Bhuntar, Himachal Pradesh.",
  url: "https://rideonexpeditions.com",
  domain: "rideonexpeditions.com",
  phone: "+91 898 877 1777",
  phoneHref: "tel:+918988771777",
  /** WhatsApp deep link — digits only, no +, spaces or dashes. */
  whatsapp: "https://wa.me/918988771777",
  email: "rides@rideonexpeditions.com",
  address: "Bhuntar, Kullu, Himachal Pradesh 175125",
  addressShort: "Bhuntar, HP 175125",
  hours: "8am – 9pm, every day in season",
} as const;

export const nav = [
  { label: "Home", href: "/" },
  { label: "Rental fleet", href: "/fleet" },
  { label: "Expeditions", href: "/expeditions" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

/* -------------------------------------------------------------------------
   Photography — all 1500px wide; heights noted where they differ.
------------------------------------------------------------------------- */
export const pics = {
  cliffRoadRiders: "/img/cliff-road-riders.jpg",
  coldDesertDawn: "/img/cold-desert-dawn.jpg",
  fleetLinedUp: "/img/fleet-lined-up.jpg",
  gravelConvoy: "/img/gravel-convoy.jpg",
  groupAtKunzum: "/img/group-at-kunzum.jpg",
  kinnerKailash: "/img/kinner-kailash.jpg",
  kunzumPassRider: "/img/kunzum-pass-rider.jpg",
  kunzumStupas: "/img/kunzum-stupas.jpg",
  langzaBuddha: "/img/langza-buddha.jpg",
  prayerFlagsPeaks: "/img/prayer-flags-peaks.jpg",
  rockWallConvoy: "/img/rock-wall-convoy.jpg",
  sunriseVillage: "/img/sunrise-village.jpg",
} as const;

/* -------------------------------------------------------------------------
   Fleet
------------------------------------------------------------------------- */
export type Bike = {
  id: string;
  pic: string;
  name: string;
  tag: string;
  cat: "adventure" | "road";
  cc: string;
  weight: string;
  bestFor: string;
  rate: number;
  spec: string;
  avail: string;
  blurb: string;
};

export const bikes: Bike[] = [
  {
    id: "h450",
    pic: pics.fleetLinedUp,
    name: "Royal Enfield Himalayan 450",
    tag: "Adventure",
    cat: "adventure",
    cc: "452 cc",
    weight: "196 kg",
    bestFor: "High passes",
    rate: 2000,
    spec: "452 cc · liquid-cooled · 40 bhp",
    avail: "3 available",
    blurb:
      "The most capable bike in the fleet. Ride modes, long-travel suspension and enough torque for Kunzum in second gear.",
  },
  {
    id: "scram",
    pic: pics.kunzumPassRider,
    name: "Royal Enfield Scram 411",
    tag: "Adventure",
    cat: "adventure",
    cc: "411 cc",
    weight: "185 kg",
    bestFor: "Do-it-all",
    rate: 1400,
    spec: "411 cc · air-cooled · 24 bhp",
    avail: "5 available",
    blurb:
      "Our workhorse. Light enough for gravel, comfortable enough for 300 km days on tarmac.",
  },
  {
    id: "xpulse",
    pic: pics.rockWallConvoy,
    name: "Hero XPulse 200 4V",
    tag: "Dual sport",
    cat: "adventure",
    cc: "199 cc",
    weight: "157 kg",
    bestFor: "Off-road trails",
    rate: 1200,
    spec: "199 cc · oil-cooled · 19 bhp",
    avail: "2 available",
    blurb:
      "The lightest way into the mountains. Picks up easily, goes places the 450 can't fit.",
  },
  {
    id: "h411",
    pic: pics.cliffRoadRiders,
    name: "Royal Enfield Himalayan 411",
    tag: "Adventure",
    cat: "adventure",
    cc: "411 cc",
    weight: "199 kg",
    bestFor: "Long hauls",
    rate: 1500,
    spec: "411 cc · air-cooled · 24 bhp",
    avail: "4 available",
    blurb:
      "The bike that made these roads accessible. Still the easiest to fix anywhere in Spiti.",
  },
  {
    id: "hunter",
    pic: pics.gravelConvoy,
    name: "Royal Enfield Hunter 350",
    tag: "Roadster",
    cat: "road",
    cc: "349 cc",
    weight: "181 kg",
    bestFor: "Valley loops",
    rate: 1200,
    spec: "349 cc · air-cooled · 20 bhp",
    avail: "3 available",
    blurb:
      "Nimble in Manali traffic and happy on the Kullu–Naggar loop. Not built for Spiti gravel.",
  },
  {
    id: "int650",
    pic: pics.sunriseVillage,
    name: "Royal Enfield Interceptor 650",
    tag: "Twin",
    cat: "road",
    cc: "648 cc",
    weight: "202 kg",
    bestFor: "Highway miles",
    rate: 2200,
    spec: "648 cc · parallel twin · 47 bhp",
    avail: "1 available",
    blurb:
      "For riders coming up from Delhi or Chandigarh on their own steam. Effortless on tarmac.",
  },
];

export const fleetFilters = [
  { id: "all", label: "All bikes" },
  { id: "adventure", label: "Adventure" },
  { id: "road", label: "Road & city" },
] as const;

export const rentalTerms = [
  {
    title: "Security deposit",
    body: "₹5,000 refundable, returned at drop-off after the bike is checked.",
  },
  {
    title: "Documents",
    body: "Original driving licence plus one government photo ID at pick-up.",
  },
  {
    title: "Fuel & tolls",
    body: "Bikes go out with a full tank and come back the same way. Tolls are yours.",
  },
  {
    title: "Breakdown support",
    body: "One call gets you a mechanic. Spares are carried at all our expedition stops.",
  },
];

/* -------------------------------------------------------------------------
   Expeditions
------------------------------------------------------------------------- */
export type Tour = {
  id: string;
  name: string;
  meta: string;
  price: number;
  src?: string;
};

export const tours: Tour[] = [
  { id: "spiti", name: "Spiti Valley full circuit", meta: "8 days · 880 km · Bhuntar start", price: 39000 },
  { id: "ladakh", name: "Ladakh via Umling La", meta: "10 days · 1,340 km · Manali start", price: 52000, src: pics.coldDesertDawn },
  { id: "sissu", name: "Manali · Sissu weekender", meta: "3 days · 210 km · Atal Tunnel", price: 12500, src: pics.kinnerKailash },
];

export const spitiFacts = [
  { label: "Duration", value: "8 days / 7 nights" },
  { label: "Distance", value: "880 km" },
  { label: "Max altitude", value: "15,050 ft (Komic)" },
  { label: "Start & end", value: "Bhuntar, Kullu" },
];

export const itinerary = [
  {
    num: "01",
    title: "Bhuntar → Rampur",
    meta: "Via Jibhi & Jalori Pass · approx 145 km · 6–7 hrs",
    body: "The journey begins at Bhuntar and runs towards Jibhi, a village set in dense pine forest. From there we climb Jalori Pass (3,120 m) for panoramic views of the surrounding ranges, then descend and follow the Sutlej river to the old town of Rampur Bushahr for the night.",
  },
  {
    num: "02",
    title: "Rampur → Chitkul",
    meta: "Via Sangla · approx 130 km · 6–7 hrs",
    body: "After breakfast we ride into the Baspa valley, stopping at Sangla for lunch before continuing to Chitkul — the last inhabited village before the Indo-Tibet border. Snow-capped peaks on every side and the Baspa running past the guesthouse.",
  },
  {
    num: "03",
    title: "Chitkul → Nako",
    meta: "Via Kalpa · approx 160 km · 7 hrs",
    body: "Through Kinnaur with a stop at Kalpa for views of the Kinner Kailash range from the view point, then Suicide Point. The landscape turns to cold desert as we reach Nako, known for its lake and ancient monastery.",
  },
  {
    num: "04",
    title: "Nako → Kaza",
    meta: "Via Gue & Tabo · approx 120 km · 6 hrs",
    body: "First to Gue monastery, home to the naturally preserved 500-year-old mummy of a Buddhist monk, then to Tabo — one of the oldest monasteries in the Himalayas. We ride on through Spiti valley to Kaza for the night.",
  },
  {
    num: "05",
    title: "Kaza local sightseeing",
    meta: "Hikkim · Komic · Langza · approx 55 km · 5 hrs",
    body: "The world's highest post office at Hikkim, Komic — one of the highest motorable villages — and Langza with its giant Buddha and fossil beds. Short distances, thin air, back to Kaza for the night.",
  },
  {
    num: "06",
    title: "Kaza → Losar",
    meta: "Via Key Monastery & Chicham Bridge · approx 60 km · 5 hrs",
    body: "Key Monastery first, the largest in Spiti, then Chicham Bridge — one of Asia's highest suspension bridges — over the gorge. We cross the open cold desert to the quiet village of Losar.",
  },
  {
    num: "07",
    title: "Losar → Sissu",
    meta: "Via Kunzum Pass & Chandratal · approx 130 km · 8 hrs",
    body: "An early start over Kunzum Pass, then out to Chandratal — the moon lake — ringed by Himalayan peaks. The longest day of the trip. We continue through Lahaul valley to Sissu for the night.",
  },
  {
    num: "08",
    title: "Sissu → Bhuntar",
    meta: "Via Atal Tunnel · approx 100 km · 4 hrs",
    body: "A relaxed final ride through Lahaul valley and the Atal Tunnel, one of the world's longest high-altitude road tunnels, back down into the green of Kullu valley. The expedition ends at Bhuntar.",
  },
];

export const ridePricing = [
  {
    bike: "Scram 411",
    note: "Lightweight and beginner-friendly, ideal for comfortable touring.",
    solo: 39000,
    couple: 42000,
  },
  {
    bike: "Scram 440",
    note: "More refined performance with added highway comfort.",
    solo: 44000,
    couple: 44000,
  },
  {
    bike: "Himalayan 450",
    note: "Built for the Himalayas — superior suspension and adventure capability.",
    solo: 47000,
    couple: 48000,
  },
];

export const inclusions = [
  "Accommodation on double or triple sharing at every stop",
  "Breakfast and dinner at all destinations (MAP plan)",
  "Royal Enfield Himalayan 450 / Scram 440 / Scram 411 for the whole tour",
  "Petrol for the entire expedition",
  "Helmet, knee guards and elbow guards for riders",
  "Backup vehicle carrying luggage, with mechanic support",
  "Experienced tour marshal and professional mechanic with tools and spares",
  "First-aid kit with altitude medication and an oxygen cylinder",
  "Inner-line permits",
  "Professional cameraman on the ride",
];

export const exclusions = [
  "Lunches and any meal not listed in the itinerary",
  "Entry fees, monument charges, camera or activity fees",
  "Personal expenses — tips, laundry, calls, room service, shopping",
  "Damage to the motorcycle or replacement of spares (payable directly)",
  "Room heater charges, where applicable, paid at the property",
  "Costs from medical emergencies, evacuation or natural calamities",
  "Extra nights or meals caused by weather, snowfall or road closures",
];

export const packing = [
  "1 down jacket, comfortable to −15°C",
  "2–3 fleece jackets, woollen if possible",
  "2 pairs thermal innerwear",
  "3–4 t-shirts and 2–3 pairs of pants",
  "Waterproof shoes and woollen waterproof gloves",
  "Woollen cap, neck warmer, sun cap",
  "High-SPF sunscreen and UV sunglasses",
  "Power bank and sufficient cash",
  "Government ID and permit documents",
  "Personal and altitude-sickness medication",
];

export const departures = [
  { dates: "11 – 18 July 2026", seats: "8 of 12 seats left", tag: "Filling", tagColor: "text-acid" },
  { dates: "8 – 15 August 2026", seats: "12 seats open", tag: "Open", tagColor: "text-mute-2" },
  { dates: "5 – 12 September 2026", seats: "3 seats left", tag: "Almost full", tagColor: "text-danger" },
];

/* -------------------------------------------------------------------------
   Booking
------------------------------------------------------------------------- */
export const addons = [
  { id: "gear", name: "Riding gear set", note: "Jacket, knee guards, gloves", perDay: 400 },
  { id: "bags", name: "Saddlebags + tank bag", note: "40 L, waterproof", perDay: 200 },
  { id: "fuel", name: "Spare fuel canister", note: "5 L — essential past Kaza", perDay: 120 },
];

export const experienceLevels = ["First long ride", "Some hill riding", "Experienced tourer"];

/* -------------------------------------------------------------------------
   Home
------------------------------------------------------------------------- */
export const heroSlides = [
  { id: "hero-1", src: pics.cliffRoadRiders, label: "Kinnaur cliff road" },
  { id: "hero-2", src: pics.kunzumPassRider, label: "Kunzum Pass" },
  { id: "hero-3", src: pics.gravelConvoy, label: "Riding out to Chandratal" },
  { id: "hero-4", src: pics.groupAtKunzum, label: "The group at Kunzum La" },
  { id: "hero-5", src: pics.coldDesertDawn, label: "Dawn over the cold desert" },
];

export const stats = [
  { value: "12", label: "Bikes in the fleet" },
  { value: "8 yrs", label: "Riding these passes" },
  { value: "1,400+", label: "Riders sent out" },
  { value: "4.9", label: "Average rating" },
];

export const whyItems = [
  {
    num: "01",
    title: "Our own workshop",
    body: "Every bike is serviced in-house in Bhuntar. Nothing goes out on worn tyres or old brake pads.",
  },
  {
    num: "02",
    title: "Mechanics who ride",
    body: "The person who built your bike up rides with the group. Breakdowns get fixed on the road, not waited out.",
  },
  {
    num: "03",
    title: "Real acclimatisation",
    body: "Our itineraries gain altitude slowly on purpose. Oxygen and a medical kit travel with every expedition.",
  },
  {
    num: "04",
    title: "Locals, not agents",
    body: "We're from Kullu valley. Homestays, permits and the weather calls come from people who live here.",
  },
];

export const reviews = [
  {
    initial: "A",
    name: "Aditya Menon",
    trip: "Spiti full circuit, Aug 2025",
    quote:
      "Third trip with them. The bikes are genuinely maintained — I've rented in Manali before and it isn't close. Kunzum in the rain and not one issue.",
  },
  {
    initial: "S",
    name: "Shruti Kale",
    trip: "Self-drive, 6 days, 2025",
    quote:
      "Picked up a Scram for six days. Handover took fifteen minutes, they mapped fuel stops for me and answered on WhatsApp the whole trip.",
  },
  {
    initial: "R",
    name: "Rahul Iyer",
    trip: "Ladakh via Umling La, 2024",
    quote:
      "The captain turned us back a day early because of a landslide warning. Cost them a night's stay. That's the call you want them making.",
  },
];

export const homeStrip = [
  { src: pics.groupAtKunzum, label: "The group at Kunzum La", tall: true },
  { src: pics.prayerFlagsPeaks, label: "Prayer flags, Kunzum" },
  { src: pics.fleetLinedUp, label: "Fleet lined up, Komic" },
  { src: pics.langzaBuddha, label: "Langza Buddha at dusk" },
  { src: pics.gravelConvoy, label: "Riding out to Chandratal" },
];

/* -------------------------------------------------------------------------
   Gallery — col/row spans come from the design's 4-column mosaic
------------------------------------------------------------------------- */
export const gallery = [
  { id: "gal-1", label: "The group at Kunzum La", src: pics.groupAtKunzum, col: 2, row: 2 },
  { id: "gal-2", label: "Kunzum Pass stupas", src: pics.kunzumStupas, col: 1, row: 1 },
  { id: "gal-3", label: "Prayer flags, Kunzum", src: pics.prayerFlagsPeaks, col: 1, row: 1 },
  { id: "gal-4", label: "Kinnaur cliff road", src: pics.cliffRoadRiders, col: 2, row: 1 },
  { id: "gal-5", label: "Langza Buddha at dusk", src: pics.langzaBuddha, col: 1, row: 2 },
  { id: "gal-6", label: "Fleet lined up, Komic", src: pics.fleetLinedUp, col: 1, row: 1 },
  { id: "gal-7", label: "Riding out to Chandratal", src: pics.gravelConvoy, col: 2, row: 1 },
  { id: "gal-8", label: "Through the rock cuttings", src: pics.rockWallConvoy, col: 1, row: 1 },
  { id: "gal-9", label: "Dawn over the cold desert", src: pics.coldDesertDawn, col: 1, row: 1 },
  { id: "gal-10", label: "Kinner Kailash from Kalpa", src: pics.kinnerKailash, col: 2, row: 1 },
  { id: "gal-11", label: "Sunrise, Langza", src: pics.sunriseVillage, col: 1, row: 1 },
  { id: "gal-12", label: "Kunzum Pass", src: pics.kunzumPassRider, col: 1, row: 1 },
];

/* -------------------------------------------------------------------------
   About & contact
------------------------------------------------------------------------- */
export const team = [
  {
    name: "Aman Thakur",
    role: "Founder & lead captain",
    src: pics.kunzumPassRider,
    bio: "Grew up in Bhuntar, has crossed Kunzum over two hundred times. Runs the expedition side.",
  },
  {
    name: "Vikram Negi",
    role: "Head mechanic",
    src: pics.fleetLinedUp,
    bio: "Fifteen years on Royal Enfields. Rebuilds every fleet bike at the end of each season.",
  },
  {
    name: "Tenzin Dolma",
    role: "Operations, Kaza",
    src: pics.sunriseVillage,
    bio: "Our person in Spiti. Handles homestays, permits and the weather calls that change plans.",
  },
];

export const contactDetails = [
  { label: "Phone", value: site.phone },
  { label: "Email", value: site.email },
  { label: "Workshop", value: site.address },
  { label: "Open", value: site.hours },
];

export const contactInterests = [
  "Renting a bike",
  "Spiti Valley full circuit",
  "Ladakh via Umling La",
  "Custom group trip",
];

export const footerCols = [
  { title: "Ride", items: [
    { label: "Rental fleet", href: "/fleet" },
    { label: "Spiti full circuit", href: "/expeditions" },
    { label: "Ladakh via Umling La", href: "/expeditions" },
    { label: "Weekend rides", href: "/expeditions" },
  ] },
  { title: "Company", items: [
    { label: "About us", href: "/about" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ] },
  { title: "Info", items: [
    { label: "Rental terms", href: "/fleet" },
    { label: "Cancellation policy", href: "/contact" },
    { label: "Gear checklist", href: "/expeditions" },
    { label: "FAQ", href: "/contact" },
  ] },
];
