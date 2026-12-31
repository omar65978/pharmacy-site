import { getFeatured, type Medicine } from './catalog';

export interface ProductPhoto {
  src: string;
  sourcePage: string;
}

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
  "FEROGLOBIN 30 CAPS.": {
    src: '/images/medicines/feroglobin-30-caps.webp',
    sourcePage: 'https://egyptdwa.com/m/4811',
  },
  "ZYRTEC 0.1% SYRUP 100ML": {
    src: '/images/medicines/zyrtec-0-1-syrup-100ml.webp',
    sourcePage: 'https://egyptdwa.com/m/30063',
  },
  "MEBO 0.25% HERBAL AND NATURAL OINT. 15 GM": {
    src: '/images/medicines/mebo-0-25-herbal-and-natural-oint-15-gm.webp',
    sourcePage: 'https://egyptdwa.com/m/22424',
  },
  "BURNASORES 0.25% OINT. 15 GM": {
    src: '/images/medicines/burnasores-0-25-oint-15-gm.webp',
    sourcePage: 'https://egyptdwa.com/m/15563',
  },
  "SVR CLAIRIAL CREME 10 - 40 ML": {
    src: '/images/medicines/svr-clairial-creme-10-40-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/27749',
  },
  "DUCRAY ANAPHASE CONDITIONER 200 ML": {
    src: '/images/medicines/ducray-anaphase-conditioner-200-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/17920',
  },
  "LIPIKAR BAUME (BALM) AP+ 200 ML": {
    src: '/images/medicines/lipikar-baume-balm-ap-200-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/21877',
  },
  "EFFACLAR DUO(+) CREAM 40 ML": {
    src: '/images/medicines/effaclar-duo-cream-40-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/18091',
  },
  "LACTULOSE HEK 65% SYRUP 120ML": {
    src: '/images/medicines/lactulose-hek-65-syrup-120ml.webp',
    sourcePage: 'https://egyptdwa.com/m/21546',
  },
  "DUPHALAC 667GM/L SYRUP 20 SACHETS*15 ML": {
    src: '/images/medicines/duphalac-667gm-l-syrup-20-sachets-15-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/17961',
  },
  "ENEMACORT RETENTION 0.02 MG/ML 4 ENEMA": {
    src: '/images/medicines/enemacort-retention-0-02-mg-ml-4-enema.webp',
    sourcePage: 'https://egyptdwa.com/m/18316',
  },
  "FORXIGA 10 MG 28 TABS.": {
    src: '/images/medicines/forxiga-10-mg-28-tabs.webp',
    sourcePage: 'https://egyptdwa.com/m/19361',
  },
  "INVOKANA 100 MG 30 F.C. TABS.": {
    src: '/images/medicines/invokana-100-mg-30-f-c-tabs.webp',
    sourcePage: 'https://egyptdwa.com/m/20920',
  },
  "TRAJENTA 5 MG 30 TABS.": {
    src: '/images/medicines/trajenta-5-mg-30-tabs.webp',
    sourcePage: 'https://egyptdwa.com/m/28383',
  },
  "BYETTA 10MCG SOL. FOR INJ. PREFILLED PEN": {
    src: '/images/medicines/byetta-10mcg-sol-for-inj-prefilled-pen.webp',
    sourcePage: 'https://egyptdwa.com/m/15591',
  },
  "VICTOZA 18MG/3 ML 2 PRE-FILLED PEN S.C.": {
    src: '/images/medicines/victoza-18mg-3-ml-2-pre-filled-pen-s-c.webp',
    sourcePage: 'https://egyptdwa.com/m/29282',
  },
  "OZEMPIC 0.25 MG PRE-FILLED PEN": {
    src: '/images/medicines/ozempic-0-25-mg-pre-filled-pen.webp',
    sourcePage: 'https://egyptdwa.com/m/271',
  },
  "CARBIMAZOLE B.P 2007 5 MG 50 F.C. TABS.": {
    src: '/images/medicines/carbimazole-b-p-2007-5-mg-50-f-c-tabs.webp',
    sourcePage: 'https://egyptdwa.com/m/15812',
  },
  "PREDNISOLONE 1% EYE DROPS 5 ML": {
    src: '/images/medicines/prednisolone-1-eye-drops-5-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/18037',
  },
  "SOLU-CORTEF 100MG/2ML VIAL": {
    src: '/images/medicines/solu-cortef-100mg-2ml-vial.webp',
    sourcePage: 'https://egyptdwa.com/m/27259',
  },
  "KENACORT 4 MG 100 TAB.": {
    src: '/images/medicines/kenacort-4-mg-100-tab.webp',
    sourcePage: 'https://egyptdwa.com/m/6838',
  },
  "ALLERGYL 2MG/5ML SYRUP 120ML": {
    src: '/images/medicines/allergyl-2mg-5ml-syrup-120ml.webp',
    sourcePage: 'https://egyptdwa.com/m/13789',
  },
  "HAEMOJET 100 MG  36 S.G.CAPS.": {
    src: '/images/medicines/haemojet-100-mg-36-s-g-caps.webp',
    sourcePage: 'https://egyptdwa.com/m/20168',
  },
  "CONTRACTUBEX 21 OVERNIGHT INTENSIVE PATCHES": {
    src: '/images/medicines/contractubex-21-overnight-intensive-patches.webp',
    sourcePage: 'https://egyptdwa.com/m/16749',
  },
  "ANTHELIOS DERMO-PEDIATRICS SPF 50+ LOTION 200 ML": {
    src: '/images/medicines/anthelios-dermo-pediatrics-spf-50-lotion-200-ml.webp',
    sourcePage: 'https://egyptdwa.com/m/14208',
  },
  "BENZACILLIN 1.2 M.I.U.FOR I.M.INJ VIAL.": {
    src: '/images/medicines/benzacillin-1-2-m-i-u-for-i-m-inj-vial.webp',
    sourcePage: 'https://egyptdwa.com/m/15078',
  },
  "DULCOLAX 5MG 20 SUGAR COATED TAB..": {
    src: '/images/medicines/dulcolax-5mg-20-sugar-coated-tab.webp',
    sourcePage: 'https://egyptdwa.com/m/17952',
  },
  "HUMALOG 100I.U./ML (5 CARTRIDGES)": {
    src: '/images/medicines/humalog-100i-u-ml-5-cartridges.webp',
    sourcePage: 'https://egyptdwa.com/m/20550',
  },
  "BETAMETHASONE DIPROPIONATE 0.05% CREAM 20 GM": {
    src: '/images/medicines/betamethasone-dipropionate-0-05-cream-20-gm.webp',
    sourcePage: 'https://egyptdwa.com/m/1447',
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
