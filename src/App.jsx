import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStore from './components/OurStore';
import BrandCatalogSection from './components/BrandCatalogSection';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { scrollToSection } from './config/business';
import { getBrandById, getProductById } from './data/catalog';

function parseHashState() {
  if (typeof window === 'undefined') {
    return { brandId: null, productId: null };
  }
  const hash = window.location.hash || '';
  if (hash.startsWith('#product-')) {
    const id = hash.slice('#product-'.length);
    const prod = getProductById(id);
    if (prod) {
      return { brandId: prod.brandId, productId: prod.id };
    }
  }
  if (hash.startsWith('#brand-')) {
    const id = hash.slice('#brand-'.length);
    if (getBrandById(id)) {
      return { brandId: id, productId: null };
    }
  }
  return { brandId: null, productId: null };
}

export default function App() {
  const initial = useMemo(() => parseHashState(), []);
  const [activeBrandId, setActiveBrandId] = useState(initial.brandId);
  const [activeSubcategoryId, setActiveSubcategoryId] = useState('all');
  const [activeProductId, setActiveProductId] = useState(initial.productId);

  const activeProduct = useMemo(
    () => (activeProductId ? getProductById(activeProductId) : null),
    [activeProductId]
  );

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashState();
      setActiveProductId(parsed.productId);
      if (parsed.brandId) {
        setActiveBrandId(parsed.brandId);
      } else if (window.location.hash === '#brands' || window.location.hash === '') {
        setActiveBrandId(null);
        setActiveSubcategoryId('all');
      }
    };

    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  const handleSelectBrand = useCallback((brandId) => {
    setActiveBrandId(brandId);
    setActiveSubcategoryId('all');
    if (brandId) {
      const targetHash = `#brand-${brandId}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState({ brandId }, '', targetHash);
      }
      setTimeout(() => scrollToSection('#brands'), 30);
    } else {
      window.history.pushState(null, '', '#brands');
    }
  }, []);

  const handleOpenProduct = useCallback((productId) => {
    const prod = getProductById(productId);
    if (!prod) return;
    setActiveProductId(productId);
    setActiveBrandId(prod.brandId);
    const targetHash = `#product-${productId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ productId }, '', targetHash);
    }
  }, []);

  const handleCloseProduct = useCallback(() => {
    setActiveProductId(null);
    if (activeBrandId) {
      window.history.replaceState(null, '', `#brand-${activeBrandId}`);
    } else {
      window.history.replaceState(null, '', '#brands');
    }
  }, [activeBrandId]);

  const handleJumpToBrandFromModal = useCallback((brandId, subcategoryId = 'all') => {
    setActiveProductId(null);
    setActiveBrandId(brandId);
    setActiveSubcategoryId(subcategoryId);
    window.history.replaceState(null, '', `#brand-${brandId}`);
    setTimeout(() => scrollToSection('#brands'), 40);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#263746]">
        {/* 1. Navigation Bar (Enlarged SAIKUMAR logo) */}
        <Navbar onResetToAllBrands={() => setActiveBrandId(null)} />

        <main>
          {/* 2. Homepage Hero Section */}
          <Hero />

          {/* 3. Existing Store Image & Location Section */}
          <OurStore />

          {/* 4. Complete Brand -> Subcategory -> Product Catalogue */}
          <BrandCatalogSection
            activeBrandId={activeBrandId}
            activeSubcategoryId={activeSubcategoryId}
            onSelectBrand={handleSelectBrand}
            onSelectSubcategory={setActiveSubcategoryId}
            onOpenProduct={handleOpenProduct}
          />
        </main>

        {/* 5. Individual Product Details View */}
        <ProductDetailModal
          product={activeProduct}
          onClose={handleCloseProduct}
          onSelectProduct={handleOpenProduct}
          onJumpToBrand={handleJumpToBrandFromModal}
        />

        {/* 6. Footer & Contact Details */}
        <Footer onSelectBrand={handleSelectBrand} />
      </div>
    </MotionConfig>
  );
}
