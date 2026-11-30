import { useCallback, useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import OurStore from './components/OurStore';
import ProductCatalogue from './components/ProductCatalogue';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { PRODUCTS } from './data/catalog';

function getProductIdFromHash() {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  if (!hash.startsWith('#product-')) return null;
  const id = hash.slice('#product-'.length);
  return PRODUCTS.some((p) => p.id === id) ? id : null;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeProductId, setActiveProductId] = useState(() => getProductIdFromHash());

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === activeProductId) || null,
    [activeProductId]
  );

  useEffect(() => {
    const handleHashOrPop = () => {
      setActiveProductId(getProductIdFromHash());
    };
    window.addEventListener('popstate', handleHashOrPop);
    window.addEventListener('hashchange', handleHashOrPop);
    return () => {
      window.removeEventListener('popstate', handleHashOrPop);
      window.removeEventListener('hashchange', handleHashOrPop);
    };
  }, []);

  const handleOpenProduct = useCallback((productId) => {
    setActiveProductId(productId);
    const targetHash = `#product-${productId}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState({ productId }, '', targetHash);
    }
  }, []);

  const handleCloseProduct = useCallback(() => {
    setActiveProductId(null);
    if (window.location.hash.startsWith('#product-')) {
      window.history.replaceState(null, '', '#products');
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#263746]">
        {/* 1. Navigation Bar */}
        <Navbar />

        <main>
          {/* 2. Homepage Hero Section */}
          <Hero />

          {/* 3. Existing Store Image & Location Section */}
          <OurStore />

          {/* 4. Complete Product Catalogue (Directly Below Store) */}
          <ProductCatalogue
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenProduct={handleOpenProduct}
          />
        </main>

        {/* 5. Individual Product Details View */}
        <ProductDetailModal
          product={activeProduct}
          onClose={handleCloseProduct}
          onSelectProduct={handleOpenProduct}
        />

        {/* 6. Footer & Contact Details */}
        <Footer onSelectCategory={setSelectedCategory} />
      </div>
    </MotionConfig>
  );
}
