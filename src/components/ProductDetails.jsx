import React, { useContext, useState, useRef, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ProductCard } from './ProductCard';
import { Heart, ShoppingBag, ChevronRight, Star, Plus, Minus, ArrowLeft } from 'lucide-react';

export const ProductDetails = () => {
  const {
    selectedProduct,
    products,
    addToCart,
    toggleWishlist,
    isInWishlist,
    navigateTo
  } = useContext(ShopContext);

  const [activeImage, setActiveImage] = useState(selectedProduct.image);
  const [selectedSize, setSelectedSize] = useState(selectedProduct.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(selectedProduct.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [activeAccordion, setActiveAccordion] = useState('description');

  const imageContainerRef = useRef(null);

  // Sync state when product changes
  useEffect(() => {
    setActiveImage(selectedProduct.image);
    setSelectedSize(selectedProduct.sizes[0]);
    setSelectedColor(selectedProduct.colors[0]);
    setQuantity(1);

    // Track recently viewed products
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((item) => item.id !== selectedProduct.id);
      return [selectedProduct, ...filtered].slice(0, 3); // Max 3 items
    });
  }, [selectedProduct]);

  const mainImageRef = useRef(null);

  // Mouse zoom interaction via direct DOM to prevent re-renders
  const handleMouseMove = (e) => {
    if (!imageContainerRef.current || !mainImageRef.current) return;
    const { left, top, width, height } = imageContainerRef.current.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    mainImageRef.current.style.transformOrigin = `${x}% ${y}%`;
    mainImageRef.current.style.transform = 'scale(2.2)';
  };

  const handleMouseEnter = () => {
    if (mainImageRef.current) {
      mainImageRef.current.style.transitionDuration = '0.1s';
    }
  };

  const handleMouseLeave = () => {
    if (mainImageRef.current) {
      mainImageRef.current.style.transitionDuration = '0.4s';
      mainImageRef.current.style.transform = 'scale(1)';
      mainImageRef.current.style.transformOrigin = 'center center';
    }
  };

  const isFavorited = isInWishlist(selectedProduct.id);

  // Filter out current product for related items
  const relatedProducts = products
    .filter((p) => p.id !== selectedProduct.id)
    .slice(0, 3);

  const accordions = [
    {
      id: 'description',
      title: 'Details & Fit',
      content: (
        <div className="space-y-3 font-sans text-xs text-luxury-beige/70 tracking-wide leading-relaxed">
          <p>{selectedProduct.description}</p>
          <p className="font-medium text-luxury-white mt-2">Composition:</p>
          <p>{selectedProduct.composition}</p>
          <ul className="list-disc pl-4 space-y-1 mt-2">
            {selectedProduct.details.map((detail, idx) => (
              <li key={idx}>{detail}</li>
            ))}
          </ul>
        </div>
      )
    },
    {
      id: 'shipping',
      title: 'Shipping & Complimentary Returns',
      content: (
        <p className="font-sans text-xs text-luxury-beige/70 tracking-wide leading-relaxed">
          We offer complimentary express shipping worldwide on all orders. Each piece is delivered in our signature textured canvas box, wrapped in protective linen paper. Returns are free and accepted within 30 days of delivery.
        </p>
      )
    },
    {
      id: 'care',
      title: 'Sustainable Care Guide',
      content: (
        <p className="font-sans text-xs text-luxury-beige/70 tracking-wide leading-relaxed">
          To preserve the structure and natural quality of this garment, we recommend dry cleaning only. Store on wide wooden hangers and avoid exposure to direct sunlight for extended periods. Direct garment steaming is recommended over flat ironing.
        </p>
      )
    }
  ];

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 bg-luxury-black text-luxury-white relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col space-y-20">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center space-x-2 text-left self-start">
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center space-x-1.5 font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-beige/50 hover:text-luxury-white transition-luxury cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Campaign</span>
          </button>
          <ChevronRight className="w-3 h-3 text-luxury-beige/20" />
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-beige/50">
            {selectedProduct.category}
          </span>
          <ChevronRight className="w-3 h-3 text-luxury-beige/20" />
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-gold">
            {selectedProduct.name}
          </span>
        </div>

        {/* Main Grid: Gallery & Configurations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Gallery */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            
            {/* Thumbnails Sidebar */}
            <div className="md:col-span-2 order-2 md:order-1 flex md:flex-col space-x-4 md:space-x-0 md:space-y-4 overflow-x-auto md:overflow-x-visible pb-3 md:pb-0 scrollbar-none">
              <button
                onClick={() => setActiveImage(selectedProduct.image)}
                className={`w-16 h-20 bg-luxury-darkGray overflow-hidden relative shrink-0 rounded-sm border cursor-pointer ${
                  activeImage === selectedProduct.image ? 'border-luxury-gold' : 'border-white/5 hover:border-white/20'
                }`}
              >
                <img src={selectedProduct.image} className="w-full h-full object-cover" alt="Primary view" />
              </button>
              {selectedProduct.hoverImage && (
                <button
                  onClick={() => setActiveImage(selectedProduct.hoverImage)}
                  className={`w-16 h-20 bg-luxury-darkGray overflow-hidden relative shrink-0 rounded-sm border cursor-pointer ${
                    activeImage === selectedProduct.hoverImage ? 'border-luxury-gold' : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  <img src={selectedProduct.hoverImage} className="w-full h-full object-cover" alt="Styled view" />
                </button>
              )}
            </div>

            {/* Main Interactive Zoom Photo Frame */}
            <div
              ref={imageContainerRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="group md:col-span-10 order-1 md:order-2 aspect-[3/4] bg-luxury-darkGray relative overflow-hidden rounded-sm border border-white/5 shadow-2xl cursor-zoom-in"
            >
              <img
                ref={mainImageRef}
                src={activeImage}
                alt={selectedProduct.name}
                className="w-full h-full object-cover will-change-transform transition-transform ease-out"
                style={{
                  transformOrigin: 'center center',
                  transform: 'scale(1)',
                  transitionDuration: '0.4s'
                }}
              />
              
              {/* Glow overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/10 via-transparent to-white/5 pointer-events-none" />

              {/* Instructions */}
              <div className="absolute bottom-4 right-4 glass-panel border border-white/5 text-[9px] uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm pointer-events-none text-luxury-beige transition-opacity duration-300 group-hover:opacity-0">
                Hover to Zoom Fabric
              </div>
            </div>

          </div>

          {/* Right Column: Settings & Details */}
          <div className="lg:col-span-5 flex flex-col text-left space-y-8 lg:sticky lg:top-28">
            {/* Brand and Title */}
            <div className="space-y-2">
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gold font-light">
                Atelier Néo
              </span>
              <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-tight text-luxury-white">
                {selectedProduct.name}
              </h1>
              <div className="flex items-center space-x-3 pt-2">
                <span className="font-sans text-xl text-luxury-gold">${selectedProduct.price}</span>
                <span className="text-luxury-beige/20">|</span>
                <div className="flex items-center text-luxury-gold space-x-1">
                  <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                  <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                  <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                  <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                  <Star className="w-3 h-3 fill-luxury-gold text-luxury-gold" />
                  <span className="font-sans text-[10px] text-luxury-beige/40 ml-1 uppercase tracking-wider">(14 Reviews)</span>
                </div>
              </div>
            </div>

            {/* Colors selection */}
            <div className="space-y-3">
              <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-white">
                Select Color: <span className="text-luxury-beige/50 font-normal">{selectedColor.name}</span>
              </h3>
              <div className="flex items-center space-x-3">
                {selectedProduct.colors.map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => setSelectedColor(color)}
                    className={`w-6 h-6 rounded-full border flex items-center justify-center transition-luxury cursor-pointer ${
                      selectedColor.hex === color.hex ? 'border-luxury-gold scale-110' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/20"
                      style={{ backgroundColor: color.hex }}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes selection */}
            <div className="space-y-3">
              <div className="flex justify-between items-center max-w-sm">
                <h3 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-white">
                  Select Size
                </h3>
                <button className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-gold hover:text-luxury-white transition-luxury cursor-pointer">
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`font-sans text-[10px] uppercase tracking-[0.15em] border px-4 py-3 rounded-sm min-w-12 transition-luxury cursor-pointer font-light ${
                      selectedSize === size
                        ? 'border-luxury-gold text-luxury-gold bg-luxury-gold/5'
                        : 'border-white/10 text-luxury-beige/70 hover:border-white/30 hover:text-luxury-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add Panel & Quantity Modifier */}
            <div className="flex items-stretch space-x-4 max-w-sm">
              {/* Quantity */}
              <div className="flex items-center border border-white/10 rounded-sm">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3 text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="px-3 font-sans text-xs text-luxury-white select-none">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-3 text-luxury-beige hover:text-luxury-white transition-luxury cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>

              {/* Add to Cart button */}
              <button
                onClick={() => addToCart(selectedProduct, selectedSize, selectedColor, quantity)}
                className="flex-1 bg-luxury-white hover:bg-luxury-gold text-luxury-black font-sans text-[11px] uppercase tracking-[0.25em] py-4 rounded-sm flex items-center justify-center space-x-2 transition-luxury cursor-pointer font-medium"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              {/* Wishlist Toggle Button */}
              <button
                onClick={() => toggleWishlist(selectedProduct)}
                className="p-4 border border-white/10 hover:border-luxury-gold hover:bg-luxury-gold/5 transition-luxury rounded-sm text-luxury-white hover:text-luxury-gold cursor-pointer"
                aria-label="Add to Wishlist"
              >
                <Heart className={`w-4 h-4 ${isFavorited ? 'fill-luxury-gold text-luxury-gold' : ''}`} />
              </button>
            </div>

            {/* Accordion Detail list */}
            <div className="border-t border-white/10 pt-4 space-y-4 max-w-lg">
              {accordions.map((acc) => (
                <div key={acc.id} className="border-b border-white/5 pb-4">
                  <button
                    onClick={() => setActiveAccordion(activeAccordion === acc.id ? null : acc.id)}
                    className="w-full flex items-center justify-between text-left cursor-pointer focus:outline-none py-2"
                  >
                    <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-white">
                      {acc.title}
                    </span>
                    <span className="text-luxury-gold transition-transform duration-300">
                      {activeAccordion === acc.id ? (
                        <Minus className="w-3 h-3" />
                      ) : (
                        <Plus className="w-3 h-3" />
                      )}
                    </span>
                  </button>
                  
                  {activeAccordion === acc.id && (
                    <div className="mt-3 animate-fade-in">
                      {acc.content}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>

        {/* Recently Viewed Panel */}
        {recentlyViewed.length > 1 && (
          <div className="border-t border-white/10 pt-16 flex flex-col space-y-8">
            <div className="text-left">
              <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-luxury-gold">
                History
              </span>
              <h2 className="font-serif text-2xl uppercase tracking-[0.05em] text-luxury-white mt-1">
                Recently Viewed
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentlyViewed
                .filter((p) => p.id !== selectedProduct.id)
                .map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
            </div>
          </div>
        )}

        {/* Related Products Panel */}
        <div className="border-t border-white/10 pt-16 flex flex-col space-y-8">
          <div className="text-left">
            <span className="font-sans text-[9px] tracking-[0.3em] uppercase text-luxury-gold">
              Complete the Edit
            </span>
            <h2 className="font-serif text-2xl uppercase tracking-[0.05em] text-luxury-white mt-1">
              Related Pieces
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
