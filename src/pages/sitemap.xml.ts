import {guideLinks, hub} from '../data/repair-guides';
import type { APIRoute } from 'astro';
import {services,guides} from '../data/site';
import {serviceDetails, serviceDetailPath} from '../data/service-details';
import {serviceAreas, serviceAreaPath} from '../data/service-areas';
import {shopPages, shopPagePath} from '../data/shop-pages';
import {vehicleGroups, vehicleMakes, vehiclesPath, vehicleGroupPath, vehicleMakePath} from '../data/vehicles';
export const GET: APIRoute = () => {
 const routes=['/','/about/','/services/','/classic-cars/','/repair-stories/','/reviews/','/contact/','/appointments/','/privacy/','/site-map/',...serviceDetails.map(service=>serviceDetailPath(service.slug)),...serviceAreas.map(area=>serviceAreaPath(area.slug)),...shopPages.map(page=>shopPagePath(page.slug)),...services.map(s=>`/services/${s.slug}/`),...guides.map(g=>`/guides/${g.slug}/`),vehiclesPath,...vehicleGroups.map(group=>vehicleGroupPath(group.slug)),...vehicleMakes.map(vehicleMakePath),hub,...guideLinks.map(link=>link.href)];
 return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>https://nicholsautorepair.net${r}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
};
