export interface LandParcel {
  id: string;
  title: string;
  subtitle: string;
  /** Keep null until exact confirmed dimensions are supplied. */
  plotSize: string | null;
  location: string;
  /** Render only when provided. */
  pricing: string | null;
  /** Render only when provided. */
  availabilityStatus: string | null;
  description: string;
  highlights: string[];
  primaryImage: string;
  primaryAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface ConnectivityNode {
  id: 'pune' | 'pcmc' | 'metro' | 'ring-road';
  title: string;
  tag: string;
  summary: string;
  detail: string;
  /** Optional verified distance/note when supplied — do not invent estimates. */
  verifiedDistance: string | null;
  /** Relative node coordinates (percentage) on the architectural connectivity canvas */
  mapPosition: { x: number; y: number };
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: 'Aerial Views' | 'Greenery & Farms' | 'Connectivity';
  caption: string;
  aspect: 'wide' | 'tall' | 'square';
}

export interface WhyFeature {
  id: string;
  title: string;
  description: string;
  iconName: 'trees' | 'compass' | 'sun' | 'handshake';
}

export const BRAND_PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Nature',
    description: 'Beautiful green surroundings and peaceful landscapes.',
  },
  {
    number: '02',
    title: 'Connectivity',
    description: 'Access to important routes and developing infrastructure.',
  },
  {
    number: '03',
    title: 'Opportunity',
    description: 'Explore land ownership in an evolving region around Pune.',
  },
];

/**
 * Editable Property Showcase Data.
 * Plot dimensions, pricing, and availability are intentionally null unless
 * confirmed business data is provided.
 */
export const LAND_PARCELS: LandParcel[] = [
  {
    id: 'meadow-ridge-parcels',
    title: 'Curated Green Land Parcels',
    subtitle: 'Open Sky · Agricultural Calm · Regional Access',
    plotSize: null,
    location: 'Pune – PCMC Surrounding Green Corridor',
    pricing: null,
    availabilityStatus: null,
    description:
      'Set amidst serene farmland, mature trees, and rolling countryside horizons, these land parcels are positioned for buyers seeking natural stillness without stepping away from metropolitan Pune and PCMC.',
    highlights: [
      'Surrounded by open greenery and agricultural landscapes',
      'Direct access to countryside approach roads',
      'Positioned within reach of Pune, PCMC, and regional growth corridors',
      'Detailed parcel boundaries and site layout shared during private consultation',
    ],
    primaryImage: '/media/drone-aerial-1.jpg',
    primaryAlt: 'Aerial drone view of lush green farmland and palm trees in morning light',
    secondaryImage: '/media/home.jpg',
    secondaryAlt: 'Peaceful countryside residence surrounded by green hills and trees',
  },
  {
    id: 'corridor-vista-holdings',
    title: 'Connected Countryside Holdings',
    subtitle: 'Farmside Serenity · Evolving Infrastructure',
    plotSize: null,
    location: 'Near Developing Ring Road & Pune–PCMC Routes',
    pricing: null,
    availabilityStatus: null,
    description:
      'Thoughtfully situated where rustic countryside charm meets expanding arterial road networks, offering a balanced foundation for a serene retreat or long-term land stewardship.',
    highlights: [
      'Scenic terrain framed by distant hills and verdant fields',
      'Natural ventilation, open views, and tranquil surroundings',
      'Easy orientation toward expanding Pune Ring Road and Metro corridors',
      'Guided site visits arranged personally by the Gokarna Realty team',
    ],
    primaryImage: '/media/drone-aerial-3.jpg',
    primaryAlt: 'Aerial drone shot of countryside road winding through lush green farms and hills',
    secondaryImage: '/media/road.jpg',
    secondaryAlt: 'Aerial view of multi-lane regional highway interchange amidst green landscape',
  },
];

export const CONNECTIVITY_HIGHLIGHTS: ConnectivityNode[] = [
  {
    id: 'pune',
    title: 'Pune',
    tag: 'Metropolitan Core',
    summary: 'Access to the city and its opportunities.',
    detail:
      'Stay within comfortable reach of Pune’s educational institutions, business districts, healthcare centers, and cultural hubs while living amidst open greenery.',
    verifiedDistance: null,
    mapPosition: { x: 76, y: 74 },
  },
  {
    id: 'pcmc',
    title: 'PCMC',
    tag: 'Industrial & Urban Hub',
    summary: 'Connectivity to Pimpri-Chinchwad.',
    detail:
      'Direct orientation toward Pimpri-Chinchwad’s established civic infrastructure, employment corridors, and everyday urban conveniences.',
    verifiedDistance: null,
    mapPosition: { x: 24, y: 26 },
  },
  {
    id: 'metro',
    title: 'Metro',
    tag: 'Rapid Transit',
    summary: 'Access to the developing Metro network.',
    detail:
      'Positioned to benefit from the expanding Pune–PCMC Metro network, bringing structured public transit closer to the broader region.',
    verifiedDistance: null,
    mapPosition: { x: 74, y: 28 },
  },
  {
    id: 'ring-road',
    title: 'Pune Ring Road',
    tag: 'Arterial Corridor',
    summary: 'Connectivity to the expanding road infrastructure.',
    detail:
      'Aligned with the upcoming Pune Ring Road network designed to streamline regional movement and connect key quadrants around the city.',
    verifiedDistance: null,
    mapPosition: { x: 25, y: 72 },
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/media/hero-poster.jpg',
    alt: 'Aerial morning view over green agricultural fields and palm trees',
    title: 'Morning Horizon Over the Fields',
    category: 'Aerial Views',
    caption: 'Early sunlight across lush cultivated greenery and distant hills.',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    src: '/media/home.jpg',
    alt: 'Traditional countryside home nestled against wooded green slopes',
    title: 'Calm Living Amidst Greenery',
    category: 'Greenery & Farms',
    caption: 'Surrounded by mature trees, lawns, and uninterrupted natural terrain.',
    aspect: 'tall',
  },
  {
    id: 'gal-3',
    src: '/media/drone-aerial-2.jpg',
    alt: 'Drone perspective of a countryside road curving through green farms',
    title: 'Green Approach & Open Skies',
    category: 'Aerial Views',
    caption: 'Quiet approach lanes framed by working farms and open vistas.',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    src: '/media/road.jpg',
    alt: 'Aerial view of multi-lane regional highway and interchange surrounded by greenery',
    title: 'Regional Road & Corridor Access',
    category: 'Connectivity',
    caption: 'Seamless arterial infrastructure bridging countryside calm and urban reach.',
    aspect: 'wide',
  },
  {
    id: 'gal-5',
    src: '/media/drone-aerial-1.jpg',
    alt: 'Elevated view of coconut palms and verdant farmland plots',
    title: 'Verdant Farmscape & Groves',
    category: 'Greenery & Farms',
    caption: 'Rich vegetation, open air, and tranquil agricultural boundaries.',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    src: '/media/drone-aerial-3.jpg',
    alt: 'High-angle aerial frame showing green plains stretching toward distant plateaus',
    title: 'Expansive Valley Contours',
    category: 'Aerial Views',
    caption: 'Unobstructed views reaching toward the surrounding hills.',
    aspect: 'tall',
  },
];

export const WHY_GOKARNA_FEATURES: WhyFeature[] = [
  {
    id: 'nature-focused',
    title: 'Nature-Focused Location',
    description:
      'Set amid lush farms, natural vegetation, and open horizons where clean air and greenery shape the rhythm of everyday life.',
    iconName: 'trees',
  },
  {
    id: 'strategic-connectivity',
    title: 'Strategic Connectivity',
    description:
      'Thoughtfully located to keep Pune, PCMC, the developing Metro network, and the Pune Ring Road corridor within practical reach.',
    iconName: 'compass',
  },
  {
    id: 'peaceful-surroundings',
    title: 'Peaceful Surroundings',
    description:
      'Away from dense urban congestion, offering quiet mornings, open skies, and unhurried countryside stillness.',
    iconName: 'sun',
  },
  {
    id: 'personalized-assistance',
    title: 'Personalized Assistance',
    description:
      'Transparent, attentive guidance from your first conversation through private site visits and parcel walkthroughs.',
    iconName: 'handshake',
  },
];

