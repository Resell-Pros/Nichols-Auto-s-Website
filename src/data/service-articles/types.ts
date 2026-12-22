/** A run of text, or a text link. Spaces live inside the strings so visible copy and schema stay identical. */
export type Inline = string | { label: string; href: string };

export type ServiceSection = {
  heading: string;
  paragraphs?: Inline[][];
  /** Each item is one bullet. Use a one-string array for plain text. */
  items?: Inline[][];
  steps?: { title: string; text: Inline[] }[];
  subsections?: { heading: string; paragraphs: Inline[][] }[];
};

/**
 * Full service-page copy. Add a file next to brake-repair.ts, export the object,
 * and register it in index.ts. The page, FAQ schema, and llms.txt pick it up.
 * Leave a service out of this list and it keeps the short layout.
 */
export type ServiceArticle = {
  /** Must match a slug in serviceDetails. */
  slug: string;
  /** Browser title before the site-name suffix. */
  seoTitle: string;
  /** The only H1. */
  headline: string;
  metaDescription: string;
  imageAlt: string;
  imageCaption: string;
  /** Quotable summary shown under the H1. */
  summary: string;
  /** Optional fact list under the intro. Omit it when the visit card already covers those facts. */
  factsHeading?: string;
  facts?: { label: string; value: Inline[] }[];
  sections: ServiceSection[];
  faqHeading: string;
  faqs: { question: string; answer: Inline[] }[];
  /** Other serviceDetail slugs to link. */
  related: string[];
  /** When set, JSON-LD lists one Service per entry instead of a single page service. */
  serviceEntries?: { id: string; name: string; description: string }[];
  /** The visit card still shows the phone. Set this when the hero should not repeat it. */
  hideHeroPhone?: boolean;
  /** Hero appointment button. Defaults to “Book an appointment”. */
  heroCtaLabel?: string;
  /** Hero call button. Defaults to the shop phone number. */
  heroCallLabel?: string;
  /** serviceAreas slugs. Renders a link list after the sections. */
  areas?: string[];
  areaHeading?: string;
  /** Last call-to-action paragraph. The appointment and contact links always render. */
  closing?: string;
};

export const plain = (parts: Inline[]) => parts.map(part => typeof part === 'string' ? part : part.label).join('');
