import * as LucideIcons from "lucide-react";
import type { Disaster, EmergencyContact, Quiz } from "./types";

// This is now the initial data, which will be loaded into localStorage.
export const initialDisasters: Disaster[] = [
  {
    slug: "earthquake",
    name: "Earthquake",
    description: "Sudden shaking of the ground caused by the passage of seismic waves through Earth's rocks.",
    Icon: LucideIcons.Activity,
    imageId: "earthquake",
    safetyInstructions: {
      before: [
        "Secure heavy items in your home like bookcases and water heaters.",
        "Create a family emergency plan and disaster kit.",
        "Identify safe spots in each room, like under a sturdy table.",
      ],
      during: [
        "Drop, Cover, and Hold On. Drop to the ground, take cover under a sturdy table, and hold on until shaking stops.",
        "Stay away from windows, glass, and anything that could fall.",
        "If you are in a car, stop and stay in the car.",
      ],
      after: [
        "Check yourself for injuries.",
        "Be prepared for aftershocks.",
        "Avoid damaged buildings and power lines.",
      ],
    },
  },
  {
    slug: "flood",
    name: "Flood",
    description: "An overflowing of a large amount of water beyond its normal confines, especially over what is normally dry land.",
    Icon: LucideIcons.Waves,
    imageId: "flood",
    safetyInstructions: {
      before: [
        "Know your flood risk and elevation above flood stage.",
        "Purchase flood insurance, as standard policies don't cover flooding.",
        "Prepare a go-bag with essentials in case you need to evacuate.",
      ],
      during: [
        "Evacuate immediately if told to do so.",
        "Never walk, swim, or drive through flood waters. Turn Around, Don't Drown!",
        "Stay off bridges over fast-moving water.",
      ],
      after: [
        "Return home only when authorities say it is safe.",
        "Avoid driving, except in emergencies.",
        "Be aware of contamination risks in floodwater.",
      ],
    },
  },
    {
    slug: "cyclone",
    name: "Cyclone",
    description: "A large-scale, atmospheric, low-pressure system with a rotating circulation of winds.",
    Icon: LucideIcons.Tornado,
    imageId: "cyclone",
    safetyInstructions: {
      before: [
        "Board up windows and secure outdoor objects.",
        "Have a designated safe room in your house.",
        "Ensure your emergency kit is stocked and ready.",
      ],
      during: [
        "Stay indoors and away from windows and glass.",
        "Listen to a battery-powered radio for updates.",
        "Go to your safe room before the storm worsens.",
      ],
      after: [
        "Wait for official confirmation that the storm has passed.",
        "Watch out for downed power lines, snakes, and insects.",
        "Do not use water from the tap until authorities say it's safe.",
      ],
    },
  },
    {
    slug: "fire",
    name: "Fire",
    description: "Combustion or burning, in which substances combine chemically with oxygen from the air and typically give out bright light, heat, and smoke.",
    Icon: LucideIcons.Flame,
    imageId: "fire",
    safetyInstructions: {
      before: [
        "Install smoke alarms on every level of your home and test them monthly.",
        "Create and practice a fire escape plan with your family.",
        "Keep flammable materials away from heat sources.",
      ],
      during: [
        "If you see smoke, get low and go under the smoke to your exit.",
        "Feel doors for heat before opening them.",
        "Once you are out, stay out. Never go back inside a burning building.",
      ],
      after: [
        "Give first aid where needed.",
        "Call the fire department to report the fire is out.",
        "Contact your insurance agent.",
      ],
    },
  },
   {
    slug: 'tsunami',
    name: 'Tsunami',
    description: 'A series of waves in a water body caused by the displacement of a large volume of water.',
    Icon: LucideIcons.Waves,
    imageId: 'tsunami',
    safetyInstructions: {
      before: [
        'Know your area\'s tsunami risk, elevation, and evacuation routes.',
        'Create a family emergency plan and a disaster kit.',
        'If you live in a coastal area, practice your evacuation routes.',
      ],
      during: [
        'If you feel a strong earthquake, a tsunami may be coming. Drop, Cover, and Hold On, then evacuate to high ground as soon as shaking stops.',
        'Listen to official warnings and evacuate immediately when told.',
        'Move inland to higher ground. Stay there until officials say it is safe.',
      ],
      after: [
        'Stay out of the evacuated area until authorities declare it safe.',
        'Avoid floodwaters, which can contain debris and be contaminated.',
        'Be aware of the risk of aftershocks from the initial earthquake.',
      ],
    },
  },
  {
    slug: 'landslide',
    name: 'Landslide',
    description: 'The movement of rock, debris, or earth down a sloped section of land.',
    Icon: LucideIcons.Mountain,
    imageId: 'landslide',
    safetyInstructions: {
      before: [
        'Learn about the landslide risk in your area.',
        'Avoid building near steep slopes or areas with previous landslides.',
        'Create and practice an evacuation plan.',
      ],
      during: [
        'If you suspect a landslide is imminent, evacuate immediately.',
        'Listen for unusual sounds like trees cracking or boulders knocking together.',
        'If you cannot escape, curl into a tight ball and protect your head.',
      ],
      after: [
        'Stay away from the slide area. There may be danger of additional slides.',
        'Check for injured and trapped persons near the slide, without entering the direct slide area.',
        'Report any broken utility lines and damaged roadways to the authorities.',
      ],
    },
  },
  {
    slug: 'volcano',
    name: 'Volcano',
    description: 'A rupture in the crust of a planetary-mass object, which allows hot lava, volcanic ash, and gases to escape.',
    Icon: LucideIcons.Mountain,
    imageId: 'volcano',
    safetyInstructions: {
      before: [
        'Know your community\'s warning signals and evacuation plans.',
        'Prepare a disaster kit with goggles, masks, and a battery-operated radio.',
        'Have a plan for your family and animals.',
      ],
      during: [
        'Follow evacuation orders from authorities immediately.',
        'Avoid low-lying areas, areas downwind of the volcano, and river valleys.',
        'Protect yourself from falling ash by staying indoors.',
      ],
      after: [
        'Stay informed through official news sources.',
        'Wear goggles and masks to protect against ash.',
        'Avoid driving in heavy ashfall as it clogs engines and stalls vehicles.',
      ],
    },
  },
  {
    slug: 'drought',
    name: 'Drought',
    description: 'A prolonged period of abnormally low rainfall, leading to a shortage of water.',
    Icon: LucideIcons.Sun,
    imageId: 'drought',
    safetyInstructions: {
      before: [
        'Conserve water by installing water-saving devices and fixing leaks.',
        'Use drought-tolerant plants in your garden.',
        'Develop a family water conservation plan.',
      ],
      during: [
        'Follow water use restrictions from local authorities.',
        'Avoid outdoor burning and be mindful of fire risks.',
        'Limit water usage for non-essential activities.',
      ],
      after: [
        'Continue to conserve water as supplies may take time to replenish.',
        'Check on neighbors, especially the elderly, who may be affected by heat.',
        'Replenish your emergency water supply.',
      ],
    },
  },
  {
    slug: 'nuclear-accident',
    name: 'Nuclear Accident',
    description: 'An event that has led to significant consequences to people, the environment or the facility.',
    Icon: LucideIcons.Radiation,
    imageId: 'nuclear-accident',
    safetyInstructions: {
      before: [
        'Know the public warning signals and emergency plans for your area.',
        'Prepare an emergency kit with non-perishable food, water, and essential supplies.',
        'Identify a safe, sealable room in your house.',
      ],
      during: [
        'Listen to a battery-powered radio for instructions from authorities.',
        'If advised to shelter-in-place, go indoors, close all windows and doors, and turn off ventilation systems.',
        'If advised to evacuate, follow the designated routes and instructions carefully.',
      ],
      after: [
        'Do not return to the evacuated area until authorities say it is safe.',
        'Follow instructions for decontamination if you were exposed to radiation.',
        'Seek medical attention if you experience symptoms of radiation sickness.',
      ],
    },
  },
  {
    slug: 'chemical-biological-disaster',
    name: 'Chemical & Biological Disaster',
    description: 'The deliberate or unintentional release of a chemical or biological agent that can cause harm.',
    Icon: LucideIcons.Biohazard,
    imageId: 'chemical-biological-disaster',
    safetyInstructions: {
      before: [
        'Assemble a disaster kit with items like a filter mask, plastic sheeting, and duct tape.',
        'Identify an internal room to seal off as a shelter.',
        'Learn about your community\'s emergency plans.',
      ],
      during: [
        'If you are outdoors, try to get upstream, uphill, and upwind.',
        'If you are in a vehicle, stop, close windows and vents, and listen to the radio.',
        'If advised to shelter-in-place, go to your designated room, seal it with plastic sheeting and duct tape, and turn off ventilation.',
      ],
      after: [
        'Wait for official notification that it is safe to leave your shelter.',
        'Follow decontamination procedures as instructed by authorities.',
        'Seek medical help if you show any unusual symptoms.',
      ],
    },
  },
];


export const emergencyContacts: EmergencyContact[] = [
    { name: 'National Emergency Number', number: '112', description: 'For all emergencies.' },
    { name: 'Police', number: '100', description: 'For police assistance.' },
    { name: 'Fire', number: '101', description: 'For fire brigade.' },
    { name: 'Ambulance', number: '102 / 108', description: 'For medical emergencies.' },
    { name: 'Disaster Management Services', number: '1078', description: 'For disaster-related help.' },
    { name: 'Women Helpline', number: '1091', description: 'For women in distress.' },
    { name: 'Child Helpline', number: '1098', description: 'For children in need of assistance.' },
];

export const quizzes: Record<string, Quiz> = {
  earthquake: {
    title: "Earthquake Safety Quiz",
    questions: [
      {
        question: "What is the primary safety action during an earthquake?",
        options: ["Run outside immediately", "Stand in a doorway", "Drop, Cover, and Hold On", "Call for help"],
        correctAnswer: "Drop, Cover, and Hold On",
        explanation: "'Drop, Cover, and Hold On' is the recommended action to protect yourself from falling debris.",
      },
      {
        question: "After an earthquake, what should you be prepared for?",
        options: ["Heavy rain", "Aftershocks", "A sudden drop in temperature", "Strong winds"],
        correctAnswer: "Aftershocks",
        explanation: "Aftershocks are smaller earthquakes that can occur after the main shock and can cause further damage.",
      },
    ],
  },
  flood: {
    title: "Flood Safety Quiz",
    questions: [
      {
        question: "What is the most important rule when encountering floodwaters?",
        options: ["Test the depth before crossing", "Drive through quickly", "Turn Around, Don't Drown!", "Wait for it to stop raining"],
        correctAnswer: "Turn Around, Don't Drown!",
        explanation: "It takes only a small amount of moving water to sweep a person or vehicle away. Never enter floodwaters.",
      },
      {
        question: "Which type of insurance typically covers flood damage?",
        options: ["Standard homeowner's insurance", "Auto insurance", "A separate flood insurance policy", "Life insurance"],
        correctAnswer: "A separate flood insurance policy",
        explanation: "Most standard homeowner's insurance policies do not cover damage from flooding.",
      },
    ],
  },
  cyclone: {
    title: "Cyclone Safety Quiz",
    questions: [
      {
        question: "During a cyclone, where is the safest place to be?",
        options: ["In your car", "Near a large window", "In an interior room without windows", "On the roof"],
        correctAnswer: "In an interior room without windows",
        explanation: "An interior room, closet, or hallway on the lowest level is the safest place during a cyclone to protect against high winds and flying debris.",
      },
       {
        question: "What should you do to your windows before a cyclone hits?",
        options: ["Open them slightly to equalize pressure", "Cover them with blankets", "Board them up with plywood", "Nothing is needed"],
        correctAnswer: "Board them up with plywood",
        explanation: "Boarding up windows securely is a crucial step to prevent them from breaking and causing injury or property damage.",
      },
    ],
  },
  fire: {
    title: "Fire Safety Quiz",
    questions: [
      {
        question: "How often should you test your smoke alarms?",
        options: ["Once a year", "Every 5 years", "Once a month", "Only when the battery is low"],
        correctAnswer: "Once a month",
        explanation: "Regular testing ensures your smoke alarms are functioning correctly and can alert you in an emergency.",
      },
       {
        question: "If your clothes catch fire, what should you do?",
        options: ["Run to find water", "Scream for help", "Stop, Drop, and Roll", "Try to beat the flames out with your hands"],
        correctAnswer: "Stop, Drop, and Roll",
        explanation: "'Stop, Drop, and Roll' is the most effective way to extinguish flames on your clothing and prevent serious burns.",
      },
    ],
  },
  tsunami: {
    title: 'Tsunami Safety Quiz',
    questions: [
      {
        question: 'What is often the first sign of a tsunami?',
        options: ['A loud roar from the ocean', 'A sudden rise in sea level', 'An earthquake or the sea suddenly receding', 'Heavy rainfall'],
        correctAnswer: 'An earthquake or the sea suddenly receding',
        explanation: 'A strong earthquake felt in a coastal area is a natural warning of a possible tsunami. Another sign is the ocean pulling back unusually far from the coast.',
      },
    ],
  },
  landslide: {
    title: 'Landslide Safety Quiz',
    questions: [
      {
        question: 'What is a common trigger for landslides?',
        options: ['Heavy, prolonged rainfall', 'Strong winds', 'Cold temperatures', 'Dry weather'],
        correctAnswer: 'Heavy, prolonged rainfall',
        explanation: 'Intense or prolonged rainfall saturates the soil, making it heavy and unstable, which can trigger a landslide.',
      },
    ],
  },
  volcano: {
    title: 'Volcano Safety Quiz',
    questions: [
      {
        question: 'What is volcanic ash primarily composed of?',
        options: ['Soot and dust', 'Pulverized rock, minerals, and volcanic glass', 'Light, fluffy particles', 'Harmless dirt'],
        correctAnswer: 'Pulverized rock, minerals, and volcanic glass',
        explanation: 'Volcanic ash is not soft like wood ash; it is hard, abrasive, and does not dissolve in water. It can be dangerous to breathe and can damage machinery.',
      },
    ],
  },
  drought: {
    title: 'Drought Safety Quiz',
    questions: [
      {
        question: 'Which of these is NOT a good way to conserve water during a drought?',
        options: ['Fixing leaky faucets', 'Watering your lawn daily', 'Taking shorter showers', 'Using a broom to clean sidewalks'],
        correctAnswer: 'Watering your lawn daily',
        explanation: 'Lawns require a large amount of water. During a drought, watering should be reduced or stopped to conserve water for essential needs.',
      },
    ],
  },
  'nuclear-accident': {
    title: 'Nuclear Accident Safety Quiz',
    questions: [
      {
        question: 'If advised to "shelter-in-place" during a radiological emergency, what should you do?',
        options: ['Evacuate immediately', 'Go to the nearest hospital', 'Go indoors, seal windows/doors, and turn off ventilation', 'Get to the highest point of a building'],
        correctAnswer: 'Go indoors, seal windows/doors, and turn off ventilation',
        explanation: 'Sheltering-in-place means creating a barrier between you and the outside air to protect against radioactive material. Sealing a room is a key part of this.',
      },
    ],
  },
  'chemical-biological-disaster': {
    title: 'Chemical & Biological Disaster Quiz',
    questions: [
      {
        question: 'In the event of an outdoor chemical release, which direction should you move?',
        options: ['Downwind and downhill', 'Towards the source to see what it is', 'Upwind, uphill, and away from the source', 'Stay where you are'],
        correctAnswer: 'Upwind, uphill, and away from the source',
        explanation: 'Moving upwind and uphill helps you get away from the path of the hazardous agent, which is often carried by wind and settles in low-lying areas.',
      },
    ],
  },
};


export const disasters: Disaster[] = initialDisasters.map(d => ({...d}));
