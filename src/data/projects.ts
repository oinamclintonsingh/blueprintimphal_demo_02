export type ProjectFilterKey =
  | "ALL"
  | "ARCHITECTURE"
  | "INTERIORS"
  | "KITCHENS"
  | "FURNITURE"
  | "COMMERCIAL";

export type ProjectCategory =
  | "Residential Architecture"
  | "Living Room Interiors"
  | "Modular Kitchens"
  | "Bedroom Interiors"
  | "Commercial Interiors"
  | "Retail & Jewellery Showrooms"
  | "Custom Furniture";

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  filterKey: Exclude<ProjectFilterKey, "ALL">;
  locationLabel: string;
  statusNote: string;
  coverImage: string;
  coverAlt: string;
  gallery: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  aspect: "portrait" | "landscape" | "wide";
  overview: string;
  designConcept: string;
  deliverables: string[];
  materialPalette: string[];
  featured: boolean;
}

export const PROJECT_FILTERS: Array<{
  key: ProjectFilterKey;
  label: string;
}> = [
  { key: "ALL", label: "ALL" },
  { key: "ARCHITECTURE", label: "ARCHITECTURE" },
  { key: "INTERIORS", label: "INTERIORS" },
  { key: "KITCHENS", label: "KITCHENS" },
  { key: "FURNITURE", label: "FURNITURE" },
  { key: "COMMERCIAL", label: "COMMERCIAL" },
];

/**
 * Centralized portfolio concepts data.
 * Replace placeholder studio concept items with documented commissioned
 * Blueprint Imphal Designs and Build projects as project documentation is curated.
 */
export const PROJECTS: ProjectItem[] = [
  {
    slug: "courtyard-stone-residence",
    title: "Courtyard Stone & Louver Residence",
    category: "Residential Architecture",
    filterKey: "ARCHITECTURE",
    locationLabel: "Studio Concept · Manipur Context",
    statusNote: "Illustrative Architectural Concept",
    coverImage: "/images/projects/project-courtyard-villa.jpg",
    coverAlt:
      "Contemporary stone and timber courtyard residence opening onto a serene water deck and landscaped garden",
    gallery: [
      {
        src: "/images/projects/project-courtyard-villa.jpg",
        alt: "Courtyard architectural view with timber soffit and reflective water court",
        caption: "Indoor-outdoor courtyard threshold with deep monsoon overhangs",
      },
      {
        src: "/images/services/architecture-construction.jpg",
        alt: "Front facade elevation showing honed stone planes and vertical teak louvers",
        caption: "Primary elevation balancing privacy louvers and natural ventilation",
      },
      {
        src: "/images/studio/studio-interior.jpg",
        alt: "Sunlit living interior connected to the courtyard",
        caption: "Double-aspect living volume washed in diffused morning daylight",
      },
    ],
    aspect: "wide",
    overview:
      "An architectural concept study for a multi-generational tropical-modern residence organized around an internal courtyard, shaded verandas, and natural cross-ventilation suited to Imphal's valley climate.",
    designConcept:
      "Deep cantilevered eaves shield full-height glazing from glare and heavy rain while drawing filtered daylight across warm limestone walls and slatted teak screens.",
    deliverables: [
      "Site & climate orientation study",
      "Architectural floor plans & elevations",
      "3D exterior & courtyard visualization",
      "Turnkey construction & finish specification",
    ],
    materialPalette: [
      "Honed architectural travertine",
      "Seasoned teak timber louvers",
      "Matte charcoal structural steel",
      "Warm lime-plastered interiors",
    ],
    featured: true,
  },
  {
    slug: "travertine-living-salon",
    title: "Warm Lime & Travertine Living Salon",
    category: "Living Room Interiors",
    filterKey: "INTERIORS",
    locationLabel: "Studio Concept · Residential Interior",
    statusNote: "Illustrative Interior Study",
    coverImage: "/images/services/interior-design.jpg",
    coverAlt:
      "Quiet luxury living room with curved bouclé sofa, natural oak millwork, and honed travertine hearth",
    gallery: [
      {
        src: "/images/services/interior-design.jpg",
        alt: "Living space with curved seating and oak credenza",
        caption: "Conversational seating layout anchored by natural textures",
      },
      {
        src: "/images/studio/studio-interior.jpg",
        alt: "Architectural wall hearth and sunlit living zone",
        caption: "Monolithic limestone focal wall and soft diffused lighting",
      },
    ],
    aspect: "portrait",
    overview:
      "A calm residential living and dining study centered on visual stillness, low-slung seating proportions, and tactile warmth without visual clutter.",
    designConcept:
      "Soft warm off-white plaster walls act as a gallery backdrop for bespoke oak shelving, handwoven textiles, and warm bronze accents that shift character from bright daylight to intimate evening lighting.",
    deliverables: [
      "Spatial seating & circulation zoning",
      "Layered ambient & accent lighting plan",
      "Custom millwork & soft furnishing curation",
    ],
    materialPalette: [
      "Warm limewash plaster",
      "Brushed white oak veneer",
      "Architectural beige travertine",
      "Woven raw linen drapery",
    ],
    featured: true,
  },
  {
    slug: "walnut-monolith-kitchen",
    title: "Walnut & Honed Stone Modular Kitchen",
    category: "Modular Kitchens",
    filterKey: "KITCHENS",
    locationLabel: "Studio Concept · Kitchen Architecture",
    statusNote: "Illustrative Modular Kitchen Concept",
    coverImage: "/images/services/modular-kitchen.jpg",
    coverAlt:
      "Modern modular kitchen in walnut veneer with monolithic honed stone island and subtle warm under-cabinet light",
    gallery: [
      {
        src: "/images/services/modular-kitchen.jpg",
        alt: "Walnut tall cabinetry and monolithic stone kitchen island",
        caption: "Streamlined culinary island with concealed appliance storage",
      },
      {
        src: "/images/studio/philosophy-detail.jpg",
        alt: "Close-up of fluted timber paneling and brushed bronze joinery",
        caption: "Tactile edge profiling and bronze hardware detailing",
      },
    ],
    aspect: "landscape",
    overview:
      "A functional modular kitchen architecture uniting everyday Indian cooking ergonomics with clean architectural cabinetry, concealed tall-unit pantry storage, and easy-to-maintain stone surfaces.",
    designConcept:
      "Tall walnut-toned pantry towers frame a monolithic honed stone prep island, keeping everyday appliances neatly tucked behind clean handleless lines and moisture-tolerant core hardware.",
    deliverables: [
      "Ergonomic work-triangle layout",
      "Modular cabinetry & tall pantry elevations",
      "Soft-close hardware & corner organizer mapping",
      "Task lighting & backsplash specification",
    ],
    materialPalette: [
      "Matte walnut laminate & veneer",
      "Honed engineered quartz / natural stone",
      "Warm anodized bronze profiles",
      "Linear recessed warm LED strips",
    ],
    featured: true,
  },
  {
    slug: "serene-timber-bedroom-suite",
    title: "Serene Timber & Linen Bedroom Suite",
    category: "Bedroom Interiors",
    filterKey: "INTERIORS",
    locationLabel: "Studio Concept · Private Suite",
    statusNote: "Illustrative Bedroom Concept",
    coverImage: "/images/projects/project-bedroom.jpg",
    coverAlt:
      "Minimalist luxury bedroom suite with warm timber paneled headboard, neutral linen bedding, and sheer curtains",
    gallery: [
      {
        src: "/images/projects/project-bedroom.jpg",
        alt: "Master bedroom suite bathed in soft morning daylight",
        caption: "Restorative tonal palette with integrated wardrobe storage",
      },
      {
        src: "/images/studio/philosophy-detail.jpg",
        alt: "Fluted timber and brass bedside lighting detail",
        caption: "Soft indirect sconce illumination beside fluted paneling",
      },
    ],
    aspect: "landscape",
    overview:
      "A restorative master suite balancing integrated wardrobe walls, acoustic timber paneling, and gentle layered lighting tailored for quiet evening unwinding.",
    designConcept:
      "Continuous floor-to-ceiling wardrobes blend seamlessly into the wall plane while warm timber ribs behind the headboard introduce rhythm and acoustic softness.",
    deliverables: [
      "Wardrobe & dressing layout optimization",
      "Custom fluted headboard wall detailing",
      "Dimmable warm bedside & cove lighting",
    ],
    materialPalette: [
      "Natural oak & teak slats",
      "Warm ivory matte wardrobe laminates",
      "Textured neutral bouclé & linen",
      "Brushed bronze switches & handles",
    ],
    featured: true,
  },
  {
    slug: "atelier-jewellery-showroom",
    title: "Monolith Retail & Jewellery Showroom",
    category: "Retail & Jewellery Showrooms",
    filterKey: "COMMERCIAL",
    locationLabel: "Studio Concept · Luxury Retail",
    statusNote: "Illustrative Commercial Concept",
    coverImage: "/images/projects/project-showroom.jpg",
    coverAlt:
      "Luxury retail and jewellery showroom interior with sculpted stone display pedestals, bronze vitrines, and architectural spotlighting",
    gallery: [
      {
        src: "/images/projects/project-showroom.jpg",
        alt: "Sculpted stone display plinths and bronze vitrine framing",
        caption: "Gallery-like product staging with precision accent beams",
      },
      {
        src: "/images/hero/cta-architecture.jpg",
        alt: "Moody evening architectural contrast of dark stone and warm wood",
        caption: "High-contrast twilight hospitality and private consultation mood",
      },
    ],
    aspect: "portrait",
    overview:
      "An elevated retail and jewellery showcase environment designed to turn display browsing into an unhurried, gallery-paced consultation experience.",
    designConcept:
      "Monolithic travertine display pedestals and slim bronze vitrine frames anchor a calm charcoal-and-sand envelope, allowing high-CRI architectural spotlights to bring brilliance exclusively to displayed pieces.",
    deliverables: [
      "Customer journey & security zoning",
      "Custom display vitrines & consultation lounges",
      "Precision high-CRI jewellery lighting design",
    ],
    materialPalette: [
      "Fluted stone plinths",
      "Brushed copper-bronze metalwork",
      "Anti-reflective low-iron glass",
      "Deep charcoal acoustic ceilings",
    ],
    featured: true,
  },
  {
    slug: "executive-timber-office",
    title: "Timber Slat Executive Office & Studio",
    category: "Commercial Interiors",
    filterKey: "COMMERCIAL",
    locationLabel: "Studio Concept · Workspace",
    statusNote: "Illustrative Workspace Concept",
    coverImage: "/images/projects/project-commercial.jpg",
    coverAlt:
      "Contemporary executive office interior with warm acoustic timber slats, minimalist stone desk, and glass partition",
    gallery: [
      {
        src: "/images/projects/project-commercial.jpg",
        alt: "Executive office with warm timber slats and daylight partition",
        caption: "Acoustically calm leadership cabin with visual openness",
      },
      {
        src: "/images/services/interior-design.jpg",
        alt: "Client hospitality lounge zone",
        caption: "Welcoming reception and informal client lounge area",
      },
    ],
    aspect: "landscape",
    overview:
      "A refined office and client-meeting suite structured around acoustic calm, clear sightlines, and disciplined concealed storage for focused work.",
    designConcept:
      "Warm timber acoustic paneling tempers reverberation while slender dark-framed glazing carries natural daylight deep into the workspace.",
    deliverables: [
      "Workspace & executive cabin layout",
      "Acoustic wall & ceiling specification",
      "Custom conference table & credenza detailing",
    ],
    materialPalette: [
      "Acoustic walnut slat paneling",
      "Matte dark charcoal steel frames",
      "Warm greige stone surfaces",
      "Glare-free architectural linear lights",
    ],
    featured: true,
  },
  {
    slug: "sculpted-stair-joinery-study",
    title: "Sculpted Staircase & Custom Joinery",
    category: "Custom Furniture",
    filterKey: "FURNITURE",
    locationLabel: "Studio Concept · Bespoke Craft",
    statusNote: "Illustrative Custom Joinery Concept",
    coverImage: "/images/services/custom-furniture.jpg",
    coverAlt:
      "Bespoke solid wood staircase, custom architectural timber door, and recessed ceiling joinery",
    gallery: [
      {
        src: "/images/services/custom-furniture.jpg",
        alt: "Sculpted architectural timber staircase and custom door",
        caption: "Integrated wood treads, flush doors, and ceiling light coves",
      },
      {
        src: "/images/studio/philosophy-detail.jpg",
        alt: "Close-up of bronze hardware and fluted timber profile",
        caption: "Precision hand-finished joinery and hardware alignment",
      },
    ],
    aspect: "landscape",
    overview:
      "A unified custom joinery package combining statement main doors, floating timber staircase treads, PVC architectural ceiling profiles, and bespoke furniture pieces.",
    designConcept:
      "Rather than treating doors, stairs, ceilings, and loose furniture as unrelated items, every timber grain tone, shadow gap, and metal accent is detailed from a single joinery schedule.",
    deliverables: [
      "Custom staircase tread & handrail detailing",
      "Statement door & brass hardware schedule",
      "PVC ceiling & cove lighting geometry",
      "Bespoke dining, console & seating pieces",
    ],
    materialPalette: [
      "Solid kiln-dried hardwood",
      "Fluted timber profiles",
      "Architectural matte PVC ceiling panels",
      "Antique bronze hardware",
    ],
    featured: false,
  },
  {
    slug: "cantilevered-hill-house",
    title: "Cantilevered Horizon Residence",
    category: "Residential Architecture",
    filterKey: "ARCHITECTURE",
    locationLabel: "Studio Concept · Residential Build",
    statusNote: "Illustrative Architectural Study",
    coverImage: "/images/hero/hero-residence.jpg",
    coverAlt:
      "Two-story contemporary residence at dusk with warm travertine planes, teak louvers, and glowing floor-to-ceiling glazing",
    gallery: [
      {
        src: "/images/hero/hero-residence.jpg",
        alt: "Twilight exterior perspective of cantilevered residence",
        caption: "Dusk lighting reveals structural depth and interior warmth",
      },
      {
        src: "/images/services/architecture-construction.jpg",
        alt: "Daytime facade composition with stone and concrete cantilevers",
        caption: "Shaded outdoor terraces and crisp horizontal massing",
      },
    ],
    aspect: "wide",
    overview:
      "A contemporary residence concept uniting structural clarity, generous covered terraces, and warm material contrast for tranquil family living.",
    designConcept:
      "Upper living volumes step gracefully outward to shelter ground-level verandas, framing views while minimizing harsh midday solar heat gain.",
    deliverables: [
      "Architectural massing & facade composition",
      "Structural & MEP coordination",
      "Landscape threshold & exterior lighting",
    ],
    materialPalette: [
      "Architectural travertine cladding",
      "Dark anodized aluminum glazing",
      "Natural teak soffits",
      "Exposed textured render",
    ],
    featured: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(
  currentSlug: string,
  limit = 3
): ProjectItem[] {
  const current = getProjectBySlug(currentSlug);
  const others = PROJECTS.filter((p) => p.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameFilter = others.filter((p) => p.filterKey === current.filterKey);
  const rest = others.filter((p) => p.filterKey !== current.filterKey);
  return [...sameFilter, ...rest].slice(0, limit);
}
