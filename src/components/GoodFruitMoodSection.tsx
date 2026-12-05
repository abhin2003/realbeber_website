import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';
import { ASSET_SPECS } from '../data/fruits';

interface GoodFruitMoodProps {
  showDevSpec: boolean;
  onOrderNowClick: () => void;
  onOpenProduct?: (fruitId: string) => void;
  onOpenBuildOrder?: (fruitId: string) => void;
}

export const GoodFruitMoodSection: React.FC<GoodFruitMoodProps> = ({
  showDevSpec,
  onOrderNowClick,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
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

  // Pause video when outside the viewport and resume when visible
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  return (
    <section
      id="final-showcase"
      ref={sectionRef}
      className="relative bg-[#F8EEDF] overflow-hidden"
    >
      {/* Top Banner Ticker */}
      <div className="w-full bg-[#29231F] text-[#F8EEDF] py-2.5 px-4 sm:px-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:gap-8 text-[10px] sm:text-xs font-mono tracking-wider sm:tracking-widest uppercase text-center">
          <span>★ 100% Real Fruit</span>
          <span className="hidden sm:inline">★ Zero Added Sugar</span>
          <span>★ Sub-Zero Freeze-Dried Crunch</span>
          <span className="hidden md:inline">★ Follow us @realbeber</span>
        </div>
      </div>

      {/* Full-Section Asset 08 Showcase with Corner Headline */}
      <div className="relative w-full bg-[#EAE0CE]">
        {/* Full-Width Original Aspect Ratio Video Container (zero cropping, zero distortion) */}
        <div className="relative w-full aspect-[854/480] flex items-center justify-center overflow-hidden">
          {showDevSpec && (
            <div className="absolute inset-x-4 bottom-4 max-w-md mx-auto z-30 pointer-events-none">
              <DevSpecBadgeDirect
                config={ASSET_SPECS.finalComposition}
                currentStage="Asset 08 Full-Section Ambient Composition"
              />
            </div>
          )}

          {prefersReducedMotion ? (
            <img
              src="/assets/final-composition-poster.webp"
              alt="Fresh mango, jackfruit, chikoo, banana, dried fruit chips, gold ring, and splash ripple"
              width={854}
              height={480}
              loading="lazy"
              className="w-full h-full object-contain select-none"
            />
          ) : (
            <video
              ref={videoRef}
              src="/assets/final-composition.mp4"
              poster="/assets/final-composition-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              disablePictureInPicture
              width={854}
              height={480}
              aria-label="Gently rotating arrangement of mango, jackfruit, chikoo, banana, freeze-dried fruit chips, gold ring, and splash ripple"
              className="w-full h-full object-contain pointer-events-none select-none"
            />
          )}
        </div>

        {/* Closing Headline & Subtitle positioned in Top-Right Corner on Desktop, cleanly centered below on Mobile/Tablet */}
        <div className="lg:absolute lg:top-24 lg:right-14 xl:right-20 z-20 px-5 pt-4 pb-8 sm:py-8 lg:p-0 text-center lg:text-right max-w-md lg:max-w-sm mx-auto lg:mx-0 lg:ml-auto">
          <h2 className="font-serif text-3xl min-[375px]:text-4xl sm:text-5xl lg:text-[62px] xl:text-[72px] tracking-tight text-[#29231F] leading-[1.02]">
            GOOD FRUIT.<br />
            GOOD MOOD.
          </h2>
          <p className="text-xs sm:text-sm text-[#29231F]/80 mt-2.5 sm:mt-3 max-w-xs mx-auto lg:mx-0 lg:ml-auto leading-relaxed">
            Real fruit nutrition engineered for modern snacking. Pure crunch, vibrant taste, zero guilt.
          </p>
        </div>
      </div>

      {/* Footer Container */}
      <footer data-theme="dark" className="w-full bg-[#171514] text-[#F8EEDF] pt-10 sm:pt-12 pb-[max(2.5rem,env(safe-area-inset-bottom))] border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-start md:items-center pb-8 sm:pb-10 border-b border-neutral-800">
            {/* Brand Logo: Official Real Beber &co. Logo */}
            <div className="md:col-span-4 space-y-2.5">
              <img
                src="/assets/realbeber-logo-white.png"
                alt="Real Beber &co."
                className="h-10 sm:h-12 w-auto object-contain"
              />
              <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                Pure freeze-dried fruit crisps. 100% natural, no additives, no added sugars.
              </p>
            </div>

            {/* Navigation Column 1 & 2 */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4 text-xs sm:text-sm md:text-xs w-full">
              <div className="space-y-1.5 sm:space-y-2">
                <a href="#fruit-worlds" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">Products</a>
                <a href="#process-steps" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">Process</a>
                <a href="#contact" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">Contact</a>
              </div>
              <div className="space-y-1.5 sm:space-y-2">
                <a href="#about" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">About Us</a>
                <a href="#shop" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">Shop</a>
                <a href="#press" className="block py-0.5 text-neutral-400 hover:text-white transition-colors">Press</a>
              </div>
            </div>

            {/* ORDER NOW Action & Socials */}
            <div className="md:col-span-4 flex flex-col items-stretch sm:items-start md:items-end space-y-4 w-full">
              <button
                onClick={onOrderNowClick}
                className="relative group w-full sm:w-auto px-10 py-3.5 sm:py-4 rounded-full font-heading font-extrabold text-sm uppercase tracking-wider text-neutral-900 bg-gradient-to-r from-amber-300 via-orange-400 to-amber-200 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-300 overflow-hidden cursor-pointer flex items-center justify-center"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>ORDER NOW</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white/30 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>

              <div className="flex items-center justify-center sm:justify-start md:justify-end gap-5 text-neutral-400 text-xs">
                <a href="#" className="py-1 hover:text-amber-300 transition-colors">Instagram</a>
                <a href="#" className="py-1 hover:text-amber-300 transition-colors">Twitter</a>
                <a href="#" className="py-1 hover:text-amber-300 transition-colors">Dribbble</a>
              </div>
            </div>
          </div>

          {/* Bottom Copyright */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] sm:text-xs text-neutral-500 font-mono text-center sm:text-left">
            <span>Copyright © 2026 Realbeber. All rights reserved.</span>
            <div className="flex items-center gap-4">
              <a href="#" className="py-1 hover:underline">Privacy Policy</a>
              <a href="#" className="py-1 hover:underline">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};
