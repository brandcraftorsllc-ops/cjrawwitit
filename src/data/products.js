const APPAREL_SIZES = ['S', 'M', 'L', 'XL', '2XL'];
const BOXY_FIT = 'Oversized & boxy. Size down for a regular fit.';
const SET_FIT = 'Boxy top, relaxed wide-leg pant. Size down for a closer fit.';

// `images` are keys of data/images.json: [flat shot, worn shot].
export const PRODUCTS = [
  {
    id: 'raw-logo-tee',
    name: 'RAW LOGO TEE — BLACK',
    price: 48,
    category: 'tees',
    badge: 'NEW',
    sizes: APPAREL_SIZES,
    images: ['raw-logo-tee-black', 'tee-worn'],
    alt: 'Black heavyweight oversized tee on a concrete backdrop',
    description:
      'The one that started it. Heavyweight boxy tee with the RAWWITIT mark slapped across the chest. Built to take a beating and still look new-ish.',
    fabric: '100% heavyweight cotton · 240 gsm · pre-shrunk',
    fit: BOXY_FIT,
  },
  {
    id: 'grain-tee',
    name: 'GRAIN TEE — CONCRETE',
    price: 48,
    category: 'tees',
    badge: null,
    sizes: APPAREL_SIZES,
    images: ['grain-tee-concrete', 'tee-worn'],
    alt: 'Washed concrete grey tee on a concrete backdrop',
    description:
      'Washed concrete grey, faded like a photocopy that lived in your back pocket all week. Every wash makes it softer.',
    fabric: '100% heavyweight cotton · 240 gsm · garment dyed',
    fit: BOXY_FIT,
  },
  {
    id: 'werrz-hoodie-bone',
    name: 'WERRZ HOODIE — BONE',
    price: 118,
    category: 'hoodies',
    badge: 'NEW',
    sizes: APPAREL_SIZES,
    images: ['werrz-hoodie-bone', 'hoodie-worn'],
    alt: 'Bone off-white oversized heavyweight hoodie',
    description:
      'Bone heavyweight fleece, oversized hood, thick drawcords, no apologies. The hoodie you keep reaching for.',
    fabric: '100% cotton fleece · 420 gsm · brushed inside',
    fit: BOXY_FIT,
  },
  {
    id: 'night-shift-hoodie',
    name: 'NIGHT SHIFT HOODIE — BLACK',
    price: 118,
    category: 'hoodies',
    badge: 'LOW STOCK',
    sizes: APPAREL_SIZES,
    images: ['night-shift-hoodie-black', 'hoodie-worn'],
    alt: 'Black oversized heavyweight hoodie',
    description: 'The one we actually wear at 2am. Black on black, deep hood, heavy fleece that holds its shape.',
    fabric: '100% cotton fleece · 420 gsm · brushed inside',
    fit: BOXY_FIT,
  },
  {
    id: 'full-set-black',
    name: 'FULL SET — BLACK',
    price: 168,
    category: 'sets',
    badge: null,
    sizes: APPAREL_SIZES,
    images: ['full-set-black', 'set-worn'],
    alt: 'Matching black crewneck and wide-leg sweatpants set',
    description:
      'Crew plus wide-leg pant in black fleece. Match it head to toe or break it up. Sold as a set.',
    fabric: '100% cotton fleece · 400 gsm · brushed inside',
    fit: SET_FIT,
  },
  {
    id: 'full-set-concrete',
    name: 'FULL SET — CONCRETE',
    price: 168,
    category: 'sets',
    badge: 'LOW STOCK',
    sizes: APPAREL_SIZES,
    images: ['full-set-concrete', 'set-worn'],
    alt: 'Matching concrete grey crewneck and wide-leg sweatpants set',
    description: 'Same cut as the black set, dipped in concrete grey. Soft inside, hard outside.',
    fabric: '100% cotton fleece · 400 gsm · garment dyed',
    fit: SET_FIT,
  },
  {
    id: 'snapback-black',
    name: 'SNAPBACK — BLACK',
    price: 38,
    category: 'hats',
    badge: null,
    sizes: ['ONE SIZE'],
    images: ['snapback-black', 'accessories-worn'],
    alt: 'Plain black six-panel snapback cap',
    description: 'Structured six-panel, flat brim, plain front. Wear it forwards, backwards, however you want.',
    fabric: 'Cotton twill · adjustable plastic snap',
    fit: 'One size, adjustable.',
  },
  {
    id: 'work-tote',
    name: 'WORK TOTE — BLACK',
    price: 36,
    category: 'hats',
    badge: 'NEW',
    sizes: ['ONE SIZE'],
    images: ['work-tote-black', 'accessories-worn'],
    alt: 'Heavy black canvas tote bag with webbing handles',
    description: 'Heavy canvas tote with webbing handles. Carries records, tools, or absolutely nothing.',
    fabric: '16 oz cotton canvas · reinforced base',
    fit: 'One size. 15" x 16".',
  },
];

export const FEATURED_PRODUCT = PRODUCTS[0];

export const findProduct = (id) => PRODUCTS.find((product) => product.id === id);

/** Size preselected when a product is added without opening the size picker. */
export const defaultSize = (product) => (product.sizes.includes('M') ? 'M' : product.sizes[0]);

export const CATEGORIES = [
  { key: 'tees', label: 'TEES', image: 'category-tees', alt: 'Folded black heavyweight tee flat-laid on cracked concrete' },
  { key: 'hoodies', label: 'HOODIES', image: 'category-hoodies', alt: 'Black oversized hoodie hanging from a chain-link fence at night' },
  { key: 'sets', label: 'SETS', image: 'category-sets', alt: 'Model in a matching sweatsuit mid-stride on a night sidewalk' },
  { key: 'hats', label: 'HATS & ACCESSORIES', image: 'category-hats', alt: 'Black snapback resting on a skateboard deck on concrete' },
];
