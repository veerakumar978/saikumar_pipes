import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function BrandCard({ brand, onSelect }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const showLogo = Boolean(brand.logo && !logoFailed);

  return (
    <button
      type="button"
      onClick={() => onSelect(brand.id)}
      className="group flex flex-col justify-between rounded-2xl border border-[#DCE5EF] bg-white p-4 sm:p-5 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#2785CE] hover:shadow-[0_18px_36px_-16px_rgba(18,59,104,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] cursor-pointer"
    >
      <div>
        {/* Brand Logo / Emblem Stage */}
        <div
          className={`flex h-16 sm:h-20 w-full items-center justify-center rounded-xl border px-3 py-2 ${
            brand.darkLogoStage
              ? 'border-[#154237] bg-[#0C2620]'
              : 'border-[#E5EDF5] bg-[#F8FBFF]'
          }`}
        >
          {showLogo ? (
            <img
              src={brand.logo}
              alt={`${brand.name} logo`}
              loading="lazy"
              decoding="async"
              onError={() => setLogoFailed(true)}
              className="max-h-11 sm:max-h-14 max-w-[136px] w-auto object-contain rounded-md select-none transition-transform duration-200 group-hover:scale-105"
            />
          ) : (
            <span
              className={
                brand.plainNameOnly
                  ? 'text-base sm:text-lg font-normal text-black text-center leading-tight'
                  : 'font-display text-base sm:text-lg font-extrabold tracking-wide text-[#123B68] text-center leading-tight'
              }
            >
              {brand.name}
            </span>
          )}
        </div>

        {/* Brand Name & Tagline */}
        <h3 className="mt-3.5 text-base sm:text-lg font-extrabold text-[#123B68] group-hover:text-[#2785CE] transition-colors">
          {brand.name}
        </h3>
        <p className="mt-1 text-xs sm:text-[13px] leading-snug text-[#64748B] line-clamp-2">
          {brand.categoryTag}
        </p>
      </div>

      {/* Subcategory & Product Count Footer */}
      <div className="mt-4 pt-3 border-t border-[#EEF3F8] flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#123B68]">
          {brand.subcategories.length}{' '}
          {brand.subcategories.length === 1 ? 'Subcategory' : 'Subcategories'} ·{' '}
          {brand.productCount} Items
        </span>
        <ArrowRight
          className="h-4 w-4 shrink-0 text-[#2785CE] transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
