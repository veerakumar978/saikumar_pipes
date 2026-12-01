import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

function ProductImage({ src, alt, brandName, darkStage }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F0F7FF] to-[#E5EDF5] p-4 text-center">
        <span className="font-display text-base sm:text-lg font-extrabold tracking-wide text-[#123B68]/45 uppercase">
          {brandName}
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
      className={`h-full w-full transition-transform duration-300 ease-out group-hover:scale-105 ${
        darkStage ? 'object-cover' : 'object-contain'
      }`}
    />
  );
}

export default function ProductCard({ product, onOpenProduct }) {
  const darkStage = product.brandId === 'ultravolt';

  return (
    <article
      id={`product-${product.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE5EF] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#B6D5F2] hover:shadow-[0_18px_38px_-16px_rgba(18,59,104,0.18)]"
    >
      {/* Image Stage */}
      <button
        type="button"
        onClick={() => onOpenProduct(product.id)}
        aria-label={`View details for ${product.name}`}
        className={`relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5EDF5] flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#2785CE] ${
          darkStage ? 'bg-[#051811] p-0' : 'bg-[#F7FBFF] p-3 sm:p-5'
        }`}
      >
        <ProductImage
          src={product.image}
          alt={product.name}
          brandName={product.brandName}
          darkStage={darkStage}
        />
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col p-3 sm:p-4 lg:p-5">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] sm:text-xs">
          <span className="font-bold uppercase tracking-wider text-[#2785CE]">
            {product.brandName}
          </span>
          <span className="font-medium text-[#64748B] truncate max-w-[125px] sm:max-w-none">
            {product.subcategoryName}
          </span>
        </div>

        <h3 className="mt-1.5 text-[0.875rem] sm:text-[1rem] font-bold leading-snug text-[#123B68]">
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
  );
}
