import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';

export const Footer = () => {
  const { navigateTo } = useContext(ShopContext);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black text-luxury-white border-t border-white/5 pt-20 pb-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col space-y-16">
        
        {/* Main Grid Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
          {/* Column 1: Client Relations */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
              Client Relations
            </h4>
            <ul className="space-y-2.5">
              {['Contact Us', 'Shipping & Returns', 'Atelier Services', 'Payment Methods', 'FAQ'].map((link) => (
                <li key={link}>
                  <button className="font-sans text-[10px] uppercase tracking-[0.15em] text-luxury-beige/50 hover:text-luxury-white transition-luxury cursor-pointer">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: The House */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
              The House
            </h4>
            <ul className="space-y-2.5">
              {['About Atelier', 'Design Philosophy', 'Careers', 'Sustainable Care', 'Press'].map((link) => (
                <li key={link}>
                  <button className="font-sans text-[10px] uppercase tracking-[0.15em] text-luxury-beige/50 hover:text-luxury-white transition-luxury cursor-pointer">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
              Legal
            </h4>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Preferences', 'Accessibility Statement'].map((link) => (
                <li key={link}>
                  <button className="font-sans text-[10px] uppercase tracking-[0.15em] text-luxury-beige/50 hover:text-luxury-white transition-luxury cursor-pointer">
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Social/Bespoke */}
          <div className="space-y-4">
            <h4 className="font-sans text-[10px] uppercase tracking-[0.25em] text-luxury-gold font-medium">
              Bespoke Atelier
            </h4>
            <p className="font-sans text-[10px] uppercase tracking-[0.1em] text-luxury-beige/50 leading-relaxed font-light">
              Visit our primary locations in Milan and Paris. For private tailor consultations, contact our concierge directly.
            </p>
            <div className="flex space-x-4 pt-2">
              {['Instagram', 'Pinterest', 'Spotify'].map((social) => (
                <button
                  key={social}
                  className="font-sans text-[9px] uppercase tracking-[0.2em] text-luxury-beige/40 hover:text-luxury-gold transition-luxury cursor-pointer"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Brand Logotype Banner */}
        <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div
            onClick={() => navigateTo('home')}
            className="font-serif text-[4vw] md:text-[2.5vw] uppercase tracking-[0.3em] text-luxury-white/20 hover:text-luxury-white transition-all duration-[1s] cursor-pointer select-none leading-none"
          >
            Atelier Néo
          </div>

          {/* Copyright Metadata */}
          <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-1.5">
            <span className="font-sans text-[9px] tracking-[0.2em] text-luxury-beige/30 uppercase">
              &copy; {currentYear} ATELIER NÉO SRL. ALL RIGHTS RESERVED
            </span>
            <span className="font-sans text-[9px] tracking-[0.15em] text-luxury-beige/25 uppercase">
              DEVELOPED BY GOOGLE DEEPMIND ANTIGRAVITY &bull; V1.0.0
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
