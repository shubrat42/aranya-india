export const CATEGORIES = ['All', 'Sofas', 'Chairs', 'Tables', 'Beds', 'Storage', 'Lighting', 'Decor'];

export const COLLECTIONS = ['All', 'Living', 'Dining', 'Bedroom', 'Light & Object'];

export const COLLECTION_META = {
  Living: { title: 'Living', caption: 'Sofas, lounge chairs & slow evenings', image: '/images/col-living.webp', index: '01' },
  Dining: { title: 'Dining', caption: 'Tables for long, unhurried meals', image: '/images/room-dining.webp', index: '02' },
  Bedroom: { title: 'Bedroom', caption: 'Low beds, soft light & bedside calm', image: '/images/bed-bright-wood.webp', index: '03' },
  'Light & Object': { title: 'Light & Object', caption: 'Pendants, lamps, vessels & small joys', image: '/images/light-brass-pendants.webp', index: '04' },
};

export const inr = (value) =>
  '\u20B9' + new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(Math.max(0, Math.round(value)));

export const priceFor = (product, selections = {}) => {
  let total = product.price;
  product.options.forEach((option) => {
    const picked = option.values.find((v) => v.label === selections[option.name]) || option.values[0];
    total += picked.price || 0;
  });
  return total;
};

export const defaultSelections = (product) =>
  Object.fromEntries(product.options.map((option) => [option.name, option.values[0].label]));

const CARE_WOOD = [
  'Dust with a soft, dry cloth every week',
  'Use a mild wood-safe cleaner twice a year',
  'Wipe spills immediately; avoid standing water',
  'Keep away from direct heat and harsh sunlight',
];

const CARE_FABRIC = [
  'Vacuum weekly on a low setting with a soft brush',
  'Blot spills at once with a clean, dry cloth',
  'Rotate cushions every few weeks for even wear',
  'Professional dry clean only for deep marks',
];

const DIM_DELIVERY = 'Made to order in 3–4 weeks. White-glove delivery and assembly included.';

export const PRODUCTS = [
  {
    id: 1,
    slug: 'mehr-three-seater-sofa',
    name: 'Mehr Three-Seater Sofa',
    category: 'Sofas',
    collection: 'Living',
    price: 128000,
    mrp: 145000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.9,
    reviews: 86,
    sku: 'ARN-SOF-001',
    tagline: 'A deep, generous three-seater in hand-dyed cotton velvet.',
    short:
      'Built for long evenings and longer conversations. The Mehr has a kiln-dried sheesham frame, feather-soft seat cushions and a low, reassuring profile.',
    storyTitle: 'A sofa built around the evening.',
    story: [
      'Mehr means kindness in Persian, and it shows in the details. The seat is 62 cm deep, so you can tuck your legs in. The back is gently reclined at 104 degrees, so you can stay a while.',
      'Each cover is cut and stitched in our Jaipur workshop. The frame is joined by hand, corner-blocked and tested for 50,000 cycles, so everyday life leaves no mark.',
    ],
    images: [
      '/images/sofa-green-velvet.webp',
      '/images/living-gallery.webp',
      '/images/living-gallery-wall.webp',
    ],
    swatches: ['#1f4438', '#26282b', '#cbbfa9'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Forest Velvet', hex: '#1f4438', price: 0 },
          { label: 'Ink Cotton', hex: '#26282b', price: 0 },
          { label: 'Sand Linen', hex: '#cbbfa9', price: 4000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '3 Seater', price: 0 },
          { label: '2 Seater', price: -18000 },
          { label: '3 Seater + Ottoman', price: 22000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '226 W × 95 D × 78 H cm'],
      ['Seat height', '43 cm'],
      ['Seat depth', '62 cm'],
      ['Weight', '58 kg'],
      ['Assembly', 'Legs fitted on delivery'],
    ],
    materials: ['Kiln-dried sheesham frame', 'Hand-dyed cotton velvet', 'High-resilience foam and feather wrap', 'Solid teak legs'],
    care: CARE_FABRIC,
    delivery: DIM_DELIVERY,
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 2,
    slug: 'aravalli-leather-sofa',
    name: 'Aravalli Leather Sofa',
    category: 'Sofas',
    collection: 'Living',
    price: 185000,
    mrp: 210000,
    badge: 'New',
    isNew: true,
    rating: 4.8,
    reviews: 41,
    sku: 'ARN-SOF-002',
    tagline: 'Full-grain leather that softens and tells your story.',
    short:
      'A low, tailored sofa wrapped in vegetable-tanned full-grain leather. The Aravalli ages the way good things do: slowly, and in your favour.',
    storyTitle: 'Leather that gets better with living.',
    story: [
      'We source hides from a small tannery in Kanpur and finish them with natural oils, not heavy coatings. The leather breathes, darkens at the edges and develops a patina that is yours alone.',
      'A slim teak plinth lifts the silhouette off the floor. Loose back cushions let you sink in, while the firm foam seat keeps its shape for years.',
    ],
    images: [
      '/images/sofa-tan-leather.webp',
      '/images/living-blue-leather.webp',
      '/images/living-green-wall.webp',
    ],
    swatches: ['#9a5a32', '#3d2a22', '#5e5b3e'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Cognac Leather', hex: '#9a5a32', price: 0 },
          { label: 'Espresso Leather', hex: '#3d2a22', price: 0 },
          { label: 'Olive Leather', hex: '#5e5b3e', price: 6000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '3 Seater', price: 0 },
          { label: '2 Seater', price: -24000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '232 W × 94 D × 76 H cm'],
      ['Seat height', '42 cm'],
      ['Seat depth', '61 cm'],
      ['Weight', '64 kg'],
      ['Assembly', 'Legs fitted on delivery'],
    ],
    materials: ['Solid teak frame', 'Vegetable-tanned full-grain leather', 'High-resilience foam', 'Teak plinth base'],
    care: [
      'Dust weekly with a dry, lint-free cloth',
      'Apply leather balm every 6–8 months',
      'Blot spills immediately; never use soap',
      'Patina and tone variation are natural',
    ],
    delivery: DIM_DELIVERY,
    roomStory: 'goa-garden-villa',
  },
  {
    id: 3,
    slug: 'kaveri-curved-sofa',
    name: 'Kaveri Curved Sofa',
    category: 'Sofas',
    collection: 'Living',
    price: 164000,
    mrp: 182000,
    badge: "Editor's pick",
    isNew: false,
    rating: 4.8,
    reviews: 34,
    sku: 'ARN-SOF-003',
    tagline: 'A soft crescent that gathers everyone in.',
    short:
      'Our most sculptural silhouette. A continuous curve, wrapped in textured bouclé, turns any corner into a place to gather.',
    storyTitle: 'A gentler kind of gathering.',
    story: [
      'The Kaveri began as a pencil sketch of a river bend. Our carpenters steam-bend the beech frame over a jig, then layer webbing and foam by hand to keep the curve smooth and the seat even.',
      'The rounded back wraps around you without closing the room off. It floats on a recessed plinth, so the whole piece feels light from every angle.',
    ],
    images: [
      '/images/sofa-curved-room.webp',
      '/images/living-cream.webp',
      '/images/living-bright.webp',
    ],
    swatches: ['#d8cbb8', '#8e9a84', '#b35c3e'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Oat Bouclé', hex: '#d8cbb8', price: 0 },
          { label: 'Sage Linen', hex: '#8e9a84', price: 0 },
          { label: 'Terracotta Weave', hex: '#b35c3e', price: 5000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '4 Seater', price: 0 },
          { label: '3 Seater', price: -22000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '268 W × 104 D × 74 H cm'],
      ['Seat height', '42 cm'],
      ['Seat depth', '62 cm'],
      ['Weight', '72 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Steam-bent beech frame', 'Wool-blend bouclé', 'Feather-wrapped foam', 'Recessed plinth base'],
    care: CARE_FABRIC,
    delivery: DIM_DELIVERY,
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 4,
    slug: 'bagaan-leather-sectional',
    name: 'Bagaan Leather Sectional',
    category: 'Sofas',
    collection: 'Living',
    price: 242000,
    mrp: null,
    badge: 'Made to order',
    isNew: false,
    rating: 4.9,
    reviews: 19,
    sku: 'ARN-SOF-004',
    tagline: 'An L-shaped room-maker for busy homes.',
    short:
      'A deep, modular sectional for big families and easy Sundays. Choose left or right orientation; we build it to fit your room.',
    storyTitle: 'Room for everyone.',
    story: [
      'The Bagaan is built in two sections that lock together with hidden steel brackets, so it moves with you. The chaise is a full 168 cm long, enough for a nap or a film.',
      'We use a hand-finished semi-aniline leather that resists everyday spills. Each seat has pocket springs, so no one rolls into the middle.',
    ],
    images: [
      '/images/sofa-leather-loft.webp',
      '/images/living-blue-stair.webp',
      '/images/loft-workspace.webp',
    ],
    swatches: ['#2f2d2b', '#8b5a36'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Charcoal Leather', hex: '#2f2d2b', price: 0 },
          { label: 'Saddle Tan', hex: '#8b5a36', price: 8000 },
        ],
      },
      {
        name: 'Orientation',
        type: 'pill',
        values: [
          { label: 'Left-hand chaise', price: 0 },
          { label: 'Right-hand chaise', price: 0 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '312 W × 168 D × 78 H cm'],
      ['Seat height', '43 cm'],
      ['Chaise length', '168 cm'],
      ['Weight', '108 kg'],
      ['Assembly', 'Two sections joined on delivery'],
    ],
    materials: ['Kiln-dried sheesham frame', 'Semi-aniline leather', 'Pocket springs and high-resilience foam', 'Powder-coated steel connectors'],
    care: [
      'Dust weekly with a dry, lint-free cloth',
      'Apply leather balm every 6–8 months',
      'Blot spills immediately; never use soap',
      'Keep at least 30 cm from radiators',
    ],
    delivery: 'Made to order in 5–6 weeks. White-glove delivery and assembly included.',
    roomStory: 'goa-garden-villa',
  },
  {
    id: 5,
    slug: 'chandni-lounge-chair',
    name: 'Chandni Lounge Chair',
    category: 'Chairs',
    collection: 'Living',
    price: 28500,
    mrp: 32000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.9,
    reviews: 112,
    sku: 'ARN-CHR-001',
    tagline: 'A slim, splayed lounge chair with a soft embrace.',
    short:
      'Our most-loved chair. A curved, gently padded back and turned teak legs make it as easy in a reading corner as at a dining table.',
    storyTitle: 'Small chair. Big welcome.',
    story: [
      'The Chandni takes its name from moonlight, and from the slim, splayed legs of mid-century Indian easy chairs. We kept the silhouette light and added a generous swoop of foam.',
      'The seat is 5 cm wider than the usual lounge chair, so you can sit sideways with a book. The velvet is woven in Surat and finished by hand in Jaipur.',
    ],
    images: [
      '/images/chair-green-velvet.webp',
      '/images/room-dining-green.webp',
      '/images/room-dining.webp',
    ],
    swatches: ['#3d5233', '#c4922a', '#5b3644'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Moss Velvet', hex: '#3d5233', price: 0 },
          { label: 'Mustard Velvet', hex: '#c4922a', price: 0 },
          { label: 'Plum Velvet', hex: '#5b3644', price: 0 },
        ],
      },
      {
        name: 'Leg Finish',
        type: 'pill',
        values: [
          { label: 'Natural Teak', price: 0 },
          { label: 'Smoked Oak', price: 1500 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '58 W × 60 D × 80 H cm'],
      ['Seat height', '46 cm'],
      ['Seat width', '52 cm'],
      ['Weight', '8.5 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Solid teak legs', 'Kiln-dried hardwood shell', 'Cotton-blend velvet', 'High-resilience foam'],
    care: CARE_FABRIC,
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 6,
    slug: 'tara-accent-chair',
    name: 'Tara Accent Chair',
    category: 'Chairs',
    collection: 'Living',
    price: 24900,
    mrp: 28500,
    badge: 'New',
    isNew: true,
    rating: 4.7,
    reviews: 28,
    sku: 'ARN-CHR-002',
    tagline: 'A warm, sculptural chair in handwoven wool.',
    short:
      'Rounded arms, a deep seat and a colour that wakes up a quiet room. The Tara is small enough for a corner and bold enough to anchor it.',
    storyTitle: 'A little sunshine, indoors.',
    story: [
      'We wrap the Tara in a handwoven wool blend from Panipat, the same mills that have supplied Indian homes for generations. The shape is generous but compact, at just 76 cm wide.',
      'Piped seams and a slim solid-wood base give it a clean, tailored finish. It arrives fully assembled and ready for its corner.',
    ],
    images: [
      '/images/chair-cream-tufted.webp',
      '/images/chair-blue-sidetable.webp',
      '/images/living-gallery-wall.webp',
    ],
    swatches: ['#e8e0d2', '#c6532a', '#7f9cb8'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Ivory Bouclé', hex: '#e8e0d2', price: 0 },
          { label: 'Burnt Orange', hex: '#c6532a', price: 0 },
          { label: 'Sky Wool', hex: '#7f9cb8', price: 0 },
        ],
      },
      {
        name: 'Leg Finish',
        type: 'pill',
        values: [
          { label: 'Natural Teak', price: 0 },
          { label: 'Walnut Stain', price: 1200 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '76 W × 82 D × 74 H cm'],
      ['Seat height', '42 cm'],
      ['Seat depth', '56 cm'],
      ['Weight', '18 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Solid teak base', 'Handwoven wool-blend fabric', 'Feather-wrapped foam', 'Webbing suspension'],
    care: CARE_FABRIC,
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'goa-garden-villa',
  },
  {
    id: 7,
    slug: 'mira-dining-chair',
    name: 'Mira Dining Chair',
    category: 'Chairs',
    collection: 'Dining',
    price: 14500,
    mrp: 16800,
    badge: null,
    isNew: false,
    rating: 4.8,
    reviews: 74,
    sku: 'ARN-CHR-003',
    tagline: 'A slim, curved dining chair you can sit in for hours.',
    short:
      'A moulded shell, a soft padded seat and tapered legs in solid oak. The Mira is light to move and kind to lean back into.',
    storyTitle: 'Made for the long meal.',
    story: [
      'Most dining chairs ask you to sit up straight and leave. The Mira curves 6 cm around your back and adds a 4 cm cushion, so the third helpings feel easy.',
      'The shell is pressed from a single sheet of veneer and finished with a matte lacquer that resists cutlery marks and warm plates.',
    ],
    images: [
      '/images/chair-white-table.webp',
      '/images/chair-cream-tufted.webp',
      '/images/chair-table-white.webp',
    ],
    swatches: ['#e3d9c8', '#3c3c3c', '#6f7559'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Ivory Bouclé', hex: '#e3d9c8', price: 0 },
          { label: 'Charcoal Weave', hex: '#3c3c3c', price: 0 },
          { label: 'Olive Weave', hex: '#6f7559', price: 0 },
        ],
      },
      {
        name: 'Leg Finish',
        type: 'pill',
        values: [
          { label: 'Natural Oak', price: 0 },
          { label: 'Walnut Stain', price: 900 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '50 W × 54 D × 81 H cm'],
      ['Seat height', '47 cm'],
      ['Seat depth', '44 cm'],
      ['Weight', '6.2 kg'],
      ['Assembly', 'Legs fitted on delivery'],
    ],
    materials: ['Moulded oak veneer shell', 'Solid oak legs', 'Wool-blend upholstery', 'High-resilience foam'],
    care: CARE_FABRIC,
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'alleppey-dining',
  },
  {
    id: 8,
    slug: 'osian-shell-chair',
    name: 'Osian Shell Chair',
    category: 'Chairs',
    collection: 'Dining',
    price: 18900,
    mrp: null,
    badge: null,
    isNew: false,
    rating: 4.7,
    reviews: 43,
    sku: 'ARN-CHR-004',
    tagline: 'A compact moulded shell on a hand-turned base.',
    short:
      'Inspired by the desert fort town of Osian, this sculptural shell chair is light, stackable and quietly striking.',
    storyTitle: 'Quiet geometry.',
    story: [
      'The Osian is pressed from nine layers of birch veneer and polished by hand until the edges feel like river stone. Its curved shell gives your back support without any visible hardware.',
      'Use it around a table, beside a desk, or on its own against a blank wall. It stacks two high when the guests have gone.',
    ],
    images: [
      '/images/chair-black-shell.webp',
      '/images/loft-workspace.webp',
      '/images/chair-table-white.webp',
    ],
    swatches: ['#1c1c1c', '#e8e4dc', '#b45937'],
    options: [
      {
        name: 'Shell Finish',
        type: 'swatch',
        values: [
          { label: 'Matte Black', hex: '#1c1c1c', price: 0 },
          { label: 'Bone White', hex: '#e8e4dc', price: 0 },
          { label: 'Terracotta', hex: '#b45937', price: 500 },
        ],
      },
      {
        name: 'Base',
        type: 'pill',
        values: [
          { label: 'Natural Oak', price: 0 },
          { label: 'Black Steel', price: 900 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '48 W × 53 D × 82 H cm'],
      ['Seat height', '46 cm'],
      ['Seat depth', '42 cm'],
      ['Weight', '5.4 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Nine-layer birch veneer shell', 'Solid oak or powder-coated steel base', 'Water-based matte lacquer'],
    care: CARE_WOOD,
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'alleppey-dining',
  },
  {
    id: 9,
    slug: 'nandi-dining-table',
    name: 'Nandi Dining Table',
    category: 'Tables',
    collection: 'Dining',
    price: 86000,
    mrp: 96000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.9,
    reviews: 67,
    sku: 'ARN-TBL-001',
    tagline: 'A solid sheesham table for six, built for decades.',
    short:
      'A thick, softly chamfered top on tapered legs. The Nandi is sturdy enough for everyday family meals and handsome enough for a Sunday feast.',
    storyTitle: 'The table where everything gets discussed.',
    story: [
      'Each Nandi top is made from six to eight planks of solid sheesham, matched for grain and joined with butterfly keys. We finish it with food-safe hardwax oil, so a spilled cup of chai is never a crisis.',
      'The legs are mortised into the apron and reinforced with steel plates. At 76 cm high with a 15 cm overhang, it seats six without elbows knocking.',
    ],
    images: [
      '/images/room-dining.webp',
      '/images/room-dining-green.webp',
      '/images/table-dining-bright.webp',
    ],
    swatches: ['#9a6b3f', '#4f3a2a', '#c9b79c'],
    options: [
      {
        name: 'Wood Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Sheesham', hex: '#9a6b3f', price: 0 },
          { label: 'Smoked Teak', hex: '#4f3a2a', price: 4000 },
          { label: 'Whitewashed Mango', hex: '#c9b79c', price: 0 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '6 Seater · 180 cm', price: 0 },
          { label: '4 Seater · 150 cm', price: -12000 },
          { label: '8 Seater · 210 cm', price: 16000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '180 W × 90 D × 76 H cm'],
      ['Top thickness', '3.5 cm'],
      ['Seats', '6 comfortably'],
      ['Weight', '46 kg'],
      ['Assembly', 'Legs fitted on delivery'],
    ],
    materials: ['Solid sheesham or mango wood', 'Butterfly-key plank joinery', 'Food-safe hardwax oil finish', 'Steel-reinforced mortise joints'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. White-glove delivery and assembly included.',
    roomStory: 'alleppey-dining',
  },
  {
    id: 10,
    slug: 'surya-coffee-table',
    name: 'Surya Coffee Table',
    category: 'Tables',
    collection: 'Living',
    price: 42000,
    mrp: 48000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.8,
    reviews: 58,
    sku: 'ARN-TBL-002',
    tagline: 'A live-edge centrepiece on slim black steel.',
    short:
      'One slab of reclaimed teak, sanded smooth and left with its natural edge. Blackened steel legs keep the look light and modern.',
    storyTitle: 'One slab. No two alike.',
    story: [
      'We rescue teak from old havelis and warehouse beams across Rajasthan. Each slab is cleaned, kiln-dried, and stabilised for Indian weather before it becomes a Surya.',
      'The natural edge is left raw and sealed with matte oil; the legs are hand-welded and powder-coated. Every table carries its own grain, knots and history.',
    ],
    images: [
      '/images/table-wood-closeup.webp',
      '/images/sofa-curved-room.webp',
      '/images/living-gallery.webp',
    ],
    swatches: ['#8c5b35', '#b88a58', '#2e2622'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Live-edge Teak', hex: '#8c5b35', price: 0 },
          { label: 'Natural Mango', hex: '#b88a58', price: 0 },
          { label: 'Ebony Stain', hex: '#2e2622', price: 0 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '120 × 60 cm', price: 0 },
          { label: '105 × 55 cm', price: -5000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '120 W × 60 D × 42 H cm'],
      ['Top thickness', '4 cm'],
      ['Weight', '24 kg'],
      ['Legs', '16 mm blackened steel'],
      ['Assembly', 'Legs fitted on delivery'],
    ],
    materials: ['Reclaimed solid teak slab', 'Hand-welded powder-coated steel', 'Natural matte oil finish', 'Protective felt pads'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. White-glove delivery included.',
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 11,
    slug: 'bagh-side-table',
    name: 'Bagh Side Table',
    category: 'Tables',
    collection: 'Living',
    price: 16800,
    mrp: null,
    badge: null,
    isNew: false,
    rating: 4.7,
    reviews: 36,
    sku: 'ARN-TBL-003',
    tagline: 'A small, sturdy table with a drawer and a lower shelf.',
    short:
      'Room for your chai, your book and your remote. The Bagh sits neatly beside a sofa or bed and keeps essentials close.',
    storyTitle: 'Small piece. Big help.',
    story: [
      'The Bagh was designed for real living rooms, where coasters migrate and remote controls disappear. A shallow drawer hides the small things; a lower shelf holds the newspapers.',
      'Finger joins and a hand-finished edge give it the same care as our largest pieces. The top is sealed to resist rings and spills.',
    ],
    images: [
      '/images/chair-blue-sidetable.webp',
      '/images/sofa-pampas.webp',
      '/images/stool-white.webp',
    ],
    swatches: ['#a97a4d', '#60412f', '#ece7dd'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Sheesham', hex: '#a97a4d', price: 0 },
          { label: 'Walnut', hex: '#60412f', price: 1200 },
          { label: 'Ivory Lacquer', hex: '#ece7dd', price: 800 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: 'Regular · 45 cm', price: 0 },
          { label: 'Large · 55 cm', price: 2200 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '45 W × 45 D × 55 H cm'],
      ['Drawer', 'One, soft-close'],
      ['Shelf height', '18 cm'],
      ['Weight', '11 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Solid sheesham', 'Brass drawer pull', 'Beeswax and lacquer finish'],
    care: CARE_WOOD,
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'goa-garden-villa',
  },
  {
    id: 12,
    slug: 'neel-platform-bed',
    name: 'Neel Platform Bed',
    category: 'Beds',
    collection: 'Bedroom',
    price: 118000,
    mrp: 134000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.9,
    reviews: 52,
    sku: 'ARN-BED-001',
    tagline: 'A low reclaimed-teak bed with a calm, floating profile.',
    short:
      'Low, grounded and quietly beautiful. Built from reclaimed teak with a gentle headboard and room for a proper mattress.',
    storyTitle: 'The last thing you see at night.',
    story: [
      'The Neel keeps a low profile at 28 cm off the floor, with a gently angled headboard that is comfortable for reading. Reclaimed teak planks are planed by hand, so each bed carries a different grain story.',
      'A slatted base with a centre rail supports any foam or spring mattress without a box spring. Optional hydraulic storage lifts to reveal a full-length trunk.',
    ],
    images: [
      '/images/bed-wood-platform.webp',
      '/images/bed-bright-wood.webp',
      '/images/bedroom-styled.webp',
    ],
    swatches: ['#8a5c3b', '#a97a4d', '#4a3327'],
    options: [
      {
        name: 'Wood Finish',
        type: 'swatch',
        values: [
          { label: 'Reclaimed Teak', hex: '#8a5c3b', price: 0 },
          { label: 'Natural Sheesham', hex: '#a97a4d', price: 0 },
          { label: 'Dark Walnut', hex: '#4a3327', price: 3000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: 'Queen · 60 × 78 in', price: 0 },
          { label: 'King · 72 × 78 in', price: 14000 },
        ],
      },
      {
        name: 'Storage',
        type: 'pill',
        values: [
          { label: 'Without storage', price: 0 },
          { label: 'Hydraulic storage', price: 18000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '168 W × 212 D × 86 H cm'],
      ['Mattress height', '28 cm'],
      ['Headboard height', '86 cm'],
      ['Weight', '62 kg'],
      ['Assembly', 'Assembled in your bedroom'],
    ],
    materials: ['Reclaimed solid teak', 'Pine slatted base', 'Natural hardwax oil finish', 'Hydraulic lift (optional)'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. White-glove delivery and assembly included.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 13,
    slug: 'kesar-upholstered-bed',
    name: 'Kesar Upholstered Bed',
    category: 'Beds',
    collection: 'Bedroom',
    price: 136000,
    mrp: 150000,
    badge: null,
    isNew: false,
    rating: 4.8,
    reviews: 39,
    sku: 'ARN-BED-002',
    tagline: 'A soft, upholstered bed in handwoven linen.',
    short:
      'A tall, cushioned headboard and a fully wrapped base make the Kesar feel like a hug at the end of a long day.',
    storyTitle: 'Softness, from the ground up.',
    story: [
      'The Kesar is built on a solid sheesham frame and wrapped in a textured linen blend from Bhagalpur. The headboard is deeply padded and gently winged, so you can lean back with a book or a cup of chai.',
      'We added a little extra height at the foot so the mattress stays neatly in place. The cover is removable for professional cleaning.',
    ],
    images: [
      '/images/bed-dark-room.webp',
      '/images/bedroom-styled.webp',
      '/images/pune-bedroom.webp',
    ],
    swatches: ['#7c8a7a', '#b78d84', '#cdbfa9'],
    options: [
      {
        name: 'Upholstery',
        type: 'swatch',
        values: [
          { label: 'Sage Linen', hex: '#7c8a7a', price: 0 },
          { label: 'Dusty Rose Linen', hex: '#b78d84', price: 0 },
          { label: 'Sand Linen', hex: '#cdbfa9', price: 0 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: 'King · 72 × 78 in', price: 0 },
          { label: 'Queen · 60 × 78 in', price: -10000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '196 W × 214 D × 112 H cm'],
      ['Headboard height', '112 cm'],
      ['Mattress height', '30 cm'],
      ['Weight', '71 kg'],
      ['Assembly', 'Assembled in your bedroom'],
    ],
    materials: ['Kiln-dried sheesham frame', 'Bhagalpuri linen-blend upholstery', 'High-resilience foam', 'Removable cover'],
    care: CARE_FABRIC,
    delivery: 'Made to order in 3–4 weeks. White-glove delivery and assembly included.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 14,
    slug: 'vayu-storage-bed',
    name: 'Vayu Storage Bed',
    category: 'Beds',
    collection: 'Bedroom',
    price: 146000,
    mrp: null,
    badge: 'Made to order',
    isNew: false,
    rating: 4.8,
    reviews: 21,
    sku: 'ARN-BED-003',
    tagline: 'A warm oak bed with clever, quiet storage.',
    short:
      'A floating profile, a gently curved headboard and two deep drawers for the things city homes never have room for.',
    storyTitle: 'Calm room, clear floor.',
    story: [
      'The Vayu hides two full-depth drawers in its base, lined with soft-close runners and finished with recessed pulls. The headboard curves around you, and the whole frame rests on slim inset legs.',
      'Choose side drawers for everyday linen, or a full hydraulic lift for suitcases and winter quilts. Either way, the bed stays quiet and solid for years.',
    ],
    images: [
      '/images/bed-bright-wood.webp',
      '/images/bedroom-styled.webp',
      '/images/bed-wood-platform.webp',
    ],
    swatches: ['#b18c62', '#57463a', '#60412f'],
    options: [
      {
        name: 'Wood Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Oak', hex: '#b18c62', price: 0 },
          { label: 'Smoked Oak', hex: '#57463a', price: 0 },
          { label: 'Walnut', hex: '#60412f', price: 2000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: 'King · 72 × 78 in', price: 0 },
          { label: 'Queen · 60 × 78 in', price: -12000 },
        ],
      },
      {
        name: 'Storage',
        type: 'pill',
        values: [
          { label: 'Two side drawers', price: 0 },
          { label: 'Full hydraulic lift', price: 16000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '196 W × 212 D × 96 H cm'],
      ['Drawer depth', '58 cm each'],
      ['Mattress height', '28 cm'],
      ['Weight', '96 kg'],
      ['Assembly', 'Assembled in your bedroom'],
    ],
    materials: ['Solid oak and oak veneer', 'Soft-close steel runners', 'Natural matte lacquer', 'Hydraulic lift (optional)'],
    care: CARE_WOOD,
    delivery: 'Made to order in 4–5 weeks. White-glove delivery and assembly included.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 15,
    slug: 'jaali-sideboard',
    name: 'Jaali Sideboard',
    category: 'Storage',
    collection: 'Dining',
    price: 64000,
    mrp: 74000,
    badge: "Editor's pick",
    isNew: false,
    rating: 4.9,
    reviews: 44,
    sku: 'ARN-STO-001',
    tagline: 'A floating sideboard with hand-woven cane doors.',
    short:
      'Clean lines outside, a breath of cane inside. The Jaali keeps crockery, board games and barware tidy without feeling heavy.',
    storyTitle: 'Storage that breathes.',
    story: [
      'The Jaali takes its name from the pierced screens of Rajasthani architecture. We stretch hand-woven cane over each door frame, then seal it with a clear matte coat for easy dusting.',
      'Inside are adjustable shelves and a felt-lined cutlery drawer. The sideboard mounts flush to the wall on a hidden French cleat, so it floats above the floor.',
    ],
    images: [
      '/images/shelf-orange-decor.webp',
      '/images/foyer-mirror.webp',
      '/images/living-gallery.webp',
    ],
    swatches: ['#b69066', '#5a473a', '#c7aa7b'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Oak Veneer', hex: '#b69066', price: 0 },
          { label: 'Smoked Oak', hex: '#5a473a', price: 3000 },
          { label: 'Cane & Teak', hex: '#c7aa7b', price: 6000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '180 cm', price: 0 },
          { label: '150 cm', price: -8000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '180 W × 45 D × 62 H cm'],
      ['Doors', 'Four, soft-close'],
      ['Drawers', 'Two, felt-lined'],
      ['Weight', '44 kg'],
      ['Assembly', 'Wall mounting included'],
    ],
    materials: ['Oak veneer on marine ply', 'Hand-woven natural cane', 'Solid teak edges', 'Soft-close brass hinges'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. Wall mounting included.',
    roomStory: 'alleppey-dining',
  },
  {
    id: 16,
    slug: 'katha-bookshelf',
    name: 'Katha Bookshelf',
    category: 'Storage',
    collection: 'Living',
    price: 58000,
    mrp: null,
    badge: null,
    isNew: false,
    rating: 4.8,
    reviews: 31,
    sku: 'ARN-STO-002',
    tagline: 'A floor-to-ceiling shelf for books, pots and stories.',
    short:
      'An open-grid bookshelf in solid wood, proportioned for Indian paperbacks, art books and the odd brass elephant.',
    storyTitle: 'Built for readers and collectors.',
    story: [
      'Katha means story, and this shelf is designed to hold yours. We keep the bays open and the shelves a generous 34 cm deep, so art books fit face-out and planters sit securely.',
      'Each shelf is housed in routed uprights and locked with a hidden dowel. An anti-tip strap is included, and the back is left open to keep the room feeling light.',
    ],
    images: [
      '/images/bookshelf-wood.webp',
      '/images/shelf-orange-decor.webp',
      '/images/shelf-wood.webp',
    ],
    swatches: ['#b0804f', '#9a6338', '#48433d'],
    options: [
      {
        name: 'Wood Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Sheesham', hex: '#b0804f', price: 0 },
          { label: 'Honey Teak', hex: '#9a6338', price: 2500 },
          { label: 'Charcoal Oak', hex: '#48433d', price: 4000 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '5 Tier · 200 cm', price: 0 },
          { label: '4 Tier · 160 cm', price: -7000 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '120 W × 34 D × 200 H cm'],
      ['Shelf depth', '34 cm'],
      ['Bays', 'Five columns'],
      ['Weight', '68 kg'],
      ['Assembly', 'Assembled in your room'],
    ],
    materials: ['Solid sheesham and mango wood', 'Routed joints, no visible screws', 'Low-VOC matte lacquer', 'Anti-tip wall strap'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. Assembly and wall fixing included.',
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 17,
    slug: 'kothi-tall-cabinet',
    name: 'Kothi Tall Cabinet',
    category: 'Storage',
    collection: 'Bedroom',
    price: 52000,
    mrp: 59000,
    badge: null,
    isNew: false,
    rating: 4.7,
    reviews: 26,
    sku: 'ARN-STO-003',
    tagline: 'A slim, tall cabinet with hand-carved door fronts.',
    short:
      'For linen, medicine, spice jars or paperwork. The Kothi brings order to a corner with hand-carved doors and adjustable shelves.',
    storyTitle: 'A small cabinet with a lot to say.',
    story: [
      'Inspired by the storerooms of Marwari havelis, the Kothi has two doors with a fine floral relief carved by our Jodhpur karigars. The carving takes four hours per door and is finished with a wax polish.',
      'Inside, four adjustable shelves let you configure the space. A soft-close magnetic catch keeps the doors tidy, and an anti-tip strap keeps the cabinet secure.',
    ],
    images: [
      '/images/cabinet-tall.webp',
      '/images/shelf-wood.webp',
      '/images/console-minimal.webp',
    ],
    swatches: ['#d0b28a', '#ddd6c7', '#b96a4a'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Natural Mango', hex: '#d0b28a', price: 0 },
          { label: 'Washed White', hex: '#ddd6c7', price: 1500 },
          { label: 'Terracotta', hex: '#b96a4a', price: 2500 },
        ],
      },
      {
        name: 'Doors',
        type: 'pill',
        values: [
          { label: 'Carved Solid Wood', price: 0 },
          { label: 'Carved Frame + Cane', price: 3500 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '70 W × 40 D × 160 H cm'],
      ['Shelves', 'Four, adjustable'],
      ['Interior depth', '34 cm'],
      ['Weight', '38 kg'],
      ['Assembly', 'Delivered assembled'],
    ],
    materials: ['Solid mango wood', 'Hand-carved door fronts', 'Wax-polished finish', 'Soft-close magnetic catches'],
    care: CARE_WOOD,
    delivery: 'Made to order in 3–4 weeks. White-glove delivery included.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 18,
    slug: 'dhoop-pendant-trio',
    name: 'Dhoop Pendant Trio',
    category: 'Lighting',
    collection: 'Light & Object',
    price: 34500,
    mrp: 39000,
    badge: 'Bestseller',
    isNew: false,
    rating: 4.9,
    reviews: 63,
    sku: 'ARN-LGT-001',
    tagline: 'Three hand-spun brass shades, hung at three heights.',
    short:
      'A warm pool of light for dining tables and kitchen islands. Each shade is spun and hammered by hand in Moradabad.',
    storyTitle: 'Golden hour, every hour.',
    story: [
      'Dhoop means sunshine. The trio throws a soft, downward glow through an opal glass diffuser, with no glare at eye level. Hang the shades at different heights for an easy rhythm.',
      'Each shade is hand-spun from 1.2 mm brass sheet, then antiqued and lacquered so it stays golden without polishing. Compatible with E27 LED bulbs and dimmers.',
    ],
    images: [
      '/images/light-brass-pendants.webp',
      '/images/pendant-table.webp',
      '/images/dining-pendants.webp',
    ],
    swatches: ['#a67c3d', '#1e1e1e', '#b56b48'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Antique Brass', hex: '#a67c3d', price: 0 },
          { label: 'Matte Black', hex: '#1e1e1e', price: 0 },
          { label: 'Brushed Copper', hex: '#b56b48', price: 2000 },
        ],
      },
      {
        name: 'Drop Length',
        type: 'pill',
        values: [
          { label: 'Standard · up to 120 cm', price: 0 },
          { label: 'Extended · up to 180 cm', price: 1800 },
        ],
      },
    ],
    dimensions: [
      ['Shade diameter', '18 / 24 / 30 cm'],
      ['Max drop', '120 cm (adjustable)'],
      ['Canopy', 'Matte black steel ceiling plate'],
      ['Bulb', '3 × E27 LED, 9 W (included)'],
      ['Weight', '4.6 kg'],
    ],
    materials: ['Hand-spun brass shades', 'Opal glass diffusers', 'Braided cotton cord', 'Powder-coated steel canopy'],
    care: ['Switch off before cleaning', 'Wipe shades with a dry, soft cloth', 'Avoid abrasive cleaners', 'Professional installation recommended'],
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'alleppey-dining',
  },
  {
    id: 19,
    slug: 'noor-floor-lamp',
    name: 'Noor Floor Lamp',
    category: 'Lighting',
    collection: 'Light & Object',
    price: 18900,
    mrp: 21500,
    badge: null,
    isNew: false,
    rating: 4.7,
    reviews: 35,
    sku: 'ARN-LGT-002',
    tagline: 'A slim, adjustable floor lamp for reading corners.',
    short:
      'A tiltable shade and a weighted base, finished in a soft stone grey. The Noor leans in exactly where you need it.',
    storyTitle: 'A quiet companion for your favourite chair.',
    story: [
      'The Noor rises 152 cm and tilts through 45 degrees, so it works beside a sofa or over a reading chair. A foot switch sits on the cord for easy use.',
      'The shade is spun steel with a matte powder coat; the base is filled with cast iron for stability on any floor.',
    ],
    images: [
      '/images/lamp-floor-grey.webp',
      '/images/chair-yellow-room.webp',
      '/images/living-gallery.webp',
    ],
    swatches: ['#6f7375', '#33463b', '#a67c3d'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Stone Grey', hex: '#6f7375', price: 0 },
          { label: 'Forest Green', hex: '#33463b', price: 0 },
          { label: 'Antique Brass', hex: '#a67c3d', price: 1500 },
        ],
      },
      {
        name: 'Shade',
        type: 'pill',
        values: [
          { label: 'Matte Metal', price: 0 },
          { label: 'Natural Linen', price: 900 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '38 W × 55 D × 152 H cm'],
      ['Base diameter', '28 cm'],
      ['Cable length', '180 cm with foot switch'],
      ['Bulb', 'E27 LED, 9 W (included)'],
      ['Weight', '7.8 kg'],
    ],
    materials: ['Spun steel shade and stem', 'Cast-iron weighted base', 'Powder-coated matte finish', 'Braided cord'],
    care: ['Switch off before cleaning', 'Wipe with a damp cloth, then dry', 'Do not use abrasive polish', 'Keep cord clear of walkways'],
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 20,
    slug: 'chand-table-lamp',
    name: 'Chand Table Lamp',
    category: 'Lighting',
    collection: 'Light & Object',
    price: 11500,
    mrp: null,
    badge: 'New',
    isNew: true,
    rating: 4.8,
    reviews: 22,
    sku: 'ARN-LGT-003',
    tagline: 'A small, sculptural lamp for bedside tables and consoles.',
    short:
      'A hand-turned base, a linen shade and a warm, dimmable glow. Small enough for a shelf, special enough to notice.',
    storyTitle: 'A little moonlight for the bedside.',
    story: [
      'Chand means moon. The base is turned from a single piece of wood, then paired with a hand-stitched linen shade that softens the light.',
      'An inline dimmer lets you move from reading light to sleep light with one touch. The bulb is included.',
    ],
    images: [
      '/images/lamp-table-warm.webp',
      '/images/bedside-lamp.webp',
      '/images/pendant-white.webp',
    ],
    swatches: ['#4c3628', '#c7a67d', '#a67c3d'],
    options: [
      {
        name: 'Base',
        type: 'swatch',
        values: [
          { label: 'Dark Walnut', hex: '#4c3628', price: 0 },
          { label: 'Natural Ash', hex: '#c7a67d', price: 0 },
          { label: 'Antique Brass', hex: '#a67c3d', price: 1800 },
        ],
      },
      {
        name: 'Shade',
        type: 'pill',
        values: [
          { label: 'Ivory Linen', price: 0 },
          { label: 'Sand Jute', price: 600 },
        ],
      },
    ],
    dimensions: [
      ['Overall size', '28 W × 28 D × 44 H cm'],
      ['Shade diameter', '28 cm'],
      ['Cable length', '150 cm with dimmer'],
      ['Bulb', 'E27 LED, 7 W (included)'],
      ['Weight', '2.1 kg'],
    ],
    materials: ['Hand-turned solid wood or brass base', 'Hand-stitched linen shade', 'Braided cord with inline dimmer'],
    care: ['Switch off before cleaning', 'Dust the shade with a soft brush', 'Wipe the base with a dry cloth', 'Use LED bulbs only'],
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 21,
    slug: 'mati-vase-set',
    name: 'Mati Vase Set',
    category: 'Decor',
    collection: 'Light & Object',
    price: 6800,
    mrp: 7900,
    badge: null,
    isNew: false,
    rating: 4.8,
    reviews: 48,
    sku: 'ARN-DEC-001',
    tagline: 'Four hand-thrown stoneware vessels in earthy glazes.',
    short:
      'Wheel-thrown in Khurja, glazed in sand and terracotta, and finished with a raw clay base. Lovely with stems, lovely empty.',
    storyTitle: 'Made of earth, shaped by hand.',
    story: [
      'Our Mati vases are thrown one at a time on a kick wheel by a family of potters in Khurja, Uttar Pradesh. Slight differences in height, lip and glaze are part of their character.',
      'The set of four nests together on a console or shelf. Each vase is watertight and food-safe; the raw clay foot is left unglazed and sealed.',
    ],
    images: [
      '/images/vases-ceramic.webp',
      '/images/vase-plinth.webp',
      '/images/vases-small.webp',
    ],
    swatches: ['#d8b28b', '#e3ded2', '#42584a'],
    options: [
      {
        name: 'Glaze',
        type: 'swatch',
        values: [
          { label: 'Sand & Terracotta', hex: '#d8b28b', price: 0 },
          { label: 'Moon White', hex: '#e3ded2', price: 0 },
          { label: 'Forest', hex: '#42584a', price: 0 },
        ],
      },
      {
        name: 'Set',
        type: 'pill',
        values: [
          { label: 'Set of 4', price: 0 },
          { label: 'Set of 6', price: 2200 },
        ],
      },
    ],
    dimensions: [
      ['Tall vase', '14 × 26 cm'],
      ['Medium vase', '16 × 18 cm'],
      ['Small vases', '9 × 11 cm (each)'],
      ['Weight', '3.8 kg (set of 4)'],
      ['Care', 'Hand wash with mild soap'],
    ],
    materials: ['Hand-thrown stoneware clay', 'Lead-free matte glazes', 'Sealed raw clay base'],
    care: ['Hand wash with mild soap and water', 'Do not use in a dishwasher or microwave', 'Dry fully before storing'],
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'jaipur-courtyard',
  },
  {
    id: 22,
    slug: 'rasa-candle-holders',
    name: 'Rasa Candle Holders',
    category: 'Decor',
    collection: 'Light & Object',
    price: 4200,
    mrp: 4900,
    badge: 'Gift pick',
    isNew: false,
    rating: 4.9,
    reviews: 57,
    sku: 'ARN-DEC-002',
    tagline: 'A trio of hand-cast holders for slow evenings.',
    short:
      'Hand-cast in recycled brass and stone, with a weighty, tactile feel. Made for diyas, dinner candles and everything in between.',
    storyTitle: 'Light, held by hand.',
    story: [
      'The Rasa trio is cast in our Jaipur metal shop from recycled brass and stone composite. Each piece is sanded and waxed until the surface feels soft in the palm.',
      'Use them with standard dinner candles or small tea lights. The broad base catches every drop of wax.',
    ],
    images: [
      '/images/candle-close.webp',
      '/images/vase-plinth.webp',
      '/images/vases-ceramic.webp',
    ],
    swatches: ['#a67c3d', '#2c2b29', '#8e867a'],
    options: [
      {
        name: 'Finish',
        type: 'swatch',
        values: [
          { label: 'Aged Brass', hex: '#a67c3d', price: 0 },
          { label: 'Blackened Iron', hex: '#2c2b29', price: 0 },
          { label: 'Raw Stone', hex: '#8e867a', price: 400 },
        ],
      },
      {
        name: 'Set',
        type: 'pill',
        values: [
          { label: 'Set of 3', price: 0 },
          { label: 'Set of 2', price: -900 },
        ],
      },
    ],
    dimensions: [
      ['Tall holder', '8 × 12 cm'],
      ['Medium holder', '9 × 8 cm'],
      ['Low holder', '11 × 5 cm'],
      ['Weight', '1.9 kg (set of 3)'],
      ['Fits', 'Dinner candles and tea lights'],
    ],
    materials: ['Recycled cast brass', 'Stone composite', 'Hand-rubbed wax finish'],
    care: ['Wipe with a dry, soft cloth', 'Remove wax with warm water only', 'Brass will develop a natural patina'],
    delivery: 'In stock. Dispatched in 3–5 working days.',
    roomStory: 'pune-sky-home',
  },
  {
    id: 23,
    slug: 'nidra-cushion-cover',
    name: 'Nidra Cushion Cover',
    category: 'Decor',
    collection: 'Bedroom',
    price: 2800,
    mrp: 3400,
    badge: null,
    isNew: false,
    rating: 4.6,
    reviews: 64,
    sku: 'ARN-DEC-003',
    tagline: 'A soft, handloom cushion cover with a hidden zip.',
    short:
      'Woven on handlooms in Bhuj, with a slubby texture that invites you to curl up. Sold with a plush hollow-fibre insert.',
    storyTitle: 'The finishing soft touch.',
    story: [
      'Nidra means sleep. The covers are woven from long-staple cotton on traditional handlooms, then stone-washed for a lived-in softness from day one.',
      'A concealed zip keeps the silhouette clean. The insert is filled with bounce-back hollow fibre and can be machine washed.',
    ],
    images: [
      '/images/cushion-white.webp',
      '/images/sofa-pampas.webp',
      '/images/living-cream.webp',
    ],
    swatches: ['#eee9df', '#c9b79c', '#7a816c'],
    options: [
      {
        name: 'Fabric',
        type: 'swatch',
        values: [
          { label: 'Ivory Cotton Slub', hex: '#eee9df', price: 0 },
          { label: 'Sand Handloom Khadi', hex: '#c9b79c', price: 300 },
          { label: 'Sage Linen Blend', hex: '#7a816c', price: 600 },
        ],
      },
      {
        name: 'Size',
        type: 'pill',
        values: [
          { label: '45 × 45 cm', price: 0 },
          { label: '50 × 50 cm', price: 300 },
          { label: 'Lumbar · 30 × 50 cm', price: -200 },
        ],
      },
    ],
    dimensions: [
      ['Cover size', '45 × 45 cm'],
      ['Insert', 'Included, hollow fibre'],
      ['Closure', 'Concealed zip'],
      ['Weight', '0.55 kg'],
      ['Care', 'Machine wash cold, gentle'],
    ],
    materials: ['Handloom cotton slub', 'Hollow-fibre insert', 'Concealed zip', 'Low-impact dyes'],
    care: ['Machine wash cold on a gentle cycle', 'Do not bleach or tumble dry', 'Warm iron on the reverse', 'Insert is machine washable'],
    delivery: 'In stock. Dispatched in 2–4 working days.',
    roomStory: 'pune-sky-home',
  },
];

export const getProduct = (slug) => PRODUCTS.find((product) => product.slug === slug);

export const getRelated = (product, count = 4) =>
  PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aScore = (a.category === product.category ? 2 : 0) + (a.roomStory === product.roomStory ? 1 : 0);
      const bScore = (b.category === product.category ? 2 : 0) + (b.roomStory === product.roomStory ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, count);

export const getNextProduct = (product) => {
  const index = PRODUCTS.findIndex((p) => p.id === product.id);
  return PRODUCTS[(index + 1) % PRODUCTS.length];
};

