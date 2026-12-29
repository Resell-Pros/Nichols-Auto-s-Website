// Separate model-specific claims from code-level possibilities. Never import invoices here.
type Pair = [string, string];
type Shared = {
  headline: string;
  lead: string;
  code: string;
  services: string[];
  sources: Pair[];
};
export type ModelGuide = Shared & {
  make: string;
  model: string;
  group: string;
  slug: string;
  scope: string;
  facts: Pair[];
  sections: Pair[];
};
export type CodeGuide = Shared & {
  name: string;
  warning?: string;
  symptoms: string;
  possible: Pair[];
  diagnosis: string;
  question: string;
  answer: string;
};

export const safety = "If the light flashes, the engine shakes badly, you see smoke or the vehicle overheats, pull over as soon as it’s safe, switch off the engine and arrange a tow. With a steady light and no other symptoms, call promptly to discuss the next step. A code alone can’t tell us whether it’s safe to keep driving.";
export const technicians = "At Nichols Auto Repair, each of our A-level diagnostic technicians has more than 20 years of experience. We regularly upgrade our professional scan tools so we can look beyond the code and see how your vehicle’s systems respond.";
export const models: ModelGuide[] = [
  {
    "make": "Jeep",
    "model": "Grand Cherokee",
    "group": "domestic",
    "slug": "grand-cherokee",
    "scope": "2012 · 3.6L V6",
    "code": "P0302",
    "headline": "Why does my Grand Cherokee still shake after a tune-up?",
    "lead": "If you’ve already paid for spark plugs and the same misfire came back, bring the last invoice and any codes you have. A repeat misfire on cylinder two gives us a more specific question to answer. Is that cylinder getting a spark and fuel, and can it hold pressure?",
    "facts": [
      [
        "Engine identification",
        "2012 Grand Cherokee, 3.6L V6. The misfire bulletin below is specific to sales code ERB."
      ],
      [
        "Oil and filter",
        "6 US qt with filter. Jeep specifies API-certified SAE 5W-30 meeting MS-6395 for this engine."
      ]
    ],
    "sections": [
      [
        "Does P0302 mean my Jeep needs a cylinder head?",
        "No. On certain 2011–2013 Grand Cherokees with the 3.6L ERB engine, Chrysler documented a reason to check whether a cylinder is losing pressure. That matters when the same misfire returns. A technician can compare the ignition and fuel readings with mechanical test results before discussing a cylinder head. The bulletin alone doesn’t establish a failure or current warranty coverage."
      ],
      [
        "The temperature climbed, too. Does that change the appointment?",
        "Yes. Tell us whether the temperature rose before the shaking began, whether coolant has been disappearing and whether the Jeep has been towed in before. We’ll include the cooling system in the conversation. If the engine is overheating, stop safely, switch it off and arrange a tow."
      ],
      [
        "Is that vibration coming from the brakes?",
        "A rough idle while parked is a different clue from a pulse in the pedal only while slowing down. Tell us which you’ve noticed. If there’s also a clunk over bumps, mention it so we can plan time to inspect the suspension."
      ]
    ],
    "services": [
      "cooling-system",
      "brake-repair",
      "suspension"
    ],
    "sources": [
      [
        "2012 Jeep owner’s manual · fluid capacities",
        "https://vehicleinfo.mopar.com/assets/publications/en-us/Jeep/2012/Grand_Cherokee/335.pdf#page=624"
      ],
      [
        "Chrysler bulletin 09-002-14 Rev. A",
        "https://static.nhtsa.gov/odi/tsbs/2014/MC-10229945-9999.pdf"
      ]
    ]
  },
  {
    "make": "Ford",
    "model": "Escape",
    "group": "domestic",
    "slug": "escape",
    "scope": "2017 · 1.5L EcoBoost",
    "code": "P0302",
    "headline": "My Escape runs rough on startup and keeps losing coolant. Are the two related?",
    "lead": "They can be. If your Escape shakes after sitting overnight and the coolant level keeps dropping, mention both when you call. Even if it runs smoothly by the time you get to Wheat Ridge, that first minute can tell us where to start.",
    "facts": [
      [
        "Engine and timing belt",
        "2017 1.5L EcoBoost. Ford lists timing belt replacement at 150,000 miles under its normal maintenance schedule."
      ],
      [
        "Oil and filter",
        "The U.S. owner’s manual lists 4.3 US qt with filter and SAE 5W-20 meeting Ford WSS-M2C945-A."
      ]
    ],
    "sections": [
      [
        "I have a misfire code. Why ask about coolant?",
        "Ford documented coolant entering a cylinder on some 2017–2019 Escapes with the 1.5L EcoBoost built through April 8, 2019. A misfire, low coolant or white exhaust smoke can be clues. We need to check the engine, build date and test results before that bulletin can explain your symptoms. If the engine overheats or you see smoke, pull over safely, shut it off and arrange a tow."
      ],
      [
        "My invoice says “drive belt.” Is the timing belt done?",
        "Those are separate items on Ford’s schedule. If an invoice lists only the accessory belt, we’ll look for a separate timing belt entry before counting that work as complete. The 1.5L interval here doesn’t cover every Escape engine."
      ],
      [
        "What if the shaking only happens when I brake?",
        "That changes where we start. The 2017 Escape uses disc brakes at all four wheels and front struts. Let us know whether you feel a pulse through the pedal while slowing down or a knock over bumps so we can plan the right inspection."
      ]
    ],
    "services": [
      "cooling-system",
      "timing-belt",
      "brake-repair",
      "shocks-struts"
    ],
    "sources": [
      [
        "Ford bulletin 22-2134",
        "https://static.nhtsa.gov/odi/tsbs/2022/MC-10210392-0001.pdf"
      ],
      [
        "2017 Escape manual · 1.5L capacities",
        "https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1811565&Uid=G1811562&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1635371&vFilteringEnabled=False&variantid=4036"
      ],
      [
        "Ford normal maintenance schedule",
        "https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G1936327&Uid=G1936326&buildtype=web&countryCode=USA&div=f&languageCode=en&moidRef=G1612532&userMarket=USA&vFilteringEnabled=True&variantid=4036"
      ],
      [
        "2017 Escape chassis specifications",
        "https://media.ford.com/content/dam/fordmedia/North%20America/US/Events/17-LAAS/2017-ford-escape-tech-specs.pdf"
      ]
    ]
  },
  {
    "make": "Subaru",
    "model": "Forester",
    "group": "asian",
    "slug": "forester",
    "scope": "2018 · 2.5L and 2.0L turbo",
    "code": "P0420",
    "headline": "Does my Forester really need a catalytic converter?",
    "lead": "P0420 alone can’t answer that. Before you approve a converter, ask what ruled out an exhaust leak or an engine problem. On a 2018 Forester we’d also ask which engine you have. Even the factory diagnostic guidance differs by engine.",
    "facts": [
      [
        "2018 · 2.5L non-turbo",
        "Subaru lists 0W-20 synthetic oil and a capacity of 5.1 US qt."
      ],
      [
        "2018 · 2.0L turbo",
        "Subaru lists 5W-30 synthetic oil and a capacity of 5.4 US qt. Both engines have a normal-use oil interval of 6,000 miles. Check the time limit in your maintenance schedule too."
      ]
    ],
    "sections": [
      [
        "Why ask whether it’s the turbo model?",
        "Subaru’s P0420 bulletin 09-110-23 covers the 2.5L Forester for 2017 and 2018. That entry doesn’t include the 2018 turbo. For the covered cars, other codes, engine condition and exhaust leaks can change what needs attention first."
      ],
      [
        "What if I already replaced the converter?",
        "Tell us how long the light stayed off, whether you’ve added oil between services and if you’ve noticed rough running. The previous test report and invoice help us compare what changed before recommending another part."
      ],
      [
        "I also hear a hum at highway speeds. Is that related?",
        "We’d treat the hum as a separate concern. Tell us if it varies with road speed, turning or braking. That helps us plan an inspection of tires, wheel bearings and brakes alongside the engine appointment."
      ]
    ],
    "services": [
      "emissions",
      "exhaust",
      "oil-change",
      "suspension"
    ],
    "sources": [
      [
        "Subaru bulletin 09-110-23",
        "https://static.nhtsa.gov/odi/tsbs/2023/MC-10244906-0001.pdf"
      ],
      [
        "2018 Forester reference guide · engine oil",
        "https://techinfo.subaru.com/stis/doc/ownerManual/MSA5B1802A_STIS_July.pdf#page=29"
      ]
    ]
  },
  {
    "make": "Toyota",
    "model": "4Runner",
    "group": "asian",
    "slug": "4runner",
    "scope": "2017 · 4.0L V6",
    "code": "",
    "headline": "Does my 4Runner need extra service after a summer of towing?",
    "lead": "How often you tow matters. Toyota spells out extra maintenance for a 4Runner used primarily for towing, heavy loads or a roof carrier. An occasional camping trip and a season pulling a trailer every week can lead to different recommendations.",
    "facts": [
      [
        "2017 · 4.0L V6",
        "Bring the mileage, last oil change date and whether you drive a 2WD or 4WD. The schedule includes specific checks for 4WD hardware."
      ],
      [
        "Maintenance checkpoints",
        "The 5,000-mile or six-month visit includes tire rotation and a visual brake inspection. Toyota lists additional operations based on use."
      ]
    ],
    "sections": [
      [
        "I was told 5,000 miles for service and 10,000 for oil. Which is it?",
        "Both appear in the 2017 schedule. With the specified 0W-20 oil under normal use, the first scheduled oil and filter change is at 10,000 miles or 12 months. The earlier visit still includes inspections. If you primarily tow or drive on dusty roads, the guide adds oil and filter service at 5,000 miles or six months. Use whichever limit comes first."
      ],
      [
        "What changes if I drive dirt roads regularly?",
        "Toyota calls out the ball joints and their protective covers, the engine air filter and, on 4WD models, the drive shaft boots. Tell us about any new knock over washboard roads or uneven tire wear. We can check for looseness before recommending an alignment."
      ],
      [
        "What should I mention after a mountain trip?",
        "Let us know if the brake pedal pulsed on a descent, the steering wheel shook or stopping felt different with a trailer. We’ll ask about the load and inspect the brakes. If braking feels weak or unpredictable, stop safely and have the vehicle towed."
      ]
    ],
    "services": [
      "scheduled-maintenance",
      "brake-repair",
      "suspension",
      "wheel-alignment"
    ],
    "sources": [
      [
        "Toyota 2017 maintenance guide · maintenance log",
        "https://assets.sia.toyota.com/publications/en/omms-s/T-MMS-174Runner/pdf/T-MMS-174Runner.pdf#page=40"
      ],
      [
        "Toyota 2017 4Runner specifications",
        "https://pressroom.toyota.com/2017-toyota-4runner-everday-suv-explore-where-when-you-want/"
      ]
    ]
  },
  {
    "make": "Ford",
    "model": "F-150",
    "group": "domestic",
    "slug": "f-150",
    "scope": "2014 · 3.5L EcoBoost V6",
    "code": "P0016",
    "headline": "Does my F-150 need a timing chain if the check engine light comes on?",
    "lead": "The 2014 3.5L EcoBoost uses a timing chain. If your scan report shows P0016, the engine computer has spotted a timing mismatch. On this truck, a live reading can help us decide whether it makes sense to investigate chain wear.",
    "sections": [
      [
        "How can you tell whether Ford’s bulletin applies to my truck?",
        "We check the engine and build date first. Ford describes a concern on some 2011–2014 3.5L EcoBoost F-150s built through October 10, 2014. The next question is how far the intake camshaft timing is from where it should be. If the reading falls outside the bulletin’s criteria, we keep looking."
      ],
      [
        "I’ve already had a cam sensor replaced. What should I bring?",
        "Bring the scan report and the repair invoice if you have them. Tell us how long the light stayed off and whether you noticed a change in starting or how the engine runs. We can check which code returned and compare the new readings with the work already done."
      ]
    ],
    "facts": [
      [
        "Engine oil",
        "For the 2014 3.5L EcoBoost, Ford lists 6 US quarts of SAE 5W-30 with a filter change. The 5.0L V8 has a different capacity."
      ],
      [
        "Brakes and suspension",
        "Four vented disc brakes, independent front suspension and a rear axle on leaf springs. If the truck pulls, tell us whether it happens while braking, cruising or carrying a load."
      ]
    ],
    "services": [
      "engine-light",
      "engine-repair",
      "oil-change",
      "brake-repair"
    ],
    "sources": [
      [
        "Ford service bulletin · primary timing chain wear",
        "https://static.nhtsa.gov/odi/tsbs/2017/SB-10099001-2532.pdf"
      ],
      [
        "Ford 2014 F-150 owner’s manual",
        "https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2014-F-150-P415-Owners-Manual-First-Print_om_en-us_09_2013.pdf#page=302"
      ],
      [
        "Ford 2014 F-150 specifications",
        "https://media.ford.com/content/dam/fordmedia/North%20America/US/2014_Specs/2014_F150_Specs.pdf#page=2"
      ]
    ]
  },
  {
    "make": "Subaru",
    "model": "Outback",
    "group": "asian",
    "slug": "outback",
    "scope": "2020 · 2.5L and 2.4L turbo",
    "code": "P0420",
    "headline": "Why is my Outback showing a catalyst warning when it still runs fine?",
    "lead": "You may feel no change behind the wheel when your Outback sets P0420. The engine computer monitors how well the catalytic converter cleans up the exhaust. A drop in that reading can turn on the light before you notice a change in performance.",
    "sections": [
      [
        "Should I get a quote for a new converter?",
        "Start with the diagnosis. We check for exhaust leaks and other engine codes, then compare the signals from the sensors on either side of the converter. Ask us what those readings show before you decide on a replacement."
      ],
      [
        "What if I’ve already had exhaust work done?",
        "Let us know which part was replaced and whether the light ever went out. A recent exhaust repair gives us a specific joint to inspect. A history of misfires also matters because unburned fuel can damage a converter."
      ]
    ],
    "facts": [
      [
        "2.5L four-cylinder",
        "Subaru lists 4.4 US quarts of synthetic 0W-20 with a new filter for 2020."
      ],
      [
        "2.4L turbo four-cylinder",
        "The 2020 turbo takes 4.8 US quarts of synthetic 0W-20 with a new filter. The two engines use the same grade in different amounts."
      ],
      [
        "Brakes and suspension",
        "The 2020 Outback has ventilated disc brakes at all four wheels, front struts and independent double-wishbone rear suspension."
      ]
    ],
    "services": [
      "emissions",
      "exhaust",
      "oil-change",
      "suspension"
    ],
    "sources": [
      [
        "Subaru bulletin 09-110-23 · catalyst performance",
        "https://static.nhtsa.gov/odi/tsbs/2023/MC-10244906-0001.pdf"
      ],
      [
        "Subaru 2020 Outback · oil specifications",
        "https://techinfo.subaru.com/stis/doc/ownerManual/3906362_2020_Outback_GSG_1st-opt.pdf#page=51"
      ],
      [
        "Subaru 2020 Outback · brakes and suspension",
        "https://www.subaru.com/content/dam/subaru/downloads/pdf/brochures/2020/2020_OBK_Brochure.pdf#page=9"
      ]
    ]
  },
  {
    "make": "Ford",
    "model": "Ranger",
    "group": "domestic",
    "slug": "ranger",
    "scope": "2019 · 2.3L EcoBoost",
    "code": "",
    "headline": "Why does my Ranger shudder when I pull away from a stop?",
    "lead": "A shake as you leave a stoplight can feel like a rough shift. On some Rangers, the vibration starts as power reaches the rear wheels. Whether your truck has rear-wheel drive or four-wheel drive changes what we look at first.",
    "sections": [
      [
        "Could it be the driveshaft?",
        "Possibly. Ford describes a takeoff vibration on certain 2019–2023 Rangers without the Tremor package. On rear-wheel-drive trucks, the angle where the driveshaft meets the rear axle can matter. On four-wheel-drive trucks, Ford points to the driveshaft assembly. We match the symptom to your truck before recommending work."
      ],
      [
        "What if I feel it when slowing down instead?",
        "Tell us whether the vibration starts when you press the brake pedal, as you accelerate or at a particular road speed. A shake only under braking calls for a brake inspection. It falls outside the takeoff concern Ford describes."
      ]
    ],
    "facts": [
      [
        "2019 engine and oil",
        "The U.S. 2.3L EcoBoost takes 6.2 US quarts with a new filter. Ford specifies SAE 5W-30 for normal temperatures."
      ],
      [
        "Brakes and suspension",
        "Four-wheel disc brakes with ABS, a double-wishbone front suspension and rear leaf springs. Mention any suspension changes or if the vibration only happens while hauling."
      ]
    ],
    "services": [
      "drivability",
      "brake-repair",
      "suspension",
      "oil-change"
    ],
    "sources": [
      [
        "Ford bulletin 23-2251 · acceleration shudder",
        "https://static.nhtsa.gov/odi/tsbs/2023/MC-10241524-0001.pdf"
      ],
      [
        "Ford 2019 Ranger owner’s manual",
        "https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2019-Ford-Ranger-Owners-Manual-version-2_om_EN-US_12_2018.pdf#page=314"
      ],
      [
        "Ford 2019 Ranger equipment guide",
        "https://www.ford.com/cmslibs/content/dam/brand_ford/en_us/brand/resources/general/pdf/brochures/19_Ranger_Accessiblity_full.pdf#page=16"
      ]
    ]
  },
  {
    "make": "Jeep",
    "model": "Cherokee",
    "group": "domestic",
    "slug": "cherokee",
    "scope": "2019 · 2.4L and 3.2L",
    "code": "P0456",
    "headline": "Why does my Cherokee keep reporting a small EVAP leak?",
    "lead": "If the light went out and came back a few days later, the timing can be confusing. Your Cherokee checks for escaping fuel vapor under specific conditions, including while the engine is off. A short drive after clearing the light can miss the problem.",
    "sections": [
      [
        "Does it matter whether I have the four-cylinder or the V6?",
        "Yes. Jeep issued separate guidance for certain 2019 Cherokees with the 2.4L and 3.2L engines. We match the engine and equipment to your VIN, check the software information and use the small-leak test where supported."
      ],
      [
        "How do you know the repair worked?",
        "Our A-level technicians can use a professional scan tool to run the vehicle’s leak verification test when available. We want to see the system pass the check that flagged the problem. Waiting for the light to come back could take several trips."
      ]
    ],
    "facts": [
      [
        "2.4L four-cylinder",
        "Chain-driven timing. The 2019 owner’s manual lists 5.5 US quarts of SAE 0W-20 with the filter."
      ],
      [
        "3.2L V6",
        "Also chain-driven. Jeep lists 6 US quarts of SAE 5W-20 with the filter. The 2.0L turbo uses a different specification."
      ],
      [
        "Suspension",
        "Front struts and a four-link rear suspension with coil springs. Tell us which end of the Jeep makes noise and whether you hear it on turns or bumps."
      ]
    ],
    "services": [
      "emissions",
      "computer-diagnostics",
      "oil-change",
      "suspension"
    ],
    "sources": [
      [
        "Jeep bulletin 18-024-19 Rev. C · 2.4L",
        "https://static.nhtsa.gov/odi/tsbs/2019/MC-10169221-9999.pdf"
      ],
      [
        "Jeep bulletin 18-084-20 · 3.2L",
        "https://static.nhtsa.gov/odi/tsbs/2020/MC-10181610-9999.pdf"
      ],
      [
        "FCA bulletin 18-089-19 · verifying a small leak",
        "https://static.nhtsa.gov/odi/tsbs/2019/MC-10169219-9999.pdf"
      ],
      [
        "2019 Jeep Cherokee owner’s manual · fluid capacities",
        "https://manuals.plus/m/801dd4ad1f3513182f8dd9d181d469d270706ee7369b3c37aba9433b232f5424"
      ],
      [
        "Jeep 2019 Cherokee technical specifications",
        "https://www.media.stellantis.com/uploads/me/ME/2018/Jeep/Technical-Sheet/1806_Jeep_Cherokee.pdf"
      ]
    ]
  },
  {
    "make": "Chevrolet",
    "model": "Silverado",
    "group": "domestic",
    "slug": "silverado",
    "scope": "2011 · 1500 with 5.3L V8",
    "code": "P0521",
    "headline": "My Silverado says to stop the engine for low oil pressure. What now?",
    "lead": "Pull over as soon as it’s safe, turn off the engine and arrange a tow. Even if your truck sounds normal, running it with too little oil pressure can cause serious engine damage. Leave it off until the pressure has been checked.",
    "sections": [
      [
        "The oil level was full. How can the pressure be low?",
        "The dipstick tells you how much oil is in the engine. Pressure tells us about the oil moving through it. We compare a direct measurement with what the engine computer sees. That helps separate an oil supply problem from a misleading reading."
      ],
      [
        "Could this be related to my oil change?",
        "It’s worth checking the service history. GM describes pressure concerns following oil service on certain V8 trucks. Bring your receipt if it shows which filter was installed. On some engines a separate small screen can also restrict oil flow to the sensor."
      ]
    ],
    "facts": [
      [
        "2011 5.3L gasoline V8",
        "Chevrolet lists 6 US quarts with a filter change and recommends dexos-approved SAE 5W-30 under normal conditions. That number is a service capacity. Adding six quarts to an engine that already has oil could overfill it."
      ],
      [
        "Which Silverado?",
        "The engine code matters for GM’s diagnostic guidance. Give us the year, the 1500 or HD designation and the engine if you know it. We can confirm the exact configuration by VIN."
      ]
    ],
    "services": [
      "engine-repair",
      "computer-diagnostics",
      "oil-change"
    ],
    "sources": [
      [
        "Chevrolet owner’s manual · oil pressure warning",
        "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/silverado_2500hd/2011-chevrolet-silverado-owners-manual.pdf#page=188"
      ],
      [
        "Chevrolet owner’s manual · capacities",
        "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/silverado_2500hd/2011-chevrolet-silverado-owners-manual.pdf#page=535"
      ],
      [
        "GM bulletin PIP5276F · recent oil service",
        "https://static.nhtsa.gov/odi/tsbs/2016/MC-10113888-9999.pdf"
      ],
      [
        "GM bulletin PIP4786B · low pressure readings",
        "https://static.nhtsa.gov/odi/tsbs/2015/MC-10114601-9999.pdf"
      ]
    ]
  }
];
export const codes: CodeGuide[] = [
  {
    "code": "P0302",
    "name": "Cylinder 2 misfire",
    "headline": "Do I need a new ignition coil?",
    "lead": "P0302 means your engine computer detected a misfire in cylinder two. A bad coil is one possibility. A fuel delivery issue or a cylinder that can’t hold pressure can feel surprisingly similar from the driver’s seat.",
    "symptoms": "Does it shake at the first start of the morning, hesitate on a hill or run rough at a stoplight? Tell us when you first noticed it, even if it smoothed out later. Mention any coolant loss or recent plug or coil work.",
    "possible": [
      [
        "Spark plug or ignition coil",
        "A weak spark can leave fuel unburned. We’d want evidence of an ignition fault before recommending either part."
      ],
      [
        "Fuel injector or its electrical connection",
        "If the cylinder receives the wrong amount of fuel, a connector repair or injector service may be appropriate."
      ],
      [
        "Internal engine repair",
        "Loss of cylinder pressure or coolant entering the cylinder may call for mechanical work. The year, engine and test results matter here."
      ]
    ],
    "diagnosis": "We compare cylinder misfire counts and fuel readings with the conditions recorded when the light came on. If the evidence points beyond ignition, we can check fuel delivery and whether the cylinder holds pressure. That’s how we separate a coil problem from a mechanical one.",
    "question": "Can two cars with P0302 need completely different repairs?",
    "answer": "Yes. On certain Ford Escapes, coolant loss is an important clue. On some Jeep Grand Cherokees, cylinder sealing deserves attention. Both have manufacturer guidance for specific engines. Choose your model below to see when that guidance applies.",
    "services": [
      "fuel-ignition",
      "cooling-system",
      "engine-light"
    ],
    "sources": [
      [
        "Kelley Blue Book · misfire codes",
        "https://www.kbb.com/obd-ii/p0300/"
      ],
      [
        "Chrysler bulletin 09-002-14 Rev. A",
        "https://static.nhtsa.gov/odi/tsbs/2014/MC-10229945-9999.pdf"
      ],
      [
        "Ford bulletin 22-2134",
        "https://static.nhtsa.gov/odi/tsbs/2022/MC-10210392-0001.pdf"
      ]
    ]
  },
  {
    "code": "P0420",
    "name": "Catalyst efficiency below threshold · Bank 1",
    "headline": "Can I trust a converter estimate based on one code?",
    "lead": "P0420 means your vehicle’s computer measured lower catalyst efficiency than expected on bank one. It’s reasonable to ask what else was checked before you pay for a catalytic converter.",
    "symptoms": "The light might be the only change you’ve noticed. Tell us if the engine has also run rough, if you’ve needed to add oil or if a new ticking sound started near the exhaust. A previous emissions report or repair invoice can help.",
    "possible": [
      [
        "Exhaust leak repair",
        "A leak near a sensor can affect the readings. A damaged connection may need attention before we can judge converter performance."
      ],
      [
        "Engine or fuel system repair",
        "A misfire or fuel mixture problem can affect the converter. Correcting the underlying fault can help protect a replacement."
      ],
      [
        "Sensor or wiring repair",
        "An inaccurate signal can come from the sensor or its circuit. A sensor replacement only makes sense when testing confirms the failure."
      ],
      [
        "Catalytic converter replacement",
        "When the exhaust is sealed, the engine is running properly and the readings confirm poor catalyst performance, a replacement may be warranted."
      ]
    ],
    "diagnosis": "Our technicians review related codes and compare live readings from the sensors before and after the converter. We look for leaks and check how the engine is running. Those results help explain whether a converter is failing or something else is affecting the reading.",
    "question": "Why did the light come back after a converter replacement?",
    "answer": "A replacement won’t correct an exhaust leak or a misfire elsewhere. If the light comes back, we’ll check whether the same code returned and compare the latest readings with the original diagnosis. Bring your prior invoice if you have it.",
    "services": [
      "emissions",
      "exhaust",
      "engine-light"
    ],
    "sources": [
      [
        "Subaru bulletin 09-110-23",
        "https://static.nhtsa.gov/odi/tsbs/2023/MC-10244906-0001.pdf"
      ],
      [
        "Subaru technical guidance · repeat P0420",
        "https://static.nhtsa.gov/odi/tsbs/2014/MC-10234951-9999.pdf#page=8"
      ]
    ]
  },
  {
    "code": "P0016",
    "name": "Crankshaft and camshaft timing mismatch · Bank 1, Sensor A",
    "headline": "Does P0016 mean I need a camshaft sensor?",
    "lead": "It might, but P0016 tells us the engine computer sees the crankshaft and a camshaft out of step. Both sensors can be working perfectly and reporting a real timing problem.",
    "warning": "If you hear a new rattle, the engine runs roughly, the light flashes or an oil pressure warning appears, stop as soon as it’s safe, shut the engine off and arrange a tow. Otherwise, contact the shop before driving further. A timing problem can cause engine damage.",
    "symptoms": "Mention any rattle at startup, longer cranking or loss of power. If the code appeared after engine work, tell us which parts were serviced and when the light first came on.",
    "possible": [
      [
        "Sensor or wiring repair",
        "If a position signal drops out, the connector, wiring or sensor may need attention."
      ],
      [
        "Variable valve timing repair",
        "Some engines use oil pressure to adjust timing. A sticking control valve or an oil supply issue can keep the camshaft from moving as expected."
      ],
      [
        "Timing chain or belt service",
        "Wear or incorrect installation can change the relationship between the shafts. The repair depends on your engine’s timing system and what testing confirms."
      ]
    ],
    "diagnosis": "Where the vehicle supports it, we compare the camshaft angle the computer requests with the angle it actually sees. Then we check whether the sensor signals make sense. That distinction matters when the options range from a wiring repair to opening up the engine.",
    "question": "Why do you need my VIN if I already have the code?",
    "answer": "Two engines sold in the same model year can use different timing systems. On certain Ford trucks, the build date and live camshaft data help us decide whether a specific timing chain bulletin applies.",
    "services": [
      "computer-diagnostics",
      "engine-repair",
      "engine-light"
    ],
    "sources": [
      [
        "Ford service bulletin · primary timing chain wear",
        "https://static.nhtsa.gov/odi/tsbs/2017/SB-10099001-2532.pdf"
      ],
      [
        "OBDeleven · P0016 causes and symptoms",
        "https://obdeleven.com/en/p0016"
      ]
    ]
  },
  {
    "code": "P0456",
    "name": "Very small evaporative emissions leak",
    "headline": "Is P0456 just a loose gas cap?",
    "lead": "A loose fuel cap is one possibility on vehicles that have one. P0456 means the system that keeps gasoline vapors from escaping failed a very small leak check. The code can’t tell us where the vapor escaped.",
    "warning": "If you smell strong or persistent gasoline or see leaking fuel, pull over safely, switch off the engine, move away from the vehicle and call for assistance. Don’t restart it. If the light is steady and you have no other symptoms, call to discuss scheduling a diagnostic visit.",
    "symptoms": "Tell us if the light came on after filling up, whether you smelled fuel and whether the code has returned. Bring a photo of any other codes. It helps to know if the vehicle has a capless filler.",
    "possible": [
      [
        "Fuel filler seal",
        "A damaged seal at the filler opening can let vapor out. The design determines which part would need attention."
      ],
      [
        "Purge valve",
        "A valve that leaks when it should be closed may need replacement. We check how well it seals."
      ],
      [
        "Vapor line or connection",
        "A cracked line or leaking connection may need repair even if you’ve never seen a drop of fuel on the ground."
      ]
    ],
    "diagnosis": "Our EVAP technicians can use a professional scan tool to command valves and monitor the system’s response on supported vehicles. A smoke test can help locate a physical leak. On some Jeeps we can also run a dedicated leak verification test to check the repair.",
    "question": "Why did the light stay off for days after someone cleared it?",
    "answer": "Some vehicles need several trips and time parked before they complete the leak check. The light may stay off until the next test runs, even if the same opening is still there.",
    "services": [
      "emissions",
      "engine-light",
      "computer-diagnostics"
    ],
    "sources": [
      [
        "FCA bulletin 18-089-19 · verifying a small leak",
        "https://static.nhtsa.gov/odi/tsbs/2019/MC-10169219-9999.pdf"
      ],
      [
        "Infiniti · EVAP leak diagnosis",
        "https://static.nhtsa.gov/odi/tsbs/2021/MC-10190184-0001.pdf#page=2"
      ],
      [
        "FCA · damaged vapor lines",
        "https://static.nhtsa.gov/odi/tsbs/2020/MC-10173335-9999.pdf#page=5"
      ],
      [
        "Firestone · gasoline odors",
        "https://www.firestonecompleteautocare.com/blog/maintenance/smell-of-gas-in-car/"
      ]
    ]
  },
  {
    "code": "P0521",
    "name": "Engine oil pressure sensor range or performance",
    "headline": "Is P0521 a bad oil pressure sensor or is the pressure really low?",
    "lead": "Either is possible. P0521 means the engine computer received an oil pressure reading outside the range it expected. We need to confirm actual oil pressure before recommending a sensor.",
    "warning": "If the oil pressure warning comes on or the gauge drops to low, pull over as soon as you can safely do so, switch off the engine and have the vehicle towed. Don’t restart it to see if the warning goes away. If you only have a stored code, call before driving.",
    "symptoms": "Tell us what the gauge showed, what message appeared and whether the engine was hot or cold. If the warning started after service, your last oil change receipt is especially helpful.",
    "possible": [
      [
        "Pressure sensor or wiring",
        "If measured pressure is normal, a faulty sender or damaged electrical connection could explain the reading."
      ],
      [
        "Restricted flow to the sensor",
        "On certain GM engines a small screen can collect debris. The sensor may see low pressure even when pressure at the oil filter housing is normal."
      ],
      [
        "Oil supply problem",
        "If measured pressure is low, we investigate the oil level, filter and lubrication system. The repair depends on what is limiting oil flow."
      ]
    ],
    "diagnosis": "The scan tool tells us what pressure the computer sees. A separate pressure measurement lets us check that reading against the engine itself. We use the two results to explain whether the problem is in the signal or the engine’s oil supply.",
    "question": "Can I wait until my next oil change?",
    "answer": "Get the reading checked promptly. The oil life display estimates when service is due. It can still show plenty of oil life while the engine has dangerously low pressure.",
    "services": [
      "engine-repair",
      "computer-diagnostics",
      "oil-change"
    ],
    "sources": [
      [
        "Chevrolet owner’s manual · oil pressure warning",
        "https://www.chevrolet.com/ownercenter/content/dam/gmownercenter/gmna/dynamic/manuals/2011/chevrolet/silverado_2500hd/2011-chevrolet-silverado-owners-manual.pdf#page=188"
      ],
      [
        "GM bulletin PIP4786B · low pressure readings",
        "https://static.nhtsa.gov/odi/tsbs/2015/MC-10114601-9999.pdf"
      ],
      [
        "GM bulletin PIP5276F · recent oil service",
        "https://static.nhtsa.gov/odi/tsbs/2016/MC-10113888-9999.pdf"
      ],
      [
        "P0521 · sensor and circuit concerns",
        "https://www.carparts.com/blog/p0521-code-engine-oil-pressure-sensor-switch-range-performance/"
      ]
    ]
  }
];

export const hub = '/repair-guides/';
export const makePath = (g: ModelGuide) => `/vehicles/${g.group}/${g.make.toLowerCase()}/`;
export const modelPath = (g: ModelGuide) => `${makePath(g)}${g.slug}/`;
export const codePath = (code: string) => `/diagnostic-codes/${code.toLowerCase()}/`;
export const guideLinks = [
  ...models.map(g => ({ label: g.make + ' ' + g.model, href: modelPath(g), detail: g.scope, question: g.headline })),
  ...codes.map(g => ({ label: g.code, href: codePath(g.code), detail: g.name, question: g.headline })),
];
