export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://blueprintimphal.com";

export const BRAND = {
  shortName: "BLUEPRINT",
  fullName: "Blueprint Imphal Designs and Build",
  tagline: "Designing Spaces. Building Possibilities.",
  alternativeHeadline: "Where Ideas Become Spaces.",
  message:
    "From architectural concepts and interior detailing to complete construction, Blueprint Imphal Designs and Build brings every element of your vision together.",
  eyebrowLocation: "IMPHAL, MANIPUR · ARCHITECTURE & INTERIOR DESIGN",
  coordinates: "24.8170° N · 93.9368° E",
  city: "Imphal, Manipur, India",
} as const;

export const CONTACT_INFO = {
  phoneDisplay: "+91 93664 68067",
  phoneHref: "tel:+919366468067",
  whatsappNumber: "919366468067",
  whatsappUrl: "https://wa.me/919366468067",
  email: "blueprintimphaldesignsandbuild@gmail.com",
  emailHref: "mailto:blueprintimphaldesignsandbuild@gmail.com",
  instagramUrl: "https://www.instagram.com/blueprint_imphal/",
  instagramHandle: "@blueprint_imphal",
  addressLines: [
    "1st Floor, Tiddim Road,",
    "Above A To Z Restaurant,",
    "Kwakeithel Thokchom Leikai,",
    "Imphal, Manipur – 795001",
  ],
  addressShort: "Kwakeithel Thokchom Leikai, Imphal, Manipur – 795001",
  businessHours: [
    { days: "Monday – Saturday", hours: "9:30 AM – 5:00 PM" },
    { days: "Sunday", hours: "By Prior Appointment" },
  ],
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Kwakeithel+Thokchom+Leikai+Tiddim+Road+Imphal+Manipur+795001",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Kwakeithel+Thokchom+Leikai,+Tiddim+Road,+Imphal,+Manipur+795001&output=embed",
} as const;

export const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Understanding the Vision",
    description:
      "Every project begins with understanding the client's lifestyle, requirements, aspirations, and budget.",
  },
  {
    number: "02",
    title: "Thoughtful Design",
    description:
      "We balance aesthetics, functionality, materials, and spatial planning.",
  },
  {
    number: "03",
    title: "Attention to Detail",
    description:
      "Every material, finish, fitting, and design element contributes to the final experience.",
  },
  {
    number: "04",
    title: "Quality Execution",
    description:
      "We focus on transforming approved designs into thoughtfully executed spaces.",
  },
] as const;

export const WHY_BLUEPRINT_ITEMS = [
  {
    number: "01",
    title: "Customized Design Solutions",
    description:
      "Every layout, material palette, and bespoke detail is tailored around your site context, daily rituals, and architectural character.",
    icon: "compass",
  },
  {
    number: "02",
    title: "Budget-Conscious Planning",
    description:
      "Transparent planning, value-engineered material selections, and realistic phasing so design ambition aligns smoothly with investment.",
    icon: "sliders",
  },
  {
    number: "03",
    title: "Thoughtful Space Utilization",
    description:
      "Natural light orientation, cross-ventilation, ergonomic circulation, and concealed storage engineered into every square foot.",
    icon: "layers",
  },
  {
    number: "04",
    title: "Complete Design-to-Execution Support",
    description:
      "One coordinated studio guiding initial architectural concepts, interior detailing, custom joinery, and on-site construction build.",
    icon: "shield-check",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "STEP 01",
    code: "01",
    phase: "DISCOVER",
    title: "Discover & Brief",
    description:
      "Understanding requirements, ideas, preferences, and project budgets.",
    detail:
      "Site evaluation, spatial audit, lifestyle dialogue, and realistic scope alignment tailored to Imphal's climate and terrain.",
  },
  {
    step: "STEP 02",
    code: "02",
    phase: "DESIGN",
    title: "Concept & Visualization",
    description:
      "Developing concepts, layouts, material selections, and 3D visualizations.",
    detail:
      "Spatial zoning, daylighting studies, tactile material boards, and photorealistic 3D views so every proportion is clear before execution.",
  },
  {
    step: "STEP 03",
    code: "03",
    phase: "DEVELOP",
    title: "Technical Detailing",
    description:
      "Finalizing technical details, specifications, planning, and execution requirements.",
    detail:
      "Working drawings, electrical & lighting layouts, plumbing coordinates, modular joinery elevations, and finish schedules.",
  },
  {
    step: "STEP 04",
    code: "04",
    phase: "DELIVER",
    title: "Execution & Handover",
    description:
      "Executing the project with attention to quality, finishing, and details.",
    detail:
      "Coordinated craftsmanship on site, custom furniture installation, quality inspections, and serene final space handover.",
  },
] as const;

export const STUDIO_VALUES = [
  {
    title: "Context Before Ornament",
    description:
      "In Manipur's climate of bright sun, monsoon rain, and valley breezes, good architecture responds first to orientation, overhangs, ventilation, and durable local-ready assemblies.",
  },
  {
    title: "Calm Material Honesty",
    description:
      "Warm timber grains, honed natural stone, tactile lime-washed tones, and restrained bronze accents age gracefully and keep daily living peaceful.",
  },
  {
    title: "Unified Design & Build",
    description:
      "Keeping architectural design, interior planning, modular fabrication, and construction execution aligned under one roof protects the original vision on site.",
  },
] as const;
