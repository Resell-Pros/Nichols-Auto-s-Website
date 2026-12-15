import { serviceAreas } from '../service-areas';
import { shop } from '../site';
import { serviceDetailPath } from '../service-details';
import { plain, type ServiceArticle } from './types';

const origin = shop.url;

export type ArticlePage = {
  slug: string;
  title: string;
  menuGroup: string;
  category: string;
};

const city = (name: string) => ({ '@type': 'City', name });

export function articleCities(article: ServiceArticle) {
  const slugs = article.areas ?? serviceAreas.map(area => area.slug);
  return slugs.map(slug => {
    const area = serviceAreas.find(item => item.slug === slug);
    if (!area) throw new Error(`Unknown service area "${slug}" on ${article.slug}`);
    return area.name;
  });
}

/** Service, FAQ, and breadcrumb schema for one full service article. The shop node is on every page via Base. */
export function servicePageSchemas(article: ServiceArticle, page: ArticlePage) {
  if (article.slug !== page.slug) throw new Error(`Article slug ${article.slug} does not match ${page.slug}`);
  const url = new URL(serviceDetailPath(page.slug), origin).href;
  const cities = articleCities(article);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services/' },
    { name: page.menuGroup, path: serviceDetailPath(page.category) },
    { name: page.title, path: serviceDetailPath(page.slug) },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: page.title,
        serviceType: page.title,
        description: article.metaDescription,
        url,
        image: new URL(`/images/services/${page.slug}.webp`, origin).href,
        provider: { '@id': `${origin}/#shop` },
        areaServed: cities.map(city),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        url,
        mainEntity: article.faqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: plain(faq.answer) },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: crumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: new URL(crumb.path, origin).href,
        })),
      },
    ],
  };
}
