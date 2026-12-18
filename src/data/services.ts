export interface ServiceItem {
  id: string;
  number: string;
  label: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  offerings: string[];
  relatedProjectSlugs: string[];
  inquiryType: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "architecture-construction",
    number: "01",
    label: "SERVICE 01 — ARCHITECTURE & CONSTRUCTION",
    title: "Architecture & Construction",
    shortDescription:
      "From initial concepts and architectural planning to complete building execution, we create spaces designed around functionality, aesthetics, and durability.",
    fullDescription:
      "We approach every structure from the ground up — aligning climate-responsive spatial planning, architectural proportion, 3D visualization, and disciplined construction execution across Imphal and Manipur.",
    image: "/images/services/architecture-construction.jpg",
    imageAlt:
      "Contemporary stone and warm timber residence designed with clean structural lines and landscaped courtyard",
    offerings: [
      "Architectural concepts",
      "Residential planning",
      "Building design",
      "3D concept visualization",
      "Construction execution",
      "Turnkey building projects",
    ],
    relatedProjectSlugs: [
      "courtyard-stone-residence",
      "cantilevered-hill-house",
    ],
    inquiryType: "Architecture & Construction",
  },
  {
    id: "interior-design",
    number: "02",
    label: "SERVICE 02 — INTERIOR DESIGN",
    title: "Interior Design",
    shortDescription:
      "Beautifully considered interiors for homes, offices, retail spaces, and commercial environments.",
    fullDescription:
      "Thoughtful interior architecture shaped around light, tactile natural materials, comfortable circulation, and quiet visual coherence across residential and commercial environments.",
    image: "/images/services/interior-design.jpg",
    imageAlt:
      "Minimalist luxury living room featuring curved linen seating, travertine stone table, and natural oak cabinetry",
    offerings: [
      "Residential interiors",
      "Living room design",
      "Bedroom interiors",
      "Dining spaces",
      "Office and cabin interiors",
      "Commercial and retail interiors",
    ],
    relatedProjectSlugs: [
      "travertine-living-salon",
      "serene-timber-bedroom-suite",
      "atelier-jewellery-showroom",
      "executive-timber-office",
    ],
    inquiryType: "Interior Design",
  },
  {
    id: "modular-kitchens",
    number: "03",
    label: "SERVICE 03 — MODULAR KITCHENS & STORAGE",
    title: "Modular Kitchens & Storage",
    shortDescription:
      "Custom-designed modular kitchens, wardrobes, and intelligent storage solutions that combine aesthetics with everyday functionality.",
    fullDescription:
      "Precision-planned culinary workspaces and floor-to-ceiling wardrobe systems built with ergonomic work triangles, durable moisture-resistant substrates, soft-close fittings, and refined surface finishes.",
    image: "/images/services/modular-kitchen.jpg",
    imageAlt:
      "Modern walnut and honed stone modular kitchen island with warm under-cabinet architectural lighting",
    offerings: [
      "Modular kitchen layouts",
      "Kitchen cabinetry",
      "Storage optimization",
      "Wardrobes",
      "Smart fittings",
      "Custom finishes",
    ],
    relatedProjectSlugs: ["walnut-monolith-kitchen"],
    inquiryType: "Modular Kitchen",
  },
  {
    id: "custom-furniture",
    number: "04",
    label: "SERVICE 04 — CUSTOM FURNITURE & FINISHES",
    title: "Custom Furniture & Finishes",
    shortDescription:
      "Custom furniture, doors, staircases, PVC ceilings, and carefully selected interior finishes.",
    fullDescription:
      "Tailored architectural joinery and finishing craft that unify a room — from sculpted timber staircases and statement entrance doors to PVC ceiling treatments and curated bespoke furniture pieces.",
    image: "/images/services/custom-furniture.jpg",
    imageAlt:
      "Architectural timber staircase, fluted custom wooden door, and recessed ceiling lighting inside a modern home",
    offerings: [
      "Custom furniture",
      "Doors",
      "Staircases",
      "PVC ceilings",
      "Interior detailing",
    ],
    relatedProjectSlugs: [
      "sculpted-stair-joinery-study",
      "travertine-living-salon",
    ],
    inquiryType: "Custom Furniture",
  },
];
