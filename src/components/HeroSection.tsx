import React from 'react';
import { ArrowRight } from 'lucide-react';
import { AssetPlaceholder } from './AssetPlaceholder';
import { ASSET_SPECS } from '../data/fruits';

interface HeroSectionProps {
  showDevSpec: boolean;
  onGetNowClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  showDevSpec,
  onGetNowClick,
}) => {
  const scrollToTransformation = () => {
    const el = document.getElementById('transformation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen pt-20 lg:pt-24 pb-16 flex flex-col justify-between overflow-hidden bg-[#ECE2D0]">
      {/* Single Hero Video: inline 16:9 stage on mobile/tablet, full-bleed 1920x1080 backdrop on desktop */}
      <div className="relative w-full aspect-video lg:aspect-auto lg:absolute lg:inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/assets/hero-mango-poster.webp"
          width={1920}
          height={1080}
          className="w-full h-full object-cover object-center"
        >
          <source src="/assets/hero-mango.mp4" type="video/mp4" />
          <source src="/assets/hero-mango.webm" type="video/webm" />
        </video>
        {/* Seamless cream edge blending across responsive viewports */}
        <div className="lg:hidden absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#ECE2D0] to-transparent" />
        <div className="lg:hidden absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#ECE2D0] to-transparent" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#ECE2D0]/60 to-transparent" />
        <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#ECE2D0]/40 to-transparent" />
      </div>

      {/* Seamless bottom blend into Section 02 (#F8EEDF) */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F8EEDF] via-[#F8EEDF]/65 to-transparent pointer-events-none z-[1]" />

      {/* Main Hero Container Grid */}
      <div className="max-w-7xl mx-auto px-6 w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10 mt-4 lg:my-auto">
        
        {/* Left Column: Headline, Description & Call To Action */}
        <div className="lg:col-span-4 text-left flex flex-col items-start space-y-6">
          <div className="flex flex-col select-none">
            
            {/* Line 1: FRUIT in italics with proper yellow round loop BEHIND text */}
            <div className="relative inline-block self-start">
              <svg
                viewBox="0 0 240 85"
                className="absolute -top-3.5 -left-4 w-[122%] h-[130%] pointer-events-none overflow-visible z-0"
              >
                <path
                  d="M14 42 C18 16, 110 8, 215 16 C238 20, 245 42, 210 62 C165 80, 60 84, 18 68 C-4 56, 4 32, 48 20 C98 8, 188 12, 230 35"
                  fill="none"
                  stroke="#FFB82E"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 className="font-heading font-black italic text-6xl sm:text-7xl lg:text-[78px] leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                FRUIT
              </h1>
            </div>

            {/* Line 2: JUST GOT (upright with small space in front of JUST) */}
            <div className="pl-4 sm:pl-6 my-1">
              <h1 className="font-heading font-black text-6xl sm:text-7xl lg:text-[78px] leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                JUST GOT
              </h1>
            </div>

            {/* Line 3: FUN. in italics with proper yellow round loop BEHIND text */}
            <div className="relative inline-block self-start">
              <svg
                viewBox="0 0 240 85"
                className="absolute -top-2.5 -left-4 w-[124%] h-[132%] pointer-events-none overflow-visible z-0"
              >
                <path
                  d="M16 64 C6 58, 2 38, 16 24 C34 8, 125 10, 205 22 C235 30, 230 56, 190 68 C145 80, 48 80, 12 62 C-2 50, 16 34, 68 22 C125 12, 192 18, 225 38"
                  fill="none"
                  stroke="#FFB82E"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 className="font-heading font-black italic text-6xl sm:text-7xl lg:text-[78px] leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                FUN.
              </h1>
            </div>

          </div>

          <p className="text-base text-[#29231F]/80 max-w-sm leading-relaxed font-normal">
            100% natural, peak-harvest tropical fruits freeze-dried to lock in maximum crunch, authentic vibrant flavor, and pure cellular nutrition.
          </p>

          <button
            onClick={onGetNowClick}
            className="group px-8 py-3.5 rounded-full bg-[#29231F] text-[#F8EEDF] text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl flex items-center gap-3"
          >
            <span>GET NOW</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Center Column: Clear Stage for Background Mango Video (Desktop) */}
        <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative">
          <div className="w-full min-h-[460px]" />

          {showDevSpec && (
            <div className="absolute inset-x-0 bottom-0 z-30">
              <AssetPlaceholder
                config={ASSET_SPECS.heroMango}
                showDevSpec={true}
                customContent={<div className="h-24" />}
              />
            </div>
          )}
        </div>

        {/* Right Column: Key Feature Callouts & Social Links */}
        <div className="lg:col-span-3 flex flex-col justify-center items-start lg:items-end text-left lg:text-right space-y-8">
          <div className="space-y-1.5">
            <h3 className="font-heading font-bold text-xl text-[#29231F]">
              100% Real Fruit.
            </h3>
            <p className="font-heading font-bold text-xl text-[#29231F]/90">
              No Additives.
            </p>
            <p className="font-heading font-bold text-xl text-amber-600">
              Just Pure Crunch.
            </p>
          </div>

          <p className="text-xs text-[#29231F]/70 max-w-[220px] leading-normal">
            Zero added sugars, no preservatives, non-GMO, and gluten-free.
          </p>

          {/* Social Icons matching reference */}
          <div className="flex items-center gap-4 text-[#29231F]/80">
            <a href="#" className="p-1 hover:text-amber-600 hover:scale-110 transition-all" aria-label="Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="#" className="p-1 hover:text-amber-600 hover:scale-110 transition-all" aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" className="p-1 hover:text-amber-600 hover:scale-110 transition-all" aria-label="YouTube">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
            <a href="#" className="p-1 hover:text-amber-600 hover:scale-110 transition-all" aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <span className="text-[13px] font-bold cursor-pointer hover:text-amber-600">♪</span>
          </div>
        </div>
      </div>

      {/* Bottom Center Scroll Indicator Button */}
      <div className="relative z-10 flex flex-col items-center justify-center mt-6">
        <button
          onClick={scrollToTransformation}
          className="group flex flex-col items-center gap-1.5 text-[#29231F]/70 hover:text-[#29231F] transition-all cursor-pointer"
          aria-label="Scroll to next section"
        >
          <div className="w-6 h-10 rounded-full border-2 border-[#29231F]/40 group-hover:border-[#29231F] flex items-start justify-center p-1.5 transition-colors">
            <div className="w-1.5 h-2.5 rounded-full bg-[#29231F] animate-bounce" />
          </div>
          <span className="text-[10px] font-mono tracking-widest font-semibold uppercase group-hover:tracking-[0.2em] transition-all">
            SCROLL
          </span>
        </button>
      </div>
    </section>
  );
};
