import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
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
import {
  CATEGORY_LABELS,
  getRelatedProducts,
  getStructuredProductDetails,
} from '../data/catalog';

function DetailImage({ src, alt, brand }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0F7FF] to-[#E5EDF5] p-8">
        <span className="font-display text-3xl font-extrabold tracking-wide text-[#123B68]/40 uppercase">
          {brand}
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

export default function ProductDetailModal({ product, onClose, onSelectProduct }) {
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

  const categoryLabel = CATEGORY_LABELS[product.category] || product.category;
  const structuredDetails = getStructuredProductDetails(product);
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
    `• Brand: ${product.brand}`,
    `• Category: ${categoryLabel}`,
    shareUrl ? `• Link: ${shareUrl}` : '',
    '',
    'Please share details.',
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div
      ref={scrollContainerRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-detail-title"
      className="fixed inset-0 z-50 overflow-y-auto bg-[#F8FBFF]"
    >
      {/* Top Sticky Detail Bar */}
      <div className="sticky top-0 z-20 border-b border-[#E5EDF5] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <button
            ref={backButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DCE5EF] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] hover:text-[#2785CE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE]"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Back to Products</span>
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

      {/* Main Product Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#64748B]"
        >
          <button
            type="button"
            onClick={onClose}
            className="font-medium hover:text-[#2785CE] transition-colors cursor-pointer"
          >
            Products
          </button>
          <span aria-hidden="true">/</span>
          <span>{categoryLabel}</span>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#123B68]">{product.name}</span>
        </nav>

        {/* Product Hero Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
          {/* Left: Large Original Product Image */}
          <div className="lg:col-span-6 relative rounded-2xl sm:rounded-3xl border border-[#DCE5EF] bg-white p-6 sm:p-10 shadow-[0_18px_44px_-24px_rgba(18,59,104,0.16)] flex items-center justify-center min-h-[280px] sm:min-h-[400px]">
            {product.badge && (
              <span className="absolute top-4 left-4 rounded-full border border-[#C6E2FC] bg-[#F0F7FF] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#123B68]">
                {product.badge}
              </span>
            )}
            <DetailImage
              src={product.image}
              alt={`${product.brand} ${product.name}`}
              brand={product.brand}
            />
          </div>

          {/* Right: Information & Actions */}
          <div className="lg:col-span-6">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2785CE]">
              <span>{product.brand}</span>
              <span className="h-1 w-1 rounded-full bg-[#CBDCEB]" aria-hidden="true" />
              <span className="text-[#64748B]">{categoryLabel}</span>
              {product.subcategory && (
                <>
                  <span className="h-1 w-1 rounded-full bg-[#CBDCEB]" aria-hidden="true" />
                  <span className="text-[#64748B]">{product.subcategory}</span>
                </>
              )}
            </div>

            <h1
              id="product-detail-title"
              className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.02em] leading-[1.15] text-[#123B68]"
            >
              {product.name}
            </h1>

            <p className="mt-4 text-[0.975rem] sm:text-base leading-[1.75] text-[#263746]/85">
              {product.description}
            </p>

            {/* Primary Enquiry Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href={toWhatsAppHref(whatsappNumber, enquiryMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(5,150,105,0.45)] hover:bg-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <a
                href={toTelHref(primaryPhone)}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#CBDCEB] bg-white px-6 py-3 text-sm font-semibold text-[#123B68] hover:border-[#2785CE] hover:bg-[#F0F7FF] hover:text-[#2785CE] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#2785CE]" aria-hidden="true" />
                <span>Call {formatIndianPhone(primaryPhone)}</span>
              </a>
            </div>

            {/* Specifications Table (Only Extracted Data) */}
            <div className="mt-7 rounded-2xl border border-[#DCE5EF] bg-white p-5 sm:p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-[#123B68]">
                Product Specifications
              </h2>

              <dl className="mt-4 divide-y divide-[#EEF3F8]">
                {structuredDetails.map((row) => (
                  <div
                    key={row.label}
                    className="py-2.5 flex items-baseline justify-between gap-4 text-sm"
                  >
                    <dt className="text-[#64748B] font-medium shrink-0">
                      {row.label}
                    </dt>
                    <dd className="font-semibold text-[#123B68] text-right">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {product.specs && product.specs.length > 0 && (
                <div className="mt-4 pt-4 border-t border-[#EEF3F8]">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                    Available Highlights &amp; Variants
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-flex items-center rounded-lg bg-[#F0F7FF] border border-[#DCEEFF] px-3 py-1.5 text-xs font-semibold text-[#123B68]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              )}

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

        {/* Related Products from Same Category */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 sm:mt-16 pt-8 border-t border-[#DCE5EF]">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#2785CE]">
                  MORE IN {categoryLabel}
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
                      alt={`${rel.brand} ${rel.name}`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3 sm:p-4 flex-1 flex flex-col">
                    <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#2785CE]">
                      {rel.brand}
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
