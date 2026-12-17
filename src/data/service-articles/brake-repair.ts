import { loadShopSchedule } from '../hours';
import { shop } from '../site';
import type { ServiceArticle } from './types';

const hours = (await loadShopSchedule()).prose;

/**
 * Original Brake Repair copy for /services/brake-repair/.
 * Hours in the FAQ come from the Resell Pros appointment feed. The phone number is the site number.
 * Do not paste sentences from the retired vendor page.
 */
const brakeRepair: ServiceArticle = {
  slug: 'brake-repair',
  seoTitle: 'Brake repair in Wheat Ridge, CO',
  headline: 'Brake repair in Wheat Ridge',
  metaDescription: 'Brake repair at Nichols Auto Repair, 5030 Kipling Street, Wheat Ridge, CO. Inspections, pads, rotors, fluid, and ABS checks. Call 303-421-1414.',
  imageAlt: 'Close-up of a ventilated brake rotor and caliper on a vehicle in a repair shop',
  imageCaption: 'Brake rotor and caliper',
  summary: "Nichols Auto Repair inspects and repairs brake systems for drivers in Wheat Ridge, Arvada, Edgewater, Golden, Lakewood, and Denver's west metro.",
  sections: [
    {
      heading: 'Signs the brakes need attention',
      paragraphs: [
        ['A new noise, a different pedal, or a longer stop is enough reason to have the system inspected. Telling us what you noticed helps us set up the visit. The inspection, not the description, is what names the part.'],
        ['If the pedal sinks toward the floor or the car becomes hard to stop, pull over where you can do it safely and arrange a tow. Call ', { label: shop.phone, href: shop.phoneHref }, ' if you are unsure whether to drive in.'],
      ],
      items: [
        ['A squeal, chirp, or grind while the car is slowing down'],
        ['The vehicle pulls to one side as you brake'],
        ['The pedal feels soft, sits lower than usual, or sinks while you hold it'],
        ['A pulse in the brake pedal or the steering wheel during a stop'],
        ['A brake, ABS, or traction-control warning stays on after startup'],
        ['The parking brake will not hold on a hill, or it will not release'],
        ['Stops take a longer distance than they used to'],
      ],
    },
    {
      heading: 'What a brake visit includes',
      paragraphs: [
        ['We look at the parts that create friction and the parts that apply them. You leave with a plain account of what is worn, what still has life in it, and what we recommend before you put many more miles on the car.'],
        ['The quote comes after that inspection. Parts differ by vehicle, so we do not price the job from a noise alone. Financing is available through Snap Finance. ', { label: 'Apply for financing', href: shop.financingHref }, '. This page does not list rates or promise approval.'],
      ],
      items: [
        ['Pad or shoe thickness, and whether the wear is even'],
        ['Rotor or drum condition, including heat marks and remaining thickness'],
        ['Calipers, slides, wheel cylinders, and the hardware around them'],
        ['Hoses, lines, and any sign of a fluid leak'],
        ['Fluid level, and whether a ', { label: 'brake fluid service', href: '/services/brake-fluid/' }, ' is due'],
        ['Warning lamps, including ', { label: 'ABS wheel sensor', href: '/services/abs-wheel-sensor/' }, ' testing when the light points that way'],
        ['Parking-brake hold and release'],
      ],
    },
    {
      heading: 'How a brake appointment usually goes',
      steps: [
        { title: 'You tell us what changed', text: ['When the noise or the pedal change started, whether it is worse on the first stops of the day, and whether it shows up after a long downhill grade.'] },
        { title: 'We inspect and measure', text: ['The complaint decides where we start. Wear is measured. Parts are not chosen from the sound alone.'] },
        { title: 'We explain the options', text: ['You hear what should be done now and what can wait. Nothing is replaced until you approve the work.'] },
        { title: 'We recheck the repair', text: ['After approved work, we confirm the system and tell you what to notice on the drive home.'] },
      ],
    },
    {
      heading: 'Who drives in for brake repair',
      paragraphs: [
        ['The same inspection covers a car from ', { label: 'Wheat Ridge', href: '/service-areas/wheat-ridge/' }, ' and one that came south from ', { label: 'Arvada', href: '/service-areas/arvada/' }, ' or north from ', { label: 'Lakewood', href: '/service-areas/lakewood/' }, '. ', { label: 'Golden', href: '/service-areas/golden/' }, ' and ', { label: 'Edgewater', href: '/service-areas/edgewater/' }, ' drivers use this shop for a soft pedal, a pull, or a grind. Asking for a time is a request. We confirm the visit with you.'],
      ],
    },
    {
      heading: 'Disc brakes, drums, fluid, and ABS',
      paragraphs: [
        ['Cars and light trucks do not all stop the same way. Many use a disc at every wheel. Others use discs in front and drums in back, plus a parking brake and anti-lock control. We inspect the combination fitted to your vehicle.'],
      ],
      subsections: [
        {
          heading: 'Disc brakes',
          paragraphs: [
            ['Pads squeeze a rotor to slow that wheel. A rotor worn unevenly can send a pulse up through the pedal. We measure thickness and look at the friction surface before recommending replacement. Machining is not always possible. It depends on the damage and on how much metal the rotor is supposed to keep.'],
          ],
        },
        {
          heading: 'Drum brakes',
          paragraphs: [
            ['Some vehicles still stop the rear wheels with a drum. The shoes, return springs, and wheel cylinder sit inside it, and they can be worn or leaking even when the front pads look fine. We check both axles, not only the end that is making noise.'],
          ],
        },
        {
          heading: 'Brake fluid and hydraulics',
          paragraphs: [
            ['Fluid moves pedal force out to the wheels. It absorbs moisture over time, which can lower its boiling point and can lead to corrosion in lines and calipers. A soft or sinking pedal can mean a leak, air in the lines, or a master cylinder that is no longer holding pressure. When the fluid itself should be exchanged, that work is described on the ', { label: 'brake fluid service', href: '/services/brake-fluid/' }, ' page and can be planned during the same visit. A flush and a look along the lines are part of that conversation, not a separate sales pitch.'],
          ],
        },
        {
          heading: 'Anti-lock brakes',
          paragraphs: [
            ['Anti-lock control reads how fast each wheel turns. If a wheel is about to lock, the system can ease pressure there so you can still steer while braking hard. An ABS or traction lamp is a different finding from thin pads. The cause may be a wheel-speed sensor, its wiring, the tone ring or hub, or the controller. We test before a part is replaced. That path is written up under ', { label: 'ABS wheel sensor replacement', href: '/services/abs-wheel-sensor/' }, '.'],
          ],
        },
        {
          heading: 'Parking brake',
          paragraphs: [
            ['Some parking brakes are still a cable. Others are an electric actuator. Either one holds the rear brakes when the vehicle is parked, and either one can be adjusted or repaired when it will not hold a grade or will not release. Mention which behavior you get. That check is part of the visit.'],
          ],
        },
      ],
    },
    {
      heading: 'Brake repair for Wheat Ridge and nearby towns',
      paragraphs: [
        ['The work is done at the shop, ', { label: `${shop.street}, ${shop.city}`, href: shop.maps }, '. Nichols Auto Repair has been on Kipling Street since 1974. From Interstate 70, follow Kipling to the north side of Wheat Ridge.'],
        ['Grades around Golden and stop-and-go traffic on Denver\'s west side put heat into the brakes in different ways. Say which kind of driving you do, especially if the concern shows up after a descent.'],
        ['Drivers come to us from ', { label: 'Wheat Ridge', href: '/service-areas/wheat-ridge/' }, ', ', { label: 'Arvada', href: '/service-areas/arvada/' }, ', ', { label: 'Edgewater', href: '/service-areas/edgewater/' }, ', ', { label: 'Golden', href: '/service-areas/golden/' }, ', and ', { label: 'Lakewood', href: '/service-areas/lakewood/' }, '. A pull under braking is not always a friction part. If the wheel sits off center or the tires are wearing unevenly, ask about a ', { label: 'wheel alignment', href: '/services/wheel-alignment/' }, '. Worn ', { label: 'shocks and struts', href: '/services/shocks-struts/' }, ' can change how the car tracks as well.'],
        ['Domestic, Asian, and European passenger vehicles are welcome. For an uncommon model, call with the year, make, and model so we can confirm before you come in. Start with the ', { label: 'vehicles we service', href: '/vehicles/' }, ' list, or ', { label: 'contact the shop', href: '/contact/' }, ' with what the car is doing.'],
      ],
    },
  ],
  faqHeading: 'Questions about brake repair in Wheat Ridge',
  faqs: [
    {
      question: 'Where do I go for brake repair in Wheat Ridge?',
      answer: ['Nichols Auto Repair inspects and repairs brakes at 5030 Kipling Street, Wheat Ridge, CO 80033. The shop has served Wheat Ridge since 1974. Call ', { label: shop.phone, href: shop.phoneHref }, ' or request a time on the ', { label: 'appointments page', href: '/appointments/' }, '.'],
    },
    {
      question: 'Are walk-ins welcome for brake repair?',
      answer: ['Yes. Walk-ins are welcome during open hours. Booking ahead makes it easier to plan for your vehicle. For a same-day opening, call ', { label: shop.phone, href: shop.phoneHref }, '.'],
    },
    {
      question: 'What are the shop hours?',
      answer: [`${hours} Call `, { label: shop.phone, href: shop.phoneHref }, ' or use the ', { label: 'contact page', href: '/contact/' }, ' if you want to confirm before you drive over.'],
    },
    {
      question: 'Which brake symptoms should I not ignore?',
      answer: ['A grind or squeal while stopping, a pull to one side, a soft or sinking pedal, a pulse in the pedal, or a brake or ABS warning that stays on. If the car is hard to stop, do not keep driving. Pull over safely and arrange a tow.'],
    },
    {
      question: 'How often should brakes be inspected?',
      answer: ['A practical rhythm is about once a year or around every 12,000 miles, then sooner if you tow, drive mountain grades, or sit in stop-and-go traffic. The owner\'s manual can call for a different interval. Come in when the pedal, the noise, or a warning changes, even if that mileage has not arrived.'],
    },
    {
      question: 'Do you replace pads, rotors, and brake fluid?',
      answer: ['The inspection covers pads or shoes, rotors or drums, and the hydraulic parts that apply them. We recommend replacement when a part is worn or damaged. Fluid exchange, when it is due, is handled as ', { label: 'brake fluid service', href: '/services/brake-fluid/' }, ' and can be discussed at the same visit.'],
    },
    {
      question: 'Is an ABS light the same problem as worn brake pads?',
      answer: ['Not by itself. Thin pads can turn on a brake warning. An ABS or traction light more often traces to a wheel-speed sensor, wiring, the hub, or the anti-lock controller. We test before replacing a part. Related detail is on the ', { label: 'ABS wheel sensor replacement', href: '/services/abs-wheel-sensor/' }, ' page.'],
    },
    {
      question: 'Can I come from Arvada, Lakewood, or Golden?',
      answer: ['Yes. The shop is in Wheat Ridge and works with drivers from Arvada, Lakewood, Golden, Edgewater, and other nearby towns. Route notes for each are on the ', { label: 'Arvada', href: '/service-areas/arvada/' }, ', ', { label: 'Lakewood', href: '/service-areas/lakewood/' }, ', ', { label: 'Golden', href: '/service-areas/golden/' }, ', and ', { label: 'Edgewater', href: '/service-areas/edgewater/' }, ' pages.'],
    },
    {
      question: 'How much does brake repair cost, and is financing available?',
      answer: ['The price depends on which parts are worn and what the vehicle specifies. We quote after the inspection. Financing is available through Snap Finance. Apply from the header link. This page does not list rates or promise approval.'],
    },
  ],
  related: ['brake-fluid', 'abs-wheel-sensor', 'wheel-alignment', 'shocks-struts'],
  areaHeading: 'Towns we serve from this shop',
  areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
  closing: `Walk-ins are welcome. ${hours} Describe the noise, the pedal, or the warning light when you call or book. Financing is available through Snap Finance. This page does not list rates or promise approval.`,
};

export default brakeRepair;
