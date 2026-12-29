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
