import React, { useState } from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { AssetPlaceholder } from './AssetPlaceholder';
import { ASSET_SPECS } from '../data/fruits';

interface GoodFruitMoodProps {
  showDevSpec: boolean;
  onOrderNowClick: () => void;
  onOpenProduct: (fruitId: string) => void;
  onOpenBuildOrder?: (fruitId: string) => void;
}

export const GoodFruitMoodSection: React.FC<GoodFruitMoodProps> = ({
  showDevSpec,
  onOrderNowClick,
  onOpenProduct,
  onOpenBuildOrder,
}) => {
  const [activePin, setActivePin] = useState<string | null>('vanilla');

  const pins = [
    {
      id: 'vanilla',
      label: 'Vanilla Crunch',
      code: '#FFF8DB',
      x: '18%',
      y: '45%',
      fruitId: 'banana',
    },
    {
      id: 'mango',
      label: 'Mango Pop',
      code: '#FFB82E',
      x: '75%',
      y: '35%',
      fruitId: 'mango',
    },
    {
      id: 'lime',
      label: 'Lime Splash',
      code: '#D8E85A',
      x: '52%',
      y: '22%',
      fruitId: 'jackfruit',
    },
  ];

  return (
    <section id="final-showcase" className="relative pt-20 bg-[#F8EEDF] overflow-hidden">
      {/* Top Banner Ticker */}
      <div className="w-full bg-[#29231F] text-[#F8EEDF] py-2.5 px-6 overflow-hidden">
        <div className="flex items-center justify-center gap-8 text-xs font-mono tracking-widest uppercase">
          <span>★ 100% Real Fruit</span>
          <span className="hidden sm:inline">★ Zero Added Sugar</span>
          <span>★ Sub-Zero Freeze-Dried Crunch</span>
          <span className="hidden md:inline">★ Follow us @realbeber</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12 relative z-10">
        
        {/* Headline with sparkle stars matching video */}
        <div className="text-center relative max-w-3xl mx-auto">
          {/* Sparkle 1 */}
          <div className="absolute -top-4 left-1/4 text-[#29231F] animate-pulse">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14 9L23 12L14 15L12 24L10 15L1 12L10 9L12 0Z" />
            </svg>
          </div>
          {/* Sparkle 2 */}
          <div className="absolute top-8 right-1/4 text-[#29231F] animate-pulse delay-300">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14 9L23 12L14 15L12 24L10 15L1 12L10 9L12 0Z" />
            </svg>
          </div>

          <h2 className="font-serif text-5xl sm:text-6xl lg:text-[78px] tracking-tight text-[#29231F] leading-[1.04]">
            GOOD FRUIT.<br />
            GOOD MOOD.
          </h2>
          <p className="text-sm sm:text-base text-[#29231F]/70 mt-4 max-w-lg mx-auto">
            Real fruit nutrition engineered for modern snacking. Pure crunch, vibrant taste, zero guilt.
          </p>
        </div>

        {/* Master Center Showcase Composition with Interactive Pins */}
        <div className="relative my-8 max-w-4xl mx-auto aspect-[16/11] flex items-center justify-center">
          
          <AssetPlaceholder
            config={ASSET_SPECS.finalComposition}
            variant="composition-splash"
            showDevSpec={showDevSpec}
            className="w-full h-full animate-float-gentle"
          />

          {/* Interactive Floating Flavor Pins matching reference "(+) Vanilla Crunch #FFF8DB" */}
          {pins.map((pin) => {
            const isSelected = activePin === pin.id;
            return (
              <div
                key={pin.id}
                style={{ top: pin.y, left: pin.x }}
                className="absolute z-30 transition-all duration-300"
              >
                <button
                  onClick={() => {
                    setActivePin(isSelected ? null : pin.id);
                    if (onOpenBuildOrder) {
                      onOpenBuildOrder(pin.fruitId);
                    } else {
                      onOpenProduct(pin.fruitId);
                    }
                  }}
                  className={`group flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-lg backdrop-blur-md transition-all text-xs font-mono cursor-pointer ${
                    isSelected
                      ? 'bg-[#29231F] text-white border-black scale-110 shadow-xl'
                      : 'bg-white/90 text-[#29231F] border-neutral-300 hover:bg-white hover:scale-105'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full bg-black/10 flex items-center justify-center text-xs group-hover:rotate-90 transition-transform">
                    <Plus size={12} strokeWidth={2.5} />
                  </span>
                  <span className="font-bold">{pin.label}</span>
                  <span className="opacity-60 text-[10px]">{pin.code}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Container matching video */}
      <footer data-theme="dark" className="w-full bg-[#171514] text-[#F8EEDF] pt-12 pb-10 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-10 border-b border-neutral-800">
            
            {/* Brand Logo: Official Real Beber &co. Logo */}
            <div className="md:col-span-4 space-y-2">
              <img
                src="/assets/realbeber-logo-white.png"
                alt="Real Beber &co."
                className="h-12 w-auto object-contain"
              />
              <p className="text-xs text-neutral-400 max-w-xs">
                Pure freeze-dried fruit crisps. 100% natural, no additives, no added sugars.
              </p>
            </div>

            {/* Navigation Column 1 & 2 */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs">
              <div className="space-y-2">
                <a href="#fruit-worlds" className="block text-neutral-400 hover:text-white transition-colors">Products</a>
                <a href="#process-steps" className="block text-neutral-400 hover:text-white transition-colors">Process</a>
                <a href="#contact" className="block text-neutral-400 hover:text-white transition-colors">Contact</a>
              </div>
              <div className="space-y-2">
                <a href="#about" className="block text-neutral-400 hover:text-white transition-colors">About Us</a>
                <a href="#shop" className="block text-neutral-400 hover:text-white transition-colors">Shop</a>
                <a href="#press" className="block text-neutral-400 hover:text-white transition-colors">Press</a>
              </div>
            </div>

            {/* Glowing ORDER NOW Action & Socials */}
            <div className="md:col-span-4 flex flex-col items-start md:items-end space-y-4">
              <button
                onClick={onOrderNowClick}
                className="relative group px-10 py-4 rounded-full font-heading font-extrabold text-sm uppercase tracking-wider text-neutral-900 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>ORDER NOW</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <div className="flex items-center gap-4 text-neutral-400 text-xs">
                <a href="#" className="hover:text-amber-300 transition-colors">Instagram</a>
                <a href="#" className="hover:text-amber-300 transition-colors">Twitter</a>
                <a href="#" className="hover:text-amber-300 transition-colors">Dribbble</a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 font-mono">
            <span>Copyright © 2026 Realbeber. All rights reserved.</span>
            <div className="flex items-center gap-4 mt-2 sm:mt-0">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
