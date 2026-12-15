import { serviceDetails } from '../service-details';
import brakeRepair from './brake-repair';
import type { ServiceArticle } from './types';

export type { Inline, ServiceArticle, ServiceSection } from './types';
export { plain } from './types';
export { servicePageSchemas } from './schema';

/** Full articles. Every other service detail keeps the short layout until a file is added here. */
export const serviceArticles: ServiceArticle[] = [brakeRepair];

const bySlug = new Map(serviceArticles.map(article => [article.slug, article]));

for (const article of serviceArticles) {
  if (!serviceDetails.some(detail => detail.slug === article.slug)) {
    throw new Error(`Service article "${article.slug}" has no matching service detail.`);
  }
}

export const serviceArticleFor = (slug: string) => bySlug.get(slug);
