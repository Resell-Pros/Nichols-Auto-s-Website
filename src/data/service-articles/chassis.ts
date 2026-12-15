import type { ServiceArticle } from './types';

export const chassisArticles: ServiceArticle[] = [
  {
    slug: 'abs-wheel-sensor',
    seoTitle: 'ABS wheel sensor replacement in Wheat Ridge',
    headline: 'ABS wheel sensor replacement in Wheat Ridge',
    metaDescription: 'ABS wheel sensor replacement in Wheat Ridge at Nichols Auto Repair. Wheel-speed sensors, the control unit, hydraulic pressure, and the valves.',
    imageAlt: 'ABS wheel-speed sensor mounted beside a brake rotor and hub',
    imageCaption: 'Wheel-speed sensor at the hub',
    summary: 'Nichols Auto Repair tests and replaces ABS wheel sensors in Wheat Ridge. The sensor, also called a speed sensor, reports how fast that wheel is turning so anti-lock braking can change pressure.',
    sections: [
      {
        heading: 'Wheel speed during a hard stop',
        paragraphs: [
          ['Anti-lock braking is there for a sudden stop and for a slick road. It keeps a wheel from locking, so the driver can still steer, and it lowers the chance of a skid. That matters on a wet street and in an emergency stop.'],
          ['Each wheel-speed sensor watches rotation at one corner and feeds the anti-lock controller. The controller uses those readings to apply the brake pressure that stop needs. A wrong reading can change how the car slows.'],
        ],
      },
      {
        heading: 'Sensor, control unit, hydraulic unit, and valves',
        paragraphs: [
          ['Four pieces share the work. The inspection names which one is at fault before a sensor is ordered.'],
        ],
        items: [
          ['Each speed sensor times its own wheel and passes that speed to the electronic control unit'],
          ['The control unit interprets those speeds and commands the brake system'],
          ['The hydraulic control unit varies pressure at the wheel during the stop'],
          ['Valves admit pressure, hold it, or dump it when the control unit commands them'],
        ],
      },
      {
        heading: 'A lamp that stays on, disabled traction, and a longer stop',
        paragraphs: [
          ['A failing speed sensor can leave the anti-lock system short of the data it needs. Bring the car in for a full anti-lock inspection when any of these show up.'],
        ],
        items: [
          ['The ABS warning stays lit. A bad sensor is one cause'],
          ['Traction control or stability control switches off, because both depend on accurate wheel-speed data'],
          ['Stops take more distance, or the response feels weak and inconsistent'],
          ['Braking feels shaky or uneven, as if the system is missing a wheel-speed reading'],
          ['On some vehicles the check engine light comes on along with the ABS fault'],
        ],
      },
      {
        heading: 'Reading the sensor before replacing it',
        paragraphs: [
          ['The lamp can be the sensor, the connector, the wiring, or the toothed ring the sensor reads as the wheel turns. Live speeds are compared corner to corner, and the wiring and the hub are checked before a sensor is ordered.'],
          [
            'Passenger cars and light trucks are both welcome. The same visit can include a ',
            { label: 'brake repair', href: '/services/brake-repair/' },
            ' inspection or a ',
            { label: 'brake fluid', href: '/services/brake-fluid/' },
            ' exchange when the hydraulic side needs it. A check engine light that appears with the ABS lamp is followed on its own path, described under ',
            { label: 'check engine', href: '/services/check-engine/' },
            '.',
          ],
          [
            'The shop has been on Kipling Street in Wheat Ridge since 1974. Drivers also come from ',
            { label: 'Arvada', href: '/service-areas/arvada/' },
            ', ',
            { label: 'Edgewater', href: '/service-areas/edgewater/' },
            ', ',
            { label: 'Lakewood', href: '/service-areas/lakewood/' },
            ', and ',
            { label: 'Golden', href: '/service-areas/golden/' },
            '.',
          ],
        ],
      },
    ],
    faqHeading: 'Questions about ABS wheel sensors',
    faqs: [
      {
        question: 'What does an ABS wheel sensor report?',
        answer: ['It reports how fast that wheel is rotating. The electronic control unit uses the report to decide brake pressure. The hydraulic unit and its valves carry out that decision during the stop.'],
      },
      {
        question: 'Can a wheel-speed sensor turn on the check engine light?',
        answer: ['On some vehicles, yes. An ABS fault and a check engine light can appear together. The anti-lock inspection still has to separate the sensor from the wiring, the connector, and the ring it reads.'],
      },
      {
        question: 'Why would a stop take longer?',
        answer: ['Inconsistent or weak braking can follow a bad speed reading, because the system no longer has a reliable picture of that wheel. Uneven, shaky braking is the same kind of clue.'],
      },
      {
        question: 'What does it mean when traction control is disabled?',
        answer: ['Traction control and stability control need the same wheel-speed data as the anti-lock brakes. When that data drops out, those systems can switch off and the ABS lamp can stay on.'],
      },
    ],
    related: ['brake-repair', 'brake-fluid', 'check-engine'],
    areaHeading: 'ABS sensor work for Wheat Ridge and nearby towns',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Say which lamps are on, and whether the stop feels longer or uneven, when you book the anti-lock inspection.',
  },
  {
    slug: 'brake-fluid',
    seoTitle: 'Brake fluid service in Wheat Ridge',
    headline: 'Brake fluid service in Wheat Ridge',
    metaDescription: 'Brake fluid service in Wheat Ridge at Nichols Auto Repair. A flush and bleed with the DOT fluid specified for that vehicle, often at 2 years or 24,000 miles.',
    imageAlt: 'Brake fluid reservoir and a bleeder screw on a disc-brake caliper',
    imageCaption: 'Brake fluid at the reservoir',
    summary: 'Brake fluid is the hydraulic link from the pedal to the brakes. Nichols Auto Repair in Wheat Ridge flushes it on the interval most manufacturers publish, about every two years or around 24,000 miles, and bleeds the lines.',
    sections: [
      {
        heading: 'Pedal force through hydraulic fluid',
        paragraphs: [
          ['The fluid carries the force of your foot out to the pads so the car can slow and stop. Disc brakes, drum brakes, and anti-lock systems all depend on that column of fluid. The same hydraulic layout is in cars, trucks, and SUVs, from a commuter sedan to a heavy-duty truck.'],
          ['Nichols Auto Repair has done this brake maintenance in Wheat Ridge since 1974. The schedule is the one printed for that car.'],
        ],
      },
      {
        heading: 'Moisture, heat, and contamination',
        paragraphs: [
          ['Fluid does not stay as it was when it was poured in. The changes are why a flush exists.'],
        ],
        items: [
          ['It absorbs moisture from the air, which leads to corrosion inside the system and to weaker braking'],
          ['Heat and contamination break the fluid down'],
          ['Air or dirt in the lines makes the pedal less responsive'],
        ],
      },
      {
        heading: 'The two-year or 24,000-mile flush',
        paragraphs: [
          ['The interval most manufacturers publish is a flush at 2 years or at 24,000 miles. A soft, spongy, or inconsistent pedal is a reason to come in sooner, and so is a gap of several years since the last exchange.'],
          [
            'The visit is a full brake evaluation first, so the recommendation can be a fluid exchange or a different brake repair. Pad and rotor work is written up under ',
            { label: 'brake repair', href: '/services/brake-repair/' },
            '. An ABS lamp is a separate test, covered on the ',
            { label: 'ABS wheel sensor', href: '/services/abs-wheel-sensor/' },
            ' page.',
          ],
        ],
        items: [
          ['A soft or spongy pedal'],
          ['Less braking power, or a longer stop'],
          ['A brake warning light'],
          ['A burning smell during heavy braking'],
          ['Unusual noise while braking'],
        ],
      },
      {
        heading: 'DOT fluid, a line flush, and a bleed',
        paragraphs: [
          [`The fluid installed is a DOT fluid matched to that vehicle's requirements. The old fluid is flushed from the lines and replaced. The system is then bled and closed so air is out and the circuit can hold pressure.`],
          [
            'That work covers disc brakes, drum brakes, and anti-lock hydraulics, on a car, a truck, or an SUV. Drivers come from ',
            { label: 'Wheat Ridge', href: '/service-areas/wheat-ridge/' },
            ', ',
            { label: 'Arvada', href: '/service-areas/arvada/' },
            ', ',
            { label: 'Edgewater', href: '/service-areas/edgewater/' },
            ', ',
            { label: 'Lakewood', href: '/service-areas/lakewood/' },
            ', and ',
            { label: 'Golden', href: '/service-areas/golden/' },
            '.',
          ],
        ],
      },
    ],
    faqHeading: 'Questions about brake fluid service',
    faqs: [
      {
        question: 'How often should brake fluid be flushed?',
        answer: ['The figure most owner manuals use is 2 years or 24,000 miles. A soft or inconsistent pedal, or a lapse of several years, is a reason to check it earlier.'],
      },
      {
        question: 'What does moisture in brake fluid do?',
        answer: ['Brake fluid absorbs moisture from the air. That moisture leads to corrosion and to weaker braking. Heat and dirt break the fluid down further, and air in the lines dulls pedal response.'],
      },
      {
        question: 'Do you flush disc, drum, and ABS systems?',
        answer: ['Yes. Disc brakes, drum brakes, anti-lock systems, and the hydraulic circuits in cars, trucks, and SUVs are all serviced. The fluid is the DOT grade that vehicle specifies. The lines are flushed, refilled, and bled.'],
      },
      {
        question: 'Is a soft pedal always a fluid problem?',
        answer: ['A soft, spongy, or inconsistent pedal can be old fluid, and it can be another fault in the brakes. The visit evaluates the system and then says whether a flush is the right job. A burning smell on a hard stop, a brake warning, longer stops, or noise while braking all belong in that evaluation.'],
      },
    ],
    related: ['brake-repair', 'abs-wheel-sensor'],
    areaHeading: 'Brake fluid service around Jefferson County',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Bring the date of the last fluid service if you have it, and describe the pedal if it has gone soft.',
  },
  {
    slug: 'wheel-alignment',
    seoTitle: 'Wheel alignment in Wheat Ridge',
    headline: 'Wheel alignment in Wheat Ridge',
    metaDescription: 'Wheel alignment in Wheat Ridge at Nichols Auto Repair. Camber, toe, and caster on 3D laser equipment after tires, balance, and suspension are checked.',
    imageAlt: 'Alignment targets mounted on four wheels in a repair bay',
    imageCaption: 'Four-wheel alignment setup',
    summary: 'Wheel alignment at Nichols Auto Repair in Wheat Ridge sets camber, toe, and caster to the manufacturer specification so the tires roll straight, the steering stays settled, and the tread lasts.',
    sections: [
      {
        heading: 'Tire life, fuel use, and a stable wheel',
        paragraphs: [
          ['Wheels that sit outside the manufacturer specification change more than comfort. They affect safety, fuel economy, and how long the tires last. Potholes, curbs, speed bumps, and ordinary wear move the angles over time.'],
          ['Left that way, the car asks more of the tires and of the steering and suspension parts those tires pull against. Each chassis is set to its own specifications on computerized equipment.'],
        ],
        items: [
          ['Uneven tread and an early tire replacement'],
          ['Higher fuel use from extra rolling resistance'],
          ['Steering that drifts or feels unstable, especially at higher speed'],
          ['Vibration in the steering wheel'],
          ['Extra stress on suspension and steering parts'],
        ],
      },
      {
        heading: 'Camber, toe, and caster',
        paragraphs: [
          ['Alignment is the adjustment of those wheel angles back to the specification for that vehicle. The rack measures three of them.'],
        ],
        subsections: [
          {
            heading: 'Camber',
            paragraphs: [
              ['Stand in front of the car and camber is how far the top of the tire leans in or out. Too much lean wears either the inner tread or the outer tread.'],
            ],
          },
          {
            heading: 'Toe',
            paragraphs: [
              ['Look down on the tires and toe is whether they aim toward each other or splay apart. Either error drags the tread sideways across the pavement.'],
            ],
          },
          {
            heading: 'Caster',
            paragraphs: [
              ['From the side of the car, caster is how the steering pivot leans. Set correctly, the car tracks straight and the effort at the wheel stays even.'],
            ],
          },
        ],
      },
      {
        heading: 'A pull, an off-center wheel, and one-sided tread',
        paragraphs: [
          ['Any one of these is a reason to measure the angles. Uneven alignment also becomes a safety problem, and it can ruin a set of tires quickly.'],
        ],
        items: [
          ['Tread wearing faster on one side'],
          ['The vehicle pulls to one side, especially while driving straight'],
          ['The steering wheel sits off center even though the car is going straight'],
          ['The steering wheel vibrates, often at higher speed or after a rough road'],
          ['A recent pothole, curb, or minor collision'],
          ['New tires, or suspension work that just finished'],
        ],
      },
      {
        heading: 'Pressure, balance, axles, and suspension before the adjustment',
        paragraphs: [
          ['The angles are set after the parts that hold them are sound. A bent control arm or a loose suspension lets those angles drift again.'],
          [
            'Front-wheel drive, rear-wheel drive, and all-wheel drive are all measured on 3D and laser-guided equipment. You get a digital inspection report of the readings. If the tires are cupped or a strut was just replaced, the ',
            { label: 'shocks and struts', href: '/services/shocks-struts/' },
            ' page and the ',
            { label: 'suspension repair', href: '/services/suspension/' },
            ' page describe the work that often comes first. A pull that tracks to the steering gear is covered under ',
            { label: 'steering repair', href: '/services/steering/' },
            '.',
          ],
          [
            'The shop has served ',
            { label: 'Wheat Ridge', href: '/service-areas/wheat-ridge/' },
            ', ',
            { label: 'Arvada', href: '/service-areas/arvada/' },
            ', ',
            { label: 'Edgewater', href: '/service-areas/edgewater/' },
            ', and nearby towns since 1974.',
          ],
        ],
        items: [
          ['Tire pressure and tire condition'],
          ['Wheel balance'],
          ['Axles and control arms, looking for damage'],
          ['Suspension condition before any angle is adjusted'],
        ],
      },
    ],
    faqHeading: 'Questions about wheel alignment',
    faqs: [
      {
        question: 'What do camber, toe, and caster change?',
        answer: ['Camber is the lean of the tire seen from the front, and too much of it wears an inner or outer edge. Toe is whether the tires aim inward or outward when seen from above, and either error scrubs the tread. Caster is the lean of the steering pivot seen from the side, and it keeps straight-line tracking steady.'],
      },
      {
        question: 'Can alignment change fuel use?',
        answer: ['Yes. Misalignment raises rolling resistance, so the car uses more fuel. It also wears tires unevenly, can make the steering drift at speed, and adds load to suspension and steering parts.'],
      },
      {
        question: 'Do you align front-wheel, rear-wheel, and all-wheel-drive vehicles?',
        answer: ['Yes. The angles are set to that vehicle specification on computerized 3D and laser-guided equipment. The report shows the readings. Tire pressure, balance, axles, control arms, and the suspension are checked before the adjustment.'],
      },
      {
        question: 'Should alignment follow new tires or suspension work?',
        answer: ['Yes. Align after new tires and after suspension work, and also after a pothole, a curb, or a minor collision. A pull while driving straight, an off-center wheel, one-sided tread wear, or a vibration at speed are the other reasons to measure.'],
      },
    ],
    related: ['steering', 'suspension', 'shocks-struts'],
    areaHeading: 'Alignment for drivers in and around Wheat Ridge',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Mention a recent curb, pothole, or set of new tires when you book, and say whether the wheel sits off center.',
  },
  {
    slug: 'chassis',
    seoTitle: 'Auto chassis repair in Wheat Ridge',
    headline: 'Auto chassis repair in Wheat Ridge',
    metaDescription: 'Chassis repair in Wheat Ridge at Nichols Auto Repair. The structure under the body that carries the engine, drivetrain, suspension, and steering.',
    imageAlt: 'Subframe, control arm, and steering rack on a vehicle raised on a lift',
    imageCaption: 'Chassis mounts under the body',
    summary: 'The chassis is the structure under the body panels. Nichols Auto Repair in Wheat Ridge inspects and repairs that structure and the engine, drivetrain, suspension, and steering mounted on it.',
    sections: [
      {
        heading: 'The structure under the body panels',
        paragraphs: [
          ['People sometimes use the word chassis for the cabin. Here it means the underlying structure, the vehicle with the body panels set aside. Passengers sit in the body. The chassis is what the mechanical systems are built on.'],
          ['When that structure is in poor shape, the ride, the way the car handles, the fuel it uses, and its safety all move with it. James Block leads the shop. Chassis inspections and repairs have been part of the Wheat Ridge work since 1974.'],
        ],
      },
      {
        heading: 'Engine, drivetrain, suspension, and steering',
        paragraphs: [
          ['The chassis supports the systems the car needs in order to move and to turn. Steering works with the suspension and the tires to produce traction, handling, and stability. A failure or a misalignment among those parts reduces control, makes the car unsafe, and leads to damage that spreads.'],
        ],
        items: [
          ['The differential'],
          ['Steering parts'],
          ['The suspension'],
          ['The transmission and the driveshaft that feeds it'],
          ['The engine'],
        ],
      },
      {
        heading: 'Noise, a pull, rapid tire wear, and fuel use',
        paragraphs: [
          ['A chassis problem can show up in several ways. Around Wheat Ridge, Arvada, Edgewater, Lakewood, and Golden, these are the clues that lead to an inspection.'],
        ],
        items: [
          ['Fuel economy that drops when no other cause is obvious'],
          ['Tires that wear quickly or wear off to one side, which can be the suspension or the alignment'],
          ['A pull toward one side, or a wheel that has become hard to turn'],
          ['Noises that show up in a turn or when the tires hit a bump'],
        ],
      },
      {
        heading: 'Fluids, belts, and the checks that protect the chassis',
        paragraphs: [
          ['Regular service keeps small wear from becoming a chassis repair. The shop recommends these visits as upkeep, because they support performance and the life of the vehicle.'],
          [
            'A ',
            { label: 'power steering fluid', href: '/services/power-steering-fluid/' },
            ' flush belongs on that list, and so does a flush of the transmission fluid, plus a look at belts and hoses with replacement when they are due. ',
            { label: 'Suspension', href: '/services/suspension/' },
            ' and ',
            { label: 'steering', href: '/services/steering/' },
            ' evaluations are the other half. The shop is at 5030 Kipling Street in the 80033 ZIP, and the same building handles scheduled maintenance, engine service, and full-vehicle diagnostics.',
          ],
        ],
        items: [
          ['Belts and hoses inspected, and replaced when they are due'],
          ['Power steering fluid exchanged on a hydraulic system'],
          ['Transmission fluid exchanged'],
          ['A hands-on look at the steering and the suspension'],
        ],
      },
    ],
    faqHeading: 'Questions about chassis repair',
    faqs: [
      {
        question: 'What does the chassis support?',
        answer: ['It is the structure under the body panels. Mounted on it are the differential, the steering, the suspension, the transmission, the driveshaft, and the engine. Steering, suspension, and tires share that structure to produce traction, handling, and stability.'],
      },
      {
        question: 'How is the chassis different from the body?',
        answer: ['The body is where people sit. The chassis is the mechanical structure underneath, the car with the body panels taken off the description. Ride quality, handling, fuel use, and safety all follow the condition of that structure.'],
      },
      {
        question: 'Can chassis trouble show up as higher fuel use?',
        answer: ['Yes. A drop in fuel economy, with nothing else obvious to explain it, is one clue. So are noises in a turn or over a bump, a pull or a wheel that is hard to turn, and tires that wear quickly or off to one side.'],
      },
      {
        question: 'Which services help keep the chassis sound?',
        answer: ['Exchange the transmission fluid and the power steering fluid, inspect belts and hoses and replace the ones that are due, and evaluate the steering and the suspension. Those visits are how wear is caught before it becomes a larger repair.'],
      },
    ],
    related: ['suspension', 'steering', 'power-steering-fluid'],
    areaHeading: 'Chassis inspections from the Wheat Ridge shop',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Describe the noise, the pull, or the tire wear, and mention any recent drop in fuel economy.',
  },
  {
    slug: 'shocks-struts',
    seoTitle: 'Shocks and struts in Wheat Ridge',
    headline: 'Shocks and struts in Wheat Ridge',
    metaDescription: 'Shocks and struts in Wheat Ridge at Nichols Auto Repair. Hydraulic dampers and strut assemblies with springs and mounts, often between 50,000 and 100,000 miles.',
    imageAlt: 'Strut assembly with a coil spring and upper mount beside a shock absorber',
    imageCaption: 'Strut, coil spring, and mount',
    summary: 'Shocks and struts control the suspension so the tires stay on the road. Nichols Auto Repair in Wheat Ridge diagnoses and replaces them for handling, braking, stability, and ride comfort.',
    sections: [
      {
        heading: 'Tire contact over bumps and dips',
        paragraphs: [
          ['The suspension is built to keep the tire planted, to take the hit from an uneven surface, and to keep steering stable. Without it, every bump, dip, and turn would pass straight into the frame. Shocks and struts are the parts that do that work, on city streets and on rougher pavement alike.'],
          ['The decline is gradual, so it is easy to miss until comfort and safety have both changed. The shop replaces shocks and struts on all makes and models. James Block has led that work in Wheat Ridge since 1974. Replacement parts are OEM or equivalent.'],
        ],
      },
      {
        heading: 'Hydraulic shocks',
        paragraphs: [
          ['A shock absorber manages how far the springs and the rest of the suspension can move. Hydraulic fluid inside the shock turns the energy of a bump into heat, which keeps the tire from hopping after the impact and leaves it in contact with the road.'],
          ['In practice the shock limits extra motion and improves braking response. Worn shocks reduce road contact and lengthen the stop, especially on a wet or icy surface.'],
        ],
      },
      {
        heading: 'Struts, coil springs, and mounts',
        paragraphs: [
          ['A strut is a structural piece of the suspension. The assembly stacks the damper, a coil spring, and an upper mount. It helps hold the vehicle up and ties the surrounding suspension together, especially at the front.'],
          [
            'Worn struts show up as weaker stability, alignment that drifts, and extra body roll in a turn. If the repair changes how the wheel sits, a ',
            { label: 'wheel alignment', href: '/services/wheel-alignment/' },
            ' follows. The broader suspension picture is on the ',
            { label: 'suspension repair', href: '/services/suspension/' },
            ' page. Longer stops are a brake concern as well, so a ',
            { label: 'brake repair', href: '/services/brake-repair/' },
            ' check belongs in the conversation when the car dives or takes more room to stop.',
          ],
        ],
      },
      {
        heading: 'Highway float, lean, nose dive, and squat',
        paragraphs: [
          ['These are the signs the dampers are no longer doing the job. Most shock and strut replacements are finished in a few hours. The vehicle and the extent of the wear change that time.'],
        ],
        items: [
          ['A bouncy or floaty feeling at highway speed'],
          ['The body tips or leans in a turn'],
          ['The car keeps bouncing after a bump, or it clunks after a pothole'],
          ['Uneven or rapid tire wear from tires that lose contact with the road'],
          ['The nose dives during braking, or the rear squats during acceleration'],
        ],
      },
      {
        heading: 'The 50,000 to 100,000 mile range, in pairs',
        paragraphs: [
          ['A common replacement window for shocks and struts is 50,000 to 100,000 miles. Where a set falls in that window depends on the roads it sees and on the vehicle.'],
          ['The two dampers on an axle are replaced together, both fronts or both rears, so the handling stays balanced. Leaving a worn pair in place brings sloppy control, tires that wear off unevenly, and stops that need more pavement. A fresh pair settles the body and makes the ride comfortable again. Drivers come from Wheat Ridge, Arvada, Edgewater, Lakewood, and Golden.'],
        ],
      },
    ],
    faqHeading: 'Questions about shocks and struts',
    faqs: [
      {
        question: 'How often are shocks and struts replaced?',
        answer: ['A common range is 50,000 to 100,000 miles. How the vehicle is driven, and what kind of vehicle it is, moves the job earlier or later inside that range.'],
      },
      {
        question: 'Can worn shocks lengthen a stop?',
        answer: ['Yes. Bad shocks reduce tire contact with the road, so braking distance grows, especially on wet or icy pavement. They also limit how well the suspension controls extra motion.'],
      },
      {
        question: 'Should both sides on an axle be replaced together?',
        answer: ['Yes. Both dampers on an axle come off together, the fronts as a pair or the rears as a pair, so the axle handles evenly. A fresh pair settles the body, takes the extra bounce out, and makes the ride comfortable again.'],
      },
      {
        question: 'What happens if worn shocks stay on the car?',
        answer: ['Expect sloppy handling, tires that wear off to one side or in cups, and stops that need more road, especially when the pavement is wet or icy. That is why a floaty ride is worth an inspection.'],
      },
      {
        question: 'How long does shock or strut replacement usually take?',
        answer: ['Plan on a few hours in the bay. A rusted fastener, extra damage, or a different vehicle layout can stretch that.'],
      },
      {
        question: 'How is a strut different from a shock?',
        answer: ['A shock is the hydraulic damper that limits spring movement and keeps the tire planted. A strut stacks that damper with a coil spring and an upper mount, holds up vehicle weight, and ties the front suspension together. Worn struts weaken stability, let alignment drift, and add body roll.'],
      },
    ],
    related: ['suspension', 'wheel-alignment', 'brake-repair'],
    areaHeading: 'Shock and strut work for nearby towns',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Say whether the car floats on the highway, leans in turns, dives under braking, or squats when you accelerate.',
  },
  {
    slug: 'steering',
    seoTitle: 'Steering repair in Wheat Ridge',
    headline: 'Steering repair in Wheat Ridge',
    metaDescription: 'Steering repair in Wheat Ridge at Nichols Auto Repair. Hydraulic and electric assist, rack-and-pinion gears, and steering-box service.',
    imageAlt: 'Rack-and-pinion steering gear and an inner tie rod on a lift',
    imageCaption: 'Rack-and-pinion steering gear',
    summary: 'Steering repair at Nichols Auto Repair in Wheat Ridge covers hydraulic and electric assist, rack-and-pinion gears, and steering boxes on cars and trucks.',
    sections: [
      {
        heading: 'Hydraulic assist and electric assist',
        paragraphs: [
          ['Power steering is what makes a modern vehicle reasonable to turn in traffic around Wheat Ridge, Arvada, Edgewater, Lakewood, and the towns nearby. Two assist layouts are common, and the repair follows the one on the car.'],
          ['The shop works on the car in the bay domestic and imported vehicles. Fluid exchange, rack-and-pinion replacement, pump replacement, and a full system diagnosis are all part of the steering work.'],
        ],
        subsections: [
          {
            heading: 'Hydraulic power steering',
            paragraphs: [
              ['Hydraulic assist puts the fluid under pressure so the wheels turn with less effort at the rim. Fluid that has gone dirty, or a leak, leaves the assist weak or failed. The fluid service itself is described on the ', { label: 'power steering fluid', href: '/services/power-steering-fluid/' }, ' page.'],
            ],
          },
          {
            heading: 'Electric power steering',
            paragraphs: [
              ['Electric power steering assists with a motor and sensors. Fewer parts and lower fuel use are the trade, and the system still needs diagnosis when the assist falters.'],
            ],
          },
        ],
      },
      {
        heading: 'Rack-and-pinion gears and the steering box',
        paragraphs: [
          ['The assist system pushes on one of two steering mechanisms. Both are serviced, repaired, and replaced here when a part has failed.'],
        ],
        subsections: [
          {
            heading: 'Rack-and-pinion',
            paragraphs: [
              ['Rack-and-pinion is the layout on most modern cars. The pinion is a gear on the end of the steering shaft. Turning the wheel spins that gear, the gear slides the rack, and the rack points the front wheels. The layout is compact and answers quickly.'],
            ],
          },
          {
            heading: 'Steering box',
            paragraphs: [
              ['A steering box is more often on older vehicles and on trucks. Inside the box, a worm gear turns a sector gear, and the sector gear swings the steering arm. The box is chosen where the vehicle weight is higher.'],
            ],
          },
        ],
      },
      {
        heading: 'A stiff wheel, a slip, a grind, or a leak',
        paragraphs: [
          ['These are the warnings to bring in. A pull can come from the alignment, and it can come from the steering gear. A ', { label: 'wheel alignment', href: '/services/wheel-alignment/' }, ' is part of finishing many steering repairs. Suspension play can feel like a steering fault, which is why the ', { label: 'suspension', href: '/services/suspension/' }, ' is checked when the complaint is a wander or a clunk.'],
        ],
        items: [
          ['Fluid from the power steering system on the ground beneath the car'],
          ['A wheel that slips as it is turned'],
          ['A grind, or a squeal, during a turn'],
          ['The car pulling toward one side of the lane'],
          ['A steering wheel that vibrates on the road'],
          ['A rim that feels overly stiff, or one with too much play'],
          ['Turning that takes more effort than it used to'],
        ],
      },
    ],
    faqHeading: 'Questions about steering repair',
    faqs: [
      {
        question: 'How does hydraulic assist differ from electric assist?',
        answer: ['Hydraulic assist puts fluid under pressure so the wheels turn with less effort. Dirty fluid or a leak leaves that assist weak or failed. Electric assist uses a motor and sensors, with fewer parts and lower fuel use, and it still needs diagnosis when the wheel gets heavy.'],
      },
      {
        question: 'What is inside a rack-and-pinion, and what is a steering box?',
        answer: ['On most modern cars a pinion gear sits on the steering shaft, spins when the wheel turns, and slides the rack that points the front wheels. Older vehicles and trucks often use a box, where a worm gear turns a sector gear and the sector gear swings the steering arm. The box is the layout used where vehicle weight is higher.'],
      },
      {
        question: 'What does a slipping steering wheel point to?',
        answer: ['A wheel that slips while turning belongs on the inspection list, along with a wheel that is too stiff or too loose, grinding or squealing in a turn, vibration, a pull, hard turning, and a fluid leak under the car.'],
      },
      {
        question: 'Do you replace pumps and racks?',
        answer: ['Yes. Pumps are replaced, racks are serviced or replaced, and the steering fluid is flushed, on domestic and imported vehicles. The diagnosis comes before the part.'],
      },
    ],
    related: ['power-steering-fluid', 'wheel-alignment', 'suspension'],
    areaHeading: 'Steering repair for the west metro',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Say whether the wheel is stiff, loose, noisy, or slipping, and whether you see fluid under the front of the car.',
  },
  {
    slug: 'suspension',
    seoTitle: 'Suspension repair in Wheat Ridge',
    headline: 'Suspension repair in Wheat Ridge',
    metaDescription: 'Suspension repair in Wheat Ridge at Nichols Auto Repair. Control arms, axles, shocks, struts, springs, and the frame that carries them.',
    imageAlt: 'Front suspension with a control arm, strut, and steering knuckle',
    imageCaption: 'Control arm and strut',
    summary: 'Suspension repair at Nichols Auto Repair in Wheat Ridge covers the parts that absorb the road and keep the tires planted, from the frame and control arms to the axles, shocks, and struts.',
    sections: [
      {
        heading: 'Bumps, potholes, and the energy they send',
        paragraphs: [
          ['The suspension takes the energy of bumps, potholes, and cracks so the cabin stays settled and the car stays stable. Nichols Auto Repair has done this work in Wheat Ridge since 1974.'],
          ['Once that absorption falls off, handling and control drop, the ride turns uncomfortable, the tires wear unevenly, and stops take more distance. In an extreme turn, weak control of body roll raises the chance of a rollover.'],
        ],
      },
      {
        heading: 'Frame, arms, axles, shocks, and struts',
        paragraphs: [
          ['The inspection walks the parts that share the load. Steering is checked with them, because the two systems turn the car with modest effort from the driver. Tires and wheels are the contact with the pavement. A tired suspension makes that contact irregular and reduces grip.'],
          [
            'Shock and strut replacement, axle service, and control arm repairs are the usual outcomes. Damper detail is on the ',
            { label: 'shocks and struts', href: '/services/shocks-struts/' },
            ' page. If the geometry changes, ',
            { label: 'wheel alignment', href: '/services/wheel-alignment/' },
            ' is part of finishing. A loose or wandering wheel can also be ',
            { label: 'steering', href: '/services/steering/' },
            '.',
          ],
        ],
        items: [
          ['Control arms, the links from the wheels to the frame. A worn or bent arm pulls alignment off and wears the tires unevenly'],
          ['Axles, which send engine power out to the wheels and also carry weight. A damaged axle vibrates and can stop transmitting motion'],
          ['Shocks, cylinders filled with oil that limit suspension motion. Oil on the outside of the cylinder means that shock should be replaced'],
          ['Struts, which hold structure and cushion road impact. A tired strut lets the body bounce and the car wander'],
          ['Springs, shocks, struts, and control arms as a group, the pieces that soak up impacts and keep the vehicle stable'],
          ['The frame, the foundation under the body. It carries the engine, spreads the vehicle weight, and takes the shock of the road'],
        ],
      },
      {
        heading: 'Control arms around 90,000 to 100,000 miles',
        paragraphs: [
          ['A common point for control-arm replacement is 90,000 to 100,000 miles. An arm that is already bent, or one that has play, comes off that schedule and onto the repair list sooner. The mileage is a planning figure. The inspection decides the arm on the car.'],
        ],
      },
      {
        heading: 'Drift, clunks, a forward dip, and uneven tires',
        paragraphs: [
          ['Bring the car in for a suspension checkup when the ride or the steering changes. Waiting lets tire wear and longer stops accumulate.'],
        ],
        items: [
          ['A clunk from underneath'],
          ['The nose dipping when the brakes go on'],
          ['Oil wet on a shock or a strut'],
          ['Tires wearing in patches or along one edge'],
          ['A loose, unsettled feel at the steering wheel'],
          ['A harsh bounce after a bump'],
          ['The car drifting or tugging while it turns'],
        ],
      },
    ],
    faqHeading: 'Questions about suspension repair',
    faqs: [
      {
        question: 'When are control arms usually replaced?',
        answer: ['A common point is 90,000 to 100,000 miles. A worn or bent arm is replaced when the inspection finds it, because the arm links the wheel to the frame and a bad one pulls alignment off and wears the tires unevenly.'],
      },
      {
        question: 'What does oil on the outside of a shock mean?',
        answer: ['Shocks are oil-filled cylinders. Oil leaking on the outside is a sign the shock needs replacement. Fluid near a strut is the same kind of clue.'],
      },
      {
        question: 'Can a worn suspension make stops longer?',
        answer: ['Yes. Extended braking distance is one result, along with poorer handling, a harsher ride, and uneven tire wear. In an extreme turn, weak control of body roll raises rollover risk.'],
      },
      {
        question: 'What do the axles do besides sending power to the wheels?',
        answer: ['They also carry vehicle weight. A damaged axle vibrates and can stop sending motion to the wheel. The frame, under the body, carries the engine, spreads the weight, and takes the shock of the road.'],
      },
    ],
    related: ['shocks-struts', 'steering', 'wheel-alignment'],
    areaHeading: 'Suspension repair across these towns',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Mention clunks, a forward dip under braking, fluid on a shock, or a drift in turns when you book.',
  },
  {
    slug: 'power-steering-fluid',
    seoTitle: 'Power steering fluid service in Wheat Ridge',
    headline: 'Power steering fluid service in Wheat Ridge',
    metaDescription: 'Power steering fluid service in Wheat Ridge at Nichols Auto Repair. Hydraulic flush, bleed, and leak checks. Electric assist has no fluid to exchange.',
    imageAlt: 'Power steering fluid reservoir next to a belt-driven pump',
    imageCaption: 'Hydraulic power-steering reservoir',
    summary: 'Power steering fluid service at Nichols Auto Repair in Wheat Ridge flushes hydraulic systems and identifies electric assist, which has no fluid to change.',
    sections: [
      {
        heading: 'Metal, debris, and moisture in the fluid',
        paragraphs: [
          ['Power steering is what lets a driver turn a vehicle weighing more than 2,000 pounds with modest effort. On a hydraulic system the fluid does that work under pressure. Over time it breaks down and picks up metal particles, debris, or moisture.'],
          ['Left in the system, that fluid raises steering effort, makes noise, and wears the pump, the rack, or the gear early. James Block leads the shop, which has done this service in Wheat Ridge since 1974.'],
        ],
      },
      {
        heading: 'Drain, refill, bleed, and a check under load',
        paragraphs: [
          ['A flush is a set sequence, then a look at the parts the fluid runs through. Many of these complaints clear up with a flush or a small repair. Ignored, they can become a larger steering failure. The mechanical side of that failure is on the ', { label: 'steering repair', href: '/services/steering/' }, ' page.'],
        ],
        steps: [
          { title: 'Drain the reservoir and the lines', text: ['The old fluid comes out of the reservoir and the lines before anything new goes in.'] },
          { title: 'Refill with the fluid that vehicle specifies', text: ['The refill is the fluid named for that vehicle.'] },
          { title: 'Bleed the air', text: ['Air bubbles are bled out so the assist does not surge or groan.'] },
          { title: 'Inspect hoses, belts, and seals', text: ['Hoses, belts, and seals are checked for leaks and cracks.'] },
          { title: 'Turn the wheel under load', text: ['Steering is tested under load to confirm the assist feels the way that system was designed to feel: smooth and responsive.'] },
        ],
      },
      {
        heading: 'Hydraulic pumps and electric motors',
        paragraphs: [
          ['The shop identifies which system is on the car and recommends the service that system actually uses.'],
        ],
        subsections: [
          {
            heading: 'Engine-driven hydraulic assist',
            paragraphs: [
              ['Hydraulic power steering is common on older vehicles and on heavy-duty trucks. A pump driven by the engine puts the fluid under pressure. The harder the wheel is turned, the more pressure the pump sends to help the wheels come around.'],
            ],
          },
          {
            heading: 'Electric power steering',
            paragraphs: [
              ['Many newer vehicles use electric power steering. That layout has no hydraulic fluid. Sensors, an electric motor, and an electronic control unit provide the assist. Maintenance and diagnosis are different from a flush, and the shop handles both.'],
            ],
          },
        ],
      },
      {
        heading: 'A whine, a jerky wheel, and the warning lamp',
        paragraphs: [
          [
            'Each of these can mean the fluid needs attention on a hydraulic car. A wander can also be an alignment issue, covered under ',
            { label: 'wheel alignment', href: '/services/wheel-alignment/' },
            '. Drivers come from Wheat Ridge, Arvada, Edgewater, Lakewood, and Golden.',
          ],
        ],
        items: [
          ['Whining or squealing when the wheel is turned'],
          ['A steering wheel that feels stiff or jerky'],
          ['A wet spot by the front axle or along the rack'],
          ['Vibration in the steering wheel'],
          ['A pull or a wander to one side'],
          ['A power steering warning light'],
        ],
      },
    ],
    faqHeading: 'Questions about power steering fluid',
    faqs: [
      {
        question: 'What is included in a power steering fluid flush?',
        answer: ['The old fluid is drained from the reservoir and the lines, the system is refilled with the fluid specified for that vehicle, air is bled out, hoses, belts, and seals are inspected for leaks and cracks, and the steering is tested under load.'],
      },
      {
        question: 'Which vehicles have no power steering fluid?',
        answer: ['Electric power steering has no hydraulic fluid. Sensors, an electric motor, and a control unit provide the assist. Hydraulic systems, common on older and heavy-duty vehicles, use an engine-driven pump and do have fluid to service.'],
      },
      {
        question: 'What gets into old power steering fluid?',
        answer: ['Metal particles, debris, and moisture. The fluid also breaks down with time. The result is higher steering effort, noise, and early wear of the pump, the rack, or the gear.'],
      },
      {
        question: 'Can a warning lamp be the fluid?',
        answer: ['A power steering warning light is one of the signs, along with a whine or squeal while turning, a stiff or jerky wheel, a wet spot by the front axle or along the rack, vibration, and a pull or wander. A flush or a small repair often addresses them. Left alone, they can grow into a larger failure.'],
      },
    ],
    related: ['steering', 'wheel-alignment'],
    areaHeading: 'Power steering fluid service nearby',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Say whether the wheel whines, feels stiff, or leaks near the front axle, and whether a warning lamp is on.',
  },
  {
    slug: 'auto-lock',
    seoTitle: 'Auto lock repair in Wheat Ridge',
    headline: 'Auto lock repair in Wheat Ridge',
    metaDescription: 'Door lock repair in Wheat Ridge at Nichols Auto Repair. Actuators, linkage rods, key fobs, and wiring on manual and power locks.',
    imageAlt: 'Door lock actuator and metal linkage rods behind a removed door panel',
    imageCaption: 'Actuator and lock rods',
    summary: 'Auto lock repair at Nichols Auto Repair in Wheat Ridge traces the key fob, the key, and the interior button through the door lock actuator and the rods that move the latch.',
    sections: [
      {
        heading: 'Fob signals, the key, and the interior button',
        paragraphs: [
          ['A door can be locked or unlocked from a remote key fob, from the key in the door, or from an interior button. When that stops working, the driver can be locked out, or the vehicle can be left unsecured.'],
          ['The fob sends a radio signal. The key works the lock directly. The interior buttons send their own command. All three end at the door lock actuator, the part that moves the mechanism. Nichols Auto Repair diagnoses manual and electronic locks. Manual locks and electronic locks are both in the shop. The work has gone on in Wheat Ridge since 1974.'],
        ],
      },
      {
        heading: 'The actuator, the rods, and the latch',
        paragraphs: [
          ['Under the key latch is the actuator. The fob and the interior switch are what trigger it. From the actuator, metal rods run to the latch and to the knob on the door. When the actuator runs, those rods move the latch between locked and unlocked.'],
          ['Unlocked, the outside handle still pulls the latch, and the door opens. Locked, that handle is uncoupled from the latch, and someone outside cannot open the door. A worn actuator, a rod that has popped off, or a fault in the electronics stops the sequence.'],
          [
            'The repair may be the actuator, the wiring, the key fob, or the mechanical linkage. Electrical diagnosis for the circuit is related work, listed under ',
            { label: 'electrical', href: '/services/electrical/' },
            '. A broader ',
            { label: 'tune-up', href: '/services/tune-up/' },
            ' is a separate visit when the car is in for maintenance at the same time.',
          ],
        ],
      },
      {
        heading: 'One door, a click or grind, and a lockout',
        paragraphs: [
          [
            'Describe which doors respond and which command fails. The shop is at 5030 Kipling Street, Wheat Ridge, CO 80033, and also sees drivers from ',
            { label: 'Arvada', href: '/service-areas/arvada/' },
            ', ',
            { label: 'Edgewater', href: '/service-areas/edgewater/' },
            ', ',
            { label: 'Lakewood', href: '/service-areas/lakewood/' },
            ', and ',
            { label: 'Golden', href: '/service-areas/golden/' },
            '.',
          ],
        ],
        items: [
          ['The remote fob does not lock or unlock the doors'],
          ['Only some doors answer the lock command'],
          ['Clicking or grinding when the locks run'],
          ['Interior lock buttons do nothing'],
          ['Repeated lockouts'],
          ['Visible damage at the door lock mechanism'],
        ],
      },
    ],
    faqHeading: 'Questions about door lock repair',
    faqs: [
      {
        question: 'Where does the door lock actuator sit?',
        answer: ['Below the key latch. The fob or the interior switch triggers it, and the actuator then shifts the latch between locked and unlocked. The command can start as a radio signal from the fob, as a turn of the key, or as a press of the interior button.'],
      },
      {
        question: 'What do the metal rods connect?',
        answer: ['The rods run from the actuator to the door latch and to the knob on the door. A rod that has popped off lets the actuator run while the latch stays put. Unlocked, the outside handle still pulls the latch. Locked, the handle is uncoupled, so the door stays shut from the outside.'],
      },
      {
        question: 'Why might only some doors respond?',
        answer: ['A single door often points to that door actuator, its rods, or its wiring. When no door responds, the fob and the shared controls are checked as well. Clicking, grinding, dead interior buttons, repeated lockouts, and visible damage at the mechanism are the other clues.'],
      },
      {
        question: 'Do you repair manual locks and electronic locks?',
        answer: ['Yes. Both are diagnosed. The failed piece may be the actuator, the wiring, the key fob, or the mechanical linkage. The diagnosis does not depend on the badge.'],
      },
    ],
    related: ['electrical', 'tune-up'],
    areaHeading: 'Lock repair for Wheat Ridge and neighboring towns',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Say whether the fob, the key, or the interior button fails, and whether one door or every door is involved.',
  },
  {
    slug: 'windshield',
    seoTitle: 'Windshield repair in Wheat Ridge',
    headline: 'Windshield repair in Wheat Ridge',
    metaDescription: 'Windshield repair in Wheat Ridge at Nichols Auto Repair. Stone chips, star cracks, and bullseyes filled with resin before vibration and temperature make them spread.',
    imageAlt: 'Star crack and a bullseye chip in the outer layer of a windshield',
    imageCaption: 'Chip in the outer glass layer',
    summary: 'Windshield repair at Nichols Auto Repair in Wheat Ridge fills stone chips, star cracks, and bullseyes with resin. A long crack, a deep break, or damage in the line of sight is quoted as a replacement.',
    sections: [
      {
        heading: 'The windshield as a structural panel',
        paragraphs: [
          ['A chip or a crack is a safety problem as well as a mark on the glass. The windshield blocks wind and debris, and it is a structural part of the vehicle. Nichols Auto Repair has repaired windshields for Wheat Ridge drivers since 1974.'],
          ['The visit starts with an assessment of the damage. Resin goes on when the break is a repair candidate. The goals are a clearer view, a crack that stops growing, and glass that keeps its structural strength.'],
        ],
      },
      {
        heading: 'Stone chips, star cracks, and bullseyes',
        paragraphs: [
          ['These are the breaks the shop fills. A repairable surface crack is generally shorter than 6 inches. A break that has grown past that, one that has gone deep, or one sitting where the driver looks through the glass is discussed as a replacement.'],
          ['If the glass is replaced on a vehicle whose forward camera looks through the windshield, that camera may need calibration afterward. That electronic work sits alongside ', { label: 'electrical', href: '/services/electrical/' }, ' diagnosis when the car has those features.'],
        ],
        items: [
          ['A bullseye, the round mark a stone leaves in the glass'],
          ['A star crack spreading out from a chip'],
          ['An edge crack, or a small spot from an impact'],
          ['A surface crack that is still short, generally under 6 inches'],
        ],
      },
      {
        heading: 'Vibration, temperature, and moisture',
        paragraphs: [
          ['A small chip becomes a long crack when it is left alone. Early resin work is how a replacement is avoided. The glass is stressed by ordinary driving even on a smooth day.'],
        ],
        items: [
          ['Vibration coming up from the road'],
          ['Swings in temperature'],
          ['Water that reaches the break'],
          ['Flex from ordinary daily driving'],
        ],
      },
      {
        heading: 'Damage that calls for a new windshield',
        paragraphs: [
          [
            'Replacement is the recommendation when the break has grown long, gone deep, or landed where the driver looks out. The shop serves ',
            { label: 'Wheat Ridge', href: '/service-areas/wheat-ridge/' },
            ' and the surrounding towns, including ',
            { label: 'Arvada', href: '/service-areas/arvada/' },
            ', ',
            { label: 'Edgewater', href: '/service-areas/edgewater/' },
            ', ',
            { label: 'Lakewood', href: '/service-areas/lakewood/' },
            ', and ',
            { label: 'Golden', href: '/service-areas/golden/' },
            '.',
          ],
        ],
      },
    ],
    faqHeading: 'Questions about windshield repair',
    faqs: [
      {
        question: 'Which windshield damage can be filled?',
        answer: ['Bullseyes, star cracks, stone chips, edge cracks, small impact spots, and surface cracks that are generally shorter than 6 inches. Resin is used to clear the view, halt the spread, and keep the strength the laminated glass still has.'],
      },
      {
        question: 'What makes a chip grow?',
        answer: ['Road vibration, temperature changes, moisture, and the stress of daily driving. A chip left alone can become a crack that needs a full windshield replacement.'],
      },
      {
        question: 'When is a new windshield the right call?',
        answer: ['When the break is long, deep, or in the line of sight. The glass is assessed before any resin goes on, and that look decides between a fill and a replacement.'],
      },
      {
        question: 'Why does the glass matter to the structure of the car?',
        answer: ['The windshield blocks wind and debris, and it is also a structural panel in the body. A repair is meant to keep that strength as well as the view. After a replacement, a forward camera that looks through the glass may need calibration.'],
      },
    ],
    related: ['electrical'],
    areaHeading: 'Windshield repair for local drivers',
    areas: ['wheat-ridge', 'arvada', 'edgewater', 'golden', 'lakewood'],
    closing: 'Walk-ins are welcome. Describe the chip, about how long any crack has grown, and whether it sits in your line of sight.',
  },
];
