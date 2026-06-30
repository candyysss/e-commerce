import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import trenchImg from '../assets/images/product_trench.png';
import heroImg from '../assets/images/campaign_hero.png';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const LOOKS = [
  {
    id: 1,
    title: 'The Architectural Drape',
    subtitle: 'Capsule Look 01',
    description: 'A study in volume and fluid tailoring. Featuring the Tailored Oversized Trench draped over an all-black foundation, paired with structured leather boots. Ideal for dramatic transitions between seasons.',
    image: trenchImg,
    items: ['Tailored Oversized Trench', 'Leather Knee Boots']
  },
  {
    id: 2,
    title: 'The Monochromatic Fit',
    subtitle: 'Capsule Look 02',
    description: 'Sleek geometric lines. The Structured Wool Blazer worn with tailored high-waisted wool trousers and holding the Sleek Leather Handbag. Balanced proportions optimized for modern luxury.',
    image: heroImg,
    items: ['Structured Wool Blazer', 'Sleek Leather Handbag', 'Wool Trousers']
  }
];

export const Trending = () => {
  const { navigateTo } = useContext(ShopContext);
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % LOOKS.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + LOOKS.length) % LOOKS.length);
  };

  const activeLook = LOOKS[index];

  return (
    <section className="py-24 px-6 md:px-12 bg-luxury-black relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between text-left gap-6">
          <div className="space-y-3">
            <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
              Lookbook Campaign
            </span>
            <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight text-luxury-white">
              Trending Lookbook
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-3 self-start md:self-end">
            <button
              onClick={handlePrev}
              className="p-2 border border-white/10 hover:border-luxury-gold text-luxury-white hover:text-luxury-black hover:bg-luxury-gold transition-luxury rounded-full cursor-pointer focus:outline-none"
              aria-label="Previous Look"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="p-2 border border-white/10 hover:border-luxury-gold text-luxury-white hover:text-luxury-black hover:bg-luxury-gold transition-luxury rounded-full cursor-pointer focus:outline-none"
              aria-label="Next Look"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center min-h-[480px]">
          {/* Image Block */}
          <div className="lg:col-span-5 flex justify-center order-2 lg:order-1">
            <div className="w-full max-w-[360px] aspect-[3/4] bg-luxury-darkGray relative overflow-hidden rounded-sm border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeLook.id}
                  src={activeLook.image}
                  alt={activeLook.title}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Metadata Block */}
          <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 order-1 lg:order-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLook.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >
                <div>
                  <span className="font-sans text-[10px] tracking-[0.25em] text-luxury-gold uppercase font-light">
                    {activeLook.subtitle}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl uppercase text-luxury-white mt-1">
                    {activeLook.title}
                  </h3>
                </div>

                <p className="font-sans text-xs text-luxury-beige/70 tracking-[0.08em] leading-relaxed max-w-lg">
                  {activeLook.description}
                </p>

                {/* Styled Outfits Listing */}
                <div className="space-y-3">
                  <h4 className="font-sans text-[10px] uppercase tracking-[0.2em] text-luxury-white font-medium">
                    Look Details
                  </h4>
                  <ul className="space-y-2">
                    {activeLook.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-center space-x-3 text-xs text-luxury-beige/50 tracking-wide cursor-pointer hover:text-luxury-gold transition-luxury"
                        onClick={() => {
                          const id = item.toLowerCase().includes('trench') ? 'trench' : 
                                     item.toLowerCase().includes('blazer') ? 'blazer' : 
                                     item.toLowerCase().includes('handbag') ? 'bag' : 'sweater';
                          navigateTo('product-detail', id);
                        }}
                      >
                        <span className="w-1.5 h-1.5 bg-luxury-gold/50 rounded-full" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
