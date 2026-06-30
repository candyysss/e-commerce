import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const {
    navigateTo,
    getCartCount,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    wishlistItems
  } = useContext(ShopContext);

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-45 transition-all duration-500 px-6 md:px-12 py-4 ${
          scrolled
            ? 'bg-luxury-black/75 backdrop-blur-md border-b border-white/5 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.3)]'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-luxury-white hover:text-luxury-gold transition-luxury cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Left: Brand Logotype */}
          <div
            onClick={() => navigateTo('home')}
            className="font-serif text-lg md:text-xl uppercase tracking-[0.25em] text-luxury-white cursor-pointer select-none"
          >
            Atelier Néo
          </div>

          {/* Center: Collection Category Links */}
          <div className="hidden md:flex items-center space-x-10">
            {['Collection', 'Outerwear', 'Tailoring', 'Knitwear', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  navigateTo('home');
                  setTimeout(() => {
                    const el = document.getElementById('best-sellers-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="font-sans text-[11px] uppercase tracking-[0.25em] text-luxury-beige hover:text-luxury-gold transition-luxury cursor-pointer font-light"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Right: Actions (Search, Wishlist, Cart) */}
          <div className="flex items-center space-x-5 md:space-x-8">
            {/* Search */}
            <button
              onClick={() => setSearchOpen(true)}
              className="text-luxury-white hover:text-luxury-gold transition-luxury cursor-pointer"
              aria-label="Search Collection"
            >
              <Search className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setWishlistOpen(true)}
              className="text-luxury-white hover:text-luxury-gold transition-luxury relative cursor-pointer"
              aria-label="View Wishlist"
            >
              <Heart className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-gold text-luxury-black font-sans text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center scale-90 border border-luxury-black">
                  {wishlistItems.length}
                </span>
              )}
            </button>

            {/* Shopping Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="text-luxury-white hover:text-luxury-gold transition-luxury relative cursor-pointer"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-4 h-4 md:w-[18px] md:h-[18px]" />
              {getCartCount() > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-luxury-white text-luxury-black font-sans text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center scale-90 border border-luxury-black">
                  {getCartCount()}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation Menu */}
      <div
        className={`fixed inset-0 z-50 bg-luxury-black/95 backdrop-blur-md transition-all duration-700 ease-in-out md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-16">
            <div className="font-serif text-lg uppercase tracking-[0.25em] text-luxury-white">
              Atelier Néo
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="text-luxury-white hover:text-luxury-gold transition-luxury cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex flex-col space-y-8 pl-4">
            {['Collection', 'Outerwear', 'Tailoring', 'Knitwear', 'Accessories'].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigateTo('home');
                  setTimeout(() => {
                    const el = document.getElementById('best-sellers-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }, 100);
                }}
                className="font-serif text-2xl uppercase tracking-[0.15em] text-luxury-white hover:text-luxury-gold text-left transition-luxury cursor-pointer"
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-auto border-t border-white/10 pt-8 pl-4">
            <p className="font-sans text-xs uppercase tracking-[0.2em] text-luxury-beige/50">
              Luxury Campaign 2026
            </p>
            <p className="font-sans text-[10px] uppercase tracking-[0.1em] text-luxury-beige/35 mt-2">
              Customer Support &bull; Atelier Locations
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
