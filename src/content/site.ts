/* ==========================================================================
   Bade Clothing — all site copy and catalogue data lives here.
   Edit products, collections, contact details and policies in this file.
   ========================================================================== */

export const site = {
  name: "Bade Clothing",
  tagline: "Luxury. Quality. Confidence.",
  signoff: "Let's make your next fit.",
  description:
    "Bade Clothing is a Lagos menswear label: bespoke and ready-to-wear kaftans, two-piece sets and shirts, made to fit your style and delivered nationwide.",
  url: "https://badeclothing.vercel.app",
  phone: "07041089116",
  phoneIntl: "+2347041089116",
  whatsapp: "08087399753",
  whatsappIntl: "2348087399753",
  instagram: "bade_clothing_1",
  instagramBackup: "bade_clothing.backuppage",
  address: "Broad Street, Lagos Island, Lagos, Nigeria 100225",
  city: "Lagos",
};

/** Top banner messages, shown as a slow ticker. The first one is highlighted. */
export const announcements = [
  "December Sale — festive discounts on every piece",
  "Nationwide delivery",
  "Bespoke & ready-to-wear",
  "Order on WhatsApp",
];

export const links = {
  instagram: `https://instagram.com/${site.instagram}`,
  instagramBackup: `https://instagram.com/${site.instagramBackup}`,
  call: `tel:${site.phoneIntl}`,
  whatsapp: (text?: string) =>
    `https://wa.me/${site.whatsappIntl}${text ? `?text=${encodeURIComponent(text)}` : ""}`,
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "How to Order", href: "/how-to-order" },
];

export type CollectionSlug = "kaftans" | "two-piece-sets" | "shirts" | "bespoke";

export type Collection = {
  slug: CollectionSlug;
  name: string;
  blurb: string;
  image: string;
  /** Collections without products (Bespoke) link somewhere else. */
  href?: string;
};

export const collections: Collection[] = [
  {
    slug: "kaftans",
    name: "Kaftans",
    blurb: "Long lines, clean necklines and embroidery that does the talking.",
    image: "/images/products/cocoa-royale-1.webp",
  },
  {
    slug: "two-piece-sets",
    name: "Two-Piece Sets",
    blurb: "Matching tops and trousers, cut to move with you from day to evening.",
    image: "/images/products/mocha-royale-1.webp",
  },
  {
    slug: "shirts",
    name: "Shirts",
    blurb: "Stripes, colour and easy collars for the days you want to be seen.",
    image: "/images/products/verdant-stripe-2.webp",
  },
  {
    slug: "bespoke",
    name: "Bespoke",
    blurb: "Made to your measurements, your fabric and your occasion.",
    image: "/images/products/navy-pinstripe-1.webp",
    href: "/how-to-order#custom",
  },
];

export type Product = {
  slug: string;
  name: string;
  collection: Exclude<CollectionSlug, "bespoke">;
  /** One line under the title. */
  summary: string;
  /** Paragraph in the "Product details" panel. */
  details: string;
  images: string[];
  /** Optional reel from /public/videos (without extension). */
  video?: string;
  tags?: ("new" | "his-and-hers")[];
};

export const products: Product[] = [
  {
    slug: "the-citrine-royale",
    name: "The Citrine Royale",
    collection: "kaftans",
    summary: "A long kaftan in bright citrine with an embroidered geometric chest pocket.",
    details:
      "A round-neck kaftan in a vivid citrine tone, finished with a hidden placket and a geometric embroidered chest pocket. Cut long, with side slits, and worn over matching trousers for a full look.",
    images: ["/images/products/citrine-royale-1.webp", "/images/products/citrine-royale-2.webp"],
    video: "citrine-royale",
    tags: ["new"],
  },
  {
    slug: "the-mocha-royale",
    name: "The Mocha Royale",
    collection: "two-piece-sets",
    summary: "A relaxed mocha-brown top and wide trousers, finished with a Bade brand plate.",
    details:
      "A relaxed round-neck top in mocha brown with three-quarter sleeves, a side pocket and the signature Bade metal plate, paired with matching wide-leg trousers.",
    images: ["/images/products/mocha-royale-1.webp", "/images/products/mocha-royale-2.webp"],
    video: "mocha-royale",
    tags: ["new"],
  },
  {
    slug: "the-bordeaux-luxe",
    name: "The Bordeaux Luxe",
    collection: "shirts",
    summary: "A bordeaux camp-collar shirt with a chest pocket and a soft sheen.",
    details:
      "An open camp-collar shirt in deep bordeaux with a clean button front and a single chest pocket. Styled here with black trousers and white sandals.",
    images: ["/images/products/bordeaux-luxe-1.webp", "/images/products/bordeaux-luxe-2.webp"],
    video: "bordeaux-luxe",
    tags: ["new"],
  },
  {
    slug: "the-verdant-stripe",
    name: "The Verdant Stripe",
    collection: "shirts",
    summary: "A green, yellow and white striped band-collar shirt. Available for him and her.",
    details:
      "A band-collar shirt in a fresh green, yellow and white stripe, with a full button front and tie details at the cuffs. Shown with white trousers, and available as a matching his-and-hers pair.",
    images: [
      "/images/products/verdant-stripe-2.webp",
      "/images/products/verdant-stripe-1.webp",
      "/images/products/verdant-stripe-3.webp",
    ],
    tags: ["his-and-hers"],
  },
  {
    slug: "the-navy-pinstripe",
    name: "The Navy Pinstripe",
    collection: "two-piece-sets",
    summary: "A navy pinstripe kaftan with a panelled placket and matching trousers.",
    details:
      "A navy kaftan with fine contrast pinstripes, a panelled front placket and three-quarter sleeves, worn with matching straight trousers.",
    images: ["/images/products/navy-pinstripe-1.webp"],
  },
  {
    slug: "the-midnight-royale",
    name: "The Midnight Royale",
    collection: "two-piece-sets",
    summary: "An oversized navy top with contrast stitching, twin pockets and wide trousers.",
    details:
      "An oversized midnight-navy top with contrast stitch lines across the chest, twin patch pockets and the Bade metal plate, paired with wide-leg trousers in the same fabric.",
    images: ["/images/products/midnight-royale-1.webp"],
  },
  {
    slug: "the-dusk-stripe",
    name: "The Dusk Stripe",
    collection: "two-piece-sets",
    summary: "A blue and plum striped band-collar shirt with matching trousers.",
    details:
      "A band-collar shirt in a blue, plum and grey stripe with a chest pocket and full button front, matched with straight trousers in the same stripe.",
    images: ["/images/products/dusk-stripe-1.webp"],
  },
  {
    slug: "the-azure-stripe",
    name: "The Azure Stripe",
    collection: "shirts",
    summary: "A bold blue and white stripe button-down shirt.",
    details:
      "A button-down collar shirt in a bold azure and white stripe. Easy to roll at the sleeve and sharp with white trousers.",
    images: ["/images/products/azure-stripe-1.webp"],
  },
  {
    slug: "the-cocoa-royale",
    name: "The Cocoa Royale",
    collection: "kaftans",
    summary: "A long dark-cocoa kaftan with gold buttons and a gold grid-embroidered pocket.",
    details:
      "A full-length kaftan in dark cocoa with a seamed yoke, gold buttons and a chest pocket embroidered with a gold grid motif. Worn over matching trousers.",
    images: ["/images/products/cocoa-royale-1.webp"],
  },
  {
    slug: "the-onyx-royale",
    name: "The Onyx Royale",
    collection: "two-piece-sets",
    summary: "A black short-sleeve top with tonal stripes and wide trousers.",
    details:
      "A relaxed black top with subtle tonal stripes, a yoked chest panel and short wide sleeves, paired with wide trousers in the same fabric.",
    images: ["/images/products/onyx-royale-1.webp"],
  },
  {
    slug: "the-ebony-knot",
    name: "The Ebony Knot",
    collection: "kaftans",
    summary: "A long black pinstripe kaftan with white knot embroidery at the pocket and cuff.",
    details:
      "A long kaftan in black pinstripe with a hidden placket, finished with white interlocking-knot embroidery on the chest pocket and sleeve, and slim matching trousers.",
    images: ["/images/products/ebony-knot-1.webp"],
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const byCollection = (slug: string) => products.filter((p) => p.collection === slug);
export const collectionName = (slug: string) => collections.find((c) => c.slug === slug)?.name ?? "";

export const newArrivals = products.filter((p) => p.tags?.includes("new"));
export const featuredSets = ["the-midnight-royale", "the-dusk-stripe", "the-onyx-royale"].map(
  (s) => getProduct(s)!,
);

/**
 * Where each model's head sits in each photo, as "x% y%" (y = just above the
 * top of the head). Used as the CSS object-position whenever a photo is cropped
 * to fit its frame, so the full face always stays in view. Add an entry when
 * you add a photo; anything missing falls back to centred, near the top.
 */
export const focus: Record<string, string> = {
  "azure-stripe-1": "50% 4%",
  "bordeaux-luxe-1": "52% 29%",
  "bordeaux-luxe-2": "58% 2%",
  "citrine-royale-1": "43% 29%",
  "citrine-royale-2": "46% 7%",
  "cocoa-royale-1": "47% 6%",
  "dusk-stripe-1": "48% 6%",
  "ebony-knot-1": "50% 7%",
  "midnight-royale-1": "47% 5%",
  "mocha-royale-1": "50% 12%",
  "mocha-royale-2": "42% 13%",
  "navy-pinstripe-1": "50% 16%",
  "onyx-royale-1": "47% 2%",
  "verdant-stripe-1": "48% 2%",
  "verdant-stripe-2": "45% 1%",
  "verdant-stripe-3": "50% 4%",
};

/** object-position for a photo path, keeping the model's face in frame. */
export const focusOf = (src: string) => focus[src.split("/").pop()!.replace(/\.\w+$/, "")] ?? "50% 10%";

/** Short reels for the "In motion" strip. Posters live in /public/images/posters. */
export const reels = [
  { src: "citrine-royale", label: "The Citrine Royale", href: "/shop/the-citrine-royale" },
  { src: "mocha-royale", label: "The Mocha Royale", href: "/shop/the-mocha-royale" },
  { src: "bordeaux-luxe", label: "The Bordeaux Luxe", href: "/shop/the-bordeaux-luxe" },
  { src: "details", label: "In the details", href: "/shop" },
  { src: "ivory-walk", label: "Ivory, on the move", href: "/shop" },
  { src: "white-kaftan", label: "Embroidered white", href: "/shop" },
];

export const pillars = [
  {
    title: "Bespoke, to your measure",
    body: "Send your measurements and we cut the outfit to you. Production starts once payment is confirmed.",
  },
  {
    title: "Ready-to-wear, ready now",
    body: "Kaftans, two-piece sets and shirts in standard sizes from S to 4XL, made to be worn straight away.",
  },
  {
    title: "Delivered nationwide",
    body: "From our studio on Lagos Island to anywhere in Nigeria. Delivery fees are paid by the customer.",
  },
];

export const sizes = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"] as const;

/** Inches, from the Bade size guide. */
export const sizeGuide = {
  columns: ["Size", "Chest", "Waist", "Neck", "Sleeve"],
  rows: [
    ["S", "34 – 36", "28 – 30", "14 – 14.5", "32.5 – 33"],
    ["M", "38 – 40", "32 – 34", "15 – 15.5", "33.5 – 34"],
    ["L", "42 – 44", "36 – 38", "16 – 16.5", "34.5 – 35"],
    ["XL", "46 – 48", "40 – 42", "17 – 17.5", "35 – 35.5"],
    ["2XL", "50 – 52", "44 – 46", "18 – 18.5", "35.5 – 36"],
    ["3XL", "54 – 56", "48 – 50", "19 – 19.5", "36 – 36.5"],
    ["4XL", "58 – 60", "52 – 54", "20 – 20.5", "36.5 – 37"],
  ],
};

export const orderSteps = [
  {
    title: "Pick your piece",
    body: "Browse the shop or send us a photo of the look you want made.",
  },
  {
    title: "Send us the details",
    body: "DM us on Instagram or message us on WhatsApp with your preferred outfit, size, colour and quantity.",
  },
  {
    title: "Confirm with payment",
    body: "Orders are confirmed only after payment has been received. We'll share your expected completion date.",
  },
  {
    title: "We deliver",
    body: "Delivery is available within Lagos and across Nigeria. Delivery fees are paid by the customer.",
  },
];

export const custom = [
  {
    title: "Custom orders",
    body: "For bespoke outfits, accurate measurements are required. Production begins after payment confirmation.",
  },
  {
    title: "Production time",
    body: "Production takes at least 3 working days. Your expected completion date will be communicated when you place your order.",
  },
];

export const policies = [
  "No refunds after an order has been confirmed.",
  "Customers are responsible for providing accurate measurements.",
  "Bespoke and personalised outfits cannot be exchanged or refunded except in cases of confirmed production defects.",
  "Ready-to-wear exchanges must be requested within the applicable exchange period. Items must be unworn and in their original condition.",
];
