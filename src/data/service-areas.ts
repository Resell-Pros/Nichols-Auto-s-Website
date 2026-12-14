export const serviceAreas = [
  {
    slug: 'wheat-ridge',
    name: 'Wheat Ridge',
    intro: 'Our shop has served Wheat Ridge since 1974. Find us on Kipling Street for routine maintenance, diagnostics and help with a repair.',
    body: 'We work on the cars people use to get to work, haul gear and spend time around Clear Creek Trail, Wheat Ridge Historical Park and Applewood Village. If an emissions test turned up a problem, bring the report so we can talk through diagnosis and repairs.',
    directions: 'Come to 5030 Kipling Street, on the north side of Wheat Ridge near Interstate 70. Use the directions link for the best route from your part of town.',
    services: ['oil-change', 'emissions', 'wheel-alignment', 'electrical'],
  },
  {
    slug: 'arvada',
    name: 'Arvada',
    intro: 'Nichols Auto Repair serves Arvada drivers from our Wheat Ridge shop on Kipling Street. Bring us the car you use for the weekday commute or a weekend in Olde Town.',
    body: 'Whether you spend time near Majestic View Park or the Arvada Center, regular upkeep helps keep those trips on schedule. We can check brakes and fluids, trace electrical issues and look for causes of uneven tire wear. Call about tire rotation, balancing or replacement for your vehicle.',
    directions: 'From the Kipling corridor in Arvada, follow Kipling Street south toward Wheat Ridge. Our address is 5030 Kipling Street.',
    services: ['routine-maintenance', 'electrical', 'suspension', 'wheel-alignment'],
  },
  {
    slug: 'edgewater',
    name: 'Edgewater',
    intro: 'Drivers from Edgewater can bring their cars, trucks and SUVs to our Wheat Ridge shop for everything from an oil change to a diagnostic appointment.',
    body: 'For errands around Sloan’s Lake and Edgewater Public Market, it helps to know how your brakes, tires and suspension are holding up. We also work on Jeeps. Tell us the model and what you use it for so we can help plan maintenance or troubleshoot a problem.',
    directions: 'Our shop is northwest of Edgewater at 5030 Kipling Street in Wheat Ridge. West 38th Avenue can take you toward Kipling from Sheridan Boulevard. Use the map for the best route from where you are.',
    services: ['oil-change', 'brake-repair', 'suspension', 'computer-diagnostics'],
  },
  {
    slug: 'golden',
    name: 'Golden',
    intro: 'For maintenance and repairs near Golden, make an appointment at our Wheat Ridge shop. We can help with everything from a new exhaust noise to a long-overdue service visit.',
    body: 'From drives up Lookout Mountain to trips to Clear Creek Trail or the Colorado Railroad Museum, foothills driving can reveal brake or cooling problems. Let us know if you notice a change on climbs or descents. We can also review oil service, tire rotations and electrical concerns.',
    directions: 'Head east toward Wheat Ridge. Depending on your starting point, Interstate 70 or US 6 can connect you to Kipling Street. Our shop is at 5030 Kipling Street.',
    services: ['brake-repair', 'exhaust', 'oil-change', 'electrical'],
  },
  {
    slug: 'lakewood',
    name: 'Lakewood',
    intro: 'Nichols Auto Repair welcomes Lakewood drivers at our Wheat Ridge shop. Call about brake concerns, a loud muffler or routine maintenance.',
    body: 'Whether you drive around Belmar, visit the Lakewood Cultural Center or head to Bear Creek Lake Park on the weekend, tell us what you’ve noticed on the road. We can check exhaust noise, braking performance and electrical faults, and review what is due on your maintenance schedule.',
    directions: 'If you’re near Kipling Street in Lakewood, follow it north into Wheat Ridge. We’re at 5030 Kipling Street, near Interstate 70.',
    services: ['muffler-repair', 'brake-repair', 'routine-maintenance', 'electrical'],
  },
];

export const serviceAreaPath = (slug: string) => `/service-areas/${slug}/`;
