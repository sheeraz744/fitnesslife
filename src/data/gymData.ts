/**
 * Fitnesslife - Central Business & Content Configuration
 * Easily customizable for gym management, prices, trainers, and contact info.
 */

export interface Trainer {
  id: string;
  name: string;
  role: string;
  specialization: string;
  experience: string;
  bio: string;
  certifications: string[];
  image: string;
  instagram?: string;
  quote?: string;
}

export interface Program {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  duration: string;
  intensity: 'Moderate' | 'High' | 'High-Impact' | 'All Levels';
  schedule: string;
  focus: string[];
  image: string;
  highlight?: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  tag: string;
  description: string;
  priceMonthly: number;
  priceQuarterly: number;
  priceAnnual: number;
  popular?: boolean;
  features: string[];
  ctaText: string;
}

export interface TransformationStory {
  id: string;
  name: string;
  age: number;
  occupation: string;
  goal: string;
  program: string;
  timeline: string;
  resultMetric: string;
  quote: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  goal: string;
  memberSince: string;
  avatar: string;
}

export interface FacilityItem {
  id: string;
  title: string;
  category: 'Strength' | 'Cardio' | 'Functional' | 'Recovery' | 'Studio';
  description: string;
  specs: string;
  image: string;
}

export const GYM_CONFIG = {
  name: "Fitnesslife",
  tagline: "BUILD YOUR STRONGEST SELF.",
  subheading: "Premium athletic training, progressive strength conditioning, and private coaching engineered around measurable human performance.",
  
  contact: {
    phone: "+1 (555) 389-4920",
    email: "join@fitnesslifegym.com",
    supportEmail: "info@fitnesslifegym.com",
    address: "742 Evergreen Athletic Blvd, Suite 100",
    cityStateZip: "Metro City, CA 90210",
    landmark: "Directly opposite Central Metro Station (Free Reserved Parking)",
    hours: {
      weekdays: "Monday – Friday: 5:30 AM – 11:00 PM",
      saturday: "Saturday: 7:00 AM – 9:00 PM",
      sunday: "Sunday: 8:00 AM – 8:00 PM",
      holidays: "Open 365 Days (Keycard Access for Pro & VIP)"
    },
    socials: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      tiktok: "https://tiktok.com",
      youtube: "https://youtube.com"
    }
  },

  stats: [
    { value: "10+", label: "Years of Coaching", detail: "Established authority in strength" },
    { value: "1,400+", label: "Active Members", detail: "Supportive athletic community" },
    { value: "15+", label: "Certified Coaches", detail: "Elite sports performance mentors" },
    { value: "4.9/5", label: "Member Rating", detail: "Over 520+ verified reviews" }
  ],

  whyUs: [
    {
      num: "01",
      title: "EXPERT COACHING",
      description: "No generic workout sheets. Every movement is supervised by accredited strength coaches focused on biomechanics, longevity, and safe progressive overload.",
      highlight: "CSCS & NASM Certified Team"
    },
    {
      num: "02",
      title: "MODERN OLYMPIC EQUIPMENT",
      description: "Eleiko calibrated plates, custom power racks, Keiser pneumatic machines, Concept2 ergs, and prime functional turf built for athletic development.",
      highlight: "Competition Grade Gear"
    },
    {
      num: "03",
      title: "PERSONALIZED PROGRESS",
      description: "Weekly milestone tracking, 3D body composition diagnostics, tailored macronutrient guidance, and habit protocols tailored to your schedule.",
      highlight: "InBody 770 Scans Included"
    },
    {
      num: "04",
      title: "COMMUNITY & ACCOUNTABILITY",
      description: "An uplifting culture where ego is left at the door. Join like-minded high performers who celebrate every PR and keep you coming back.",
      highlight: "Zero-Intimidation Atmosphere"
    }
  ]
};

export const PROGRAMS_DATA: Program[] = [
  {
    id: "personal-training",
    name: "Personal Training",
    category: "1-on-1 Coaching",
    tagline: "Tailored precision coaching for rapid, sustainable transformations.",
    description: "Dedicated 1-on-1 sessions with custom periodized programming, biomechanical analysis, corrective posture work, and direct nutrition coaching.",
    duration: "45-60 min / session",
    intensity: "All Levels",
    schedule: "Flexible scheduling (6 AM – 9 PM)",
    focus: ["Strength foundations", "Targeted body composition", "Injury prevention", "Weekly accountability"],
    image: "/src/assets/images/trainer_coaching_1787406589798.jpg",
    highlight: true
  },
  {
    id: "strength-muscle",
    name: "Strength & Muscle",
    category: "Hypertrophy & Power",
    tagline: "Progressive compound lifts and hypertrophy blocks for raw power.",
    description: "Master the barbell deadlift, squat, bench, and overhead press while incorporating high-yield accessories to build dense, athletic muscle mass.",
    duration: "60 min",
    intensity: "High-Impact",
    schedule: "Mon, Wed, Fri (7 AM, 12 PM, 6 PM)",
    focus: ["Compound lifting mastery", "Progressive overload tracking", "Hypertrophy protocols", "Power output"],
    image: "/src/assets/images/hero_athlete_1787406573383.jpg",
    highlight: false
  },
  {
    id: "weight-loss",
    name: "Weight Loss & Conditioning",
    category: "Fat Loss & Endurance",
    tagline: "High-energy metabolic conditioning combined with smart caloric guidance.",
    description: "High-yield functional circuits, kettlebell complexes, and aerobic capacity intervals designed to optimize caloric expenditure without burning out your joints.",
    duration: "50 min",
    intensity: "High",
    schedule: "Tue, Thu, Sat (6:30 AM, 5:30 PM)",
    focus: ["Metabolic acceleration", "Cardiovascular stamina", "Sustainable calorie deficits", "Full-body tone"],
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
    highlight: false
  },
  {
    id: "functional-fitness",
    name: "Functional Fitness",
    category: "Mobility & Athleticism",
    tagline: "Move better, build bulletproof joints, and unleash functional agility.",
    description: "Multi-planar movement, sled pushes, box jumps, kettlebell work, and core stabilization routines that translate directly into peak daily performance and athletic longevity.",
    duration: "55 min",
    intensity: "High",
    schedule: "Daily Sessions (8 AM, 6:30 PM)",
    focus: ["Rotational power", "Deceleration & mobility", "Engine building", "Core stability"],
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1000&q=80",
    highlight: false
  },
  {
    id: "womens-fitness",
    name: "Women's Strength & Tone",
    category: "Specialized Strength",
    tagline: "Empowering strength, glute & core development in a supportive setting.",
    description: "Scientifically structured training focusing on lower-body strength, posterior chain power, posture refinement, and hormone-aware workout periodization.",
    duration: "50 min",
    intensity: "Moderate",
    schedule: "Mon, Wed, Fri (9 AM, 5 PM)",
    focus: ["Posterior chain hypertrophy", "Core & pelvis stability", "Functional conditioning", "Confidence in the rack"],
    image: "/src/assets/images/fitness_strength_1787406625140.jpg",
    highlight: true
  },
  {
    id: "beginner-foundation",
    name: "Beginner Foundations",
    category: "Introductory Program",
    tagline: "Zero intimidation. Learn correct form, gym layout, and build confidence.",
    description: "The ideal starting point if you're stepping into a gym for the first time. We guide you through equipment setup, fundamental movement patterns, and safe progression.",
    duration: "45 min",
    intensity: "All Levels",
    schedule: "Tue, Thu, Sun (10 AM, 7 PM)",
    focus: ["Movement mechanics", "Gym confidence", "Cardio pacing", "Injury-free habit building"],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1000&q=80",
    highlight: false
  }
];

export const TRAINERS_DATA: Trainer[] = [
  {
    id: "alex-morgan",
    name: "Alex Morgan",
    role: "Head Coach & Founder",
    specialization: "Strength & Olympic Powerlifting",
    experience: "12+ Years Experience",
    bio: "Former collegiate strength coach who has mentored over 400 athletes and everyday lifters to peak physical records with zero joint compromise.",
    certifications: ["CSCS (NSCA)", "USA Weightlifting Level 2", "Precision Nutrition L1"],
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=800&q=80",
    quote: "True strength isn't about crushing yourself every day; it's about building a body that works for you for the next 30 years."
  },
  {
    id: "sarah-khan",
    name: "Sarah Khan",
    role: "Director of Women's Fitness",
    specialization: "Biomechanics & Female Hypertrophy",
    experience: "8+ Years Experience",
    bio: "Passionate about dispelling fitness myths, Sarah helps women lift heavy with confidence, build functional muscle, and establish sustainable nutritional habits.",
    certifications: ["NASM-CPT", "FMS Level 2 (Functional Movement)", "Pre/Postnatal Specialist"],
    image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=800&q=80",
    quote: "Lifting weights transforms your mindset long before it transforms your reflection."
  },
  {
    id: "daniel-ahmed",
    name: "Daniel Ahmed",
    role: "Performance & Conditioning Coach",
    specialization: "Functional Athleticism & Fat Loss",
    experience: "9+ Years Experience",
    bio: "Specializing in high-output metabolic conditioning and mobility rehab, Daniel bridges the gap between athletic speed and everyday endurance.",
    certifications: ["ACSM-EP", "EXOS Performance Specialist", "Kettlebell Athletics"],
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    quote: "Your body adapts to what you demand of it. Demand excellence with consistency."
  },
  {
    id: "maya-lin",
    name: "Maya Lin",
    role: "Mobility & Strength Specialist",
    specialization: "Movement Quality & Calisthenics",
    experience: "7+ Years Experience",
    bio: "Blends gymnastics conditioning, barbell compound work, and restorative myofascial release to unlock seamless, pain-free mobility in desk workers and athletes.",
    certifications: ["FRCms (Functional Range Conditioning)", "NASM-CES", "Steel Mace Specialist"],
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
    quote: "Mobility is the bridge between strength and freedom of motion."
  }
];

export const FACILITIES_DATA: FacilityItem[] = [
  {
    id: "fac-1",
    title: "Heavy Iron & Power Racks",
    category: "Strength",
    description: "Custom matte black half-racks, competition bench presses, calibrated steel plates, and Olympic deadlift platforms with noise-dampening flooring.",
    specs: "8 Full Power Racks • Eleiko Bars • 2.5kg - 50kg Dumbbell Arsenal",
    image: "/src/assets/images/gym_facilities_1787406609041.jpg"
  },
  {
    id: "fac-2",
    title: "Functional Turf & Sled Track",
    category: "Functional",
    description: "30-meter high-density turf strip equipped with Rogue dog sleds, plyometric soft boxes, battle ropes, and medicine ball rebound walls.",
    specs: "30m Sprint Track • 6 Sled Lanes • Kettlebells 4kg to 48kg",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "fac-3",
    title: "Cardio & Engine Zone",
    category: "Cardio",
    description: "Pneumatic air bikes, Concept2 SkiErgs, curved self-powered treadmills, and rowers with real-time heart rate and wattage sync.",
    specs: "100% Self-Powered Ergometers • Polar & Garmin Heart-Rate Zone Displays",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1000&q=80"
  },
  {
    id: "fac-4",
    title: "Private 1-on-1 Studio",
    category: "Studio",
    description: "Dedicated climate-controlled personal training bay with isolated audio, specialized cable attachments, and InBody diagnostic suite.",
    specs: "InBody 770 Diagnostics • Private Cable Stacks • Biomechanical Video Analysis",
    image: "/src/assets/images/trainer_coaching_1787406589798.jpg"
  },
  {
    id: "fac-5",
    title: "Recovery Suite & Finnish Sauna",
    category: "Recovery",
    description: "Hyperice percussion therapy lounge, pneumatic compression boots, and cedarwood dry saunas to accelerate muscle protein synthesis and circulation.",
    specs: "190°F Cedar Sauna • Normatec Leg Sleeves • Cold Plunge Chiller (48°F)",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1000&q=80"
  }
];

export const RESULTS_DATA: TransformationStory[] = [
  {
    id: "res-1",
    name: "David Sterling",
    age: 36,
    occupation: "Software Architect",
    goal: "Rebuild posture, lose 25 lbs & deadlift 2x bodyweight",
    program: "Personal Training & Strength Block",
    timeline: "6 Months",
    resultMetric: "-26 lbs Fat / +315 lb Deadlift PR",
    quote: "Working 10 hours at a desk had ruined my lower back. Fitnesslife didn't just give me random workouts; they fixed my hip mobility and built a structured routine I never missed.",
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "res-2",
    name: "Elena Vance",
    age: 29,
    occupation: "Marketing Director",
    goal: "Overcome gym intimidation & build athletic definition",
    program: "Women's Strength & Conditioning",
    timeline: "4 Months",
    resultMetric: "14% Body Fat Reduction / Unassisted Pull-ups",
    quote: "I used to be terrified of the barbell area in regular commercial gyms. The coaches at Fitnesslife made me feel welcome on day one. I'm stronger than I was in college.",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "res-3",
    name: "Marcus Thorne",
    age: 44,
    occupation: "Business Owner",
    goal: "Energy for family, metabolic conditioning & functional stamina",
    program: "Functional Fitness & Metabolic Conditioning",
    timeline: "8 Months",
    resultMetric: "-32 lbs / Resting HR dropped from 78 to 54",
    quote: "The accountability and scientific programming kept me locked in. I have boundless energy for my kids on weekends, and my annual health checkup was the best in 15 years.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
  }
];

export const MEMBERSHIPS_DATA: MembershipPlan[] = [
  {
    id: "starter",
    name: "STARTER",
    tag: "For Independent Athletes",
    description: "Full access to our premium strength floor, cardio equipment, and digital locker facilities.",
    priceMonthly: 69,
    priceQuarterly: 59,
    priceAnnual: 49,
    popular: false,
    features: [
      "Full gym floor & free weights access",
      "Complimentary initial movement screening",
      "Locker room & Finnish sauna access",
      "Fitnesslife companion tracking app",
      "Standard operating hours access",
      "Discounts on member workshops"
    ],
    ctaText: "GET STARTED"
  },
  {
    id: "pro",
    name: "PRO ATHLETE",
    tag: "Most Popular Choice",
    description: "Our comprehensive training experience with unlimited group programs and monthly coach check-ins.",
    priceMonthly: 119,
    priceQuarterly: 104,
    priceAnnual: 89,
    popular: true,
    features: [
      "All Starter features included",
      "Unlimited group training programs",
      "Monthly InBody 770 composition scan",
      "Monthly 1-on-1 coaching review session",
      "24/7 keycard access to facility",
      "Recovery lounge & Normatec boots pass",
      "2 Free Guest passes every month"
    ],
    ctaText: "CLAIM PRO MEMBERSHIP"
  },
  {
    id: "vip-personal",
    name: "ELITE 1-ON-1",
    tag: "Ultimate Dedicated Coaching",
    description: "Private coaching, bespoke nutritional architecture, and maximum accountability for rapid results.",
    priceMonthly: 249,
    priceQuarterly: 219,
    priceAnnual: 189,
    popular: false,
    features: [
      "All Pro Athlete features included",
      "8 Dedicated 1-on-1 Personal Training sessions/mo",
      "Personalized nutrition & macro roadmaps",
      "Weekly video biomechanics form audit",
      "Priority booking for prime time slots",
      "Private coaching studio access",
      "Complimentary gym gear kit on signup"
    ],
    ctaText: "JOIN ELITE COACHING"
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "test-1",
    name: "Jordan Michaels",
    role: "Member since 2024",
    rating: 5,
    text: "Fitnesslife is the cleanest, most well-equipped gym in the region. The coaches genuinely know their biomechanics, and the lack of overcrowding makes every workout productive.",
    goal: "Hypertrophy & Mobility",
    memberSince: "14 months",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-2",
    name: "Rachel Kim",
    role: "Member since 2023",
    rating: 5,
    text: "Sarah's coaching in the Women's Strength program completely changed how I look at heavy lifting. I went from never touching a barbell to squatting 185 lbs with textbook form.",
    goal: "Strength & Confidence",
    memberSince: "2 years",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-3",
    name: "Tariq Mansour",
    role: "Member since 2025",
    rating: 5,
    text: "The free trial was effortless — no aggressive sales pressure, just a high-level coaching assessment that opened my eyes to my muscle imbalances. Joined the same afternoon.",
    goal: "Body Recomposition",
    memberSince: "6 months",
    avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "test-4",
    name: "Samantha Wright",
    role: "Member since 2024",
    rating: 5,
    text: "Between the Normatec recovery boots, the sauna, and the Eleiko equipment, Fitnesslife feels like a pro athlete's private facility at an accessible local price point.",
    goal: "Marathon & Cross-Training",
    memberSince: "11 months",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  }
];

export const FAQS_DATA = [
  {
    q: "What does the Free 1-Day Trial include?",
    a: "Your free trial includes full access to the gym floor, cardio zone, functional turf, and recovery sauna, plus an optional 20-minute movement consultation with a senior coach to review your goals."
  },
  {
    q: "Are there long-term locked contracts?",
    a: "No! We offer transparent month-to-month, quarterly, and annual options. You can pause or adjust your membership at any time with 14 days written notice."
  },
  {
    q: "I haven't worked out in years. Is Fitnesslife suitable for beginners?",
    a: "Absolutely. Our Beginner Foundations track and initial movement screening are specifically designed to introduce equipment, correct form, and safe pacing without any intimidation."
  },
  {
    q: "What are your peak hours?",
    a: "Peak hours are typically 6:00 AM – 7:30 AM and 5:30 PM – 7:00 PM on weekdays. Because we cap our member count, you will never have to wait in line for a power rack or bench."
  },
  {
    q: "Is parking available at the gym?",
    a: "Yes, we provide 40+ dedicated, free private parking spots directly in front of the building, plus indoor bike racks and direct proximity to Central Metro."
  }
];
