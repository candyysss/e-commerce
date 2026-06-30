import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate API registration
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      setEmail('');
    }, 1200);
  };

  return (
    <section className="py-28 px-6 md:px-12 bg-luxury-black relative z-10 border-t border-white/5">
      <div className="max-w-xl mx-auto flex flex-col items-center text-center space-y-8">
        
        {/* Header */}
        <div className="space-y-3">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
            Atelier Updates
          </span>
          <h2 className="font-serif text-3xl md:text-4xl uppercase tracking-tight text-luxury-white">
            Subscribe to the Journal
          </h2>
          <p className="font-sans text-xs text-luxury-beige/50 tracking-[0.08em] leading-relaxed max-w-sm">
            Receive early access to seasonal capsule releases, lookbook campaigns, and editorial journals.
          </p>
        </div>

        {/* Subscription Form */}
        {subscribed ? (
          <div className="glass-panel border border-luxury-gold/30 px-6 py-4 rounded-sm flex items-center space-x-3 text-luxury-gold animate-fade-in w-full max-w-md justify-center">
            <Check className="w-4 h-4 shrink-0" />
            <span className="font-sans text-[10px] uppercase tracking-[0.2em]">
              Welcome to Atelier Néo
            </span>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md flex flex-col md:flex-row items-stretch md:items-end gap-4 border-b border-white/10 focus-within:border-luxury-gold transition-luxury pb-2"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ENTER YOUR EMAIL"
              required
              className="bg-transparent border-none outline-none font-sans text-xs tracking-[0.2em] text-luxury-white placeholder-luxury-beige/30 flex-1 py-3 px-1 uppercase text-center md:text-left focus:ring-0"
              disabled={loading}
            />
            
            <button
              type="submit"
              disabled={loading}
              className="group flex items-center justify-center space-x-2 text-luxury-white hover:text-luxury-gold transition-luxury cursor-pointer py-3 px-2 font-sans text-[10px] uppercase tracking-[0.25em]"
              aria-label="Subscribe"
            >
              <span>{loading ? 'Joining...' : 'Subscribe'}</span>
              <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}

        {/* Footnote */}
        <p className="font-sans text-[9px] tracking-[0.15em] text-luxury-beige/30 uppercase">
          Complimentary cancellation at any time &bull; Privacy policy
        </p>
      </div>
    </section>
  );
};
