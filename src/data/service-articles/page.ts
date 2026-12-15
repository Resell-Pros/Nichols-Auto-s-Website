import type { Inline, ServiceArticle } from './types';

/** Shared shape for a full service page. The visit card, not the intro, carries the address, phone, and hours. */
export function servicePage(page: {
  slug: string;
  name: string;
  summary: string;
  meta: string;
  signsLead: string;
  signs: string[];
  includedLead: string;
  items: string[];
  explainTitle: string;
  explain: string[];
  steps: [string, string][];
  faqs: [string, string][];
  related: string[];
}): ServiceArticle {
  const lines = (values: string[]): Inline[][] => values.map(value => [value]);
  return {
    slug: page.slug,
    seoTitle: `${page.name} in Wheat Ridge, CO`,
    headline: `${page.name} in Wheat Ridge`,
    metaDescription: page.meta,
    imageAlt: `${page.name} at Nichols Auto Repair in Wheat Ridge, Colorado`,
    imageCaption: page.name,
    summary: page.summary,
    sections: [
      {
        heading: 'What to watch for',
        paragraphs: [[page.signsLead]],
        items: lines(page.signs),
      },
      {
        heading: 'What the visit includes',
        paragraphs: [[page.includedLead]],
        items: lines(page.items),
      },
      {
        heading: page.explainTitle,
        paragraphs: lines(page.explain),
      },
      {
        heading: 'How the appointment usually goes',
        steps: page.steps.map(([title, text]) => ({ title, text: [text] })),
      },
    ],
    faqHeading: `Questions about ${page.name.toLowerCase()}`,
    faqs: page.faqs.map(([question, answer]) => ({ question, answer: [answer] })),
    related: page.related,
  };
}
