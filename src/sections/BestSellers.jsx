import React, { useContext, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { motion, AnimatePresence } from 'framer-motion';

export const BestSellers = () => {
  const { products } = useContext(ShopContext);
  const [activeTab, setActiveTab] = useState('ALL');

  const tabs = ['ALL', 'TAILORING', 'KNITWEAR', 'OUTERWEAR', 'ACCESSORIES'];

  const filteredProducts = activeTab === 'ALL'
    ? products
    : products.filter(p => p.category.toUpperCase() === activeTab);

  return (
    <section
      id="best-sellers-section"
      className="py-24 px-6 md:px-12 bg-luxury-black relative z-10 border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto flex flex-col space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-lg mx-auto flex flex-col items-center space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
            The Icons
          </span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight text-luxury-white">
            Best Sellers
          </h2>
          <div className="w-12 h-[1px] bg-luxury-gold mt-2" />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-b border-white/5 pb-4 max-w-3xl mx-auto w-full">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-sans text-[10px] uppercase tracking-[0.25em] pb-2 transition-luxury cursor-pointer border-b relative font-light ${
                activeTab === tab
                  ? 'text-luxury-white border-luxury-gold'
                  : 'text-luxury-beige/50 border-transparent hover:text-luxury-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid Container with Layout Animation */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
