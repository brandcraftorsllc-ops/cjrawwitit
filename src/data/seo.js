const DEFAULT_TITLE = 'Rawwitit Dezignz n Werrz | Austin Streetwear Brand';
const DEFAULT_DESCRIPTION =
  'RAWWITIT Dezignz n Werrz is an independent streetwear brand in Austin, TX. Heavyweight graphic tees, boxy hoodies and matching sets, made raw.';

// Titles and descriptions are the reference site's own, except /shop and /drops, which it does not have.
export const seoRoutes = {
  '/': {
    title: DEFAULT_TITLE,
    description:
      'Austin streetwear brand RAWWITIT Dezignz n Werrz: heavyweight graphic tees, boxy hoodies and matching sets. Independent streetwear out of Austin, TX.',
    keywords:
      'Austin streetwear brand, streetwear hoodies Austin TX, independent streetwear brand Texas, graphic tees Austin',
    ogDescription: 'Raw with it. Heavyweight streetwear designed in Austin, Texas.',
  },
  '/shop': {
    crumb: 'Shop',
    title: 'Shop Tees, Hoodies & Sets | RAWWITIT',
    description:
      'Shop RAWWITIT Dezignz n Werrz: heavyweight graphic tees, boxy hoodies, matching sets, hats and accessories. Ships from Austin, TX.',
  },
  '/drops': {
    crumb: 'Drops',
    title: 'Drop 001: Night Shift | RAWWITIT',
    description:
      'Drop 001 from RAWWITIT Dezignz n Werrz: heavyweight tees, hoodies and sets in small runs out of Austin, Texas. Get alerts for the next drop.',
  },
  '/lookbook': {
    crumb: 'Lookbook',
    title: 'Lookbook | RAWWITIT Austin Streetwear',
    description:
      'Drop 001 lookbook from RAWWITIT Dezignz n Werrz. Shot in East Austin at night, one flash, no styling team.',
  },
  '/fit-guide': {
    crumb: 'Fit Guide',
    title: 'Fit Guide & Size Chart | RAWWITIT',
    description:
      'How RAWWITIT fits: oversized and boxy. Full size chart in inches plus fabric weight and care instructions.',
  },
  '/about': {
    crumb: 'About',
    title: 'About | Rawwitit Dezignz n Werrz, Austin TX',
    description:
      'RAWWITIT Dezignz n Werrz is an independent streetwear label out of Austin, Texas, designed by Cj Johnson. Wear it raw, wear it real.',
  },
  '/help': {
    crumb: 'Shipping & Returns',
    title: 'Shipping, Returns & Contact | RAWWITIT',
    description: 'Shipping, returns and contact info for Rawwitit Dezignz n Werrz in Austin, Texas.',
  },
  '/checkout': {
    title: 'Checkout | RAWWITIT',
    description: 'Checkout for Rawwitit Dezignz n Werrz.',
    noindex: true,
  },
  '/order-confirmed': {
    title: 'Order confirmed | RAWWITIT',
    description: DEFAULT_DESCRIPTION,
    noindex: true,
  },
};

export const notFoundSeo = { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, noindex: true };
