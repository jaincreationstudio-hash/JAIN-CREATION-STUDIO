export type ProjectType = 'Residential' | 'Commercial';
export type RoadOrientation = 'North' | 'South' | 'East' | 'West';
export type FloorPlanId =
  | 'aranya-40x60-east'
  | 'vana-30x40-north'
  | 'surya-50x80-west'
  | 'ananda-60x90-south'
  | 'prana-45x70-north'
  | 'section-atrium-detail';

export interface ProjectSlide {
  id: string;
  label: 'Floor Plan' | 'Exterior Elevation' | 'Interior Design';
  caption: string;
  kind: 'photo' | 'floorplan';
  imageUrl?: string;
  imagePosition?: string;
  floorPlanId?: FloorPlanId;
}

export interface ArchitectureProject {
  id: string;
  index: string;
  name: string;
  type: ProjectType;
  siteSize: string;
  builtUpArea: string;
  roadOrientation: RoadOrientation;
  location: string;
  year: number;
  summary: string;
  mapsUrl: string;
  coordinates: string;
  slides: [ProjectSlide, ProjectSlide, ProjectSlide];
}

export type GalleryCategory =
  | 'All'
  | 'Exterior Elevations'
  | 'Interior Designs'
  | 'Floor Plans'
  | 'Landscaping'
  | 'Architectural Studies';

export interface GalleryWork {
  id: string;
  index: string;
  title: string;
  projectRef: string;
  category: Exclude<GalleryCategory, 'All'>;
  year: string;
  location: string;
  description: string;
  highlights: [string, string, string];
  kind: 'photo' | 'floorplan';
  imageUrl?: string;
  imagePosition?: string;
  floorPlanId?: FloorPlanId;
}

declare const __IS_STATIC_BUNDLE__: boolean | undefined;

const IS_STATIC_BUNDLE =
  typeof __IS_STATIC_BUNDLE__ !== 'undefined' && __IS_STATIC_BUNDLE__;

export const HERO_MOTION_VIDEO = IS_STATIC_BUNDLE
  ? './public/assets/aistudio/From_Klickpin.com-_Simple_nail_design_inspiration_that_help_you_create_a_beautiful_result_without_overspending_for_ideas_worth_saving_right_now-pi_ee156f0c.mp4'
  : './assets/aistudio/From_Klickpin.com-_Simple_nail_design_inspiration_that_help_you_create_a_beautiful_result_without_overspending_for_ideas_worth_saving_right_now-pi_ee156f0c.mp4';

export const IMAGES = {
  heroVilla: './src/assets/images/hero_arch_villa_1797082101140.jpg',
  urbanResidence: './src/assets/images/ext_urban_residence_1797082105597.jpg',
  commercialPavilion: './src/assets/images/ext_commercial_pavilion_1797082106919.jpg',
  residentialLiving: './src/assets/images/int_residential_living_1797082104599.jpg',
  commercialAtrium: './src/assets/images/int_commercial_atrium_1797082105216.jpg',
  landscapeGarden: './src/assets/images/landscape_courtyard_garden_1797082106121.jpg',
} as const;

export const STUDIO_INFO = {
  firmName: 'Jain Creation Studios',
  tagline: 'Jain Architecture & Interior Design',
  shortName: 'Jain Creation Studios',
  engineerName: 'Er. Santosh Jain',
  engineerTitle: 'Interior Designer & 3D Visualizer',
  registration: 'Architecture · Interiors · 3D Visualization',
  whatsappNumberRaw: '919901204811',
  whatsappDisplay: '+91 99012 04811',
  phoneDisplay: '+91 99012 04811',
  phoneHref: 'tel:+919901204811',
  officeLandline: '+91 80 4128 7650',
  email: 'studio@jaincreationstudios.in',
  officeAddress:
    '#42, 3rd Floor, Shanti Courtyard, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038',
  officeHours: 'Monday – Saturday, 9:30 AM – 6:30 PM IST',
  officeMapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9718915,77.6411545',
  officeCoordinates: '12.9719° N, 77.6412° E',
};

export const STUDIO_METRICS = [
  { value: '85+', label: 'Projects Completed' },
  { value: '4.2M', label: 'Sq.Ft. Designed & Built' },
  { value: '14 yrs', label: 'Architectural Practice' },
  { value: '98%', label: 'On-Time Handover' },
];

export const PROJECTS: ArchitectureProject[] = [
  {
    id: 'aranya-courtyard-villa',
    index: '01',
    name: 'Aranya Courtyard Villa',
    type: 'Residential',
    siteSize: '40 × 60 ft',
    builtUpArea: '4,350 sq.ft.',
    roadOrientation: 'East',
    location: 'Indiranagar, Bengaluru',
    year: 2025,
    summary:
      'A three-level cantilevered sandstone and exposed concrete residence shaped around a Vastu-aligned east entry court and tranquil lap pool terrace.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9784,77.6408',
    coordinates: '12.9784° N, 77.6408° E',
    slides: [
      {
        id: 'aranya-plan',
        label: 'Floor Plan',
        caption: 'Ground level layout — 40 × 60 ft east-facing plot with central sky-lit courtyard and cross-ventilated living spine.',
        kind: 'floorplan',
        floorPlanId: 'aranya-40x60-east',
      },
      {
        id: 'aranya-ext',
        label: 'Exterior Elevation',
        caption: 'Cantilevered concrete roof slabs paired with hand-dressed limestone walls and recessed bronze glazing.',
        kind: 'photo',
        imageUrl: IMAGES.heroVilla,
        imagePosition: '68% 50%',
      },
      {
        id: 'aranya-int',
        label: 'Interior Design',
        caption: 'Double-height living pavilion with honed travertine floors, fluted teak paneling, and open courtyard framing.',
        kind: 'photo',
        imageUrl: IMAGES.residentialLiving,
        imagePosition: '50% 50%',
      },
    ],
  },
  {
    id: 'vana-urban-residence',
    index: '02',
    name: 'Vana Urban Residence',
    type: 'Residential',
    siteSize: '30 × 40 ft',
    builtUpArea: '2,820 sq.ft.',
    roadOrientation: 'North',
    location: 'Jayanagar 3rd Block, Bengaluru',
    year: 2024,
    summary:
      'An urban family home maximizing daylight and privacy on a compact north-facing site through vertical Burma teak louvers and a planted cantilevered deck.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9308,77.5838',
    coordinates: '12.9308° N, 77.5838° E',
    slides: [
      {
        id: 'vana-plan',
        label: 'Floor Plan',
        caption: 'Efficient 30 × 40 ft north-facing plan with covered parking, split-level living bay, and rear utility courtyard.',
        kind: 'floorplan',
        floorPlanId: 'vana-30x40-north',
      },
      {
        id: 'vana-ext',
        label: 'Exterior Elevation',
        caption: 'Warm lime plaster volume balanced by vertical timber screens and a cascading planted terrace balcony.',
        kind: 'photo',
        imageUrl: IMAGES.urbanResidence,
        imagePosition: '50% 45%',
      },
      {
        id: 'vana-int',
        label: 'Interior Design',
        caption: 'Warm natural timber staircase, tactile woven linen seating, and seamless transition to a pocket green court.',
        kind: 'photo',
        imageUrl: IMAGES.residentialLiving,
        imagePosition: '32% 55%',
      },
    ],
  },
  {
    id: 'surya-business-pavilion',
    index: '03',
    name: 'Surya Business Pavilion',
    type: 'Commercial',
    siteSize: '50 × 80 ft',
    builtUpArea: '11,400 sq.ft.',
    roadOrientation: 'West',
    location: 'Koramangala 4th Block, Bengaluru',
    year: 2025,
    summary:
      'A boutique commercial office and design centre shielded from harsh western sun by rhythmic vertical terracotta brise-soleil fins above a recessed glass plaza.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9352,77.6245',
    coordinates: '12.9352° N, 77.6245° E',
    slides: [
      {
        id: 'surya-plan',
        label: 'Floor Plan',
        caption: '50 × 80 ft west-facing commercial floor plate with column-free office bays, service core, and recessed entry plaza.',
        kind: 'floorplan',
        floorPlanId: 'surya-50x80-west',
      },
      {
        id: 'surya-ext',
        label: 'Exterior Elevation',
        caption: 'Angled terracotta shading louvers over low-iron structural glazing and a cantilevered concrete entrance canopy.',
        kind: 'photo',
        imageUrl: IMAGES.commercialPavilion,
        imagePosition: '50% 50%',
      },
      {
        id: 'surya-int',
        label: 'Interior Design',
        caption: 'Polished terrazzo reception gallery, board-formed concrete columns, fluted walnut desk, and skylit indoor tree court.',
        kind: 'photo',
        imageUrl: IMAGES.commercialAtrium,
        imagePosition: '50% 50%',
      },
    ],
  },
  {
    id: 'ananda-garden-house',
    index: '04',
    name: 'Ananda Garden House',
    type: 'Residential',
    siteSize: '60 × 90 ft',
    builtUpArea: '6,800 sq.ft.',
    roadOrientation: 'South',
    location: 'Whitefield, Bengaluru',
    year: 2024,
    summary:
      'A serene inward-looking courtyard residence organized around a dark Kadapa reflecting basin and floating travertine stepping stones for tranquil evening living.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=12.9698,77.7499',
    coordinates: '12.9698° N, 77.7499° E',
    slides: [
      {
        id: 'ananda-plan',
        label: 'Floor Plan',
        caption: '60 × 90 ft south-facing estate plan featuring dual pavilions linked across a central reflecting water court.',
        kind: 'floorplan',
        floorPlanId: 'ananda-60x90-south',
      },
      {
        id: 'ananda-ext',
        label: 'Exterior Elevation',
        caption: 'Textured sandstone pavilions mirrored in a still stone water court bordered by sculptural champa trees.',
        kind: 'photo',
        imageUrl: IMAGES.landscapeGarden,
        imagePosition: '55% 50%',
      },
      {
        id: 'ananda-int',
        label: 'Interior Design',
        caption: 'Minimalist travertine living lounge bathed in diffused courtyard light with warm Indian teak joinery throughout.',
        kind: 'photo',
        imageUrl: IMAGES.residentialLiving,
        imagePosition: '68% 45%',
      },
    ],
  },
  {
    id: 'prana-design-kendra',
    index: '05',
    name: 'Prana Design Kendra',
    type: 'Commercial',
    siteSize: '45 × 70 ft',
    builtUpArea: '8,600 sq.ft.',
    roadOrientation: 'North',
    location: 'Sadashivanagar, Bengaluru',
    year: 2023,
    summary:
      'A gallery-grade creative headquarters and showroom designed around a central biophilic atrium that channels north daylight deep into every studio floor.',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=13.0068,77.5813',
    coordinates: '13.0068° N, 77.5813° E',
    slides: [
      {
        id: 'prana-plan',
        label: 'Floor Plan',
        caption: '45 × 70 ft north-facing gallery & office layout organized around a central double-height tree atrium.',
        kind: 'floorplan',
        floorPlanId: 'prana-45x70-north',
      },
      {
        id: 'prana-ext',
        label: 'Exterior Elevation',
        caption: 'Crisp structural facade with warm terracotta vertical fins and deep shaded street-level gallery glazing.',
        kind: 'photo',
        imageUrl: IMAGES.commercialPavilion,
        imagePosition: '35% 45%',
      },
      {
        id: 'prana-int',
        label: 'Interior Design',
        caption: 'Open architectural studio with exposed concrete colonnade, walnut millwork, and skylight-lit gathering lounge.',
        kind: 'photo',
        imageUrl: IMAGES.commercialAtrium,
        imagePosition: '60% 50%',
      },
    ],
  },
];

export const GALLERY_WORKS: GalleryWork[] = [
  {
    id: 'gal-01',
    index: '01',
    title: 'Cantilevered Sandstone Elevation',
    projectRef: 'Aranya Courtyard Villa',
    category: 'Exterior Elevations',
    year: '2025',
    location: 'Indiranagar, Bengaluru',
    description:
      'Deep 2.8-meter concrete roof overhangs shield full-height bronze glazing from midday sun while casting crisp architectural shadow lines across hand-dressed natural stone walls.',
    highlights: [
      'Post-tensioned cantilevered roof slab',
      'Hand-dressed Kota & warm sandstone cladding',
      'Integrated linear cove illumination at dusk',
    ],
    kind: 'photo',
    imageUrl: IMAGES.heroVilla,
    imagePosition: '66% 50%',
  },
  {
    id: 'gal-02',
    index: '02',
    title: 'Double-Height Travertine Living Pavilion',
    projectRef: 'Aranya Courtyard Villa',
    category: 'Interior Designs',
    year: '2025',
    location: 'Indiranagar, Bengaluru',
    description:
      'A 6.4-meter vertical volume connects both residential levels visually. Fluted teak wall battens soften room acoustics while continuous glass sliders open directly onto a shaded garden pocket.',
    highlights: [
      'Honed travertine slabs with minimal hairline joints',
      'Custom acoustic fluted timber millwork wall',
      'Minimalist steel-stringer floating staircase',
    ],
    kind: 'photo',
    imageUrl: IMAGES.residentialLiving,
    imagePosition: '50% 50%',
  },
  {
    id: 'gal-03',
    index: '03',
    title: 'Reflecting Kadapa Stone Water Court',
    projectRef: 'Ananda Garden House',
    category: 'Landscaping',
    year: '2024',
    location: 'Whitefield, Bengaluru',
    description:
      'Conceived as an outdoor living room, the sunken reflecting basin cools prevailing breezes before they enter the main residence. Floating stone pavers create a quiet ceremonial threshold at twilight.',
    highlights: [
      'Flamed black Kadapa mirror reflecting pool',
      'Floating hand-shaped travertine stepping pads',
      'Native ornamental grasses & champa canopy',
    ],
    kind: 'photo',
    imageUrl: IMAGES.landscapeGarden,
    imagePosition: '50% 50%',
  },
  {
    id: 'gal-04',
    index: '04',
    title: 'Terracotta Brise-Soleil Commercial Facade',
    projectRef: 'Surya Business Pavilion',
    category: 'Exterior Elevations',
    year: '2025',
    location: 'Koramangala, Bengaluru',
    description:
      'Custom extruded kiln-fired terracotta louvers are rotated 28 degrees toward the southwest to cut direct solar heat gain by 62% while keeping street views open from inside the work bays.',
    highlights: [
      'Passive solar shading reduces HVAC load by 38%',
      'Recessed double-height low-iron glass lobby',
      'Monolithic board-formed concrete entry canopy',
    ],
    kind: 'photo',
    imageUrl: IMAGES.commercialPavilion,
    imagePosition: '50% 50%',
  },
  {
    id: 'gal-05',
    index: '05',
    title: '40 × 60 ft East-Facing Villa Blueprint',
    projectRef: 'Aranya Courtyard Villa',
    category: 'Floor Plans',
    year: '2025',
    location: 'Indiranagar, Bengaluru',
    description:
      'An axially balanced ground floor plan separating formal reception spaces from private family quarters via a landscaped sky-lit central courtyard and cross-ventilation spine.',
    highlights: [
      'Vastu-aligned east main threshold & northeast court',
      'Zero wasted corridor circulation layout',
      'Dedicated passive stack-ventilation light well',
    ],
    kind: 'floorplan',
    floorPlanId: 'aranya-40x60-east',
  },
  {
    id: 'gal-06',
    index: '06',
    title: 'Skylit Biophilic Studio Atrium',
    projectRef: 'Prana Design Kendra',
    category: 'Interior Designs',
    year: '2023',
    location: 'Sadashivanagar, Bengaluru',
    description:
      'Natural north daylight drops through an insulated skylight onto a mature indoor tree court, turning the reception gallery and collaborative studio desks into a calm, gallery-like workplace.',
    highlights: [
      'Cast-in-situ warm terrazzo flooring with brass inlays',
      'Fluted walnut reception desk & custom joinery',
      'Exposed structural concrete column grid (6.5m span)',
    ],
    kind: 'photo',
    imageUrl: IMAGES.commercialAtrium,
    imagePosition: '50% 50%',
  },
  {
    id: 'gal-07',
    index: '07',
    title: 'Compact 30 × 40 Urban Facade & Teak Screens',
    projectRef: 'Vana Urban Residence',
    category: 'Exterior Elevations',
    year: '2024',
    location: 'Jayanagar, Bengaluru',
    description:
      'On a dense urban street, operable Burma teak vertical screens offer adjustable privacy and dappled daylight without sacrificing the openness of a cantilevered planted terrace.',
    highlights: [
      'Weather-treated Burma teak vertical louver system',
      'Deep cantilevered concrete planter deck',
      'Hand-troweled sand lime plaster exterior finish',
    ],
    kind: 'photo',
    imageUrl: IMAGES.urbanResidence,
    imagePosition: '50% 45%',
  },
  {
    id: 'gal-08',
    index: '08',
    title: 'Longitudinal Passive Daylight & Stack Section',
    projectRef: 'Jain Studio Environmental Study',
    category: 'Architectural Studies',
    year: '2025',
    location: 'Bengaluru Studio Archive',
    description:
      'A cross-sectional architectural study illustrating how double-height courtyards, roof overhangs, and high-level operable clerestory louvers work together to maintain comfortable interior temperatures year-round.',
    highlights: [
      'Natural thermal stack airflow across three levels',
      'Calculated summer solstice overhang geometry',
      'Rainwater harvesting recharge pit integration',
    ],
    kind: 'floorplan',
    floorPlanId: 'section-atrium-detail',
  },
];
