import { FEATURED_NAMES, getFeatured, type Medicine } from './catalog';

export interface ProductPhoto {
  src: string;
  sourcePage: string;
}

type FeaturedName = (typeof FEATURED_NAMES)[number];

/**
 * Curated pack photos only for these exact catalog labels (drug + strength + pack size).
 * This is not a general image API: a similar name, form, or pack must use an illustration.
 * Source pages document identification, not permission to redistribute; see README.
 *
 * Every label below was matched against a product listing carrying the same drug,
 * strength and pack size, then the downloaded pack photo was inspected by eye before
 * it was added. A label whose pack could not be confirmed is left on the illustration.
 */
export const FEATURED_PHOTOS: Record<string, ProductPhoto> = {
  'PANADOL EXTRA 24 F.C. TABS.': {
    src: '/images/medicines/panadol-extra-24.webp',
    sourcePage: 'https://egyptdwa.com/m/9565',
  },
  'CONGESTAL 20 TABS.': {
    src: '/images/medicines/congestal-20.webp',
    sourcePage: 'https://reedyph.com/productdetails/28721',
  },
  'BRUFEN 400 MG 30 TABS.': {
    src: '/images/medicines/brufen-400-30.webp',
    sourcePage: 'https://egyptdwa.com/m/1767',
  },
  'BEPANTHEN CREAM 30 GM': {
    src: '/images/medicines/bepanthen-cream-30g.webp',
    sourcePage: 'https://www.cosmapay.com/products/بيبانثين-كريم',
  },
  'GAVISCON DOUBLE ACTION SUSP 150 ML': {
    src: '/images/medicines/gaviscon-double-action-150ml.webp',
    sourcePage: 'https://drahmedelezaby.com/product/جافيسكون-دبل-أكشن-سائل-150-مل/',
  },
  'REDOX VITAMIN C 1000 MG 10 TABS.': {
    src: '/images/medicines/redox-vitamin-c-1000-10.webp',
    sourcePage: 'https://www.vezeeta.com/en-eg/pharmacy/redox-vitamin-c-1000-mg-10-tablets',
  },
  'CATAFLAM 50 MG 20 SUGAR C.TABS.': {
    src: '/images/medicines/cataflam-50-20.webp',
    sourcePage: 'https://tdawi.com/en_eg/medicines/cataflam-50-mg-20-tablets',
  },
  'CLARITINE 10MG 20 TAB.': {
    src: '/images/medicines/claritine-10-20.webp',
    sourcePage: 'https://dwaprices.com/med.php?id=2702',
  },
  "CATAFLAM 15MG/ML ORAL DROPS 15 ML": {
    src: '/images/medicines/cataflam-drops-15ml.webp',
    sourcePage: 'https://egyptdwa.com/m/15934',
  },
  "NEXIUM 10 MG 28 SACHETS": {
    src: '/images/medicines/nexium-10-28.webp',
    sourcePage: 'https://egyptdwa.com/m/23547',
  },
  "VOLTAREN 1% EMULGEL 100 GM": {
    src: '/images/medicines/voltaren-emulgel-100.webp',
    sourcePage: 'https://egyptdwa.com/m/12551',
  },
  "VENTOLIN 0.5% RESPIRATOR SOLUTION 20 ML": {
    src: '/images/medicines/ventolin-respirator-20.webp',
    sourcePage: 'https://egyptdwa.com/m/29127',
  },
  "FUCIDIN 2% 10X10CM INTERTULLE": {
    src: '/images/medicines/fucidin-intertulle-10x10.webp',
    sourcePage: 'https://egyptdwa.com/m/19443',
  },
  "ADOL 500MG 24 CAPLETS": {
    src: '/images/medicines/adol-500-24.webp',
    sourcePage: 'https://egyptdwa.com/m/168',
  },
  "CIPROBAY 250MG 10 F.C.TAB.": {
    src: '/images/medicines/ciprobay-250-10.webp',
    sourcePage: 'https://egyptdwa.com/m/16366',
  },
  "AMOXIL 125MG/5ML SUSP. 100ML": {
    src: '/images/medicines/amoxil-125-100.webp',
    sourcePage: 'https://egyptdwa.com/m/14017',
  },
  "BISOLVON 4MG/5ML SYRUP 115 ML": {
    src: '/images/medicines/bisolvon-115.webp',
    sourcePage: 'https://egyptdwa.com/m/15345',
  },
  "STREPSILS COOL 16 LOZENGES": {
    src: '/images/medicines/strepsils-cool-16.webp',
    sourcePage: 'https://egyptdwa.com/m/27563',
  },
};

export function getProductPhoto(exactCatalogName: string): ProductPhoto | undefined {
  return Object.hasOwn(FEATURED_PHOTOS, exactCatalogName)
    ? FEATURED_PHOTOS[exactCatalogName]
    : undefined;
}

/** Only genuinely photographed, exact-match featured packs appear in the default homepage showcase. */
export function getShowcaseMedicines(medicines: Medicine[]): Medicine[] {
  return getFeatured(medicines).filter((medicine) => Boolean(getProductPhoto(medicine.commercial_name_en)));
}
