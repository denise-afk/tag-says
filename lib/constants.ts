import { FaqItem, SizeId } from "./types";

/** Central place to change copy/pricing without touching components. */

export const SITE = {
  name: "TAG SAYS.",
  tagline: "Your tag says where you live. You say who you are.",
  eyebrow: "WHERE YOU LIVE \u2260 WHO YOU ARE",
  heroHeadline: "LET YOUR TAG SAY MORE.",
  metaTitle: "TAG SAYS. | Custom Car Magnets That Say Where You're Really From",
  metaDescription:
    "Your tag says where you live. You say who you are. Create a personalized car magnet celebrating your hometown, culture, country, or identity.",
};

/**
 * The physical car magnet sizes offered at checkout, matching the
 * TAG SAYS. Printify catalog exactly (Car Magnets, blueprint 1464,
 * District Photo provider 28). `widthIn`/`heightIn` are the real
 * product dimensions; `dpi` is fixed at 300 per the Printify print spec.
 * `printifyVariantId` is the exact variant in your Printify "TAG SAYS
 * Website" store (Car Magnets, blueprint 1464) that this size
 * fulfills through \u2014 see lib/printify.ts. Changing a size here
 * automatically updates the builder's size picker, the live preview's
 * proportions, pricing, and the print-file dimensions sent to Printify.
 */
export interface SizeOption {
  id: SizeId;
  label: string;
  widthIn: number;
  heightIn: number;
  dpi: number;
  priceCents: number;
  printifyVariantId: number;
  /**
   * Printify's full print area for this variant, in pixels. It is larger
   * than the finished magnet (the extra is bleed that gets trimmed), so
   * the artwork is centered on the trim size inside this canvas.
   */
  printAreaWidthPx: number;
  printAreaHeightPx: number;
}

export const SIZE_OPTIONS: SizeOption[] = [
  {
    id: "compact",
    label: '7.5" \u00d7 4.5"',
    widthIn: 7.5,
    heightIn: 4.5,
    dpi: 300,
    priceCents: 1900,
    printifyVariantId: 105505,
    printAreaWidthPx: 2475,
    printAreaHeightPx: 1575,
  },
  {
    id: "classic",
    label: '10" \u00d7 3"',
    widthIn: 10,
    heightIn: 3,
    dpi: 300,
    priceCents: 2000,
    printifyVariantId: 105497,
    printAreaWidthPx: 3150,
    printAreaHeightPx: 1050,
  },
];

export const DEFAULT_SIZE_ID: SizeId = "classic";

export function getSizeOption(sizeId: SizeId): SizeOption {
  return (
    SIZE_OPTIONS.find((size) => size.id === sizeId) ??
    SIZE_OPTIONS.find((size) => size.id === DEFAULT_SIZE_ID)!
  );
}

/** Placeholder currency for all sizes. Per-size pricing lives in SIZE_OPTIONS. */
export const PRICING = {
  currency: "USD",
};

export const IDENTITY_MAX_LENGTH = 24;
export const IDENTITY_WARN_LENGTH = 16;
/** Line one in Statement mode is free text too, but kept shorter since
 * it's the smaller, contextual line (mirrors how state names read). */
export const LINE_ONE_STATEMENT_MAX_LENGTH = 20;

export const EXAMPLE_TAGS: { state: string; identity: string }[] = [
  { state: "Georgia", identity: "New Yorker" },
  { state: "Georgia", identity: "Jamaican" },
  { state: "Texas", identity: "Chicago Born" },
  { state: "Florida", identity: "Haitian Made" },
];

export const STATEMENT_EXAMPLE_TAGS: { lineOne: string; lineTwo: string }[] = [
  { lineOne: "Isaiah 6:3", lineTwo: "Disciple" },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: "01",
    title: "What does your tag say?",
    body: "Choose the state on your current license plate.",
  },
  {
    number: "02",
    title: "Who are you?",
    body: "Add the city, state, culture, country, or identity that feels like home.",
  },
  {
    number: "03",
    title: "Stick it. Say it.",
    body: "We print your custom statement and ship it straight to you.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What can I put on my magnet?",
    answer:
      "Any city, state, country, culture, nationality, region, or hometown that feels like who you are \u2014 New Yorker, Jamaican, Chicago Born, Haitian Made, and everything in between.",
  },
  {
    question: "What's the difference between State Tag and Your Statement?",
    answer:
      "State Tag is the classic format: your license plate state on the small line, your identity on the bold line. Your Statement opens both lines to anything you want \u2014 a scripture reference and a calling, a motto, or any two lines that are true for you.",
  },
  {
    question: "Can I use a country instead of a state?",
    answer:
      "Yes. The identity line isn't limited to U.S. states \u2014 use a country, a city, a culture, or a nickname that fits.",
  },
  {
    question: "What if my identity doesn't fit?",
    answer:
      "Keep it short and it'll fit. Long entries automatically shrink slightly in the live preview so your tag always stays legible \u2014 you'll see exactly how it looks before you order.",
  },
  {
    question: "Can I order multiple different tags?",
    answer:
      "Yes. Every tag you create is its own item, so a Georgia/New Yorker tag and a Florida/Jamaican tag can sit side by side in your cart.",
  },
  {
    question: "Are the car magnets weather resistant?",
    answer:
      "Yes. Every tag is printed on durable, all-weather white vinyl with a matte finish and a strong magnetic back. It sticks to any metal surface, comes off cleanly with no residue, and holds up through sun, rain, and road grime. For best hold, apply to a clean, flat metal surface and remove before car washes.",
  },
  {
    question: "How long does shipping take?",
    answer:
      "Most orders arrive within about 5\u20138 business days total: 2\u20133 business days to print your custom design, plus roughly 3\u20135 business days for U.S. shipping. Shipping is always free.",
  },
  {
    question: "Can I preview my magnet before purchasing?",
    answer:
      "Always. The Create Your Tag builder shows a live, true-to-print preview as you type \u2014 nothing goes to cart until it looks right.",
  },
];

/**
 * Kit (kit.com) form that collects mailing-list sign-ups. Free plan.
 * Kit accepts a plain POST of `email_address` from any website and
 * answers with JSON: {status: "success" | "failed", errors?}.
 */
export const NEWSLETTER_FORM_URL = "https://app.kit.com/forms/10263516/subscriptions";
