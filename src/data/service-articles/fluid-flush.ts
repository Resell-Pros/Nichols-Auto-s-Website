import { shop } from '../site';
import type { ServiceArticle } from './types';

const fine = 'Mention code at check-in. No cash value. Cannot be combined with any other offer.';

const fluidFlush: ServiceArticle = {
  slug: 'fluid-flush',
  seoTitle: 'Fluid Flush Services in Wheat Ridge, CO | Coolant, Brake & Transmission Flush',
  headline: 'Fluid flush services in Wheat Ridge',
  metaDescription: 'Coolant, brake, power steering, differential, transfer case, and transmission fluid flushes in Wheat Ridge. We follow your vehicle’s schedule. Buy 2, get 1 free on eligible fluid services, code Fluids123.',
  imageAlt: 'A technician holding the cap of a cloudy power-steering fluid reservoir in an engine bay',
  imageCaption: 'Checking fluid color and level',
  summary: 'Nichols Auto Repair in Wheat Ridge exchanges coolant, brake fluid, power-steering fluid, differential fluid, transfer-case fluid, and transmission fluid when your vehicle’s schedule or the fluid’s condition says it is due. Eligible fluid services qualify for Buy 2, Get 1 Free, code Fluids123.',
  hideHeroPhone: true,
  serviceEntries: [
    { id: 'coolant', name: 'Coolant flush', description: 'A coolant flush replaces engine coolant that has lost its additives so the engine can shed heat. Many manufacturers publish a time or mileage in the owner’s manual. Nichols follows that schedule.' },
    { id: 'power-steering', name: 'Power steering flush', description: 'A power-steering flush exchanges hydraulic fluid that has darkened or picked up debris. Electric power-steering systems have no fluid to flush. Nichols identifies the system first.' },
    { id: 'brake', name: 'Brake flush', description: 'A brake flush exchanges brake fluid that has absorbed moisture, which lowers its boiling point and can corrode parts inside the hydraulic system.' },
    { id: 'differential', name: 'Differential flush', description: 'A differential fluid service replaces gear oil that lubricates the ring and pinion and the bearings. Towing and mountain grades work that oil harder.' },
    { id: 'transfer-case', name: 'Transfer case flush', description: 'A transfer-case fluid service replaces the lubricant in a four-wheel-drive transfer case. Not every vehicle has one. Nichols checks the manual before any service.' },
    { id: 'transmission', name: 'Transmission flush', description: 'A transmission fluid service replaces fluid that cools and lubricates the gears and clutches. Nichols inspects the fluid and follows the manufacturer’s guidance, including on a high-mileage unit.' },
  ],
  sections: [
    {
      heading: 'Why fluid maintenance matters',
      paragraphs: [
        ['Fluid is what carries heat, pressure, or lubrication through a system that you cannot see from the driver’s seat. When the additives are used up, or moisture and grit get in, the parts that fluid was protecting start to wear. Catching that on a scheduled visit is usually a smaller job than a pump, a caliper, or a transmission.'],
        ['Wheat Ridge driving asks more of those fluids than a flat commute. Altitude lowers the temperature at which coolant can boil. Mountain grades and towing heat the transmission, the differential, and the brakes. Winter cold thickens oil and gear lube. Summer heat finishes off coolant that has already lost its additives.'],
        ['Eligible fluid services are covered by the shop coupon Buy 2, Get 1 Free, code Fluids123. ', fine, ' The offer is listed on the ', { label: 'coupons and discounts page', href: '/shop/specials/' }, '.'],
      ],
    },
    {
      heading: 'How we check your fluids',
      paragraphs: [
        ['We start with the vehicle in front of us, not a generic mileage chart. The owner’s manual says which fluids it uses and when they are due. Some cars have no power-steering fluid. Some have no transfer case. A hybrid or an electric vehicle can have a different cooling loop than a gasoline car.'],
        ['On the ones that do have a reservoir, a fill plug, or a dipstick, we look at the level, the color, and the smell, and we look for leaks at the lines, the cooler, and the seals. Bring service records if you have them. If a fluid was exchanged recently, we will not sell that job again.'],
      ],
    },
    {
      heading: 'Coolant flush',
      paragraphs: [
        ['Coolant moves heat from the engine to the radiator, and the additives in it slow corrosion inside the passages, the water pump, and the heater core. Heat and time use those additives up. Old coolant can turn acidic and leave scale, so the engine runs hotter than it should.'],
        ['Warning signs include a temperature gauge that climbs on a grade, a sweet smell, a puddle that is green, orange, or pink, or a low reservoir with no obvious drip. Skipped long enough, that can mean overheating, a warped sealing surface, or a water pump that fails early.'],
        ['At the shop we identify the coolant the vehicle specifies, inspect the hoses and the radiator, and exchange the old coolant for the correct mix. We bleed air out of the system so a pocket of air does not create a hot spot. More of the cooling system is on the ', { label: 'cooling system repair', href: '/services/cooling-system/' }, ' page.'],
        ['Many manufacturers recommend a coolant exchange around five years, or somewhere between 100,000 and 150,000 miles, for long-life coolant. Older conventional coolant was often listed closer to two years. Check your owner’s manual. We will go by your vehicle’s schedule, and we will test the coolant if that schedule is unclear.'],
      ],
    },
    {
      heading: 'Power steering flush',
      paragraphs: [
        ['On a hydraulic system, power-steering fluid is the pressure that helps you turn the wheels. Heat and tiny metal particles darken it. Low or dirty fluid makes the pump whine and the wheel feel heavy, and it wears the pump, the rack, or the gear.'],
        ['A whine as you turn, stiff steering, or a wet spot under the front of the car are reasons to look. A fully electric system has a motor instead of a pump, and it has no fluid to flush. We identify which system you have before we talk about fluid.'],
        ['When a hydraulic system is due, we exchange the old fluid for the type the manufacturer specifies and check the hoses, the belt, and the seals. Steering repairs beyond the fluid are on the ', { label: 'power steering fluid', href: '/services/power-steering-fluid/' }, ' and ', { label: 'steering repair', href: '/services/steering/' }, ' pages.'],
        ['Many manuals say to inspect the fluid and replace it when it is dark or the steering complains, rather than on one mileage for every car. Check your owner’s manual. We will go by your vehicle’s schedule.'],
      ],
    },
    {
      heading: 'Brake flush',
      paragraphs: [
        ['Brake fluid is the hydraulic link from the pedal to the calipers and wheel cylinders. It is hygroscopic: it absorbs moisture from the air through hoses and the reservoir vent. Water in the fluid lowers the boiling point, so a hard stop on a long grade can make the pedal go soft. Moisture also corrodes the cylinders, the ABS valves, and the lines from the inside.'],
        ['A spongy pedal, a pedal that sinks slowly, or fluid that has turned dark are signs to inspect the hydraulics, not only the pads. If stopping power changes suddenly, pull over safely and call.'],
        ['A brake fluid service here means we check the condition, use the fluid specified for the vehicle, and bleed the system so the old fluid leaves the lines. Pads, rotors, and the rest of the brake job are on the ', { label: 'brake repair', href: '/services/brake-repair/' }, ' and ', { label: 'brake fluid', href: '/services/brake-fluid/' }, ' pages.'],
        ['Many manufacturers recommend a brake-fluid exchange about every two years, because of the moisture, and some manuals give a mileage instead. Check your owner’s manual. We will go by your vehicle’s schedule.'],
      ],
    },
    {
      heading: 'Differential flush',
      paragraphs: [
        ['Gear oil in the differential lubricates the ring and pinion and the bearings that carry the axle. Those gears slide under high pressure. The oil shears, picks up metal, and, if a seal weeps, can take on water. A limited-slip unit also depends on the additive pack in that oil. Without it, the clutches chatter.'],
        ['A howl or a whine that changes with speed, a clunk on takeoff, or a wet spot at the pinion seal are reasons to inspect the axle. Skipped, the bearings and the gear faces wear, and that is a larger repair than a fluid service.'],
        ['We confirm which axle the vehicle has, including a front differential on a four-wheel-drive, drain the old oil, and refill with the weight and the limited-slip additive the manual calls for. Drivetrain concerns that are not a fluid service start on the ', { label: 'transmission and drivetrain', href: '/services/transmission/' }, ' page. The makes we see are listed under ', { label: 'vehicles we service', href: '/vehicles/' }, '.'],
        ['Many manufacturers recommend a shorter interval when you tow or drive mountain grades, often in the 30,000- to 60,000-mile range, and a longer one for ordinary driving. Check your owner’s manual. We will go by your vehicle’s schedule.'],
      ],
    },
    {
      heading: 'Transfer case flush',
      paragraphs: [
        ['A transfer case sends power to the front axle on a four-wheel-drive or all-wheel-drive vehicle. The chain or the gears inside run in a specific fluid. Some cases use automatic-transmission fluid. Some use a gear oil. Heat, water from creek crossings or deep snow, and long stretches in four-wheel drive break that fluid down.'],
        ['Binding in a turn, a growl from under the middle of the vehicle, or a leak at the case are signs to inspect it. A dry case wears the chain and the bearings. Not every car has a transfer case, and we will not quote one onto a vehicle that does not have it.'],
        ['We read the fill specification, inspect the level and the fluid, and exchange it with the fluid named for that case. Related drivetrain work is on the ', { label: 'transmission and drivetrain', href: '/services/transmission/' }, ' page.'],
        ['Many four-wheel-drive manuals list the transfer case with the differential service, and they shorten the interval if you tow or use low range. Check your owner’s manual. We will go by your vehicle’s schedule.'],
      ],
    },
    {
      heading: 'Transmission flush',
      paragraphs: [
        ['Transmission fluid lubricates the gears and the clutches, and it carries heat to the cooler. Heat from grades, towing, and stop-and-go traffic shears the fluid and darkens it. Low fluid or fluid that smells burnt is a common path to slipping, harsh shifts, and delayed engagement.'],
        ['A drain-and-fill replaces the fluid that comes out of the pan, which is often only part of what is in the torque converter and the cooler. A flush exchanges more of that fluid. They are not the same job. We use the procedure the manufacturer publishes for your transmission.'],
        ['On a high-mileage unit that has never had the fluid touched, we do not assume a machine flush is the right move. Clutch material can be suspended in very dark fluid, and a forceful exchange can move debris into a passage. We inspect the color and the smell, read the manual, and we will often recommend a drain-and-fill instead. We say which approach fits before any work starts. Transmission repairs beyond the fluid are on the ', { label: 'transmission repair', href: '/services/transmission-repair/' }, ' page.'],
        ['Intervals vary more here than on the other fluids. Some manuals call the fill “lifetime,” which does not mean the fluid never degrades. Severe-service schedules, including towing and mountain driving, often list a change much sooner than the normal schedule. Check your owner’s manual. We will go by your vehicle’s schedule.'],
      ],
    },
    {
      heading: 'Warranty and financing',
      paragraphs: [
        ['Most repairs include a 3-year / 36,000-mile warranty. We will tell you when a job sits outside that warranty.'],
        ['Financing is available through Snap Finance. Snap describes the program as “No credit needed.” We do not list rates or promise approval. ', { label: 'Apply for financing', href: shop.financingHref }, '.'],
      ],
    },
  ],
  faqHeading: 'Questions about fluid flushes',
  faqs: [
    {
      question: 'Is a flush the same as a drain-and-fill?',
      answer: ['No. A drain-and-fill replaces the fluid that drains from the pan or the reservoir, which is often only part of the total. A flush exchanges more of the fluid in the lines, the cooler, or the brake circuit. We use the method the manufacturer specifies for that vehicle.'],
    },
    {
      question: 'How do I know which fluids are due?',
      answer: ['Start with the owner’s manual and any service records. We check which systems the vehicle actually has, then compare the schedule with how you drive. Towing, short trips, and mountain grades are the uses that usually move a fluid earlier.'],
    },
    {
      question: 'Can a flush hurt a high-mileage transmission?',
      answer: ['It can, if the fluid has been neglected and a forceful machine flush stirs up debris. We inspect the fluid and follow the manufacturer’s guidance. On a dark, burnt fill we often use a drain-and-fill instead, and we explain that before we start.'],
    },
    {
      question: 'Do you flush power steering on every car?',
      answer: ['No. Hydraulic systems have fluid. Electric power steering does not. We identify the system before we recommend a fluid service.'],
    },
    {
      question: 'How does the fluid coupon work?',
      answer: ['Buy 2, Get 1 Free applies to eligible fluid services. The code is Fluids123. Mention it at check-in. It has no cash value and cannot be combined with another offer. The ', { label: 'coupons and discounts', href: '/shop/specials/' }, ' page lists the current offers.'],
    },
  ],
  related: ['brake-fluid', 'brake-repair', 'cooling-system', 'power-steering-fluid', 'steering', 'transmission-repair'],
  areas: ['wheat-ridge', 'arvada', 'lakewood', 'golden', 'edgewater'],
  areaHeading: 'Where these services are done',
  closing: 'Walk-ins are welcome. Tell us the year, make, and model, and which fluid you are asking about. We will check the schedule for that vehicle before we recommend a service.',
};

export default fluidFlush;
