import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  PackageSearch,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import {
  BRANDS,
  PRODUCTS,
  filterProducts,
  getBrandById,
} from '../data/catalog';
import BrandCard from './BrandCard';
import ProductCard from './ProductCard';

export default function BrandCatalogSection({
  activeBrandId,
  activeSubcategoryId,
  onSelectBrand,
  onSelectSubcategory,
  onOpenProduct,
}) {
  const [globalSearch, setGlobalSearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');
  const [brandLogoFailed, setBrandLogoFailed] = useState(false);

  const activeBrand = useMemo(
    () => (activeBrandId ? getBrandById(activeBrandId) : null),
    [activeBrandId]
  );

  // Products when viewing a selected brand
  const brandFilteredProducts = useMemo(() => {
    if (!activeBrand) return [];
    return filterProducts({
      brandId: activeBrand.id,
      subcategoryId: activeSubcategoryId,
      search: brandSearch,
    });
  }, [activeBrand, activeSubcategoryId, brandSearch]);

  // Global search results when on the All Brands landing grid
  const globalSearchResults = useMemo(() => {
    if (activeBrand || !globalSearch.trim()) return [];
    return filterProducts({
      brandId: 'all',
      subcategoryId: 'all',
      search: globalSearch,
    });
  }, [activeBrand, globalSearch]);

  const handleSelectBrandClick = (brandId) => {
    setBrandSearch('');
    setBrandLogoFailed(false);
    onSelectBrand(brandId);
  };

  const handleBackToAllBrands = () => {
    setBrandSearch('');
    onSelectBrand(null);
  };

  return (
    <section
      id="brands"
      aria-labelledby="brands-catalogue-heading"
      className="scroll-mt-24 bg-[#F0F7FF] border-t border-[#E5EDF5] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!activeBrand ? (
          /* =============================================================
             VIEW A: ALL BRANDS DIRECTORY + GLOBAL SEARCH
             ============================================================= */
          <div>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#DCEEFF] border border-[#C6E2FC] px-3 sm:px-3.5 py-1.5 text-[0.6875rem] sm:text-xs font-semibold tracking-[0.1em] sm:tracking-[0.12em] text-[#123B68] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2785CE]" aria-hidden="true" />
                  BRAND → SUBCATEGORY → PRODUCT
                </span>

                <h2
                  id="brands-catalogue-heading"
                  className="mt-4 text-[1.625rem] min-[375px]:text-[1.75rem] sm:text-[2.15rem] lg:text-[2.4rem] font-extrabold tracking-[-0.02em] leading-[1.18] text-[#123B68]"
                >
                  Explore All {BRANDS.length} Brands
                </h2>

                <p className="mt-3 text-[0.95rem] sm:text-base leading-[1.65] text-[#64748B]">
                  Choose a brand below to browse its dedicated subcategories and
                  wholesale products, or search across all {PRODUCTS.length}{' '}
                  products directly.
                </p>
              </div>

              <div className="inline-flex self-start md:self-auto items-center gap-2 rounded-xl border border-[#C6E2FC] bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#123B68] shadow-[0_4px_14px_-6px_rgba(18,59,104,0.12)]">
                <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
                <span>
                  <strong>{BRANDS.length}</strong> Brands ·{' '}
                  <strong>{PRODUCTS.length}</strong> Products
                </span>
              </div>
            </div>

            {/* Global Search Bar */}
            <div className="mt-7 rounded-2xl border border-[#DCE5EF] bg-white p-3.5 sm:p-4 shadow-[0_12px_28px_-20px_rgba(18,59,104,0.14)]">
              <div className="relative">
                <label htmlFor="global-catalogue-search" className="sr-only">
                  Search all brands and products
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="global-catalogue-search"
                  type="search"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Search any brand or product (e.g. Ashirvad Tank, Ideal Valve, Zoloto 1008B, HP CPVC Gum, Toy Shower)..."
                  autoComplete="off"
                  className="min-h-[46px] w-full rounded-xl border border-[#DCE5EF] bg-[#F8FBFF] pl-10 pr-10 py-2.5 text-sm text-[#263746] placeholder:text-[#94A3B8] focus:border-[#2785CE] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2785CE]/20 transition-colors"
                />
                {globalSearch && (
                  <button
                    type="button"
                    onClick={() => setGlobalSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-lg text-[#64748B] hover:bg-[#DCEEFF] hover:text-[#123B68] cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* Global Search Results OR 18 Brand Cards Grid */}
            {globalSearch.trim() ? (
              <div className="mt-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-[#123B68]" aria-live="polite">
                    Found <strong>{globalSearchResults.length}</strong>{' '}
                    matching{' '}
                    {globalSearchResults.length === 1 ? 'product' : 'products'}{' '}
                    for &ldquo;{globalSearch.trim()}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setGlobalSearch('')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBDCEB] bg-white px-3 py-1.5 text-xs font-semibold text-[#123B68] hover:border-[#2785CE] hover:text-[#2785CE] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Back to All Brands</span>
                  </button>
                </div>

                {globalSearchResults.length > 0 ? (
                  <div className="mt-5 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                    {globalSearchResults.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onOpenProduct={onOpenProduct}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl border border-[#DCE5EF] bg-white px-6 py-12 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#DCEEFF] text-[#2785CE]">
                      <PackageSearch className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-[#123B68]">
                      No products matched &ldquo;{globalSearch.trim()}&rdquo;
                    </h3>
                    <p className="mt-1.5 text-sm text-[#64748B]">
                      Try another keyword or clear search to browse all {BRANDS.length}{' '}
                      brands.
                    </p>
                    <button
                      type="button"
                      onClick={() => setGlobalSearch('')}
                      className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2785CE] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E6EAD] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Show All Brands</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
                {BRANDS.map((brand) => (
                  <BrandCard
                    key={brand.id}
                    brand={brand}
                    onSelect={handleSelectBrandClick}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          /* =============================================================
             VIEW B: DEDICATED BRAND PAGE (SUBCATEGORIES + ALL + PRODUCTS)
             ============================================================= */
          <div>
            {/* Top Navigation Bar inside Brand Page */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBackToAllBrands}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#CBDCEB] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#123B68] shadow-xs hover:border-[#2785CE] hover:bg-[#F8FBFF] hover:text-[#2785CE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE]"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>All Brands</span>
              </button>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#C6E2FC] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#123B68]">
                <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
                <span aria-live="polite">
                  Showing <strong>{brandFilteredProducts.length}</strong> of{' '}
                  <strong>{activeBrand.productCount}</strong> {activeBrand.name}{' '}
                  products
                </span>
              </div>
            </div>

            {/* Dedicated Brand Header Card */}
            <div className="mt-5 rounded-2xl border border-[#DCE5EF] bg-white p-5 sm:p-7 shadow-[0_14px_34px_-22px_rgba(18,59,104,0.16)]">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div
                  className={`flex h-20 w-36 shrink-0 items-center justify-center rounded-xl border p-3 ${
                    activeBrand.darkLogoStage
                      ? 'border-[#154237] bg-[#0C2620]'
                      : 'border-[#E5EDF5] bg-[#F8FBFF]'
                  }`}
                >
                  {activeBrand.logo && !brandLogoFailed ? (
                    <img
                      src={activeBrand.logo}
                      alt={`${activeBrand.name} logo`}
                      onError={() => setBrandLogoFailed(true)}
                      className="max-h-12 max-w-[118px] w-auto object-contain"
                    />
                  ) : (
                    <span
                      className={
                        activeBrand.plainNameOnly
                          ? 'text-lg font-normal text-black text-center'
                          : 'font-display text-lg font-extrabold text-[#123B68] text-center'
                      }
                    >
                      {activeBrand.name}
                    </span>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#2785CE]">
                    {activeBrand.categoryTag}
                  </span>
                  <h2
                    id="brands-catalogue-heading"
                    className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#123B68]"
                  >
                    {activeBrand.name}
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-[0.95rem] leading-relaxed text-[#64748B]">
                    {activeBrand.description}
                  </p>
                </div>
              </div>

              {/* Dynamic Subcategory Filter Buttons (ALL + Brand Subcategories) */}
              <div className="mt-6 pt-5 border-t border-[#EEF3F8]">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                  <div
                    role="tablist"
                    aria-label={`${activeBrand.name} subcategories`}
                    className="flex items-center gap-2 overflow-x-auto lg:flex-wrap pb-1 lg:pb-0 no-scrollbar"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeSubcategoryId === 'all'}
                      onClick={() => onSelectSubcategory('all')}
                      className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] ${
                        activeSubcategoryId === 'all'
                          ? 'bg-[#123B68] text-white shadow-[0_4px_12px_-4px_rgba(18,59,104,0.4)]'
                          : 'bg-[#F8FBFF] text-[#263746] border border-[#E5EDF5] hover:border-[#2785CE] hover:text-[#2785CE]'
                      }`}
                    >
                      <span>ALL</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          activeSubcategoryId === 'all'
                            ? 'bg-white/20 text-white'
                            : 'bg-[#DCEEFF] text-[#123B68]'
                        }`}
                      >
                        {activeBrand.productCount}
                      </span>
                    </button>

                    {activeBrand.subcategories.map((sub) => {
                      const isActive = activeSubcategoryId === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => onSelectSubcategory(sub.id)}
                          className={`inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] ${
                            isActive
                              ? 'bg-[#123B68] text-white shadow-[0_4px_12px_-4px_rgba(18,59,104,0.4)]'
                              : 'bg-[#F8FBFF] text-[#263746] border border-[#E5EDF5] hover:border-[#2785CE] hover:text-[#2785CE]'
                          }`}
                        >
                          <span>{sub.name}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-[#DCEEFF] text-[#123B68]'
                            }`}
                          >
                            {sub.count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Search within Brand */}
                  <div className="relative w-full lg:w-72 shrink-0">
                    <label htmlFor="brand-product-search" className="sr-only">
                      Search within {activeBrand.name}
                    </label>
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#64748B]"
                      aria-hidden="true"
                    />
                    <input
                      id="brand-product-search"
                      type="search"
                      value={brandSearch}
                      onChange={(e) => setBrandSearch(e.target.value)}
                      placeholder={`Search ${activeBrand.name} products...`}
                      autoComplete="off"
                      className="min-h-[40px] w-full rounded-xl border border-[#DCE5EF] bg-[#F8FBFF] pl-9 pr-9 py-2 text-xs sm:text-sm text-[#263746] placeholder:text-[#94A3B8] focus:border-[#2785CE] focus:bg-white focus:outline-none"
                    />
                    {brandSearch && (
                      <button
                        type="button"
                        onClick={() => setBrandSearch('')}
                        aria-label="Clear brand search"
                        className="absolute right-2 top-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded text-[#64748B] hover:text-[#123B68] cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Grid for Selected Brand / Subcategory */}
            {brandFilteredProducts.length > 0 ? (
              <div className="mt-7 grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
                {brandFilteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onOpenProduct={onOpenProduct}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-7 rounded-2xl border border-[#DCE5EF] bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-bold text-[#123B68]">
                  No matching {activeBrand.name} products
                </h3>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Reset your search or switch to ALL to see every {activeBrand.name}{' '}
                  product.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setBrandSearch('');
                    onSelectSubcategory('all');
                  }}
                  className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2785CE] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E6EAD] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Show All {activeBrand.name} Products</span>
                </button>
              </div>
            )}

            {/* Quick Brand Switcher Footer inside Brand Page */}
            <div className="mt-12 pt-8 border-t border-[#DCE5EF]">
              <span className="block text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
                Switch to Another Brand
              </span>
              <div className="mt-3 flex flex-wrap gap-2">
                {BRANDS.map((b) => {
                  const isCurrent = b.id === activeBrand.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleSelectBrandClick(b.id)}
                      className={`min-h-[34px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isCurrent
                          ? 'bg-[#123B68] text-white'
                          : 'bg-white border border-[#DCE5EF] text-[#123B68] hover:border-[#2785CE] hover:text-[#2785CE]'
                      }`}
                    >
                      {b.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
