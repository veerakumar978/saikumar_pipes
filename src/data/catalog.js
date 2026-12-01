import brandsData from './brands.json';
import productsData from './products.json';

export const BRANDS = brandsData;
export const PRODUCTS = productsData;

const brandByIdMap = new Map(BRANDS.map((b) => [b.id, b]));
const productByIdMap = new Map(PRODUCTS.map((p) => [p.id, p]));

export function getBrandById(brandId) {
  return brandByIdMap.get(brandId) || null;
}

export function getProductById(productId) {
  return productByIdMap.get(productId) || null;
}

const SEARCH_EQUIVALENTS = {
  tap: ['tap', 'taps', 'faucet', 'faucets', 'cock', 'cocks'],
  taps: ['tap', 'taps', 'faucet', 'faucets', 'cock', 'cocks'],
  faucet: ['faucet', 'faucets', 'tap', 'taps', 'cock', 'cocks'],
  pipe: ['pipe', 'pipes', 'piping'],
  pipes: ['pipe', 'pipes', 'piping'],
  valve: ['valve', 'valves', 'cock', 'cocks'],
  valves: ['valve', 'valves', 'cock', 'cocks'],
  gum: ['gum', 'gums', 'cement', 'adhesive', 'adhesives', 'solvent'],
  gums: ['gum', 'gums', 'cement', 'adhesive', 'adhesives', 'solvent'],
  wire: ['wire', 'wires', 'cable', 'cables'],
  wires: ['wire', 'wires', 'cable', 'cables'],
  switch: ['switch', 'switches'],
  switches: ['switch', 'switches'],
  tank: ['tank', 'tanks', 'litres', 'storage'],
  tanks: ['tank', 'tanks', 'litres', 'storage'],
  jali: ['jali', 'grating', 'gratings', 'drain'],
  toyo: ['toy'],
  sonto: ['sonata'],
  anchorage: ['anchor'],
  watertech: ['watertec'],
  rn: ['r', 'rn'],
  lk: ['l', 'lk', 'supremo'],
  supremo: ['l', 'lk', 'supremo'],
  bathware: ['bathware', 'sanitary', 'sanitaryware'],
  cable: ['cable', 'cables', 'wire', 'wires'],
  cables: ['cable', 'cables', 'wire', 'wires'],
  nextgen: ['next', 'nextgen'],
  safeplus: ['safe', 'safeplus'],
  greencore: ['green', 'greencore'],
  safetech: ['safe', 'safetech'],
};

export function normalizeSearch(value) {
  return String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function filterProducts({
  brandId = 'all',
  subcategoryId = 'all',
  search = '',
}) {
  const trimmed = normalizeSearch(search);
  const terms = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];

  return PRODUCTS.filter((product) => {
    if (brandId !== 'all' && product.brandId !== brandId) return false;
    if (subcategoryId !== 'all' && product.subcategoryId !== subcategoryId) {
      return false;
    }
    if (terms.length === 0) return true;

    const haystack = normalizeSearch(
      [
        product.id,
        product.name,
        product.brandName,
        product.subcategoryName,
        product.description,
        product.material,
        ...(product.features || []),
        ...(product.availableSizes || []),
        ...(product.availableVariants || []),
        ...(product.applications || []),
        ...Object.values(product.specifications || {}),
      ].join(' ')
    );

    const words = haystack.split(/\s+/).filter(Boolean);
    return terms.every((term) => {
      const eqs = SEARCH_EQUIVALENTS[term] || [term];
      return eqs.some((eq) =>
        words.some((w) => w === eq || w.startsWith(eq) || w.endsWith(eq))
      );
    });
  });
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const sameSub = PRODUCTS.filter(
    (p) =>
      p.brandId === product.brandId &&
      p.subcategoryId === product.subcategoryId &&
      p.id !== product.id
  );
  if (sameSub.length >= limit) return sameSub.slice(0, limit);

  const sameBrand = PRODUCTS.filter(
    (p) =>
      p.brandId === product.brandId &&
      p.subcategoryId !== product.subcategoryId &&
      p.id !== product.id
  );
  return [...sameSub, ...sameBrand].slice(0, limit);
}
