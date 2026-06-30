import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import blazerImg from '../assets/images/product_blazer.png';
import sweaterImg from '../assets/images/product_sweater.png';
import bagImg from '../assets/images/product_bag.png';
import trenchImg from '../assets/images/product_trench.png';
import { TearImage } from '../components/TearImage';

const CATEGORIES = [
  {
    id: 'outerwear',
    name: 'Outerwear',
    subtitle: 'Structured Silhouette Protection',
    image: trenchImg,
    size: 'lg:col-span-8'
  },
  {
    id: 'tailoring',
    name: 'Tailoring',
    subtitle: 'Sharp Architectural Precision',
    image: blazerImg,
    size: 'lg:col-span-4'
  },
  {
    id: 'knitwear',
    name: 'Knitwear',
    subtitle: 'Fine Cashmere Layering',
    image: sweaterImg,
    size: 'lg:col-span-4'
  },
  {
    id: 'accessories',
    name: 'Accessories',
    subtitle: 'Premium Leather Hardware',
    image: bagImg,
    size: 'lg:col-span-8'
  }
];

export const Categories = () => {
  const { navigateTo } = useContext(ShopContext);

  return (
    <section className="py-24 px-6 md:px-12 bg-luxury-black relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        
        {/* Section Header */}
        <div className="text-left flex flex-col space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
            Lookbook Edits
          </span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight text-luxury-white">
            Shop by Category
          </h2>
        </div>

        {/* Asymmetrical Staggered Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              onClick={() => {
                navigateTo('home');
                setTimeout(() => {
                  const el = document.getElementById('best-sellers-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className={`group relative aspect-[16/10] md:aspect-[21/9] lg:aspect-auto lg:h-[380px] bg-luxury-darkGray overflow-hidden rounded-sm cursor-pointer border border-white/5 shadow-lg ${cat.size}`}
            >
              {/* Image with tearing cover */}
              <TearImage
                src={cat.image}
                alt={cat.name}
                className="absolute inset-0 w-full h-full"
              />

              {/* Shading gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/90 via-luxury-black/30 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-700 pointer-events-none" />

              {/* Text metadata */}
              <div className="absolute bottom-8 left-8 right-8 flex flex-col items-start text-left space-y-1.5 pointer-events-none">
                <span className="font-sans text-[9px] uppercase tracking-[0.3em] text-luxury-gold">
                  Explore Capsule
                </span>
                <h3 className="font-serif text-2xl uppercase tracking-[0.05em] text-luxury-white">
                  {cat.name}
                </h3>
                <p className="font-sans text-[10px] uppercase tracking-[0.1em] text-luxury-beige/50 font-light group-hover:text-luxury-gold transition-luxury">
                  {cat.subtitle}
                </p>
              </div>

              {/* Gold rim accent on hover */}
              <div className="absolute inset-4 border border-luxury-gold/0 group-hover:border-luxury-gold/15 transition-all duration-700 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
