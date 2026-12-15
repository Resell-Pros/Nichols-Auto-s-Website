import type { ServiceArticle } from './types';

/**
 * Cooling and A/C articles. Facts come from the retired service pages.
 * Wording is original. Hours, the shop phone, and review claims stay off these objects.
 */
export const coolingArticles: ServiceArticle[] = [
  {
    slug: 'ac-compressor',
    seoTitle: 'A/C compressor repair in Wheat Ridge, CO',
    headline: 'A/C compressor repair in Wheat Ridge',
    metaDescription: 'A/C compressor repair in Wheat Ridge at Nichols Auto Repair. Belt drive, electromagnetic clutch, bearings, seals, and refrigerant leaks at the front of the engine.',
    imageAlt: 'A/C compressor on the front of an engine, with a grooved pulley, refrigerant lines, and a wiring connector',
    imageCaption: 'Compressor pulley and clutch',
    summary: 'The A/C compressor pressurizes refrigerant and keeps it moving so the cabin can give up heat. Nichols Auto Repair in Wheat Ridge inspects the belt drive, the clutch, and leaks at the housing before a compressor is replaced.',
    sections: [
      {
        heading: 'Belt drive at the front of the engine',
        paragraphs: [
          ['The compressor sits at the front of the engine and is turned by a belt. It raises refrigerant pressure, then sends that refrigerant into the condenser beside the radiator.'],
          ['A receiver/dryer takes moisture out of the refrigerant before the refrigerant circulates again. Moisture left in the loop is what starts corrosion. Chevrolet, Ford, Honda, and GM use this layout, and so do the other makes that come into the Wheat Ridge shop.'],
        ],
      },
      {
        heading: 'The electromagnetic clutch',
        paragraphs: [
          ['An electromagnetic clutch locks the compressor to the belt only after you ask for cold air. The rest of the time the pulley can freewheel, so the compressor pumps only on request and the drive uses less energy.'],
          ['A clutch that stays locked after you switch the system off wears much faster and needs attention soon. Once the clutch or the belt is dragging, those parts wear early, and the vents stop delivering cold air.'],
        ],
      },
      {
        heading: 'Bearing noise, low pressure, and a leak up front',
        paragraphs: [
          ['Wear inside the compressor shows up as noise, weak cooling, or refrigerant escaping at the front of the engine. The inspection covers the compressor, the clutch, and the rest of the A/C loop so the repair matches the failed piece. A full compressor replacement is the path when the unit itself is done.'],
        ],
        items: [
          ['A grind, a squeal, or a rattle under the hood, from a compressor bearing letting go or a clutch locked solid'],
          ['Warm or weak airflow, when the compressor is failing to build the pressure that moves refrigerant'],
          ['Refrigerant escaping at the front of the engine, where a seal or the housing has been damaged'],
        ],
      },
      {
        heading: 'Compressor work alongside engine service',
        paragraphs: [
          ['Drivers come from Wheat Ridge, Arvada, Edgewater, Lakewood, and Golden. Nichols Auto Repair has worked on these systems since 1974. Compressor diagnosis sits next to ', { label: 'engine repair', href: '/services/engine-repair/' }, ' and ', { label: 'scheduled maintenance', href: '/services/scheduled-maintenance/' }, ' when the car is already in for other under-hood work.'],
          ['The ', { label: 'auto air conditioning', href: '/services/air-conditioning/' }, ' page covers the rest of the loop, including the condenser and a low refrigerant charge.'],
        ],
      },
    ],
    faqHeading: 'Questions about the A/C compressor',
    faqs: [
      {
        question: 'When does the compressor clutch engage?',
        answer: ['The electromagnetic clutch engages only after you request cold air. A clutch that stays engaged once the system is off wears quickly and should be checked.'],
      },
      {
        question: 'What does a squeal, grind, or rattle mean?',
        answer: ['A grind, a squeal, or a rattle can be a compressor bearing letting go, or a clutch that has locked. A dragging compressor also wears the drive belt early.'],
      },
      {
        question: 'Why is the air warm if the compressor still spins?',
        answer: ['Warm or weak air can mean the compressor is not making enough pressure to move refrigerant. The seal, the housing, and the rest of the loop are checked before the compressor is condemned. Related detail is on the ', { label: 'auto air conditioning repair', href: '/services/air-conditioning/' }, ' page.'],
      },
      {
        question: 'Where do compressor leaks usually show?',
        answer: ['At the front of the engine. Refrigerant there often traces to a seal or the compressor housing.'],
      },
    ],
    related: ['air-conditioning', 'engine-repair', 'scheduled-maintenance', 'cooling-system'],
  },
  {
    slug: 'air-conditioning',
    seoTitle: 'Auto air conditioning repair in Wheat Ridge, CO',
    headline: 'Auto air conditioning repair in Wheat Ridge',
    metaDescription: 'Auto air conditioning repair in Wheat Ridge at Nichols Auto Repair. Refrigerant, condenser, receiver/dryer, compressor belt, cabin moisture, vent odors, and recharge.',
    imageAlt: 'A/C manifold gauges with blue and red dials and service hoses connected at the engine bay',
    imageCaption: 'Manifold gauges on an A/C service',
    summary: 'Auto air conditioning carries cabin heat away with refrigerant. Nichols Auto Repair in Wheat Ridge diagnoses leaks, a weak condenser, a broken compressor belt, moisture, and odor so the system can cool through a Jefferson County summer.',
    sections: [
      {
        heading: 'Refrigerant, the compressor, and the condenser',
        paragraphs: [
          ['A car A/C system follows the same idea as a house unit, packed under the hood and behind the dash. As refrigerant boils from liquid into vapor, it takes heat out of the cabin air. The compressor then raises the pressure of that vapor.'],
          ['The condenser, near the radiator, gives the heat off to outside air, and the refrigerant becomes liquid again so the cycle can continue. A leak, a worn part, or a low refrigerant charge interrupts that cycle and the vents stop cooling. Dodge, Chevrolet, Toyota, and GM are common in the bay, and other makes are tested the same way.'],
        ],
      },
      {
        heading: 'The receiver/dryer and moisture',
        paragraphs: [
          ['A receiver/dryer strips moisture out of the refrigerant. Moisture left behind corrodes parts and damages the system. When cooling has faded, that dryer is part of the inspection along with the charge and the condenser.'],
          ['A recharge is part of A/C service when the charge is actually low. The leak that let the refrigerant out is located first, because a refrigerant leak is a chemical leak and needs to be handled promptly. Diagnostics, recharge, and repair are all done at the Wheat Ridge shop, which has been here since 1974.'],
        ],
      },
      {
        heading: 'Warm vents, noise, odor, and a damp cabin',
        paragraphs: [
          ['Tell us which of these you noticed on the drive through Wheat Ridge, Arvada, Edgewater, Lakewood, or Golden. The pattern points at different parts.'],
        ],
        items: [
          ['Air that stays warm, often from a charge that is low, a condenser that is not rejecting heat, or a compressor belt that has snapped'],
          ['Noise that shows up with the A/C running, from the compressor failing, refrigerant that has been contaminated, or lubricant that does not belong in the system'],
          ['Moisture inside the cabin, from debris or standing water caught in the A/C case'],
          ['A foul smell at the vents, from bacteria or mold that grew while the system sat unused'],
          ['A refrigerant leak, which is a chemical leak and needs prompt repair'],
        ],
      },
      {
        heading: 'Shade, covers, and a cracked window until the repair',
        paragraphs: [
          ['These steps lower the cabin temperature while the A/C is down. They leave the refrigerant system as it is. The repair is still what makes Jefferson County heat bearable on the road.'],
        ],
        items: [
          ['Put a sunshade or visor in the windshield'],
          ['Choose a shaded spot, or run a small solar fan while the car is parked'],
          ['Leave the windows open a crack so heat can drift out'],
          ['Drape towels or blankets over the seats and the steering wheel'],
          ['Cover the dash so the panel takes less sun'],
          ['Use a garage when one is available'],
        ],
      },
    ],
    faqHeading: 'Questions about auto air conditioning repair',
    faqs: [
      {
        question: 'How does the car A/C make the cabin cooler?',
        answer: ['Refrigerant takes on cabin heat as it boils from liquid to vapor. The compressor raises the pressure, the condenser near the radiator releases the heat, and a receiver/dryer pulls moisture out so the parts do not corrode.'],
      },
      {
        question: 'Why do the vents smell bad?',
        answer: ['Bacteria or mold can collect in a system that has sat unused. A sour smell from the vents is that growth, and it is separate from a refrigerant leak.'],
      },
      {
        question: 'Why is the carpet damp with the A/C on?',
        answer: ['Debris or standing water in the A/C case can leave the cabin damp. That finding is checked along with the refrigerant circuit.'],
      },
      {
        question: 'Can the system be recharged?',
        answer: ['Yes. A recharge follows the leak check. Warm air can also come from a low charge, a condenser that is not rejecting heat, or a compressor belt that has snapped. The ', { label: 'A/C compressor', href: '/services/ac-compressor/' }, ' page covers the pump and clutch in more detail.'],
      },
    ],
    related: ['ac-compressor', 'cooling-system', 'engine-repair'],
  },
  {
    slug: 'cooling-system',
    seoTitle: 'Cooling system repair in Wheat Ridge, CO',
    headline: 'Cooling system repair in Wheat Ridge',
    metaDescription: 'Cooling system repair in Wheat Ridge at Nichols Auto Repair. Radiator, water pump, thermostat, hoses, sludge, and green, pink, or yellow coolant leaks.',
    imageAlt: 'Cooling-system pressure tester on a coolant reservoir holding pink coolant, with a gauge in the engine bay',
    imageCaption: 'Pressure test at the coolant reservoir',
    summary: 'The cooling system holds the engine at a safe temperature. Nichols Auto Repair in Wheat Ridge traces overheating to the radiator, the water pump, the thermostat, or the hoses before the heat damages the engine.',
    sections: [
      {
        heading: 'Antifreeze on its way through the engine',
        paragraphs: [
          ['Coolant, which is antifreeze mixed for the engine, circulates through the block and picks up extra heat. The pump sends that hot coolant into the radiator. A fan drives air across the fins, and the cooler fluid returns to the engine.'],
          ['Cars, trucks, and SUVs all depend on that loop, whether the badge is Dodge, Chevrolet, Toyota, GM, or another make. Commuting through Wheat Ridge, Arvada, Edgewater, Lakewood, or Golden is hard on a system that is already low or restricted. An engine that overheats is at risk of serious damage.'],
        ],
      },
      {
        heading: 'Radiator, water pump, thermostat, hoses, and tubes',
        paragraphs: [
          ['A typical cooling system is these parts working together. The inspection looks at the radiator, the water pump, the hoses, and the thermostat to see which one has stopped doing its job.'],
        ],
        items: [
          ['Radiator: passes the coolant heat out to the air around the car'],
          ['Water pump: keeps coolant moving between the engine and the radiator'],
          ['Thermostat: meters flow as the coolant warms and cools'],
          ['Hoses and tubes: the lines that move coolant from part to part'],
        ],
      },
      {
        heading: 'Mineral deposits and sludge',
        paragraphs: [
          ['Minerals and sludge build up in the passages. Flow slows, pressure rises, and that pressure can damage the water pump, the radiator, and the thermostat. The ', { label: 'water pump', href: '/services/water-pump/' }, ' and ', { label: 'radiator repair', href: '/services/radiator-repair/' }, ' pages go further into those two parts.'],
          ['Nichols Auto Repair has diagnosed cooling systems in Wheat Ridge since 1974. Catching a restriction or a small leak is the reason for the inspection, before the gauge climbs on a grade.'],
        ],
      },
      {
        heading: 'A hot gauge, colored puddles, residue, and steam',
        paragraphs: [
          ['Any one of these is a reason to have the system checked. Steam means stop.'],
        ],
        items: [
          ['A temperature gauge that stays high: the coolant is low, or the cooling system is malfunctioning'],
          ['A puddle that is green, pink, or yellow: coolant is leaving the system'],
          ['Chalky white residue, rust, or a stain around the radiator or across the engine bay: a leak, or a system that is failing'],
          ['Steam under the hood: stop in a safe place right away and leave the coolant cap closed until the engine has cooled'],
        ],
      },
    ],
    faqHeading: 'Questions about cooling system repair',
    faqs: [
      {
        question: 'What color is a coolant leak?',
        answer: ['A puddle is often green, pink, or yellow. Chalky white residue, rust, or a stain around the radiator or across the engine bay can mark a leak that has been drying there.'],
      },
      {
        question: 'Which parts are inspected?',
        answer: ['The radiator, the water pump, the hoses, and the thermostat. Hoses and tubes move coolant from part to part. The thermostat meters flow as temperature changes. The pump keeps coolant moving, and the radiator passes the heat to the air.'],
      },
      {
        question: 'What does sludge do to the cooling system?',
        answer: ['Scale and sludge narrow the passages and drive the pressure up. That pressure is hard on the water pump, the radiator, and the thermostat.'],
      },
      {
        question: 'What should I do if steam comes from the hood?',
        answer: ['Pull over immediately. Leave the coolant cap closed until the engine has cooled, then arrange to have the cooling system checked. The shop is in Wheat Ridge, 80033.'],
      },
    ],
    related: ['radiator-repair', 'water-pump', 'radiator-hose', 'engine-repair'],
  },
  {
    slug: 'radiator-hose',
    seoTitle: 'Radiator hose replacement in Wheat Ridge, CO',
    headline: 'Radiator hose replacement in Wheat Ridge',
    metaDescription: 'Radiator hose replacement in Wheat Ridge at Nichols Auto Repair. Upper and lower hoses, clamps, internal wear, turbulators, and a 4-year or 50,000 to 75,000 mile interval.',
    imageAlt: 'Gloved hand squeezing a black radiator hose next to a metal hose clamp',
    imageCaption: 'Radiator hose and clamp',
    summary: 'Radiator hoses carry coolant between the engine, the radiator, and the water pump. Nichols Auto Repair in Wheat Ridge replaces hoses that leak, bulge, or have gone soft before a burst overheats the engine.',
    sections: [
      {
        heading: 'The upper hose and the lower hose',
        paragraphs: [
          ['The engine makes intense heat on every drive. The hoses are high-temperature rubber lines that move coolant among the engine, the radiator, and the water pump. If one cracks, leaks, or opens, cooling can collapse and the engine can overheat.'],
          ['Hot coolant leaves the engine and enters the radiator. The fan and air through the grille cool that fluid, and the cooler fluid goes back into the engine. Some radiators use turbulators, small fins that churn the coolant and put more of it against the tube wall, which improves cooling.'],
        ],
        subsections: [
          {
            heading: 'Upper radiator hose',
            paragraphs: [
              ['The upper hose leaves the engine at the upper outlet and runs across to the radiator. It carries coolant that still holds engine heat.'],
            ],
          },
          {
            heading: 'Lower radiator hose',
            paragraphs: [
              ['The lower hose leaves the radiator and feeds the water pump. It returns coolant that has already passed through the core.'],
            ],
          },
        ],
      },
      {
        heading: 'Heat, pressure, vibration, and wear inside the rubber',
        paragraphs: [
          ['The hoses are built for heat, pressure, and engine vibration. They still wear out, and they often deteriorate from the inside, so the outside can look acceptable until the hose fails. That is why an inspection beats waiting for a split.'],
        ],
        items: [
          ['Coolant on the ground, green or orange in color'],
          ['An engine that overheats, which needs attention right away'],
          ['Low-coolant warnings that return, or coolant you are adding more often'],
          ['A bulge, a crack, or a soft spot in the hose'],
          ['Vapor coming out from around the hood'],
        ],
      },
      {
        heading: 'Mineral scale, clamps, and the rest of the cooling check',
        paragraphs: [
          ['Minerals carried in the coolant settle inside the radiator, choke the flow, and push the pressure up. That pressure reaches the water pump, the thermostat, and the hoses. A hose visit includes a cooling-system inspection, not only the rubber that looks worst.'],
          ['Honda, Chevrolet, Ford, GM, and other makes are serviced here. The same visit can include ', { label: 'water pump', href: '/services/water-pump/' }, ' work or a coolant exchange when the fluid or the pump calls for it. Nichols Auto Repair has done cooling work in Jefferson County since 1974.'],
        ],
        items: [
          ['How the coolant looks, and whether the level is holding'],
          ['Whether the water pump is still moving coolant'],
          ['Whether the radiator is cooling, and whether it leaks'],
          ['Whether the thermostat opens and closes with temperature'],
          ['Whether the clamps and the joints they hold are tight'],
        ],
      },
      {
        heading: 'A 4-year or 50,000 to 75,000 mile replacement point',
        paragraphs: [
          ['Radiator hoses are replaced about every 4 years, or between 50,000 and 75,000 miles, so a sudden failure does not turn into an overheat. If a hose is already leaking or soft, it comes off at this visit rather than waiting for that mileage.'],
          ['The shop is in Wheat Ridge, 80033. The broader cooling loop is described on the ', { label: 'cooling system repair', href: '/services/cooling-system/' }, ' page.'],
        ],
      },
    ],
    faqHeading: 'Questions about radiator hose replacement',
    faqs: [
      {
        question: 'What is the difference between the upper and lower hose?',
        answer: ['The upper hose leaves the engine at the upper outlet and runs across to the radiator with coolant that is still hot. The lower hose leaves the radiator and feeds the water pump with coolant that has already been through the core.'],
      },
      {
        question: 'How often should radiator hoses be replaced?',
        answer: ['About every 4 years, or between 50,000 and 75,000 miles. A hose that is bulging, cracked, soft, or leaking is replaced when it is found, even if that mileage has not arrived.'],
      },
      {
        question: 'Can a hose fail with no crack on the outside?',
        answer: ['Yes. Radiator hoses often deteriorate from the inside. A leak of green or orange coolant, repeated low-coolant warnings, overheating, or steam can show up before the outside looks ruined.'],
      },
      {
        question: 'What else is checked with the hoses?',
        answer: ['Coolant appearance and level, whether the water pump is moving coolant, whether the radiator cools and leaks, whether the thermostat is opening, and whether the clamps are tight. Mineral scale inside the radiator can raise pressure on all of those parts.'],
      },
    ],
    related: ['cooling-system', 'water-pump', 'radiator-repair'],
  },
  {
    slug: 'radiator-repair',
    seoTitle: 'Radiator repair in Wheat Ridge, CO',
    headline: 'Radiator repair in Wheat Ridge',
    metaDescription: 'Radiator repair in Wheat Ridge at Nichols Auto Repair. Heat-exchanger leaks, flush, heater core, radiator fan, coolant reservoir, and overheating damage.',
    imageAlt: 'Technician with a flashlight inspecting the fins of a radiator in the engine bay',
    imageCaption: 'Inspecting the radiator fins',
    summary: 'The radiator dumps heat that coolant picked up in the engine. Nichols Auto Repair in Wheat Ridge repairs leaks, flow problems, and the parts around the radiator so the engine does not overheat.',
    sections: [
      {
        heading: 'A heat exchanger at the front of the vehicle',
        paragraphs: [
          ['The radiator is the heat exchanger mounted at the front. Coolant picks up heat while it travels through the engine, then gives that heat up in the radiator. Air through the grille does the cooling, and a fan helps on most cars when traffic is slow. The coolant then returns to the engine and the temperature stays in range.'],
          ['Once the radiator falls behind, the engine overheats and internal damage follows. Dodge, Chevrolet, Toyota, GM, and other makes are inspected the same way. Bring the vehicle in when you suspect the radiator so the cause can be found early.'],
        ],
      },
      {
        heading: 'A climbing gauge, steam, and bright coolant under the front',
        paragraphs: [
          ['These are the warnings drivers usually notice first. The color of the puddle and where it sits help separate a cracked radiator from a hose connection.'],
        ],
        items: [
          ['The gauge climbing past its normal mark, which can mean the radiator is no longer shedding heat well'],
          ['Steam off the hood, which means the engine is overheating. Stop in a safe spot and have the radiator or the cooling system checked right away'],
          ['Bright coolant under the front of the car, in green, orange, or pink, from a crack in the radiator or a hose joint that is letting go'],
          ['Coolant you keep adding, which can be a leak or a problem inside the radiator or a part tied to it'],
        ],
      },
      {
        heading: 'A warped head, a blown gasket, or a seized engine',
        paragraphs: [
          ['Overheating can leave the engine head warped, the head gasket blown, or the engine seized. Repairing or replacing the radiator while it is the failed part is how that larger damage is avoided. More miles raise the chance of internal buildup, corrosion, and impact damage.'],
          ['If the overheat has already reached the engine, that side of the job is covered with ', { label: 'engine repair', href: '/services/engine-repair/' }, '. A radiator that is too far gone is covered on the ', { label: 'radiator replacement', href: '/services/radiator-replacement/' }, ' page.'],
        ],
      },
      {
        heading: 'Flush, leak repair, heater core, fan, and reservoir',
        paragraphs: [
          ['Radiator service here can be a flush, a hose replacement, a leak repair, or a complete radiator installation. The parts that share the cooling circuit are looked at with it. Nichols Auto Repair has done this work for Wheat Ridge, Arvada, Edgewater, and Lakewood since 1974.'],
        ],
        items: [
          ['Water pumps, which keep coolant moving after the radiator has cooled it'],
          ['Thermostats, which decide when that coolant flows'],
          ['Radiator fans, which pull air through the core at low road speed'],
          ['Heater cores, which use the same coolant to warm the cabin'],
          ['Coolant reservoirs, which hold the extra volume as the coolant expands'],
        ],
      },
    ],
    faqHeading: 'Questions about radiator repair in Wheat Ridge',
    faqs: [
      {
        question: 'What can overheating do to the engine?',
        answer: ['The engine head can warp, the head gasket can blow, or the engine can seize. That is why a radiator leak or a hot gauge is checked before the engine is damaged. ', { label: 'Engine repair', href: '/services/engine-repair/' }, ' is the path if the overheat has already hurt the engine.'],
      },
      {
        question: 'What do green, orange, or pink puddles mean?',
        answer: ['Coolant under the front is often green, orange, or pink. That puddle can come from a crack in the radiator or a hose joint that is letting go. Adding coolant over and over points to a leak or a problem inside the radiator.'],
      },
      {
        question: 'Is every radiator job a replacement?',
        answer: ['The visit can be a radiator flush, a hose replacement, a leak repair, or a full installation. The ', { label: 'radiator hose', href: '/services/radiator-hose/' }, ' page covers the hoses. Replacement is its own job when the radiator itself is finished.'],
      },
      {
        question: 'Which nearby parts are checked with the radiator?',
        answer: ['The check includes the heater core, the coolant reservoir, the radiator fan, the thermostat, and the water pump. The fan and the air moving through the grille are what cool the coolant once it is in the radiator.'],
      },
    ],
    related: ['radiator-replacement', 'radiator-hose', 'water-pump', 'cooling-system'],
  },
  {
    slug: 'radiator-replacement',
    seoTitle: 'Radiator replacement in Wheat Ridge, CO',
    headline: 'Radiator replacement in Wheat Ridge',
    metaDescription: 'Radiator replacement in Wheat Ridge at Nichols Auto Repair. Cracks, rust, swollen fins, collision damage, milky coolant, a pressure check, and a drive to confirm temperature.',
    imageAlt: 'A new radiator with black end tanks standing in front of a truck in a repair shop',
    imageCaption: 'Replacement radiator before installation',
    summary: 'A radiator that is cracked, corroded, or leaking past repair is replaced so the engine can cool again. Nichols Auto Repair in Wheat Ridge matches the radiator to the vehicle, then pressure-tests and road-tests the system.',
    sections: [
      {
        heading: 'Cracks, rust, swollen fins, and collision damage',
        paragraphs: [
          ['A hose or a minor leak can be repaired on its own. Corrosion and internal damage are when the radiator is replaced. Passenger cars, pickups, SUVs, and fleet trucks in light-duty service are all in this work, including high-performance and heavy-duty cooling systems. Toyota, GM, and the other major makes are fitted with a radiator matched to that vehicle.'],
          ['If coolant is being added often, or the engine will not stay cool, the radiator can lose the ability to keep the engine cool. Nichols Auto Repair has replaced radiators for Wheat Ridge, Arvada, Edgewater, and Lakewood since 1974.'],
        ],
        items: [
          ['Coolant that keeps showing up under the front of the vehicle'],
          ['Cracks you can see, plus rusting or corrosion across the core or the tanks'],
          ['An engine that still runs hot after a coolant top-off and a hose check'],
          ['Coolant turned brown or milky, which points to rust inside the system or oil mixed into the coolant'],
          ['Fins that have warped or swollen'],
          ['A core bent or punctured after a hit to the front of the vehicle'],
        ],
      },
      {
        heading: 'Brown coolant, milky coolant, and oil in the system',
        paragraphs: [
          ['Brown or milky coolant means rust inside the cooling system or oil mixed into the coolant. Rust and corrosion through the radiator are reasons the radiator is replaced. Oil in the coolant is traced as well, because a new radiator and fresh coolant would leave that contamination still entering from the engine.'],
          ['That engine-side finding is handled with ', { label: 'engine repair', href: '/services/engine-repair/' }, ' when the oil is coming from a gasket or a crack, not only from a tired radiator. A radiator that can still be repaired is described on the ', { label: 'radiator repair', href: '/services/radiator-repair/' }, ' page.'],
        ],
      },
      {
        heading: 'Drain, disposal, hoses, clamps, and the new radiator',
        paragraphs: [
          ['The replacement follows a set order so the new radiator is not installed onto worn connections or old coolant. The water pump, the radiator fan, and the overflow tank are checked so the rest of the loop is sealed and actually moving coolant.'],
        ],
        steps: [
          { title: 'Empty the system', text: ['Old coolant is drained before the radiator is unbolted.'] },
          { title: 'Take the failed radiator out', text: ['The bad radiator comes off and is disposed of.'] },
          { title: 'Hoses, clamps, and the thermostat', text: ['Hoses, clamps, and thermostat parts that have worn out are checked and changed.'] },
          { title: 'Fit the radiator for that vehicle', text: ['A radiator matched to the vehicle goes in, and fresh coolant is poured back.'] },
          { title: 'Pressure-test, then drive', text: ['The cooling system is pressure-tested, then the vehicle is road-tested to confirm it holds temperature.'] },
        ],
      },
      {
        heading: 'Cylinder heads, the head gasket, the pump, and the thermostat',
        paragraphs: [
          ['Leave a failing radiator in place and the cylinder heads can warp, a head gasket can blow, the water pump and the thermostat can be damaged, and the engine can fail. Replacing the radiator once those signs are present interrupts that chain.'],
          ['The ', { label: 'water pump', href: '/services/water-pump/' }, ' and the ', { label: 'cooling system', href: '/services/cooling-system/' }, ' are checked with the radiator so a second fault is not left in the loop.'],
        ],
      },
    ],
    faqHeading: 'Questions about radiator replacement',
    faqs: [
      {
        question: 'When is the radiator replaced instead of repaired?',
        answer: ['When coolant keeps appearing under the front, when the core or tanks are cracked, rusty, or corroded, when the fins have warped or swollen, when a hit to the front of the vehicle bent the core, or when the engine still runs hot after a top-off and a hose check. A small leak or a tired hose can be repaired on its own.'],
      },
      {
        question: 'What does brown or milky coolant mean?',
        answer: ['Brown coolant points to rust inside the system. Milky coolant points to oil mixed in. Rust through the radiator is a replacement case. Oil in the coolant is traced so a new radiator is not asked to hide an engine problem.'],
      },
      {
        question: 'What does the replacement include?',
        answer: ['Old coolant is drained, the bad radiator comes out and is disposed of, worn hoses, clamps, and thermostat parts are changed, a radiator matched to the vehicle goes in, and fresh coolant is added. The system is then pressure-tested and road-tested. The water pump, the radiator fan, and the overflow tank are checked so nothing else is leaking.'],
      },
      {
        question: 'What happens if a bad radiator stays in the car?',
        answer: ['The engine can overheat enough to warp the cylinder heads, blow a head gasket, damage the water pump and thermostat, or fail entirely. Passenger cars, pickups, SUVs, and fleet trucks in light-duty service, including heavy-duty cooling systems, are replaced the same way once the radiator is the failed part.'],
      },
    ],
    related: ['radiator-repair', 'cooling-system', 'water-pump', 'engine-repair'],
  },
  {
    slug: 'water-pump',
    seoTitle: 'Water pump replacement in Wheat Ridge, CO',
    headline: 'Water pump replacement in Wheat Ridge',
    metaDescription: 'Water pump replacement in Wheat Ridge at Nichols Auto Repair. Weep-hole leaks, pulley noise, timing-belt drive, and engines that run around 195 to 220 degrees.',
    imageAlt: 'A water pump on a workbench, showing the impeller, gasket face, and mounting holes',
    imageCaption: 'Water pump impeller and gasket face',
    summary: 'The water pump keeps coolant moving through the radiator, the engine block, and the hoses. Nichols Auto Repair in Wheat Ridge replaces pumps that leak, howl, or stop circulating before the engine overheats.',
    sections: [
      {
        heading: '195 to 220 degrees, and higher in summer',
        paragraphs: [
          ['Engine temperature commonly sits around 195 to 220 degrees, and summer pushes it higher. Coolant is water mixed with antifreeze, and that mix is what carries the heat. Dodge, GM, Toyota, Chevrolet, and other makes all depend on the pump to keep it moving so the engine stays in that band.'],
          ['A pump that is left to fail can leak coolant or lead to engine failure. Drivers bring them in from Wheat Ridge, Arvada, Edgewater, Lakewood, and Golden.'],
        ],
      },
      {
        heading: 'Timing-belt drive and the path through the block',
        paragraphs: [
          ['The pump draws coolant from the radiator, pushes it through the engine, and sends it back to the radiator so the cycle can start again. On many engines the timing belt is what turns the pump. When the belt and the pump share that drive, the belt is part of the plan. That job is written up under ', { label: 'timing belt replacement', href: '/services/timing-belt/' }, '.'],
          ['Gaskets and seals on the pump can crack or break, and those pieces are replaced when they are the failure. When the pump itself is finished, the pump is replaced. A pump that stops circulating can overheat the engine far enough to damage the cylinder heads. That engine damage is handled with ', { label: 'engine repair', href: '/services/engine-repair/' }, '.'],
        ],
      },
      {
        heading: 'Green puddles, a weep hole, and a wobbling pulley',
        paragraphs: [
          ['These are the signs the pump needs repair or replacement. A piece of cardboard under a drip will keep the stain off the driveway or the garage floor until the vehicle is in the shop.'],
        ],
        items: [
          ['Green coolant under the car, which means the cooling system is losing fluid'],
          ['A gauge that climbs, because too little coolant is moving through the block. Should that happen on the road, get the vehicle in promptly'],
          ['A whine in a high pitch, or a grind in a low pitch, from a pulley that wobbles and upsets the fan belt. Acceleration usually makes that sound louder'],
          ['Water at the front of the engine. Many pumps have a weep hole, a small outlet that drips once the seal starts to go'],
          ['A crust of minerals, rust, or other contamination on the pump, which points to coolant that does not match the engine and makes temperature harder to hold'],
        ],
      },
      {
        heading: 'Steam, the hood, and a tow',
        paragraphs: [
          ['Steam means the engine is overheating. Pull over, shut the engine off, and open the hood. Leave the coolant cap closed, and have the vehicle towed rather than trying to finish the trip.'],
          ['Nichols Auto Repair has repaired water pumps in Wheat Ridge, 80033, since 1974. ', { label: 'Scheduled maintenance', href: '/services/scheduled-maintenance/' }, ' and ', { label: 'engine repair', href: '/services/engine-repair/' }, ' are available on the same visit when the cooling system needs more than the pump. The rest of the loop is on the ', { label: 'cooling system repair', href: '/services/cooling-system/' }, ' page.'],
        ],
      },
    ],
    faqHeading: 'Questions about water pump replacement',
    faqs: [
      {
        question: 'What temperature should the engine run?',
        answer: ['A typical running temperature is 195 to 220 degrees, hotter still in summer. The coolant is water blended with antifreeze. The pump keeps that blend moving through the radiator, the block, and the hoses.'],
      },
      {
        question: 'What is a weep hole?',
        answer: ['Many pumps have a small outlet, the weep hole, that drips once the seal starts to go. Water at the front of the engine is that drip. Green coolant under the car is the other leak clue. A piece of cardboard under it keeps the stain off the driveway or garage floor until the pump is repaired.'],
      },
      {
        question: 'Why does the noise get louder when I accelerate?',
        answer: ['A high whine or a low grind can come from a pulley that wobbles and upsets the fan belt. The sound usually grows as you accelerate. On many engines the timing belt is what turns the pump.'],
      },
      {
        question: 'What if the pump is crusted with minerals?',
        answer: ['A crust of minerals, rust, or contamination on the pump usually means the coolant did not match the engine, and temperature is harder to hold. The refill is the coolant that engine specifies. Cracked gaskets and seals are replaced, and the whole pump is replaced when the pump is the failed part.'],
      },
      {
        question: 'What should I do if I see steam?',
        answer: ['Pull over, shut the engine off, and open the hood. Leave the coolant cap closed and arrange a tow. Steam means the engine is overheating, and driving farther can lead to engine failure.'],
      },
    ],
    related: ['cooling-system', 'timing-belt', 'radiator-hose', 'engine-repair'],
  },
];
