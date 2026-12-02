/** Shape for SEO “best sites” guide pages. Add one module per product later. */

export type ListingSite = {
  name: string;
  url: string;
  whyListed: string;
  notes: string;
  /** Short “best for” line shown in the comparison table when set */
  bestFor?: string;
  pros?: string[];
  cons?: string[];
};

export type ListingFaq = {
  question: string;
  answer: string;
};

export type ListingPriceBand = {
  /** Short tier label, e.g. "Shared seat / month" */
  tier: string;
  /** Human range, e.g. "$8–$25" */
  range: string;
  note?: string;
};

export type ListingRelatedGuide = {
  slug: string;
  label: string;
};

export type ListingNamedItem = {
  title: string;
  body: string;
};

/**
 * Optional enrichment blocks. Rich guides (Semrush / Snapchat / Instagram)
 * fill these; thinner guides can omit and the template skips the section.
 */
export type ListingGuideExtras = {
  /** ISO date string YYYY-MM-DD */
  lastUpdated: string;
  whoItsFor: string[];
  buyerChecklist: string[];
  scamRedFlags: string[];
  priceSnapshot: {
    summary: string;
    bands: ListingPriceBand[];
  };
  /** Account / access type breakdown (PVA vs aged vs niche, etc.) */
  accountTypes?: ListingNamedItem[];
  /** Numbered safe-buy steps */
  safeBuySteps?: string[];
  /** Common failure modes (reclaim, 2FA, email) */
  failureModes?: ListingNamedItem[];
  /** How we pick / rank sites */
  methodology?: {
    summary: string;
    points: string[];
  };
  howChatCompares: {
    headline: string;
    body: string;
    points: string[];
  };
  faqs: ListingFaq[];
  /** When true, page emits FAQPage JSON-LD from faqs */
  faqSchema?: boolean;
  relatedGuides: ListingRelatedGuide[];
};

export type ListingGuide = {
  /** URL path without leading slash, e.g. best-sites-to-buy-semrush-accounts */
  slug: string;
  product: string;
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  disclaimer: string;
  sites: ListingSite[];
  cta: {
    headline: string;
    body: string;
    buttonLabel: string;
    href: string;
  };
} & Partial<ListingGuideExtras>;
