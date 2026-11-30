import productsData from './products.json';

export const PRODUCTS = productsData;

export const CATEGORIES = [
  { id: 'all', label: 'All Products' },
  { id: 'piping', label: 'Pipes & Fittings' },
  { id: 'bathware', label: 'Bathware' },
  { id: 'pumps', label: 'Pumps' },
  { id: 'electricals', label: 'Electricals' },
];

export const CATEGORY_LABELS = {
  piping: 'Pipes & Fittings',
  bathware: 'Bathware',
  pumps: 'Pumps',
  electricals: 'Electricals',
};

// All authorised distributor & catalogue brands (text names, proper spellings)
export const BRANDS = [
  'Ashirvad',
  'Toy',
  'R & N',
  'ZOLOTO',
  'Watertec',
  'Onida Ibibo',
  'LEO',
  'L&K Supremo',
  'Ideal',
  'HP Adhesives',
  'Jindal Vignec',
  'Sonata',
  'Anchor',
  'Plumber',
  'AGL',
  'Goldmedal',
];

const SEARCH_EQUIVALENTS = {
  tap: ['tap', 'faucet', 'cock'],
  taps: ['tap', 'faucet', 'cock'],
  faucet: ['faucet', 'tap', 'cock'],
  faucets: ['faucet', 'tap', 'cock'],
  pipe: ['pipe', 'pipes', 'piping'],
  pipes: ['pipe', 'pipes', 'piping'],
  piping: ['pipe', 'pipes', 'piping'],
  switch: ['switch', 'switches'],
  switches: ['switch', 'switches'],
  fitting: ['fitting', 'fittings'],
  fittings: ['fitting', 'fittings'],
  bath: ['bath', 'bathroom', 'bathware'],
  bathroom: ['bath', 'bathroom', 'bathware'],
  bathware: ['bath', 'bathroom', 'bathware'],
  pump: ['pump', 'pumps', 'booster', 'submersible'],
  pumps: ['pump', 'pumps', 'booster', 'submersible'],
  light: ['light', 'lighting', 'led', 'downlight', 'batten'],
  lighting: ['light', 'lighting', 'led', 'downlight', 'batten'],
  toyo: ['toy'],
};

export function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function productMatches(product, { category = 'all', brand = 'all', search = '' }) {
  const categoryMatch = category === 'all' || product.category === category;
  const brandMatch = brand === 'all' || product.brand === brand;

  if (!categoryMatch || !brandMatch) return false;

  const trimmedSearch = normalizeSearch(search);
  if (!trimmedSearch) return true;

  const haystack = normalizeSearch(
    [
      product.id,
      product.name,
      product.brand,
      product.description,
      product.subcategory,
      CATEGORY_LABELS[product.category] || product.category,
      product.badge,
      product.sourceLabel,
      ...(product.specs || []),
    ].join(' ')
  );

  const haystackWords = haystack.split(/\s+/).filter(Boolean);
  const terms = trimmedSearch.split(/\s+/).filter(Boolean);

  return terms.every((term) => {
    const equivalents = SEARCH_EQUIVALENTS[term] || [term];
    return equivalents.some((eq) =>
      haystackWords.some((word) => word === eq || word.startsWith(eq) || word.endsWith(eq))
    );
  });
}

/**
 * Extracts verified, non-size technical attributes from the product's own
 * extracted record without fabricating fields or showing Size / Dimensions.
 */
export function getStructuredProductDetails(product) {
  const specs = Array.isArray(product.specs) ? product.specs : [];
  const details = [
    { label: 'Brand', value: product.brand },
    { label: 'Category', value: CATEGORY_LABELS[product.category] || product.category },
    { label: 'Product Type', value: product.subcategory },
  ];

  const modelSpec = specs.find((s) => /^(SKU|Model|Code|Catalog)\b/i.test(s));
  if (modelSpec) {
    details.push({ label: 'Model / Code', value: modelSpec });
  }

  const materialSpec = specs.find(
    (s) =>
      s !== modelSpec &&
      /(CPVC|uPVC|ceramic|brass|SS\s*304|PVC|HDHMR|Chrome finish|White)/i.test(s)
  );
  if (materialSpec) {
    details.push({ label: 'Material / Finish', value: materialSpec });
  }

  const remainingSpecs = specs.filter(
    (s) => s !== modelSpec && s !== materialSpec && !/^Ask for /i.test(s)
  );
  if (remainingSpecs.length > 0) {
    details.push({ label: 'Specification', value: remainingSpecs.join(' · ') });
  }

  return details;
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  return PRODUCTS.filter(
    (item) => item.category === product.category && item.id !== product.id
  ).slice(0, limit);
}
