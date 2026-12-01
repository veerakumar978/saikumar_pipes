import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  businessInfo,
  formatIndianPhone,
  toTelHref,
  toWhatsAppHref,
} from '../config/business';
import { getRelatedProducts } from '../data/catalog';

function DetailImage({ src, alt, brandName }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0F7FF] to-[#E5EDF5] p-8">
        <span className="font-display text-3xl font-extrabold tracking-wide text-[#123B68]/40 uppercase">
          {brandName}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      onError={() => setFailed(true)}
      className="max-h-[340px] sm:max-h-[420px] w-full object-contain"
    />
  );
}

export default function ProductDetailModal({
  product,
  onClose,
  onSelectProduct,
  onJumpToBrand,
}) {
  const scrollContainerRef = useRef(null);
  const backButtonRef = useRef(null);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const timer = setTimeout(() => {
      backButtonRef.current?.focus();
    }, 40);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const relatedProducts = getRelatedProducts(product, 4);
  const primaryPhone = businessInfo.phoneNumbers[0] || '8985836691';
  const whatsappNumber = businessInfo.whatsappEnabledNumbers?.[0] || primaryPhone;
  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}#product-${product.id}`
      : '';

  const enquiryMessage = [
    `Hello ${businessInfo.name},`,
    '',
    `I would like wholesale pricing and availability for:`,
    `• Product: ${product.name}`,
    `• Brand: ${product.brandName}`,
    `• Subcategory: ${product.subcategoryName}`,
    shareUrl ? `• Link: ${shareUrl}` : '',
    '',
    'Please share details.',
  ]
    .filter(Boolean)
    .join('\n');

  const isVerified = product.verificationStatus === 'verified';
  const isRepresentativeImg = product.imageSource === 'representative';
  const specEntries = Object.entries(product.specifications || {});

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F8FBFF]"
    >
      {/* Top Sticky Bar */}
      <div className="sticky top-0 z-20 border-b border-[#E5EDF5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button
            ref={backButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DCE5EF] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] hover:text-[#2785CE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to {product.brandName}</span>
          </button>

          <span className="hidden sm:inline-block text-xs font-bold uppercase tracking-[0.14em] text-[#64748B]">
            Product Details
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE5EF] text-[#123B68] hover:bg-[#F0F7FF] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#64748B]"
        >
          <button
            type="button"
            onClick={() => onJumpToBrand(product.brandId, 'all')}
            className="font-medium hover:text-[#2785CE] transition-colors cursor-pointer"
          >
            {product.brandName}
          </button>
          <span aria-hidden="true">/</span>
          <button
            type="button"
            onClick={() => onJumpToBrand(product.brandId, product.subcategoryId)}
            className="font-medium hover:text-[#2785CE] transition-colors cursor-pointer"
          >
            {product.subcategoryName}
          </button>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#123B68]">{product.name}</span>
        </nav>

        {/* Hero Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Large Product Image */}
          <div className="lg:col-span-6 space-y-2.5">
            <div
              className={`relative rounded-2xl sm:rounded-3xl border border-[#DCE5EF] shadow-[0_18px_44px_-24px_rgba(18,59,104,0.16)] flex items-center justify-center min-h-[280px] sm:min-h-[400px] overflow-hidden ${
                product.brandId === 'ultravolt'
                  ? 'bg-[#051811] p-2 sm:p-4'
                  : 'bg-white p-6 sm:p-10'
              }`}
            >
              <DetailImage
                src={product.image}
                alt={product.name}
                brandName={product.brandName}
              />
            </div>
            {isRepresentativeImg && (
              <p className="text-xs text-[#64748B] flex items-center gap-1.5 px-1">
                <Info className="h-3.5 w-3.5 text-[#2785CE] shrink-0" aria-hidden="true" />
                <span>
                  Representative category image shown. Contact store to confirm exact{' '}
                  {product.brandName} model finish &amp; packaging.
                </span>
              </p>
            )}
          </div>

          {/* Info & Enquiry */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2785CE]">
              <span>{product.brandName}</span>
              <span className="h-1 w-1 rounded-full bg-[#CBDCEB]" aria-hidden="true" />
              <span className="text-[#64748B]">{product.subcategoryName}</span>
            </div>

            <h1
              id="product-detail-title"
              className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] leading-[1.15] text-[#123B68]"
            >
              {product.name}
            </h1>

            <div className="mt-3">
              {isVerified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Verified Catalogue Details</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Confirm Exact Model &amp; Stock Specs With Store</span>
                </span>
              )}
            </div>

            <p className="mt-4 text-[0.975rem] sm:text-base leading-[1.75] text-[#263746]/85">
              {product.description}
            </p>

            {/* Primary Enquiry Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={toWhatsAppHref(whatsappNumber, enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.45)] hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={toTelHref(primaryPhone)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#CBDCEB] bg-white px-6 py-3 text-sm font-semibold text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] hover:text-[#2785CE] transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#2785CE]" aria-hidden="true" />
                <span>Call {formatIndianPhone(primaryPhone)}</span>
              </a>
            </div>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div className="mt-7 rounded-2xl border border-[#DCE5EF] bg-white p-5 sm:p-6">
                <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#123B68]">
                  Key Features
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#263746]">
                  {product.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2785CE] shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Structured Specifications Table */}
            <div className="mt-5 rounded-2xl border border-[#DCE5EF] bg-white p-5 sm:p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#123B68]">
                Product Specifications
              </h2>

              <dl className="mt-3 divide-y divide-[#EEF3F8]">
                <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                  <dt className="text-[#64748B] font-medium shrink-0">Brand</dt>
                  <dd className="font-semibold text-[#123B68] text-right">{product.brandName}</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                  <dt className="text-[#64748B] font-medium shrink-0">Subcategory</dt>
                  <dd className="font-semibold text-[#123B68] text-right">{product.subcategoryName}</dd>
                </div>
                <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                  <dt className="text-[#64748B] font-medium shrink-0">Material</dt>
                  <dd className="font-semibold text-[#123B68] text-right">{product.material}</dd>
                </div>
                {product.availableSizes && product.availableSizes.length > 0 && (
                  <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-[#64748B] font-medium shrink-0">Available Sizes</dt>
                    <dd className="font-semibold text-[#123B68] text-right">
                      {product.availableSizes.join(', ')}
                    </dd>
                  </div>
                )}
                {product.availableVariants && product.availableVariants.length > 0 && (
                  <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-[#64748B] font-medium shrink-0">Available Variants</dt>
                    <dd className="font-semibold text-[#123B68] text-right">
                      {product.availableVariants.join(', ')}
                    </dd>
                  </div>
                )}
                {product.applications && product.applications.length > 0 && (
                  <div className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-[#64748B] font-medium shrink-0">Applications</dt>
                    <dd className="font-semibold text-[#123B68] text-right">
                      {product.applications.join(', ')}
                    </dd>
                  </div>
                )}
                {specEntries.map(([key, val]) => (
                  <div key={key} className="py-2.5 flex items-baseline justify-between gap-4 text-sm">
                    <dt className="text-[#64748B] font-medium shrink-0">{key}</dt>
                    <dd className="font-semibold text-[#123B68] text-right">{val}</dd>
                  </div>
                ))}
              </dl>

              {product.source && (
                <div className="mt-4 pt-4 border-t border-[#EEF3F8]">
                  <a
                    href={product.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2785CE] hover:text-[#123B68] hover:underline"
                  >
                    <span>{product.sourceLabel || 'Brand Reference'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#DCE5EF]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#2785CE]">
                  MORE FROM {product.brandName}
                </span>
                <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#123B68]">
                  Related Products
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs sm:text-sm font-semibold text-[#2785CE] hover:text-[#123B68] cursor-pointer"
              >
                View all →
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {relatedProducts.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectProduct(rel.id)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5EF] bg-white text-left transition-all hover:-translate-y-0.5 hover:border-[#2785CE] hover:shadow-md cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-[#F7FBFF] border-b border-[#E5EDF5] p-3 sm:p-4 flex items-center justify-center">
                    <img
                      src={rel.image}
                      alt={rel.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex-1 flex flex-col">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2785CE]">
                      {rel.subcategoryName}
                    </span>
                    <span className="mt-1 text-xs sm:text-sm font-bold text-[#123B68] group-hover:text-[#2785CE] line-clamp-2">
                      {rel.name}
                    </span>
                    <span className="mt-auto pt-2 inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#64748B] group-hover:text-[#2785CE]">
                      View <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
