import { ArrowUp, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import {
  businessInfo,
  formatIndianPhone,
  toTelHref,
  toWhatsAppHref,
} from '../config/business';
import { CATEGORIES } from '../data/catalog';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Store', href: '#store' },
  { label: 'Product Catalogue', href: '#products' },
  { label: 'Contact Details', href: '#contact' },
];

export default function Footer({ onSelectCategory }) {
  const currentYear = new Date().getFullYear();
  const whatsappNumbers = businessInfo.whatsappEnabledNumbers ?? [];
  const categoryLinks = CATEGORIES.filter((c) => c.id !== 'all');

  const handleSmoothScroll = (event, href) => {
    event.preventDefault();
    if (href === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCategoryClick = (event, categoryId) => {
    event.preventDefault();
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
    const target = document.querySelector('#products');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-[#123B68] text-white border-t border-[#1D4E83]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-8 sm:pt-16 sm:pb-10">
        {/* Main 4-Column Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8">
          {/* Column 1: Business Identity */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => handleSmoothScroll(e, '#home')}
              aria-label="SAAIKUMAR Valves & Cocks — Back to top"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7CC4FA]"
            >
              <img
                src="/logo.png"
                alt="SAAIKUMAR Valves & Cocks"
                width={1498}
                height={436}
                loading="lazy"
                decoding="async"
                className="h-9 sm:h-10 w-auto max-w-[180px] object-contain select-none"
              />
            </a>

            <h2 className="mt-5 text-base font-bold tracking-[-0.01em] text-white">
              {businessInfo.name}
            </h2>

            <p className="mt-2.5 max-w-sm text-sm leading-[1.7] text-[#C5D8EB]">
              Wholesale plumbing and electrical store supplying pipes &amp;
              fittings, bathware, pumps and modular electricals in
              Rajamahendravaram.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8EC5F3]">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-1.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                    className="inline-flex min-h-[36px] items-center text-sm text-[#D7E6F5] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CC4FA] rounded"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8EC5F3]">
              Categories
            </h2>
            <ul className="mt-4 space-y-1.5">
              {categoryLinks.map((category) => (
                <li key={category.id}>
                  <a
                    href="#products"
                    onClick={(e) => handleCategoryClick(e, category.id)}
                    className="inline-flex min-h-[36px] items-center text-sm text-[#D7E6F5] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CC4FA] rounded"
                  >
                    {category.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Store Location */}
          <div className="sm:col-span-2 lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8EC5F3]">
              Contact &amp; Store Address
            </h2>

            <div className="mt-4 space-y-3">
              {/* Phone Numbers */}
              <div className="flex flex-wrap gap-2.5">
                {businessInfo.phoneNumbers.map((num) => (
                  <a
                    key={num}
                    href={toTelHref(num)}
                    className="group inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-sm font-medium text-[#E8F2FC] hover:bg-[#2785CE] hover:border-[#2785CE] hover:text-white transition-colors"
                  >
                    <Phone className="h-4 w-4 text-[#8EC5F3] group-hover:text-white shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{formatIndianPhone(num)}</span>
                  </a>
                ))}
              </div>

              {/* WhatsApp Numbers */}
              {whatsappNumbers.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {whatsappNumbers.map((num) => (
                    <a
                      key={num}
                      href={toWhatsAppHref(
                        num,
                        `Hello ${businessInfo.name}, I have a wholesale product enquiry.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/15 px-3.5 py-2 text-sm font-medium text-[#E8F2FC] hover:bg-emerald-600 hover:border-emerald-600 hover:text-white transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-300 group-hover:text-white shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">
                        WhatsApp: {formatIndianPhone(num)}
                      </span>
                    </a>
                  ))}
                </div>
              )}

              {/* Address */}
              {businessInfo.address && (
                <div className="flex items-start gap-2.5 pt-1 text-sm text-[#C5D8EB]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8EC5F3]" aria-hidden="true" />
                  <span className="leading-relaxed">{businessInfo.address}</span>
                </div>
              )}

              {/* Google Maps Buttons */}
              {businessInfo.googleMapsUrl && (
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <a
                    href={businessInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <MapPin className="h-3.5 w-3.5 text-[#8EC5F3]" aria-hidden="true" />
                    <span>View Location</span>
                    <ExternalLink className="h-3 w-3 text-white/70" aria-hidden="true" />
                  </a>
                  <a
                    href={businessInfo.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#2785CE] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3194DF] transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                    <ExternalLink className="h-3 w-3 text-white/80" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#B7CEE5] leading-relaxed">
            &copy; {currentYear} {businessInfo.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] self-start sm:self-auto items-center gap-1.5 rounded-lg border border-white/18 bg-white/8 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/16 hover:border-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CC4FA] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
