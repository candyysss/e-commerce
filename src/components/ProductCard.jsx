import React, { useContext, useState, useRef, useCallback } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Heart, ShoppingBag } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { toggleWishlist, isInWishlist, navigateTo, addToCart } = useContext(ShopContext);
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const imgWrapRef = useRef(null);

  // Direct DOM parallax — no React re-renders on mousemove
  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current || !imgWrapRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    imgWrapRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`;
  }, []);

  const handleMouseEnter = useCallback(() => {
    setHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    if (imgWrapRef.current) {
      imgWrapRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
  }, []);

  const favorited = isInWishlist(product.id);

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col bg-transparent text-luxury-white cursor-pointer select-none transition-luxury"
      onClick={() => navigateTo('product-detail', product.id)}
    >
      {/* Visual Container */}
      <div className="relative aspect-[3/4] w-full bg-luxury-darkGray overflow-hidden rounded-sm shadow-md transition-all duration-700 ease-out group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
        {/* Parallax Image Wrapper — transformed via ref, not state */}
        <div
          ref={imgWrapRef}
          className="w-full h-full will-change-transform"
          style={{
            transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)',
            transform: 'translate3d(0, 0, 0) scale(1)',
          }}
        >
          {/* Primary Image */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
              hovered ? 'opacity-30' : 'opacity-100'
            }`}
          />

          {/* Secondary Styling/Campaign Image Swap on Hover */}
          {product.hoverImage && (
            <img
              src={product.hoverImage}
              alt={`${product.name} styled`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                hovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </div>

        {/* Ambient Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Hover Action Overlay */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex items-center space-x-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-3 group-hover:translate-y-0 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.sizes[0], product.colors[0], 1);
            }}
            className="glass-panel text-luxury-white hover:bg-luxury-gold hover:text-luxury-black font-sans text-[10px] tracking-[0.2em] uppercase px-5 py-2.5 rounded-sm transition-luxury flex items-center space-x-1.5 border border-luxury-gold/20"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Shop</span>
          </button>
        </div>

        {/* Wishlist Heart Toggle */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-4 right-4 p-2.5 rounded-full glass-panel border border-white/5 text-luxury-white hover:text-luxury-gold transition-luxury z-10"
          aria-label="Add to Wishlist"
        >
          <Heart
            className={`w-3.5 h-3.5 transition-colors duration-300 ${
              favorited ? 'fill-luxury-gold text-luxury-gold' : ''
            }`}
          />
        </button>
      </div>

      {/* Product Metadata Info */}
      <div className="mt-5 flex flex-col items-center text-center space-y-1">
        <p className="font-sans text-[10px] text-luxury-beige/40 uppercase tracking-[0.2em] font-light">
          {product.category}
        </p>
        <h3 className="font-serif text-sm tracking-[0.1em] text-luxury-white group-hover:text-luxury-gold transition-luxury font-medium">
          {product.name}
        </h3>
        <p className="font-sans text-xs text-luxury-gold font-light tracking-wide mt-0.5">
          ${product.price}
        </p>
      </div>
    </div>
  );
};
