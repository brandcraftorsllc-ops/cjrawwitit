import { Droplets, Layers, Ruler } from '../components/icons.jsx';
import { EMAIL } from './site.js';

export const COMMUNITY = [
  { image: 'community-skateboarder', alt: 'Skateboarder mid-trick over a ledge at night' },
  { image: 'community-car-friends', alt: 'Three friends leaning on a car in a parking lot at night' },
  { image: 'community-alley', alt: 'Person in a hoodie standing in a dim alley' },
  { image: 'community-portrait', alt: 'Portrait in a black tee against a painted concrete wall' },
  { image: 'community-bmx', alt: 'Person sitting on a BMX bike on a wet street at night' },
  { image: 'community-steps', alt: 'Two friends on concrete steps outside a storefront at night' },
];

export const LOOK_HOTSPOTS = [
  { id: 'spot-tee', top: '38%', left: '24%', productId: 'raw-logo-tee' },
  { id: 'spot-hoodie', top: '58%', left: '52%', productId: 'werrz-hoodie-bone' },
  { id: 'spot-cap', top: '34%', left: '76%', productId: 'snapback-black' },
];

export const LOOKBOOK_SHOTS = [
  { image: 'lookbook-parking-lot', caption: 'Parking lot · 7:40pm' },
  { image: 'tee-worn', caption: 'Raw logo tee' },
  { image: 'hoodie-worn', caption: 'Werrz hoodie, bone' },
  { image: 'hero-graffiti-wall', caption: 'Graffiti wall · 2:05am' },
  { image: 'set-worn', caption: 'Full set, black' },
  { image: 'community-skateboarder', caption: 'Ledge, downtown' },
  { image: 'accessories-worn', caption: 'Snapback, low' },
  { image: 'screen-printing-studio', caption: 'Ink room' },
];

export const HOME_FIT_NOTES = [
  { icon: Ruler, label: 'Fit', copy: 'Oversized & boxy. Size down for a regular fit.' },
  { icon: Layers, label: 'Weight', copy: 'Heavyweight cotton. Built like a work shirt, feels like a hug.' },
  { icon: Droplets, label: 'Care', copy: 'Wash cold, inside out. Hang dry. Never iron the print.' },
];

export const GUIDE_FIT_NOTES = [
  { icon: Ruler, label: 'Fit', copy: 'Oversized & boxy. Size down for a regular fit.' },
  { icon: Layers, label: 'Weight', copy: 'Heavyweight cotton. Heavy enough to hold its shape.' },
  { icon: Droplets, label: 'Care', copy: 'Wash cold, inside out. Hang dry. Skip the iron.' },
];

export const SIZE_CHART = [
  { size: 'S', chest: '22', length: '28', sleeve: '8.5' },
  { size: 'M', chest: '24', length: '29', sleeve: '9' },
  { size: 'L', chest: '26', length: '30', sleeve: '9.5' },
  { size: 'XL', chest: '28', length: '31', sleeve: '10' },
  { size: '2XL', chest: '30', length: '32', sleeve: '10.5' },
];

export const MEASURING_STEPS = [
  { label: 'Chest', copy: 'Measure across the chest, pit to pit, on a shirt that already fits you the way you want.' },
  { label: 'Length', copy: 'From the highest point of the shoulder straight down to the hem.' },
  { label: 'Sleeve', copy: 'From the shoulder seam to the end of the sleeve, measured flat.' },
];

export const HELP_TOPICS = [
  {
    label: 'Shipping',
    copy: 'Orders ship from Austin within 2–4 business days. Standard shipping is $6, free over $100. Express is $18 and lands in 1–2 business days once it leaves us.',
  },
  {
    label: 'Returns',
    copy: "Unworn, unwashed pieces can come back within 14 days of delivery. Email us first and we'll send the address. Sale and drop pieces are final sale.",
  },
  {
    label: 'Exchanges',
    copy: `Wrong size? Email ${EMAIL} with your order number and we'll swap it if the size is still in stock.`,
  },
  {
    label: 'Local pickup',
    copy: 'Austin locals can arrange pickup by email. No storefront hours yet — this is a small operation.',
  },
];
