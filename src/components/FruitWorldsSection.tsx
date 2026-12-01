import React, { useState } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { FRUITS, ASSET_SPECS } from '../data/fruits';
import { AssetPlaceholder } from './AssetPlaceholder';
import type { FruitItem } from '../types';

interface FruitWorldsProps {
  showDevSpec: boolean;
  onSelectFruit: (fruit: FruitItem) => void;
  onOpenBuildOrder?: (fruit: FruitItem) => void;
}

export const FruitWorldsSection: React.FC<FruitWorldsProps> = ({
  showDevSpec,
  onSelectFruit,
}) => {
  const [activeFruitIndex, setActiveFruitIndex] = useState<number>(1);
  const [openOrderFruitId, setOpenOrderFruitId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    mango: 1,
    jackfruit: 1,
    chikoo: 1,
    banana: 1,
  });

  const getAssetSpec = (id: string) => {
    switch (id) {
      case 'mango':
        return ASSET_SPECS.mangoSplash;
      case 'jackfruit':
        return ASSET_SPECS.jackfruitWorld;
      case 'chikoo':
        return ASSET_SPECS.chikooWorld;
      case 'banana':
      default:
        return ASSET_SPECS.bananaWorld;
    }
  };

  const handleUpdateQuantity = (fruitId: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [fruitId]: Math.max(1, (prev[fruitId] || 1) + delta),
    }));
  };

  const handleWhatsAppOrder = (fruit: FruitItem) => {
    const qty = quantities[fruit.id] || 1;
    const text = encodeURIComponent(
      `Hi Realbeber! I'd like to order ${qty}x ${fruit.name} Pack(s) (100% Real Freeze-Dried Fruit). Please share the price and delivery information.`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="fruit-worlds" className="relative py-20 bg-[#F8EEDF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        {/* Section Heading with the exact hand-drawn yellow loop around "FRUIT" */}
        <div className="relative inline-block">
          <svg
            viewBox="0 0 240 85"
            className="absolute -top-3 left-[27%] w-[130px] sm:w-[170px] pointer-events-none text-[#FFB82E] overflow-visible z-0"
          >
            <path
              d="M10 45 C15 15, 120 10, 220 20 C235 50, 180 75, 70 75 C15 75, 5 55, 30 35 C70 15, 170 20, 230 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-[#29231F] tracking-tight uppercase relative z-10">
            FOUR INTERACTIVE FRUIT WORLDS
          </h2>
        </div>
        <p className="text-sm text-[#29231F]/70 mt-3 max-w-lg mx-auto">
          Hover or tap any world to experience individual flavor profiles, crunch ratings, and pure single-ingredient craftsmanship.
        </p>
      </div>

      {/* 4 Interactive Columns Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 min-h-[640px]">
          {FRUITS.map((fruit, idx) => {
            const isHovered = activeFruitIndex === idx;
            const isOrderOpen = openOrderFruitId === fruit.id;
            const assetConfig = getAssetSpec(fruit.id);
            const qty = quantities[fruit.id] || 1;

            return (
              <div
                key={fruit.id}
                onMouseEnter={() => setActiveFruitIndex(idx)}
                className={`relative rounded-[32px] flex flex-col justify-between overflow-hidden transition-all duration-500 shadow-xl ${
                  fruit.bgClass
                } ${fruit.textClass} ${
                  isHovered
                    ? 'ring-4 ring-black/10 scale-[1.02] -translate-y-2 z-20 shadow-2xl'
                    : 'opacity-95 hover:opacity-100 z-10'
                }`}
              >
                {/* Upper Card Area: Title & Fruit Presentation */}
                <div className="p-6 pb-2 flex-1 flex flex-col justify-between relative">
                  
                  {/* Top: Clean Fruit Name */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl tracking-wider uppercase">
                        {fruit.name}
                      </h3>
                      <span className="text-xs opacity-75 font-mono">
                        {fruit.subTitle}
                      </span>
                    </div>
                  </div>

                  {/* Center Visual Showcase */}
                  <div
                    onClick={() => onSelectFruit(fruit)}
                    className="relative my-auto py-4 flex items-center justify-center min-h-[300px] cursor-pointer"
                  >
                    <AssetPlaceholder
                      config={assetConfig}
                      variant={fruit.id}
                      showDevSpec={showDevSpec}
                      className="w-full h-full max-h-[320px]"
                    />

                    {isHovered && (
                      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                        <div className="w-24 h-24 rounded-full border-2 border-white/40 animate-ping" />
                      </div>
                    )}
                  </div>

                  {/* --- IN-CARD FLOATING DARK POPOVER: "Build your order" --- */}
                  {/* Exactly matching user's uploaded reference: media_1795635235079_da8b8c0e.png */}
                  {isOrderOpen && (
                    <div
                      className="absolute bottom-2 inset-x-3 z-30 bg-[#121110] text-white p-5 rounded-[24px] shadow-2xl border border-white/10 animate-scale-in"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Header: "Build your order" in italic lime-green */}
                      <h4 className="font-heading italic font-bold text-xl text-[#C5E838] tracking-wide mb-3">
                        Build your order
                      </h4>

                      {/* Stepper Pill: [ — ]  1  [ + ] */}
                      <div className="py-2 px-5 rounded-full border border-white/20 bg-black/40 flex items-center justify-between mb-3">
                        <button
                          onClick={() => handleUpdateQuantity(fruit.id, -1)}
                          className="text-white hover:text-[#C5E838] p-1 transition-colors active:scale-75"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={18} strokeWidth={2.5} />
                        </button>

                        <span className="font-mono font-bold text-lg text-white">
                          {qty}
                        </span>

                        <button
                          onClick={() => handleUpdateQuantity(fruit.id, 1)}
                          className="text-white hover:text-[#C5E838] p-1 transition-colors active:scale-75"
                          aria-label="Increase quantity"
                        >
                          <Plus size={18} strokeWidth={2.5} />
                        </button>
                      </div>

                      {/* White Pill Button: [ ✆ Order via WhatsApp ] */}
                      <button
                        onClick={() => handleWhatsAppOrder(fruit)}
                        className="w-full py-3.5 px-4 rounded-full bg-white hover:bg-neutral-100 text-black font-heading font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 group cursor-pointer"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="group-hover:scale-110 transition-transform"
                        >
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          <path d="M16 13.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1.1-1.3-1.2-1.5-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4s-.5-1.2-.7-1.7c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.3c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.3-.6 1.5-1.1.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3z" />
                        </svg>
                        <span>Order via WhatsApp</span>
                      </button>

                      {/* Subtext below button */}
                      <p className="text-[11px] text-neutral-400 text-center mt-2.5 leading-snug font-sans">
                        We'll reply via WhatsApp with the price and delivery information.
                      </p>
                    </div>
                  )}

                </div>

                {/* --- BOTTOM WHITE BAR (Matching reference: media_1795635251755_75ae66a7.png) --- */}
                <div className="bg-white text-neutral-900 p-5 pt-4 flex items-center justify-between border-t border-black/5 rounded-b-[32px] relative z-20">
                  <div className="space-y-1 pr-3">
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="font-heading font-black text-2xl text-neutral-900 tracking-tight leading-none uppercase">
                        {fruit.name}
                      </h3>
                      <div className="flex items-baseline gap-0.5 text-neutral-500">
                        <span className="font-heading font-black text-lg leading-none">40</span>
                        <span className="font-heading font-bold text-xs uppercase">G</span>
                      </div>
                    </div>
                    <p className="text-xs text-neutral-600 font-sans leading-snug">
                      {fruit.subTitle}. 100% natural crunch.
                    </p>
                  </div>

                  {/* Morphing Button:
                      State 1: Lime-green circle with black border and black plus (+)
                      State 2: Solid black circle with white (X) close */}
                  {isOrderOpen ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenOrderFruitId(null);
                      }}
                      className="w-12 h-12 rounded-full bg-black hover:bg-neutral-800 active:scale-90 text-white flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0"
                      aria-label="Close Order"
                    >
                      <X size={22} strokeWidth={2.5} />
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenOrderFruitId(fruit.id);
                      }}
                      className="w-12 h-12 rounded-full bg-[#C5E838] border-[2.5px] border-black text-black hover:scale-105 active:scale-90 flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0 group"
                      aria-label={`Open Order for ${fruit.name}`}
                      title="Build your order"
                    >
                      <Plus size={24} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform duration-200" />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Pagination Bar */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {FRUITS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFruitIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeFruitIndex === idx
                  ? 'w-10 bg-[#29231F]'
                  : 'w-4 bg-[#29231F]/20 hover:bg-[#29231F]/40'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
