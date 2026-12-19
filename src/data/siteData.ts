import heroImage from '../assets/images/hero_denver_roofing_1797653838004.jpg';
import crewImage from '../assets/images/roofing_crew_work_1797653838419.jpg';
import shingleImage from '../assets/images/roof_shingle_house_1797653838763.jpg';
import stormImage from '../assets/images/roof_hail_storm_1797653839687.jpg';
import metalImage from '../assets/images/roof_standing_seam_metal_1797653840205.jpg';
import tileImage from '../assets/images/roof_clay_tile_1797653840009.jpg';

export const IMAGES = {
  hero: heroImage,
  crew: crewImage,
  shingle: shingleImage,
  storm: stormImage,
  metal: metalImage,
  tile: tileImage,
} as const;

export const PHONE_DISPLAY = '(303) 555-0164';
export const PHONE_HREF = 'tel:+13035550164';
export const EMAIL = 'hello@peaklineroofing.com';
export const LICENSE = 'Denver Lic. #RC-23817';

export interface ServiceCardItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  details: string[];
  turnaround: string;
}

export const PRIMARY_SERVICES: ServiceCardItem[] = [
  {
    id: 'replacement',
    title: 'Roof Replacement',
    description: 'Full tear-off to the deck and a complete GAF system, usually installed in one day.',
    image: IMAGES.shingle,
    alt: 'Freshly installed architectural shingle roof in Denver',
    href: '#estimate',
    turnaround: 'Usually 1 day',
    details: [
      'Complete tear-off down to bare decking with damaged wood replacement',
      'Synthetic underlayment, ice & water shield along all eaves and valleys',
      'GAF Timberline HDZ® or Class 4 impact-resistant shingle installation',
      'Full magnetic nail sweep and city permit closeout',
    ],
  },
  {
    id: 'hail',
    title: 'Hail & Storm Damage',
    description: 'Same-day tarping, a photo damage report and help with your insurance claim.',
    image: IMAGES.storm,
    alt: 'Emergency tarped roof beneath Front Range storm clouds',
    href: '#hail',
    turnaround: 'Same-day tarping',
    details: [
      'Emergency leak containment 7 days a week across Hail Alley',
      'Annotated photo documentation formatted for insurance carriers',
      'On-roof walkthrough meeting with your assigned adjuster',
      'Upgrades to Class 4 shingles that often qualify for premium discounts',
    ],
  },
  {
    id: 'repair',
    title: 'Roof Repair',
    description: 'Leaks traced to the source and fixed properly — flashing, valleys, vents and shingles.',
    image: IMAGES.crew,
    alt: 'Roofing crew repairing architectural shingles on a pitched roof',
    href: '#quote',
    turnaround: '24–72 hour dispatch',
    details: [
      'Chimney counter-flashing, step flashing, and pipe boot replacements',
      'Wind-lifted shingle fastening and exact-match shingle weaving',
      'Valley rebuilds to stop spring snowmelt leaks',
      'Honest diagnosis — we never push a replacement when a repair holds',
    ],
  },
  {
    id: 'metal-tile',
    title: 'Metal & Tile Roofs',
    description: 'Standing-seam metal and concrete tile for mountain homes and long-life roofs.',
    image: IMAGES.metal,
    alt: 'Matte black standing-seam metal roof in Evergreen, Colorado',
    href: '#projects',
    turnaround: '3–5 days typical',
    details: [
      '24-gauge concealed-fastener standing-seam metal fabricated on site',
      'Concrete and clay tile lift-and-relay with fresh ice & water membrane',
      'Snow retention guards engineered for foothills drift loads',
      '50+ year service life built for high-altitude UV and wind',
    ],
  },
];

export const SECONDARY_SERVICES = [
  {
    title: 'Emergency roof repair',
    description: 'Tarping within hours when a storm opens your roof',
    icon: 'zap' as const,
  },
  {
    title: 'Ice dams & ventilation',
    description: 'Balanced airflow that keeps snow from refreezing at the eaves',
    icon: 'wind' as const,
  },
  {
    title: 'Gutters & downspouts',
    description: 'Seamless 6-inch gutters sized for spring hail melt',
    icon: 'droplets' as const,
  },
  {
    title: 'Free roof inspections',
    description: '21-point inspection with a photo report on your phone',
    icon: 'clipboard' as const,
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    timing: 'Same week',
    title: 'Free inspection',
    description: 'We walk every slope, check the attic and photograph each problem.',
  },
  {
    number: '02',
    timing: 'Within 48 hours',
    title: 'Written estimate',
    description: 'Repair and replacement options, priced side by side, line by line.',
  },
  {
    number: '03',
    timing: 'Usually one day',
    title: 'Install day',
    description: 'Tear-off, deck repair and a full system install by our own crew.',
  },
  {
    number: '04',
    timing: 'Same day',
    title: 'Walkthrough & warranty',
    description: 'Magnet sweep, final inspection with you and the warranty in hand.',
  },
];

export interface ProjectItem {
  id: string;
  category: 'Shingle roofs' | 'Metal roofs' | 'Hail claims' | 'Repairs' | 'Tile roofs';
  title: string;
  location: string;
  image: string;
  duration: string;
  material: string;
  summary: string;
  scope: string[];
}

export const PROJECT_CATEGORIES = [
  'All',
  'Shingle roofs',
  'Metal roofs',
  'Hail claims',
  'Repairs',
  'Tile roofs',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aurora-hdz',
    category: 'Shingle roofs',
    title: 'Complete tear-off · GAF Timberline HDZ®',
    location: 'Aurora, CO',
    image: IMAGES.hero,
    duration: '1 day',
    material: 'GAF Timberline HDZ® Charcoal',
    summary: 'Full down-to-the-deck replacement on a 2,850 sq ft craftsman home after wind uplift stripped ridge caps across the west slope.',
    scope: ['32 squares torn off & hauled', 'Ice & water shield on all eaves & valleys', 'New Cobra® ridge ventilation', '50-year GAF System Plus warranty'],
  },
  {
    id: 'evergreen-metal',
    category: 'Metal roofs',
    title: 'Standing-seam metal · Matte Black',
    location: 'Evergreen, CO',
    image: IMAGES.metal,
    duration: '4 days',
    material: '24-ga Standing Seam Matte Black',
    summary: 'High-altitude mountain residence upgraded from cedar shake to fire-resistant standing-seam steel with integrated snow guards.',
    scope: ['Custom 16" mechanically seamed panels', 'High-temp peel-and-stick underlayment', 'Integrated color-matched snow bars', 'Concealed fastener drip edge'],
  },
  {
    id: 'littleton-class4',
    category: 'Hail claims',
    title: 'Class 4 impact-resistant re-roof',
    location: 'Littleton, CO',
    image: IMAGES.shingle,
    duration: '1 day',
    material: 'GAF Timberline AS II Pewter Gray',
    summary: 'Approved insurance claim following a May hailstorm. Homeowner upgraded to UL 2218 Class 4 shingles and lowered annual insurance premiums.',
    scope: ['Full hail adjuster inspection support', '28 squares Class 4 shingles installed', 'Replaced 3 skylight flashings', 'Issued Class 4 insurer certificate'],
  },
  {
    id: 'centennial-hail',
    category: 'Hail claims',
    title: 'Hail claim replacement · Pewter Gray',
    location: 'Centennial, CO',
    image: IMAGES.storm,
    duration: '1 day',
    material: 'Owens Corning Duration Storm®',
    summary: 'Same-evening emergency tarping stopped ceiling leaks before a full tear-off and Class 4 replacement two weeks later.',
    scope: ['Same-day storm tarp containment', 'Complete photo damage documentation', 'Re-flashed chimney & bathroom vents', 'City final inspection passed'],
  },
  {
    id: 'wash-park-repair',
    category: 'Repairs',
    title: 'Chimney flashing & valley rebuild',
    location: 'Wash Park, Denver',
    image: IMAGES.crew,
    duration: 'Half day',
    material: 'Woven valley & custom step flashing',
    summary: 'Three contractors recommended full replacement; our inspection isolated failed masonry flashing and saved the homeowner thousands.',
    scope: ['Removed degraded tar & caulk patch', 'Installed new copper-lead step flashing', 'Re-sealed brick cricket & counter-flashing', '2-year leak-free repair guarantee'],
  },
  {
    id: 'highlands-tile',
    category: 'Tile roofs',
    title: 'Concrete tile lift & relay',
    location: 'Highlands Ranch, CO',
    image: IMAGES.tile,
    duration: '5 days',
    material: 'Concrete Barrel Tile + Dual Underlayment',
    summary: 'Lifted and reused sound concrete tiles while replacing 24-year-old felt underlayment, copper flashing, and cracked ridge caps.',
    scope: ['Careful palletizing of undamaged tiles', 'Two-layer synthetic underlayment upgrade', 'Custom copper chimney saddle flashing', 'Matched replacement tile sourcing'],
  },
];

export const WHY_ITEMS = [
  {
    num: '01',
    title: 'Our own crews',
    description: 'No subcontractors, ever. The same certified crew tears off, installs and cleans up.',
    icon: 'users' as const,
  },
  {
    num: '02',
    title: 'Photos before prices',
    description: 'You see every problem we find before we talk about money — sent straight to your phone.',
    icon: 'camera' as const,
  },
  {
    num: '03',
    title: 'Warranties that hold',
    description: 'GAF Master Elite® installs with up to 50-year system coverage and lifetime workmanship.',
    icon: 'shield' as const,
  },
];

export interface ReviewItem {
  initials: string;
  name: string;
  meta: string;
  quote: string;
}

export const REVIEWS: ReviewItem[] = [
  {
    initials: 'JK',
    name: 'Jenna K.',
    meta: 'Aurora · Hail replacement',
    quote: '“The May hailstorm shredded our roof. Peakline had a tarp on the same evening and walked our adjuster through every hit. New roof in one day.”',
  },
  {
    initials: 'MD',
    name: 'Mark D.',
    meta: 'Wash Park · Repair',
    quote: '“Three companies told us we needed a new roof. Peakline found a failed flashing at the chimney and fixed it for $420. Honest people.”',
  },
  {
    initials: 'AR',
    name: 'Alicia R.',
    meta: 'Littleton · Replacement',
    quote: '“Class 4 impact-resistant shingles and a lower insurance premium. The crew was fast, polite and the yard was spotless.”',
  },
  {
    initials: 'GN',
    name: 'Greg & Nora P.',
    meta: 'Highlands · Ventilation',
    quote: '“Ice dams every winter until they rebuilt our ventilation. First dry February in years.”',
  },
  {
    initials: 'SW',
    name: 'Sam W.',
    meta: 'Evergreen · Metal roof',
    quote: '“Our standing-seam metal roof is gorgeous. The owner checked on the job twice himself.”',
  },
  {
    initials: 'PN',
    name: 'Priya N.',
    meta: 'Lakewood · Inspection',
    quote: '“They photographed everything and texted me the pictures before talking price. No pressure at all.”',
  },
  {
    initials: 'LM',
    name: 'Luis M.',
    meta: 'Thornton · Replacement',
    quote: '“Financing was easy, the price matched the quote to the dollar, and the warranty paperwork was waiting on install day.”',
  },
  {
    initials: 'ET',
    name: 'Erin T.',
    meta: 'Centennial · Hail claim',
    quote: '“Hail claim handled start to finish. We paid our deductible and nothing else.”',
  },
  {
    initials: 'DH',
    name: 'Daniel H.',
    meta: 'Arvada · Storm repair',
    quote: '“Fast emergency response after a microburst took half our shingles. Fair and professional.”',
  },
];

export const FAQS = [
  {
    q: 'Does homeowners insurance cover hail damage?',
    a: 'Sudden hail and wind damage is usually covered; age and wear are not. Our photo report shows your insurer exactly which one it is, and we meet the adjuster on the roof.',
  },
  {
    q: 'Is the inspection really free?',
    a: 'Yes. The 21-point inspection, the photo report and the written estimate are free, with no obligation.',
  },
  {
    q: 'How long does a roof replacement take?',
    a: 'Most homes are torn off and re-roofed in one day. Larger or steeper roofs take two. Your yard is magnet-swept before we leave.',
  },
  {
    q: 'Do impact-resistant shingles lower my premium?',
    a: 'Many Colorado insurers discount Class 4 roofs — often 10 to 30 percent. We provide the certificate your insurer asks for.',
  },
  {
    q: 'Do you offer financing?',
    a: 'Yes — 0% for 12 months or fixed monthly payments up to 144 months, with a soft credit check that never affects your score.',
  },
  {
    q: 'Do you pull permits?',
    a: 'Always. Every replacement is permitted and inspected by your city; the cost is included in your quote.',
  },
];

export const ESTIMATOR_PRICING = {
  materials: {
    shingle: [450, 700] as [number, number],
    metal: [900, 1500] as [number, number],
    tile: [1000, 2000] as [number, number],
    flat: [550, 900] as [number, number],
  },
  repair: [350, 1500] as [number, number],
  story2Pct: 10,
  story3Pct: 20,
  steepPct: 15,
  extraLayerPerSq: 120,
  minimum: 4500,
};
