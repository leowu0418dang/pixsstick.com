export type Series = "Compact" | "Medium" | "Wide";

export type Product = {
  slug: string;
  model: string;
  series: Series;
  badge: string;
  summary: string;
  pixels: string;
  leds: number;
  pitch: string;
  widthMm: number;
  sizeCm: string;
  sizeIn: string;
  power: string;
  weight: string;
  cable: string;
  adapter: string;
  colorBox: string;
  masterCarton: string;
  pcsPerCarton: number;
  idealFor: string;
  image: string;
  featured: boolean;
  position: number;
};

export const SITE = {
  name: "PIX-STICK",
  legalName: "Shenzhen Pix Technology",
  domain: "pixsstick.com",
  url: "https://pixsstick.com",
  email: "leo@pixsstick.com",
  founded: 2018,
  slogan: "What's Magic? Just Stick It.",
  closing: "Stick It Your Way. Light Up Your Ride.",
  tagline:
    "Programmable full-color flexible LED display panels for trucks, cars, taxis & storefronts. Stick it on. Light it up. Make it yours.",
  description:
    "PIX-STICK makes ultra-flexible, IP65 waterproof RGB LED sign panels controlled by Bluetooth app and remote. Seven sizes from 172 mm to 1765 mm for vehicle windshields, rear windows and commercial glass.",
  catalogPdf: "/downloads/PIX-STICK_Product_Catalog_2027.pdf",
  catalogPpt: "/downloads/PIX-STICK_Product_Catalog_2027.pptx",
};

export const PRODUCTS: Product[] = [
  {
    slug: "32x16",
    model: "32x16",
    series: "Compact",
    badge: "ENTRY",
    summary:
      "A pocket-size programmable LED badge for rear windows, bike & scooter decks, taxi roof signs and small DIY light messages.",
    pixels: "16 × 32 px",
    leds: 512,
    pitch: "P4",
    widthMm: 172,
    sizeCm: "7 × 17.2 cm",
    sizeIn: "2.75 × 6.77 in",
    power: "5V 2A · 10 W",
    weight: "224 g",
    cable: "4.5 m USB cable",
    adapter: "USB Type-C power terminal",
    colorBox: "3.94 × 3.94 × 5.12 in",
    masterCarton: "20.87 × 16.54 × 11.02 in",
    pcsPerCarton: 40,
    idealFor: "Rear windows, badges, taxi roof & small DIY signs",
    image: "/images/matrix-32x16.svg",
    featured: false,
    position: 1,
  },
  {
    slug: "64x16",
    model: "64x16",
    series: "Compact",
    badge: "COMPACT",
    summary:
      "The flexible everyday window sign — wide enough for short phrases, animations and a pair of bright devil eyes on a car or van.",
    pixels: "16 × 64 px",
    leds: 1024,
    pitch: "P4.5",
    widthMm: 350,
    sizeCm: "8 × 35 cm",
    sizeIn: "3.15 × 13.78 in",
    power: "5V 2A · 10 W",
    weight: "278 g",
    cable: "4.5 m USB cable",
    adapter: "USB Type-C power terminal",
    colorBox: "3.94 × 3.94 × 5.12 in",
    masterCarton: "20.87 × 16.54 × 11.02 in",
    pcsPerCarton: 40,
    idealFor: "Rear windows, badges, taxi roof & small DIY signs",
    image: "/images/matrix-64x16.svg",
    featured: true,
    position: 2,
  },
  {
    slug: "64x20-plus",
    model: "64x20 Plus",
    series: "Compact",
    badge: "PLUS",
    summary:
      "Extra vertical resolution in a compact footprint for sharper doodles, emojis, clock faces and two-line window graphics.",
    pixels: "20 × 64 px",
    leds: 1280,
    pitch: "P4.5",
    widthMm: 346,
    sizeCm: "10.2 × 34.6 cm",
    sizeIn: "4.01 × 13.62 in",
    power: "5V 2A · 10 W",
    weight: "306 g",
    cable: "4.5 m USB cable",
    adapter: "USB Type-C power terminal",
    colorBox: "3.94 × 3.94 × 5.12 in",
    masterCarton: "20.87 × 16.54 × 11.02 in",
    pcsPerCarton: 40,
    idealFor: "Rear windows, badges, taxi roof & small DIY signs",
    image: "/images/matrix-64x20Plus.svg",
    featured: false,
    position: 3,
  },
  {
    slug: "96x16",
    model: "96x16",
    series: "Medium",
    badge: "POPULAR",
    summary:
      "A balanced 595 mm flexible panel for storefront glass, pickup rear windows, cafe counters and roadside promos.",
    pixels: "16 × 96 px",
    leds: 1536,
    pitch: "P6",
    widthMm: 595,
    sizeCm: "12 × 59.5 cm",
    sizeIn: "4.72 × 23.42 in",
    power: "5V 2A · 10 W",
    weight: "387 g",
    cable: "4.5 m USB cable",
    adapter: "USB Type-C power terminal",
    colorBox: "3.93 × 3.93 × 5.11 in",
    masterCarton: "20.87 × 16.54 × 11.02 in",
    pcsPerCarton: 40,
    idealFor: "Storefront glass, pickup windows & van signs",
    image: "/images/matrix-96x16.svg",
    featured: true,
    position: 4,
  },
  {
    slug: "96x16-plus",
    model: "96x16 Plus",
    series: "Medium",
    badge: "PLUS",
    summary:
      "Bigger LED pitch and a 900 mm span built for commercial glass and wide van windows that need to read from across the street.",
    pixels: "16 × 96 px",
    leds: 1536,
    pitch: "P9",
    widthMm: 900,
    sizeCm: "19.2 × 90 cm",
    sizeIn: "7.56 × 35.43 in",
    power: "DC 5V 4A · 20 W",
    weight: "1.08 kg",
    cable: "3.5 m cable",
    adapter: "Adapter with changeable plug",
    colorBox: "7.87 × 5.2 × 5.2 in",
    masterCarton: "16.54 × 16.54 × 11.02 in",
    pcsPerCarton: 12,
    idealFor: "Storefront glass, pickup windows & van signs",
    image: "/images/matrix-96x16Plus.svg",
    featured: false,
    position: 5,
  },
  {
    slug: "144x16-pro",
    model: "144x16 Pro",
    series: "Wide",
    badge: "PRO",
    summary:
      "The truck windshield favourite. 1330 mm of bendable full-color matrix renders unmistakable devil eyes and long messages.",
    pixels: "16 × 144 px",
    leds: 2304,
    pitch: "P9",
    widthMm: 1330,
    sizeCm: "19.2 × 133 cm",
    sizeIn: "7.56 × 52.36 in",
    power: "DC 5V 4A · 20 W",
    weight: "1.58 kg",
    cable: "3.5 m cable",
    adapter: "Adapter with changeable plug",
    colorBox: "7.87 × 5.2 × 5.2 in",
    masterCarton: "16.54 × 16.54 × 11.02 in",
    pcsPerCarton: 12,
    idealFor: "Truck windshields & full-width devil-eyes banners",
    image: "/images/matrix-144x16Pro.svg",
    featured: true,
    position: 6,
  },
  {
    slug: "192x16-max",
    model: "192x16 Max",
    series: "Wide",
    badge: "FLAGSHIP",
    summary:
      "The full-width 1765 mm flagship for heavy trucks and buses — 3,072 high-brightness LEDs with a dramatic night-road presence.",
    pixels: "16 × 192 px",
    leds: 3072,
    pitch: "P9",
    widthMm: 1765,
    sizeCm: "19.2 × 176.5 cm",
    sizeIn: "7.56 × 69.48 in",
    power: "DC 5V 4A · 20 W",
    weight: "1.90 kg",
    cable: "3.5 m cable",
    adapter: "Adapter with changeable plug",
    colorBox: "7.87 × 5.2 × 5.2 in",
    masterCarton: "16.54 × 16.54 × 11.02 in",
    pcsPerCarton: 12,
    idealFor: "Truck windshields & full-width devil-eyes banners",
    image: "/images/matrix-192x16Max.svg",
    featured: true,
    position: 7,
  },
];

export const SERIES_INFO: Record<Series, { title: string; description: string; range: string }> = {
  Compact: {
    title: "Compact Series",
    description: "USB-powered, 4.5 m cable and one-button remote. Made for rear windows, badges, taxi roofs and small DIY signs.",
    range: "172 – 346 mm",
  },
  Medium: {
    title: "Medium Series",
    description: "Storefront glass, pickup windows and van signs. Shared PU + FPCB build with app and remote control.",
    range: "595 – 900 mm",
  },
  Wide: {
    title: "Wide / Devil-Eyes Series",
    description: "Changeable-plug power adapters, 3.5 m cable, 5V 4A. Built for truck windshields and full-width banners.",
    range: "1330 – 1765 mm",
  },
};

export const HIGHLIGHTS = [
  { title: "RGB Full Color", body: "Super-bright beads with smooth, vivid moving graphics that read day and night." },
  { title: "Bluetooth APP Control", body: "iOS & Android app plus a one-button remote for instant switching." },
  { title: "IP65 Weatherproof", body: "Waterproof PU encapsulation + flexible FPCB for rain, spray and road use." },
  { title: "DIY Anything", body: "Text, doodles, GIFs, clock, date and music rhythm bars — made in seconds." },
];

export const CERTIFICATIONS = ["IATF 16949", "CE", "FCC Part 15B", "RoHS", "IP65"];

export const FACTORY_FACTS = [
  { value: "2018", label: "Founded in Shenzhen" },
  { value: "150+", label: "Domestic & international patents" },
  { value: "20+ yrs", label: "Display engineering experience" },
  { value: "3", label: "Application fields" },
];

export const APP_MODES = [
  { title: "Text", body: "Type any message, pick color, speed and scroll direction." },
  { title: "Gallery", body: "Load your own photos, logos or animated GIFs onto the panel." },
  { title: "Doodle", body: "Draw pixel art right on your phone and send it over Bluetooth." },
  { title: "DIY", body: "Build custom playlists and programs for different moods or seasons." },
  { title: "Clock & Date", body: "12h / 24h digital clock and date display." },
  { title: "Rhythm", body: "Music-reactive rhythm bars that pulse with the beat." },
];

export const APPLICATIONS = [
  {
    title: "Trucks & Fleets",
    kicker: "MOBILITY",
    body: "Devil eyes, rear-window messages, fleet identity and road fun. 144x16 Pro and 192x16 Max bend across windshields for unmistakable night-road presence.",
    image: "/images/truck_case1.jpg",
    models: "144x16 Pro · 192x16 Max",
  },
  {
    title: "Taxis & Rideshare",
    kicker: "MOBILITY",
    body: "Roof and window signage that switches from TAXI to custom graphics in seconds via the Bluetooth app.",
    image: "/images/panel_2_2.jpg",
    models: "64x16 · 64x20 Plus",
  },
  {
    title: "Shops & Food Trucks",
    kicker: "COMMERCIAL",
    body: "Storefront promos, menu boards, open signs and seasonal offers that stay bright even in daylight.",
    image: "/images/panel_1_1.jpg",
    models: "96x16 · 96x16 Plus",
  },
  {
    title: "DIY & Events",
    kicker: "PERSONAL",
    body: "Stick it on your own car and make your own DIY light patterns — any text, any animation, any mood, any road.",
    image: "/images/panel_1_2.jpg",
    models: "All 7 models",
  },
];

export const FAQS = [
  {
    q: "How do I install a PIX-STICK panel?",
    a: "Clean and dry the glass or flat surface first, then peel and stick. Bend gently to follow curvature — never fold sharply or apply heavy pressure on the LED matrix. Connect to a regulated 5V power source matching the model rating (5V 2A for compact series, 5V 4A for wide series).",
  },
  {
    q: "Is PIX-STICK waterproof?",
    a: "Yes. Every panel uses waterproof PU encapsulation over a flexible FPCB substrate and is rated IP65 against rain, spray and road moisture. It is designed for exterior glass and curved bodywork.",
  },
  {
    q: "How do I change the display content?",
    a: "Connect over Bluetooth with the iOS / Android app to send text, gallery images, GIFs, doodles, clock/date or music rhythm modes. A one-button remote is also included for quick switching.",
  },
  {
    q: "Which size fits my truck windshield?",
    a: "144x16 Pro (1330 mm) and 192x16 Max (1765 mm) are the flagship devil-eyes formats for truck windshields. Measure the usable glass width and allow a small margin on both sides before choosing.",
  },
  {
    q: "What power supply does each series use?",
    a: "Compact models (32x16, 64x16, 64x20 Plus, 96x16) run on 5V 2A / 10 W with a 4.5 m USB cable and USB Type-C power terminal. Wide models (96x16 Plus, 144x16 Pro, 192x16 Max) run on DC 5V 4A / 20 W with a 3.5 m cable and an adapter with changeable plug.",
  },
  {
    q: "How are panels packed for export?",
    a: "Every panel ships in an individual color box. Compact series: 40 pcs per master carton (20.87 × 16.54 × 11.02 in). Wide series: 12 pcs per master carton (16.54 × 16.54 × 11.02 in).",
  },
  {
    q: "Which certifications do the products carry?",
    a: "PIX-STICK products comply with CE, FCC Part 15B and RoHS, and are produced under an IATF 16949 automotive-grade quality system with IP65 waterproof testing.",
  },
  {
    q: "Can I create my own patterns for my car?",
    a: "Absolutely — that is what PIX-STICK is built for. Use Doodle or Gallery in the app to make your own DIY light patterns, animations or expressions and save them to your panel.",
  },
];

export function formatWidth(mm: number): string {
  return `${(mm / 25.4).toFixed(1)} in`;
}
