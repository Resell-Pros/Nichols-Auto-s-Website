import { asianArticles } from './make-articles/asian';
import { domesticArticles } from './make-articles/domestic';
import { europeanArticles } from './make-articles/european';
import type { VehicleArticle } from './vehicle-articles/types';
import { vehicleMakes } from './vehicles';

export type { VehicleArticle };

export const vehicleArticles: VehicleArticle[] = [
  ...domesticArticles,
  ...asianArticles,
  ...europeanArticles,
];

const slugs = new Set(vehicleArticles.map(article => article.slug));
if (slugs.size !== vehicleArticles.length) throw new Error('Duplicate vehicle article slug');
for (const make of vehicleMakes) {
  if (!slugs.has(make.slug)) throw new Error(`Missing vehicle article for ${make.slug}`);
}

export const vehicleArticleFor = (slug: string) => vehicleArticles.find(article => article.slug === slug);
