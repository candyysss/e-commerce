import React, { useEffect, useState } from 'react';

export const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const duration = 2200; // 2.2 seconds
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => {
              onComplete();
            }, 800); // Wait for transition fade
          }, 300);
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 w-full h-full bg-luxury-black z-[9999] flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
        fadeOut ? 'opacity-0 translate-y-[-10px] pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center max-w-xs w-full px-8">
        {/* Brand Name */}
        <h1 className="font-serif text-3xl md:text-4xl uppercase tracking-[0.3em] text-luxury-white mb-8 animate-fade-in">
          Atelier Néo
        </h1>
        
        {/* Loading progress percentage */}
        <div className="font-sans text-[10px] tracking-[0.25em] text-luxury-beige/60 uppercase mb-3">
          Loading Collection &bull; {Math.floor(progress)}%
        </div>

        {/* Loading bar container */}
        <div className="w-full h-[1px] bg-luxury-white/10 relative overflow-hidden rounded-full">
          <div
            className="h-full bg-luxury-gold transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Subtext */}
        <p className="font-sans text-[9px] tracking-[0.2em] text-luxury-beige/40 uppercase mt-4 text-center">
          Paris &bull; Milano &bull; Tokyo
        </p>
      </div>
    </div>
  );
};
