import { useMemo, useState } from 'react';
import {
  ArrowRight,
  MessageCircle,
  PackageSearch,
  Phone,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  businessInfo,
  formatIndianPhone,
  toTelHref,
  toWhatsAppHref,
} from '../config/business';
import {
  BRANDS,
  CATEGORIES,
  CATEGORY_LABELS,
  PRODUCTS,
  productMatches,
} from '../data/catalog';

function ProductImage({ src, alt, brand }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F0F7FF] to-[#E5EDF5] p-4 text-center">
        <span className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-[#123B68]/45 uppercase">
          {brand}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-105"
    />
  );
}

export default function ProductCatalogue({
  selectedCategory,
  onSelectCategory,
  onOpenProduct,
}) {
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categoryCounts = useMemo(() => {
    const counts = { all: PRODUCTS.length };
    for (const p of PRODUCTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const brandCounts = useMemo(() => {
    const counts = {};
    for (const p of PRODUCTS) {
      counts[p.brand] = (counts[p.brand] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) =>
      productMatches(product, {
        category: selectedCategory,
        brand: selectedBrand,
        search: searchQuery,
      })
    );
  }, [selectedCategory, selectedBrand, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    searchQuery.trim() !== '';

  const isDistributorBrandOnly =
    selectedBrand !== 'all' &&
    (brandCounts[selectedBrand] || 0) === 0 &&
    filteredProducts.length === 0;

  const primaryPhone = businessInfo.phoneNumbers[0] || '8985836691';
  const whatsappNumber = businessInfo.whatsappEnabledNumbers?.[0] || primaryPhone;

  const handleClearFilters = () => {
    onSelectCategory('all');
    setSelectedBrand('all');
    setSearchQuery('');
  };

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="scroll-mt-20 bg-[#F0F7FF] border-t border-[#E5EDF5] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#DCEEFF] border border-[#C6E2FC] px-3 sm:px-3.5 py-1.5 text-[0.6875rem] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-[#123B68] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2785CE]" aria-hidden="true" />
              COMPLETE PRODUCT CATALOGUE
            </span>

            <h2
              id="products-heading"
              className="mt-4 text-[1.625rem] min-[375px]:text-[1.75rem] sm:text-[2.15rem] lg:text-[2.4rem] font-extrabold tracking-[-0.02em] leading-[1.18] text-[#123B68]"
            >
              Wholesale Plumbing &amp; Electrical Range
            </h2>

            <p className="mt-3 text-[0.95rem] sm:text-base leading-[1.65] text-[#64748B]">
              Browse our verified catalogue across pipes &amp; fittings, bathware,
              pumps, and electricals. Click any product for full specifications.
            </p>
          </div>

          <div className="inline-flex self-start md:self-auto items-center gap-2 rounded-xl border border-[#C6E2FC] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#123B68] shadow-[0_4px_14px_-6px_rgba(18,59,104,0.12)]">
            <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
            <span aria-live="polite">
              Showing <strong>{filteredProducts.length}</strong> of{' '}
              <strong>{PRODUCTS.length}</strong> products
            </span>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="mt-8 rounded-2xl border border-[#DCE5EF] bg-white p-3.5 sm:p-5 shadow-[0_12px_30px_-20px_rgba(18,59,104,0.14)]">
          {/* Top Row: Search + Brand Select + Clear */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-stretch">
            {/* Search Input */}
            <div className="md:col-span-6 lg:col-span-7 relative">
              <label htmlFor="catalogue-search" className="sr-only">
                Search products by name, brand or category
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by product name, brand, pipe, tap, switch..."
                autoComplete="off"
                className="min-h-[44px] w-full rounded-xl border border-[#DCE5EF] bg-[#F8FBFF] pl-10 pr-10 py-2.5 text-sm text-[#263746] placeholder:text-[#94A3B8] focus:border-[#2785CE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2785CE]/20 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#DCEEFF] hover:text-[#123B68] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Brand Select */}
            <div className="md:col-span-4 lg:col-span-3">
              <label htmlFor="brand-filter" className="sr-only">
                Filter by brand
              </label>
              <select
                id="brand-filter"
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="min-h-[44px] w-full rounded-xl border border-[#DCE5EF] bg-[#F8FBFF] px-3.5 py-2.5 text-sm font-medium text-[#123B68] focus:border-[#2785CE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2785CE]/20 transition-colors cursor-pointer"
              >
                <option value="all">All Brands ({BRANDS.length})</option>
                {BRANDS.map((brand) => {
                  const count = brandCounts[brand] || 0;
                  return (
                    <option key={brand} value={brand}>
                      {count > 0 ? `${brand} (${count})` : brand}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Clear Filters Button */}
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleClearFilters}
                disabled={!hasActiveFilters}
                className={`min-h-[44px] w-full inline-flex items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  hasActiveFilters
                    ? 'border-[#CBDCEB] bg-white text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] hover:text-[#2785CE] cursor-pointer'
                    : 'border-[#EEF3F8] bg-[#F8FBFF] text-[#94A3B8] cursor-not-allowed'
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter by product category"
            className="mt-3.5 pt-3.5 border-t border-[#EEF3F8] flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category.id;
              const count = categoryCounts[category.id] || 0;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] ${
                    isActive
                      ? 'bg-[#123B68] text-white shadow-[0_4px_12px_-4px_rgba(18,59,104,0.4)]'
                      : 'bg-[#F8FBFF] text-[#263746] border border-[#E5EDF5] hover:border-[#2785CE] hover:text-[#2785CE]'
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#DCEEFF] text-[#123B68]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Authorised Distributor & Catalogue Brands Bar (Names Only) */}
          <div className="mt-3 pt-3 border-t border-[#EEF3F8] flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B] mr-1">
              Brands:
            </span>
            <button
              type="button"
              onClick={() => setSelectedBrand('all')}
              className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                selectedBrand === 'all'
                  ? 'bg-[#2785CE] text-white'
                  : 'bg-[#F0F7FF] text-[#123B68] hover:bg-[#DCEEFF]'
              }`}
            >
              All
            </button>
            {BRANDS.map((brand) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setSelectedBrand(active ? 'all' : brand)}
                  className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2785CE] text-white'
                      : 'bg-[#F0F7FF] text-[#123B68] hover:bg-[#DCEEFF]'
                  }`}
                >
                  {brand}
                </button>
              );
            })}
          </div>

          {/* Active Filters Chips */}
          {hasActiveFilters && (
            <div className="mt-3 pt-3 border-t border-[#EEF3F8] flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-[#64748B]">Active:</span>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#123B68] hover:bg-[#C6E2FC] cursor-pointer"
                >
                  <span>{CATEGORY_LABELS[selectedCategory]}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {selectedBrand !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedBrand('all')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#123B68] hover:bg-[#C6E2FC] cursor-pointer"
                >
                  <span>Brand: {selectedBrand}</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
              {searchQuery.trim() !== '' && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#DCEEFF] px-3 py-1 text-xs font-semibold text-[#123B68] hover:bg-[#C6E2FC] cursor-pointer"
                >
                  <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-7 sm:mt-9 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                id={`product-${product.id}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5EF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#B6D5F2] hover:shadow-[0_18px_38px_-16px_rgba(18,59,104,0.18)]"
              >
                {/* Product Image Stage */}
                <button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  aria-label={`View details for ${product.name}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F7FBFF] border-b border-[#E5EDF5] p-3 sm:p-5 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2785CE]"
                >
                  {product.badge && (
                    <span className="hidden sm:inline-flex absolute top-2.5 left-2.5 z-10 rounded-full border border-[#DCEEFF] bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#123B68]">
                      {product.badge}
                    </span>
                  )}
                  <ProductImage
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    brand={product.brand}
                  />
                </button>

                {/* Product Body */}
                <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#2785CE]">
                      {product.brand}
                    </span>
                    <span className="font-medium text-[#64748B] truncate max-w-[115px] sm:max-w-none">
                      {CATEGORY_LABELS[product.category] || product.category}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-[0.875rem] sm:text-[1.02rem] font-bold leading-snug text-[#123B68]">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="text-left hover:text-[#2785CE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] rounded"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#64748B] line-clamp-2">
                    {product.description}
                  </p>

                  {/* Non-size Spec Chips */}
                  {product.specs && product.specs.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {product.specs.slice(0, 2).map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center rounded-md bg-[#F0F7FF] border border-[#DCEEFF] px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[#123B68]"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* View Details Button */}
                  <div className="mt-auto pt-3 sm:pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="inline-flex min-h-[38px] sm:min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-[#F0F7FF] border border-[#DCEEFF] px-3 py-2 text-xs sm:text-sm font-semibold text-[#123B68] group-hover:bg-[#2785CE] group-hover:border-[#2785CE] group-hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE]"
                    >
                      <span>View Details</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : isDistributorBrandOnly ? (
          <div className="mt-8 rounded-2xl border border-[#DCE5EF] bg-white px-6 py-12 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCEEFF] text-[#2785CE]">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg sm:text-xl font-bold text-[#123B68]">
              Authorised Distributor for {selectedBrand}
            </h3>
            <p className="mx-auto mt-2 max-w-lg text-sm text-[#64748B]">
              {selectedBrand} products are available at our store. Contact our
              trade desk on WhatsApp or call us directly for current stock and
              wholesale pricing.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={toWhatsAppHref(
                  whatsappNumber,
                  `Hello ${businessInfo.name}, I would like to enquire about ${selectedBrand} products and wholesale pricing.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Enquire {selectedBrand} on WhatsApp</span>
              </a>
              <a
                href={toTelHref(primaryPhone)}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#CBDCEB] bg-white px-5 py-2.5 text-sm font-semibold text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#2785CE]" aria-hidden="true" />
                <span>Call {formatIndianPhone(primaryPhone)}</span>
              </a>
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2785CE] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E6EAD] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Show All Products</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-[#DCE5EF] bg-white px-6 py-14 text-center shadow-xs">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCEEFF] text-[#2785CE]">
              <PackageSearch className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#123B68]">
              No matching products found
            </h3>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Try searching a different keyword or reset your category and brand filters.
            </p>
            <button
              type="button"
              onClick={handleClearFilters}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#2785CE] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E6EAD] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear All Filters</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
