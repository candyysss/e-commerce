import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import campaignImg from '../assets/images/campaign_hero.png';
import { ArrowRight } from 'lucide-react';
import { TearImage } from '../components/TearImage';

export const FeaturedCampaign = () => {
  const { navigateTo } = useContext(ShopContext);

  return (
    <section className="py-24 bg-luxury-darkGray relative z-10 border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Narrative Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left space-y-6 lg:pr-12">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-luxury-gold">
            Brand Narrative
          </span>
          <h2 className="font-serif text-3xl md:text-5xl uppercase tracking-tight text-luxury-white leading-tight">
            Designed for <br />
            Longevity &bull; <br />
            <span className="text-luxury-beige font-light italic font-serif">Made to Last</span>
          </h2>
          <div className="w-16 h-[1px] bg-luxury-gold" />
          <p className="font-sans text-xs text-luxury-beige/70 tracking-[0.08em] leading-relaxed max-w-md">
            Our atelier operates on a philosophy of absolute refinement. Each garment is drafted, cut, and assembled with strict devotion to detail. We reject transient trends, choosing instead to focus on architectural clean cuts, structural silhouettes, and organic fibers.
          </p>
          <p className="font-sans text-[11px] text-luxury-beige/50 tracking-[0.08em] leading-relaxed max-w-md italic">
            "Design is not merely aesthetic; it is a declaration of presence. We weave poise and architectural structural shapes into everyday draping."
          </p>
          
          <button
            onClick={() => {
              navigateTo('home');
              setTimeout(() => {
                const el = document.getElementById('new-arrivals-section');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="group flex items-center space-x-2 font-sans text-[11px] uppercase tracking-[0.3em] text-luxury-white hover:text-luxury-gold transition-luxury cursor-pointer mt-4"
          >
            <span>Read The Journal</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right Column: Editorial Campaign Frame */}
        <div className="lg:col-span-6 flex items-center justify-center relative">
          {/* Subtle gold halo glow behind card */}
          <div className="absolute inset-0 w-3/4 h-3/4 bg-luxury-gold/5 rounded-full filter blur-[100px] pointer-events-none" />

          {/* Picture Frame */}
          <div className="w-full max-w-[420px] aspect-[4/5] bg-luxury-black relative overflow-hidden rounded-sm border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)] group">
            <TearImage
              src={campaignImg}
              alt="Luxury Fashion Campaign Journal"
              className="w-full h-full"
            />
            {/* Fine border inside frame */}
            <div className="absolute inset-4 border border-white/5 pointer-events-none z-20" />
          </div>
        </div>
      </div>
    </section>
  );
};
