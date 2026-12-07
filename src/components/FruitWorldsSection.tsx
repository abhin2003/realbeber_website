import React, { useEffect, useRef, useState } from 'react';
import { Plus, Minus, X } from 'lucide-react';
import { FRUITS, ASSET_SPECS } from '../data/fruits';
import { AssetPlaceholder } from './AssetPlaceholder';
import type { FruitItem } from '../types';

interface FruitWorldsProps {
  showDevSpec: boolean;
  onSelectFruit?: (fruit: FruitItem) => void;
  onOpenBuildOrder?: (fruit: FruitItem) => void;
}

const FRUIT_MEDIA: Record<
  string,
  { video: string; poster: string; cardBg: string }
> = {
  mango: {
    video: '/assets/fruit-mango.mp4?v=2',
    poster: '/assets/fruit-mango-poster.webp?v=2',
    cardBg: '#E27301',
  },
  jackfruit: {
    video: '/assets/fruit-jackfruit.mp4',
    poster: '/assets/fruit-jackfruit-poster.webp',
    cardBg: '#B6D02A',
  },
  chikoo: {
    video: '/assets/fruit-chikoo.mp4',
    poster: '/assets/fruit-chikoo-poster.webp',
    cardBg: '#3D1D0B',
  },
  banana: {
    video: '/assets/fruit-banana.mp4',
    poster: '/assets/fruit-banana-poster.webp',
    cardBg: '#F6DFB7',
  },
};

export const FruitWorldsSection: React.FC<FruitWorldsProps> = ({
  showDevSpec,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeFruitIndex, setActiveFruitIndex] = useState<number>(1);
  const [openOrderFruitId, setOpenOrderFruitId] = useState<string | null>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    mango: 0,
    jackfruit: 0,
    chikoo: 0,
    banana: 0,
  });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Slow down all 4 fruit world videos smoothly (0.55x), pause when off-screen and resume when visible
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion) return;

    const PLAYBACK_RATE = 0.55;
    const applySpeed = (video: HTMLVideoElement) => {
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.playbackRate = PLAYBACK_RATE;
    };

    const cleanups: Array<() => void> = [];
    Object.values(videoRefs.current).forEach((video) => {
      if (!video) return;
      applySpeed(video);
      const handleSpeed = () => applySpeed(video);
      video.addEventListener('loadedmetadata', handleSpeed);
      video.addEventListener('play', handleSpeed);
      cleanups.push(() => {
        video.removeEventListener('loadedmetadata', handleSpeed);
        video.removeEventListener('play', handleSpeed);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        Object.values(videoRefs.current).forEach((video) => {
          if (!video) return;
          if (entry.isIntersecting) {
            applySpeed(video);
            video.play().catch(() => { });
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => {
      cleanups.forEach((fn) => fn());
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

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
      [fruitId]: Math.max(0, (prev[fruitId] || 0) + delta),
    }));
  };

  const handleOpenOrderCard = (fruitId: string) => {
    setOpenOrderFruitId(fruitId);
    setQuantities((prev) => ({
      ...prev,
      [fruitId]: prev[fruitId] > 0 ? prev[fruitId] : 1,
    }));
  };

  const handleWhatsAppOrder = (activeFruit: FruitItem) => {
    const selectedItems = FRUITS.map((item) => ({
      fruit: item,
      qty:
        quantities[item.id] > 0
          ? quantities[item.id]
          : item.id === activeFruit.id
          ? 1
          : 0,
    })).filter((entry) => entry.qty > 0);

    const lines = selectedItems.map(({ fruit: item, qty }) => {
      const subtotal = item.priceInr * qty;
      return `• ${qty}x ${item.name} (${item.weightGrams}g Pack) - ₹${item.priceInr} each = ₹${subtotal}`;
    });

    const grandTotal = selectedItems.reduce(
      (sum, { fruit: item, qty }) => sum + item.priceInr * qty,
      0
    );

    const text = encodeURIComponent(
      `Hi Realbeber! I'd like to order:\n${lines.join('\n')}\n\nTotal: ₹${grandTotal}\nPlease share delivery details.`
    );
    window.open(`https://wa.me/919143169444?text=${text}`, '_blank');
  };

  return (
    <section
      id="fruit-worlds"
      ref={sectionRef}
      className="relative py-14 sm:py-16 lg:py-20 bg-[#F8EEDF] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8 sm:mb-12 text-center">
        {/* Section Heading */}
        <h2 className="font-heading font-black text-[26px] min-[375px]:text-3xl sm:text-5xl lg:text-6xl text-[#29231F] tracking-tight uppercase relative z-10 leading-[1.02]">
          FOUR INTERACTIVE FRUIT WORLDS
        </h2>
        <p className="text-xs sm:text-sm text-[#29231F]/70 mt-2.5 sm:mt-3 max-w-lg mx-auto">
          <span className="lg:hidden">Tap any world to experience individual flavor profiles, crunch ratings, and pure single-ingredient craftsmanship.</span>
          <span className="hidden lg:inline">Hover or tap any world to experience individual flavor profiles, crunch ratings, and pure single-ingredient craftsmanship.</span>
        </p>
      </div>

      {/* 4 Stationary Cards Grid: Single clean card at 320px, 2x2 Grid on 360px-1023px, 4-Column Row on Desktop lg+ */}
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-1 max-w-[300px] mx-auto min-[360px]:max-w-none min-[360px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {FRUITS.map((fruit, idx) => {
            const isHovered = activeFruitIndex === idx;
            const isOrderOpen = openOrderFruitId === fruit.id;
            const assetConfig = getAssetSpec(fruit.id);
            const media = FRUIT_MEDIA[fruit.id];
            const qty = quantities[fruit.id] || 0;
            const totalPacks = FRUITS.reduce(
              (sum, item) => sum + (quantities[item.id] || 0),
              0
            );
            const totalAmount = FRUITS.reduce(
              (sum, item) => sum + (quantities[item.id] || 0) * item.priceInr,
              0
            );

            return (
              <div
                key={fruit.id}
                onMouseEnter={() => setActiveFruitIndex(idx)}
                style={{ backgroundColor: media.cardBg }}
                className={`relative rounded-[20px] sm:rounded-[32px] flex flex-col justify-between overflow-hidden shadow-xl transition-shadow duration-300 ${fruit.textClass
                  } ${isHovered ? 'ring-2 ring-black/15 shadow-2xl z-20' : 'z-10'}`}
              >
                {/* Upper Card Area: Preserved 9:16 Video Showcase + Top Title */}
                <div
                  onClick={() => setActiveFruitIndex(idx)}
                  className="relative flex-1 flex flex-col"
                >
                  {/* Top Fruit Name & Subtitle */}
                  <div className="px-3 sm:px-6 pt-3 sm:pt-5 pb-1 sm:pb-2 relative z-20 pointer-events-none">
                    <h3 className="font-heading font-black text-base min-[400px]:text-lg sm:text-3xl tracking-wider uppercase drop-shadow-xs">
                      {fruit.name}
                    </h3>
                    <span className="text-[10px] sm:text-xs opacity-80 font-mono block leading-tight">
                      {fruit.subTitle}
                    </span>
                  </div>

                  {/* Embedded Portrait Video / Reduced-Motion Poster */}
                  <div className="relative w-full aspect-[720/1278] flex items-center justify-center overflow-hidden">
                    {prefersReducedMotion ? (
                      <img
                        src={media.poster}
                        alt={`${fruit.name} — ${fruit.subTitle}`}
                        width={720}
                        height={1278}
                        loading="lazy"
                        className="w-full h-full object-contain select-none"
                      />
                    ) : (
                      <video
                        ref={(el) => {
                          videoRefs.current[fruit.id] = el;
                        }}
                        src={media.video}
                        poster={media.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        disablePictureInPicture
                        width={720}
                        height={1278}
                        aria-label={`${fruit.name} animation — ${fruit.subTitle}`}
                        className="w-full h-full object-contain pointer-events-none select-none"
                      />
                    )}

                    {showDevSpec && (
                      <div className="absolute inset-x-2 bottom-2 z-30 pointer-events-none">
                        <AssetPlaceholder
                          config={assetConfig}
                          showDevSpec={true}
                          customContent={<div className="h-24" />}
                        />
                      </div>
                    )}
                  </div>

                  {/* In-Card Floating Dark Popover: "Build your order" */}
                  {isOrderOpen && (
                    <div
                      className="absolute bottom-2 inset-x-2 sm:bottom-3 sm:inset-x-3 z-30 bg-[#121110] text-white p-3 sm:p-5 rounded-[16px] sm:rounded-[24px] shadow-2xl border border-white/10 animate-scale-in"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <h4 className="font-heading italic font-bold text-sm sm:text-xl text-[#C5E838] tracking-wide mb-2 sm:mb-3">
                        Build your order
                      </h4>

                      <div className="py-1.5 px-3 sm:py-2 sm:px-5 rounded-full border border-white/20 bg-black/40 flex items-center justify-between mb-2 sm:mb-3">
                        <button
                          onClick={() => handleUpdateQuantity(fruit.id, -1)}
                          className="text-white hover:text-[#C5E838] p-1 transition-colors active:scale-75"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={15} className="sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
                        </button>

                        <span className="font-mono font-bold text-sm sm:text-lg text-white">
                          {qty}
                        </span>

                        <button
                          onClick={() => handleUpdateQuantity(fruit.id, 1)}
                          className="text-white hover:text-[#C5E838] p-1 transition-colors active:scale-75"
                          aria-label="Increase quantity"
                        >
                          <Plus size={15} className="sm:w-[18px] sm:h-[18px]" strokeWidth={2.5} />
                        </button>
                      </div>

                      <button
                        onClick={() => handleWhatsAppOrder(fruit)}
                        className="w-full py-2.5 px-2.5 sm:py-3.5 sm:px-4 rounded-full bg-white hover:bg-neutral-100 text-black font-heading font-bold text-[10px] sm:text-xs uppercase tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 transition-all shadow-md active:scale-95 group cursor-pointer"
                      >
                        <svg
                          width="15"
                          height="15"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="sm:w-[18px] sm:h-[18px] shrink-0 group-hover:scale-110 transition-transform"
                        >
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                          <path d="M16 13.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1.1-1.3-1.2-1.5-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4s-.5-1.2-.7-1.7c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.3c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.3-.6 1.5-1.1.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3z" />
                        </svg>
                        <span className="truncate">Order via WhatsApp</span>
                      </button>

                      <p className="text-[9px] sm:text-[11px] text-neutral-400 text-center mt-1.5 sm:mt-2.5 leading-snug font-sans">
                        {totalPacks > 0
                          ? `Cart: ${totalPacks} pack${totalPacks > 1 ? 's' : ''} (₹${totalAmount}) • Sent together via WhatsApp.`
                          : "We'll reply via WhatsApp with the price and delivery information."}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom White Bar */}
                <div className="bg-white text-neutral-900 p-3 sm:p-5 sm:pt-4 min-h-[96px] sm:min-h-[112px] flex items-center justify-between gap-2 sm:gap-3 border-t border-black/5 rounded-b-[20px] sm:rounded-b-[32px] relative z-20">
                  <div className="flex-1 space-y-1 min-w-0 pr-0.5 sm:pr-1">
                    <div className="flex items-baseline gap-1.5 sm:gap-2 whitespace-nowrap">
                      <h3 className="font-heading font-black text-[13px] min-[400px]:text-sm sm:text-xl xl:text-2xl text-neutral-900 tracking-tight leading-none uppercase">
                        {fruit.name}
                      </h3>
                      <div className="flex items-baseline gap-0.5 text-neutral-500 shrink-0">
                        <span className="font-heading font-black text-[11px] sm:text-base xl:text-lg leading-none">
                          {fruit.weightGrams}
                        </span>
                        <span className="font-heading font-bold text-[9px] sm:text-xs uppercase">G</span>
                      </div>
                    </div>
                    <p className="font-heading font-black text-xs sm:text-base text-amber-700 leading-none">
                      ₹{fruit.priceInr}
                    </p>
                    <p className="text-[10px] sm:text-xs text-neutral-600 font-sans leading-snug line-clamp-2 sm:line-clamp-none">
                      {fruit.subTitle}. 100% natural crunch.
                    </p>
                  </div>

                  {isOrderOpen ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setOpenOrderFruitId(null);
                      }}
                      className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-black hover:bg-neutral-800 active:scale-90 text-white flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0"
                      aria-label="Close Order"
                    >
                      <X size={18} className="sm:w-[22px] sm:h-[22px]" strokeWidth={2.5} />
                    </button>
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveFruitIndex(idx);
                        handleOpenOrderCard(fruit.id);
                      }}
                      className="w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#C5E838] border-2 sm:border-[2.5px] border-black text-black hover:scale-105 active:scale-90 flex items-center justify-center transition-all shadow-md cursor-pointer shrink-0 group relative"
                      aria-label={`Open Order for ${fruit.name}`}
                      title="Build your order"
                    >
                      <Plus size={18} strokeWidth={2.5} className="sm:w-6 sm:h-6 group-hover:rotate-90 transition-transform duration-200" />
                      {qty > 0 && (
                        <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-black text-[#C5E838] font-mono font-bold text-[10px] flex items-center justify-center">
                          {qty}
                        </span>
                      )}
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
              className={`h-1.5 rounded-full transition-all duration-300 ${activeFruitIndex === idx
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
