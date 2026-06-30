import React, { useState } from 'react';
import { Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const REVIEWS = [
  {
    id: 1,
    quote: "Atelier Néo has re-established what modern luxury tailoring should feel like. The structured wool blazer is an architectural masterpiece—flawless proportions, beautiful canvas finish, and unmatched weight.",
    author: "Elena Rostova",
    source: "Vogue Editorial"
  },
  {
    id: 2,
    quote: "The cashmere Turtleneck Sweater feels like a second skin. You can immediately tell they use Grade-A fibers. The knit density holds its shape beautifully while draping like silk.",
    author: "Marcus Vance",
    source: "High Fashion Critic"
  },
  {
    id: 3,
    quote: "A flawless shopping experience. The packaging feels like opening an art piece, and the customer support is absolute. Atelier Néo represents true quiet luxury.",
    author: "Sophia Laurent",
    source: "Verified Collector"
  }
];

export const Reviews = () => {
  const [index, setIndex] = useState(0);

  return (
    <section className="py-24 px-6 md:px-12 bg-luxury-darkGray relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center space-y-12">
        <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
          Client Testimonials
        </span>

        {/* Large Quote Icon */}
        <Quote className="w-8 h-8 text-luxury-gold/30 animate-pulse" />

        {/* Quote Content with Slide Transitions */}
        <div className="min-h-[160px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-6"
            >
              <blockquote className="font-serif text-lg md:text-2xl text-luxury-white leading-relaxed italic max-w-3xl font-light">
                "{REVIEWS[index].quote}"
              </blockquote>
              <cite className="block not-italic font-sans text-[11px] uppercase tracking-[0.2em] text-luxury-beige">
                {REVIEWS[index].author} &bull; <span className="text-luxury-gold font-light">{REVIEWS[index].source}</span>
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Pagination Dots */}
        <div className="flex items-center space-x-3">
          {REVIEWS.map((rev, i) => (
            <button
              key={rev.id}
              onClick={() => setIndex(i)}
              className={`w-1.5 h-1.5 rounded-full transition-luxury cursor-pointer focus:outline-none ${
                index === i ? 'bg-luxury-gold scale-125' : 'bg-white/10 hover:bg-white/30'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
