import React, { useContext, useRef } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const NewArrivals = () => {
  const { products } = useContext(ShopContext);
  const sliderRef = useRef(null);

  const scrollSlider = (direction) => {
    if (!sliderRef.current) return;
    const cardWidth = 320; // width of card + margin
    const scrollAmount = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
    sliderRef.current.scrollBy({
      left: scrollAmount,
      behavior: 'smooth'
    });
  };

  return (
    <section
      id="new-arrivals-section"
      className="py-24 px-6 md:px-12 bg-luxury-black relative z-10 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between text-left gap-6">
          <div className="space-y-3">
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
              Curated Edit
            </span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight text-luxury-white">
              The New Arrivals
            </h2>
          </div>

          {/* Custom navigation arrows */}
          <div className="flex items-center space-x-4 self-start md:self-end">
            <button
              onClick={() => scrollSlider('left')}
              className="p-3 border border-white/10 hover:border-luxury-gold text-luxury-white hover:text-luxury-black hover:bg-luxury-gold transition-luxury rounded-full cursor-pointer focus:outline-none"
              aria-label="Scroll Left"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollSlider('right')}
              className="p-3 border border-white/10 hover:border-luxury-gold text-luxury-white hover:text-luxury-black hover:bg-luxury-gold transition-luxury rounded-full cursor-pointer focus:outline-none"
              aria-label="Scroll Right"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider List */}
        <div
          ref={sliderRef}
          className="flex space-x-6 overflow-x-auto scrollbar-none snap-x snap-mandatory pb-8 pt-4 -mx-6 px-6 md:mx-0 md:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="w-[280px] sm:w-[320px] shrink-0 snap-start"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
