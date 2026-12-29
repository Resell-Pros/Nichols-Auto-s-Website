import type { APIRoute } from 'astro';
import { serviceArticles } from '../data/service-articles';
import { serviceAreas, serviceAreaPath } from '../data/service-areas';
import { serviceDetailPath, serviceDetails, serviceMenuGroups } from '../data/service-details';
import { loadShopSchedule } from '../data/hours';
import { guides, services, shop } from '../data/site';
import { vehicleArticles } from '../data/vehicle-articles';
import { vehicleGroupPath, vehicleGroups, vehicleMakePath, vehicleMakes, vehiclesPath } from '../data/vehicles';

const abs = (path: string) => new URL(path, shop.url).href;

export const GET: APIRoute = async () => {
  const hours = (await loadShopSchedule()).prose;
  const detailed = new Set(serviceArticles.map(article => article.slug));
  const lines = [
    `# ${shop.name}`,
    '',
    `> Independent, family-owned auto repair shop at ${shop.street}, ${shop.city}. Serving Wheat Ridge since 1974. Phone ${shop.phone}. ${hours}`,
    '',
    'Nichols Auto Repair is an independent, family-owned auto repair shop in Wheat Ridge, open since 1974. Technicians are ASE certified. The shop does diagnostics, maintenance, and repairs on domestic, Asian, and European passenger cars and light trucks. Walk-ins are welcome. The shop offers a 3-year/36,000-mile warranty on most repairs. Financing is available through Snap Finance, which describes the program as “No credit needed.” The site does not list rates or promise approval. This file lists pages a person or an assistant can cite.',
    '',
    `- Phone: ${shop.phone}`,
    '- ASE certified technicians',
    '- Warranty: 3-year/36,000-mile warranty on most repairs',
    '- Work: diagnostics, maintenance, and repairs',
    `- Email: ${shop.email}`,
    `- Address: ${shop.street}, ${shop.city}`,
    `- Hours: ${hours}`,
    `- Map: ${shop.maps}`,
    `- Appointments: ${abs('/appointments/')}`,
    `- Financing: ${shop.financingHref} (Snap Finance)`,
    `- Contact: ${abs('/contact/')}`,
    '',
    '## Services',
    '',
  ];

  for (const group of serviceMenuGroups) {
    const pages = serviceDetails.filter(service => service.menuGroup === group);
    if (!pages.length) continue;
    lines.push(`### ${group}`, '');
    for (const service of pages) {
      const article = serviceArticles.find(item => item.slug === service.slug);
      const blurb = article ? article.summary : service.intro;
      lines.push(`- [${service.title}](${abs(serviceDetailPath(service.slug))}): ${blurb}`);
    }
    lines.push('');
  }

  lines.push('## Service areas', '');
  for (const area of serviceAreas) {
    lines.push(`- [${area.name}](${abs(serviceAreaPath(area.slug))}): ${area.intro}`);
  }

  lines.push('', '## Vehicles we service', '');
  lines.push(`- [All makes](${abs(vehiclesPath)})`);
  for (const group of vehicleGroups) {
    lines.push(`- [${group.name}](${abs(vehicleGroupPath(group.slug))})`);
    for (const make of vehicleMakes.filter(item => item.group === group.slug)) {
      const article = vehicleArticles.find(item => item.slug === make.slug);
      lines.push(`- [${make.name} repair](${abs(vehicleMakePath(make))}): ${article?.summary ?? make.intro}`);
    }
  }

  lines.push('', '## Shop', '');
  lines.push(`- [Home](${abs('/')})`);
  lines.push(`- [All services](${abs('/services/')})`);
  for (const service of services) {
    lines.push(`- [${service.title}](${abs(`/services/${service.slug}/`)}): ${service.short}`);
  }
  lines.push(`- [Classic car repair](${abs('/classic-cars/')}): Thoughtful mechanical service for classic vehicles in Wheat Ridge, including carburetor adjustments and repair planning. The shop discusses the car, the symptoms, parts availability, and whether the work fits its current scope.`);
  lines.push(`- [Repair stories](${abs('/repair-stories/')}): Recent cars worked on at the Wheat Ridge shop, with the year, make, model, and the repairs performed. Customer names, phone numbers, emails, addresses, VINs, and license plates are not published.`);
  for (const guide of guides) {
    lines.push(`- [${guide.title}](${abs(`/guides/${guide.slug}/`)}): ${guide.description}`);
  }
  lines.push(`- [About](${abs('/about/')})`);
  lines.push(`- [Meet the team](${abs('/shop/team/')})`);
  lines.push(`- [Careers](${abs('/shop/careers/')})`);
  lines.push(`- [Privacy](${abs('/privacy/')})`);
  lines.push(`- [Reviews](${abs('/reviews/')})`);
  lines.push(`- [FAQs](${abs('/shop/faq/')})`);
  lines.push(`- [Coupons, discounts, and service specials](${abs('/shop/specials/')}): $299 brake package per axle, front or rear (Brakes299), including brake pads, new hardware, installation labor and a visual vehicle health check. Rotors and additional repairs cost extra. Other offers include 10% off a qualifying repair over $300 (code 10%off, maximum discount $100), a free visual health check with any service (Health123), buy 2 get 1 free on eligible fluid services (Fluids123; see ${abs('/services/fluid-flush/')}), and 15% off a qualifying brake package (Brakes123). Mention the code at check-in. No cash value. Offers cannot be combined. Ask the shop whether a discount is still current.`);
  lines.push(`- [Site map](${abs('/site-map/')})`);
  lines.push('');
  lines.push(`${detailed.size} service ${detailed.size === 1 ? 'page has' : 'pages have'} a full article. The rest are shorter summaries until they are expanded.`);
  lines.push('');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
