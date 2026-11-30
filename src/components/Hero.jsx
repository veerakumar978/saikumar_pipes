import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { scrollToSection } from '../config/business';
import { BRANDS, PRODUCTS } from '../data/catalog';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  const totalSubcategories = BRANDS.reduce(
    (sum, b) => sum + b.subcategories.length,
    0
  );

  const handleSmoothScroll = (event, href) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-white border-b border-[#E5EDF5]"
    >
      {/* Full-width commercial product background */}
      <img
        src="/images/hero-plumbing-products.png"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center sm:object-[right_25%_center]"
      />

      {/* High-contrast translucent gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-white/98 via-white/94 to-white/80 sm:from-white/97 sm:via-white/90 sm:to-white/62 lg:from-white/98 lg:via-white/92 lg:to-white/52 backdrop-blur-[1px]"
      />

      {/* Subtle ice-blue ambient tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F0F7FF]/35 mix-blend-multiply"
      />

      {/* Hero Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl lg:max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={fadeUpVariants}>
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/95 border border-[#C6E2FC] px-3.5 py-1.5 text-[0.6875rem] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.12em] text-[#123B68] uppercase shadow-[0_2px_8px_rgba(18,59,104,0.06)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2785CE] shrink-0" aria-hidden="true" />
              <span>PLUMBING &amp; ELECTRICAL WHOLESALE STORE</span>
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            id="hero-heading"
            variants={fadeUpVariants}
            className="mt-4 sm:mt-5 text-[1.95rem] min-[375px]:text-[2.25rem] sm:text-[2.85rem] md:text-[3.2rem] lg:text-[3.55rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#123B68]"
          >
            Reliable Plumbing &amp; Electrical{' '}
            <span className="text-[#2785CE]">Wholesale Supplies.</span>
          </motion.h1>

          {/* Supporting Subtitle */}
          <motion.p
            variants={fadeUpVariants}
            className="mt-4 sm:mt-5 text-[0.975rem] sm:text-[1.1rem] leading-[1.7] text-[#263746]/85 max-w-[600px]"
          >
            Browse our complete brand-wise wholesale catalogue across pipes,
            copper &amp; brass valves, bath fittings, sanitaryware, adhesives,
            and electrical essentials—all under one roof in Rajamahendravaram.
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-7 sm:mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5"
          >
            <motion.a
              href="#brands"
              onClick={(e) => handleSmoothScroll(e, '#brands')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16 }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#2785CE] px-7 py-3.5 text-[0.95rem] font-semibold text-white shadow-[0_10px_24px_-6px_rgba(39,133,206,0.5)] hover:bg-[#1E6EAD] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] transition-colors duration-150"
            >
              <span>Explore All Brands</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </motion.a>

            <motion.a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, '#contact')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16 }}
              className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#CBDCEB] bg-white/95 px-7 py-3.5 text-[0.95rem] font-semibold text-[#123B68] shadow-[0_2px_8px_rgba(18,59,104,0.06)] hover:border-[#2785CE] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2785CE] transition-colors duration-150"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#2785CE]" aria-hidden="true" />
              <span>Contact Us</span>
            </motion.a>
          </motion.div>

          {/* Compact Wholesale Summary Strip */}
          <motion.div
            variants={fadeUpVariants}
            className="mt-7 sm:mt-8 pt-5 border-t border-[#123B68]/12 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-[#123B68]/85"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
              {BRANDS.length} Authorised Brands
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
              {totalSubcategories} Product Subcategories
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#2785CE]" aria-hidden="true" />
              {PRODUCTS.length}+ Wholesale Products
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
