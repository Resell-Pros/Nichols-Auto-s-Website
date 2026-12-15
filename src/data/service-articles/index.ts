import { serviceDetails } from '../service-details';
import brakeRepair from './brake-repair';
import fluidFlush from './fluid-flush';
import { chassisArticles } from './chassis';
import { coolingArticles } from './cooling';
import { maintenanceArticles } from './maintenance';
import { powertrainArticles } from './powertrain';
import type { ServiceArticle } from './types';

export type { Inline, ServiceArticle, ServiceSection } from './types';
export { plain } from './types';
export { servicePageSchemas } from './schema';

/** Full articles. A service detail without an entry here keeps the short layout. */
export const serviceArticles: ServiceArticle[] = [
  brakeRepair,
  fluidFlush,
  ...maintenanceArticles,
  ...chassisArticles,
  ...coolingArticles,
  ...powertrainArticles,
];

const bySlug = new Map(serviceArticles.map(article => [article.slug, article]));

for (const article of serviceArticles) {
  if (!serviceDetails.some(detail => detail.slug === article.slug)) {
    throw new Error(`Service article "${article.slug}" has no matching service detail.`);
  }
}

export const serviceArticleFor = (slug: string) => bySlug.get(slug);
