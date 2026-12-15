import { loadShopSchedule } from './hours';
import { shop } from './site';

const hours = (await loadShopSchedule()).prose;

export const shopPages = [
  {
    slug: 'faq',
    title: 'Frequently asked questions',
    intro: 'Planning a visit or wondering what to bring? Here are answers to common questions about our Wheat Ridge shop.',
    sections: [
      {
        title: 'Where is the shop and when are you open?',
        body: `We’re at ${shop.street}, ${shop.city}. ${hours}`,
      },
      {
        title: 'Can I book online or call?',
        body: 'Use the online calendar to choose a service, visit preference and available time. For same-day availability or if you’re unsure what to book, call the shop.',
        link: { href: '/appointments/', label: 'See available appointments' },
      },
      {
        title: 'Can I wait while you work on my vehicle?',
        body: 'You can select a wait or drop-off preference when you book. If you need help getting the vehicle to or from the shop, contact us in advance to ask what we can arrange.',
      },
      {
        title: 'What should I bring?',
        body: 'Your vehicle’s year, make, model and mileage help us get started. If you have service records, an emissions report or photos of a warning message, bring those along. Let us know when the issue happens and what you hear, see or feel.',
      },
      {
        title: 'Do you work on my make?',
        body: 'We service domestic, Asian and European makes. If you have a classic, a specialty model or a particular repair in mind, call so we can confirm what we can help with.',
        link: { href: '/vehicles/', label: 'Browse vehicle makes' },
      },
    ],
  },
  {
    slug: 'team',
    title: 'Meet the team',
    seoTitle: 'Meet the team in Wheat Ridge, CO',
    meta: 'James and Melissa Block own Nichols Auto Repair in Wheat Ridge. Harvey Nichols opened the shop in 1974. ASE-certified technicians. Most repairs include a 3-year, 36,000-mile warranty.',
    imageAlt: 'James and Melissa Block, owners of Nichols Auto Repair, in the Wheat Ridge shop',
    imagePosition: 'center 18%',
    caption: 'James and Melissa Block',
    visitCard: true,
    intro: 'James and Melissa Block own Nichols Auto Repair in Wheat Ridge. Harvey Nichols opened the shop in 1974.',
    sections: [
      {
        title: 'James and Melissa Block',
        body: 'Today, James and Melissa Block own the business and carry on the neighborhood-shop approach that Harvey started. Time away from the shop often means tae kwon do, movie nights, mini golf, or a trip to the bowling alley.',
      },
      {
        title: 'What to expect at the shop',
        body: 'Tell us what brought you in and what you need from the vehicle. We explain the work and talk through your options before anything is replaced. Our technicians are ASE certified, and the visit can be diagnostics, maintenance, or a repair. Most repairs include a 3-year / 36,000-mile warranty. Financing is available through Snap Finance. Snap describes the program as “No credit needed.” We do not list rates or promise approval. If you plan to wait, there is seating, coffee, and Wi-Fi. Walk-ins are welcome, and you can also book a time. Ask ahead if you need pickup or drop-off.',
        link: { href: '/about/', label: 'Read about the shop' },
        links: [{ href: shop.financingHref, label: 'Apply for financing', external: true }],
      },
    ],
  },
  {
    slug: 'careers',
    title: 'Careers at Nichols Auto Repair',
    intro: 'Interested in working at our independent Wheat Ridge repair shop? Get in touch to ask about opportunities.',
    sections: [
      {
        title: 'Introduce yourself',
        body: 'Tell us what kind of work you’re interested in and a little about your automotive or customer service experience. Call or contact us to ask about current openings and where to send a résumé.',
      },
    ],
  },
  {
    slug: 'specials',
    title: 'Coupons & Discounts',
    intro: 'Ask Nichols Auto Repair about current offers before you schedule your service.',
    sections: [
      {
        title: 'Check before your visit',
        body: 'Give us a call to confirm which offers are available and which services or vehicles qualify. If you already have a coupon, mention it when you book so we can check the terms.',
      },
    ],
  },
];

export const shopPagePath = (slug: string) => `/shop/${slug}/`;
