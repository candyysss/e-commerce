import React, { useRef, useEffect, useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import heroImg from '../assets/images/campaign_hero.png';
import { ArrowDown } from 'lucide-react';

// Pre-generate static particle data (no state, no re-renders)
const PARTICLE_COUNT = 14;
const particleData = Array.from({ length: PARTICLE_COUNT }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  parallaxFactor: 0.3 + Math.random() * 0.4,
}));

export const HeroReveal = () => {
  const { navigateTo } = useContext(ShopContext);
  const containerRef = useRef(null);

  // All parallax via direct DOM manipulation — no React re-renders
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const parallaxEls = container.querySelectorAll('[data-parallax]');
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let rafId;

    const onMouseMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 20;
      targetY = (e.clientY / window.innerHeight - 0.5) * 20;
    };

    const tick = () => {
      // Lerp towards target
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      parallaxEls.forEach((el) => {
        const factor = parseFloat(el.dataset.parallax) || 0.4;
        el.style.transform = `translate3d(${currentX * factor}px, ${currentY * factor}px, 0)`;
      });

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollDown = () => {
    const nextSection = document.getElementById('new-arrivals-section');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100svh] bg-luxury-black flex items-center justify-center overflow-hidden z-10 select-none"
    >
      {/* Dynamic Gold Gradient Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(197,168,128,0.06)_0%,rgba(11,11,11,1)_80%)] pointer-events-none" />

      {/* Floating Particle Overlay — pure CSS animation, no JS re-renders */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {particleData.map((p) => (
          <div
            key={p.id}
            data-parallax={p.parallaxFactor}
            className="absolute rounded-full bg-luxury-gold/20 animate-pulse"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              willChange: 'transform',
            }}
          />
        ))}
      </div>

      {/* Giant Outline Brand Name (Parallax Backdrop) */}
      <div
        data-parallax="-0.8"
        className="absolute font-serif text-[12vw] uppercase text-transparent pointer-events-none z-0 whitespace-nowrap select-none font-bold tracking-[0.1em]"
        style={{
          WebkitTextStroke: '1px rgba(197, 168, 128, 0.06)',
          willChange: 'transform',
        }}
      >
        ATELIER NÉO
      </div>

      {/* Left: Editorial Content Block */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full relative z-10 pt-16">
        <div
          data-parallax="0.4"
          className="lg:col-span-6 flex flex-col items-start text-left space-y-6"
          style={{ willChange: 'transform' }}
        >
          <span className="font-sans text-xs tracking-[0.4em] uppercase text-luxury-gold">
            Autumn / Winter '26 Campaign
          </span>
          <h2 className="font-serif text-5xl md:text-7xl uppercase text-luxury-white leading-[1.05] tracking-tight">
            Tailored <br />
            <span className="text-luxury-beige font-light italic">Simplicity</span>
          </h2>
          <p className="font-sans text-xs text-luxury-beige/60 max-w-sm tracking-[0.08em] leading-relaxed">
            Invest in timeless wardrobe essentials. A collection that explores minimal structure, raw textures, and natural geometries. Made for the modern silhouette.
          </p>

          {/* Floating Glass Panel Tag */}
          <div className="glass-panel border border-white/5 px-5 py-4 rounded-sm flex items-center space-x-4 shadow-[0_15px_35px_rgba(0,0,0,0.5)]">
            <div className="w-1.5 h-1.5 rounded-full bg-luxury-gold animate-ping" />
            <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-luxury-beige">
              New Capsule Collection Online
            </span>
          </div>
        </div>

        {/* Right: Parallax Editorial Campaign Picture Frame */}
        <div className="hidden lg:flex lg:col-span-6 h-full items-center justify-center relative">
          <div
            data-parallax="-0.6"
            className="w-[380px] aspect-[3/4] bg-luxury-darkGray relative overflow-hidden rounded-sm shadow-[0_30px_70px_rgba(0,0,0,0.7)] group border border-white/5"
            style={{ willChange: 'transform' }}
          >
            <img
              src={heroImg}
              alt="Editorial Campaign Model"
              className="w-full h-full object-cover scale-[1.04] group-hover:scale-105 transition-all duration-[2s] ease-out"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-luxury-black/30 via-transparent to-white/5 pointer-events-none" />
          </div>

          {/* Floating Details Glass Card */}
          <div
            data-parallax="0.3"
            className="absolute bottom-24 -left-12 glass-panel border border-white/10 px-5 py-4 rounded-sm shadow-[0_20px_45px_rgba(0,0,0,0.5)] flex flex-col space-y-1.5 text-left"
            style={{ willChange: 'transform' }}
          >
            <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-gold">
              Featured Silhouette
            </span>
            <span className="font-serif text-sm uppercase tracking-[0.05em] text-luxury-white">
              Double-Breasted Wool Suit
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.1em] text-luxury-beige/60">
              Made in Italy &bull; $2,850
            </span>
          </div>
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <button
        onClick={handleScrollDown}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 text-luxury-beige/50 hover:text-luxury-gold transition-luxury cursor-pointer focus:outline-none"
      >
        <span className="font-sans text-[9px] uppercase tracking-[0.3em] font-light">Explore</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </button>
    </section>
  );
};
