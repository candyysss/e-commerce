import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from './context/ShopContext';
import Lenis from 'lenis';

// Navigation & Layout Components
import { Navbar } from './components/Navbar';
import { Cursor } from './components/Cursor';
import { Preloader } from './components/Preloader';
import { CanvasTear } from './components/CanvasTear';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';

// Pages & Flow
import { ProductDetails } from './components/ProductDetails';
import { CheckoutFlow } from './components/CheckoutFlow';

// Homepage Sections
import { HeroReveal } from './sections/HeroReveal';
import { NewArrivals } from './sections/NewArrivals';
import { BestSellers } from './sections/BestSellers';
import { Categories } from './sections/Categories';
import { FeaturedCampaign } from './sections/FeaturedCampaign';
import { Trending } from './sections/Trending';
import { Reviews } from './sections/Reviews';
import { Newsletter } from './sections/Newsletter';
import { Footer } from './sections/Footer';

// Icons
import { Search, X, ShoppingBag } from 'lucide-react';

function App() {
  const {
    activePage,
    searchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
    products,
    navigateTo
  } = useContext(ShopContext);

  const [loading, setLoading] = useState(true);

  // Initialize Lenis Smooth Scroll on Mount
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });

    let animationFrameId;
    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  // Filter products for Search Overlay
  const searchResults = searchQuery
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      {/* Cinematic Custom Cursor */}
      <Cursor />

      {/* Cinematic Branding Preloader */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {!loading && (
        <div className="min-h-screen bg-luxury-black text-luxury-white overflow-x-hidden flex flex-col font-sans select-none antialiased">
          
          {/* Floating Luxury Navbar */}
          <Navbar />

          {/* Drawers panels */}
          <CartDrawer />
          <WishlistDrawer />

          {/* Pages Routing */}
          <main className="flex-1">
            {activePage === 'home' && (
              <>
                {/* Full-Screen 3D Verlet Cloth Tearing Canvas */}
                <CanvasTear />

                {/* Hero section underneath Verlet Canvas */}
                <HeroReveal />
                <NewArrivals />
                <BestSellers />
                <Categories />
                <FeaturedCampaign />
                <Trending />
                <Reviews />
                <Newsletter />
                <Footer />
              </>
            )}

            {activePage === 'product-detail' && (
              <>
                <ProductDetails />
                <Footer />
              </>
            )}

            {activePage === 'checkout' && (
              <>
                <CheckoutFlow />
                <Footer />
              </>
            )}
          </main>

          {/* Search Glass Overlay */}
          <AnimatePresence>
            {searchOpen && (
              <div
                className="fixed inset-0 z-50 bg-luxury-black/90 backdrop-blur-md flex flex-col items-center justify-start pt-32 px-6"
                style={{ animation: 'fadeIn 0.4s ease forwards' }}
              >
                <div className="max-w-2xl w-full flex flex-col space-y-8 text-left">
                  {/* Search Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center space-x-3 text-luxury-gold">
                      <Search className="w-5 h-5" />
                      <span className="font-sans text-xs uppercase tracking-[0.25em]">Search The Atelier</span>
                    </div>
                    <button
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Input field */}
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="WHAT ARE YOU LOOKING FOR?"
                    className="bg-transparent border-none outline-none font-sans text-xl tracking-[0.1em] text-luxury-white placeholder-luxury-beige/25 w-full uppercase focus:ring-0"
                    autoFocus
                  />

                  {/* Results Panel */}
                  <div className="space-y-4 pt-4 overflow-y-auto max-h-[380px]">
                    {searchQuery && searchResults.length === 0 && (
                      <p className="font-sans text-xs text-luxury-beige/50 italic tracking-[0.1em]">
                        No pieces matches your query.
                      </p>
                    )}

                    {searchResults.map((product) => (
                      <div
                        key={product.id}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchQuery('');
                          navigateTo('product-detail', product.id);
                        }}
                        className="flex items-center space-x-4 border-b border-white/5 pb-4 cursor-pointer group"
                      >
                        <div className="w-12 h-16 bg-luxury-darkGray overflow-hidden rounded-sm shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-luxury duration-500"
                          />
                        </div>
                        <div className="flex-1">
                          <span className="font-sans text-[10px] text-luxury-gold uppercase tracking-[0.2em] block font-light">
                            {product.category}
                          </span>
                          <span className="font-serif text-sm uppercase text-luxury-white group-hover:text-luxury-gold transition-luxury">
                            {product.name}
                          </span>
                        </div>
                        <span className="font-sans text-xs text-luxury-beige/70">${product.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}

// Simple absolute-minimalist React 19 fallback AnimatePresence helper
const AnimatePresence = ({ children }) => {
  return <>{children}</>;
};

export default App;
