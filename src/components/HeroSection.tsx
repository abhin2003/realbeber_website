import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AssetPlaceholder } from './AssetPlaceholder';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';
import { ASSET_SPECS } from '../data/fruits';

interface HeroSectionProps {
  showDevSpec: boolean;
  onGetNowClick: () => void;
  onOrderNowClick: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export const HeroSection: React.FC<HeroSectionProps> = ({
  showDevSpec,
  onGetNowClick,
  onOrderNowClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const transformVideoRef = useRef<HTMLVideoElement>(null);

  const targetTimeRef = useRef(0);
  const smoothedTimeRef = useRef(0);
  const durationRef = useRef(5);
  const rafIdRef = useRef<number | null>(null);

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isTransformReady, setIsTransformReady] = useState(false);

  const scrollToTransformation = () => {
    const el = document.getElementById('transformation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const heroVideo = heroVideoRef.current;
    const transformVideo = transformVideoRef.current;
    if (!transformVideo) return;

    // Ensure Asset 02 never auto-plays; strictly scroll-scrubbed
    transformVideo.pause();

    const getScrollProgress = () => {
      const container = containerRef.current;
      if (!container) return 0;
      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return 0;
      return clamp01(-rect.top / scrollableDistance);
    };

    const syncFromScroll = () => {
      const p = getScrollProgress();
      setScrollProgress(p);

      // Keep Asset 02 parked at frame 0 during initial Hero crossfade (0..0.14),
      // then scrub smoothly from 0 -> end across 0.14..1.00
      const scrubFraction = clamp01((p - 0.14) / 0.86);
      const maxScrubTime = Math.max(0, durationRef.current - 1 / 30);
      targetTimeRef.current = scrubFraction * maxScrubTime;

      // Pause background Hero loop once fully transitioned into Asset 02, resume when scrolling back up
      if (heroVideo) {
        if (p >= 0.18 && !heroVideo.paused) {
          heroVideo.pause();
        } else if (p < 0.18 && heroVideo.paused) {
          heroVideo.play().catch(() => {});
        }
      }
    };

    const scrubStep = () => {
      const v = transformVideoRef.current;
      if (v && v.readyState >= 1) {
        const target = targetTimeRef.current;
        const diff = target - smoothedTimeRef.current;

        if (Math.abs(diff) < 0.008) {
          smoothedTimeRef.current = target;
        } else {
          smoothedTimeRef.current += diff * 0.35;
        }

        const desired = smoothedTimeRef.current;
        if (!v.seeking && Math.abs(v.currentTime - desired) > 0.008) {
          v.currentTime = desired;
        }

        if (
          Math.abs(target - smoothedTimeRef.current) > 0.002 ||
          Math.abs(v.currentTime - target) > 0.01
        ) {
          rafIdRef.current = requestAnimationFrame(scrubStep);
          return;
        }
      }

      rafIdRef.current = null;
    };

    const ensureScrubLoop = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = requestAnimationFrame(scrubStep);
      }
    };

    const handleScroll = () => {
      syncFromScroll();
      ensureScrubLoop();
    };

    const handleLoadedMetadata = () => {
      if (Number.isFinite(transformVideo.duration) && transformVideo.duration > 0) {
        durationRef.current = transformVideo.duration;
      }
      transformVideo.pause();
      syncFromScroll();
      smoothedTimeRef.current = targetTimeRef.current;
      if (Math.abs(transformVideo.currentTime - targetTimeRef.current) > 0.008) {
        transformVideo.currentTime = targetTimeRef.current;
      }
    };

    const handleLoadedData = () => {
      setIsTransformReady(true);
      syncFromScroll();
      ensureScrubLoop();
    };

    const handleSeeked = () => {
      if (Math.abs(transformVideo.currentTime - targetTimeRef.current) > 0.012) {
        ensureScrubLoop();
      }
    };

    transformVideo.addEventListener('loadedmetadata', handleLoadedMetadata);
    transformVideo.addEventListener('loadeddata', handleLoadedData);
    transformVideo.addEventListener('seeked', handleSeeked);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    if (transformVideo.readyState >= 1) {
      handleLoadedMetadata();
    }
    if (transformVideo.readyState >= 2) {
      handleLoadedData();
    } else {
      transformVideo.load();
    }

    syncFromScroll();

    return () => {
      transformVideo.removeEventListener('loadedmetadata', handleLoadedMetadata);
      transformVideo.removeEventListener('loadeddata', handleLoadedData);
      transformVideo.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, []);

  // Visual transition curves connecting Hero (0.00) -> Transformation (0.16..1.00)
  const blendToTransform = clamp01((scrollProgress - 0.02) / 0.14); // 0 -> 1 over 2%..16%
  const heroUiOpacity = clamp01(1 - scrollProgress / 0.12); // fades cleanly before mango starts splitting
  const heroUiLiftPx = -scrollProgress * 220;
  const phase2Opacity = clamp01((scrollProgress - 0.14) / 0.10); // fades in smoothly once Hero fades out
  const phase2ShiftPx = (1 - phase2Opacity) * 24;
  const scrubFraction = clamp01((scrollProgress - 0.14) / 0.86);

  return (
    <section
      ref={containerRef}
      aria-label="Hero and Mango Transformation"
      className="relative h-[260svh] lg:h-[380vh] bg-[#ECE2D0]"
    >
      {/* Anchor for navbar "Process" & Hero SCROLL button right where Hero dissolves into Asset 02 */}
      <div
        id="transformation"
        className="absolute top-[16%] inset-x-0 h-px pointer-events-none"
        aria-hidden="true"
      />

      {/* Unified Sticky Viewport: Hero Mango Loop dissolves seamlessly into Scroll-Scrubbed Asset 02 */}
      <div className="sticky top-0 h-[100dvh] lg:h-screen w-full overflow-hidden flex flex-col justify-between pt-16 sm:pt-20 lg:pt-24 pb-3 sm:pb-8 lg:pb-16">
        {/* Adaptive Background Layer: Cream (#ECE2D0) -> Asset 02 Sage-Green/Coral Studio Gradient */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ backgroundColor: '#ECE2D0' }}
        />
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            opacity: blendToTransform,
            background:
              'linear-gradient(120deg, #C7D0B9 0%, #B8C6AE 24%, #DFD0BF 52%, #DDA88F 78%, #D47F6B 100%)',
          }}
        />

        {/* Shared Dual-Video Stage: Pinned Full-Bleed on Desktop (16:9), Identical Scale & Position on Mobile/Tablet */}
        <div
          className="max-lg:absolute max-lg:top-[48%] max-lg:-translate-y-1/2 max-lg:inset-x-0 max-lg:w-full max-lg:h-[40dvh] min-[375px]:max-lg:h-[45dvh] sm:max-lg:h-[52dvh] mobile-video-feather lg:inset-0 lg:absolute lg:h-full z-0 pointer-events-none overflow-hidden"
        >
          {/* Layer A: Hero Mango Infinite Loop (Muted, Autoplay, Loop, PlaysInline) */}
          <video
            ref={heroVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/assets/hero-mango-poster.webp"
            width={1920}
            height={1080}
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{ opacity: 1 - blendToTransform }}
          >
            <source src="/assets/hero-mango.mp4" type="video/mp4" />
            <source src="/assets/hero-mango.webm" type="video/webm" />
          </video>

          {/* Layer B: Asset 02 Mango Transformation (Paused, Scroll-Scrubbed Frame-by-Frame) */}
          <div
            className="absolute inset-0 w-full h-full"
            style={{ opacity: blendToTransform }}
          >
            <img
              src="/assets/mango-transform-poster.webp"
              alt="Fresh glossy mango before transformation"
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-200 ${
                isTransformReady ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <video
              ref={transformVideoRef}
              src="/assets/mango-transform.mp4"
              poster="/assets/mango-transform-poster.webp"
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              width={1280}
              height={720}
              className="relative w-full h-full object-cover object-center"
            />
          </div>

          {/* Soft ultra-wide edge feathering on desktop */}
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#ECE2D0]/60 to-transparent"
            style={{ opacity: 1 - blendToTransform }}
          />
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#ECE2D0]/40 to-transparent"
            style={{ opacity: 1 - blendToTransform }}
          />
        </div>

        {/* Hero UI Overlay: Visible at Scroll Top, Fades Smoothly Out as Mango Splits */}
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-6 w-full max-lg:h-full max-lg:flex max-lg:flex-col max-lg:justify-between lg:my-auto lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center relative z-10 ${
            heroUiOpacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{
            opacity: heroUiOpacity,
            transform: `translate3d(0, ${heroUiLiftPx}px, 0)`,
          }}
        >
          {/* Left Column: Headline, Description & Call To Action */}
          <div className="lg:col-span-4 text-left flex flex-col items-start max-lg:flex-1 max-lg:justify-between max-lg:pb-2 lg:space-y-6">
            <div className="flex flex-col select-none">
              {/* Line 1: FRUIT in italics with proper yellow round loop BEHIND text */}
              <div className="relative inline-block self-start">
                <svg
                  viewBox="0 0 240 85"
                  className="absolute -top-2 sm:-top-3.5 -left-3 sm:-left-4 w-[122%] h-[130%] pointer-events-none overflow-visible z-0"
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
                <h1 className="font-heading font-black italic text-[42px] min-[375px]:text-[50px] sm:text-6xl lg:text-[78px] leading-[0.88] lg:leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                  FRUIT
                </h1>
              </div>

              {/* Line 2: JUST GOT (upright with small space in front of JUST) */}
              <div className="pl-3 min-[375px]:pl-4 sm:pl-6 my-0.5 sm:my-1">
                <h1 className="font-heading font-black text-[42px] min-[375px]:text-[50px] sm:text-6xl lg:text-[78px] leading-[0.88] lg:leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                  JUST GOT
                </h1>
              </div>

              {/* Line 3: FUN. in italics with proper yellow round loop BEHIND text */}
              <div className="relative inline-block self-start">
                <svg
                  viewBox="0 0 240 85"
                  className="absolute -top-2 sm:-top-2.5 -left-3 sm:-left-4 w-[124%] h-[132%] pointer-events-none overflow-visible z-0"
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
                <h1 className="font-heading font-black italic text-[42px] min-[375px]:text-[50px] sm:text-6xl lg:text-[78px] leading-[0.88] lg:leading-[0.92] tracking-tighter text-[#29231F] relative z-10">
                  FUN.
                </h1>
              </div>
            </div>

            <p className="hidden lg:block text-sm sm:text-base text-[#29231F]/80 max-w-sm leading-relaxed font-normal">
              100% natural, peak-harvest tropical fruits freeze-dried to lock in maximum crunch, authentic vibrant flavor, and pure cellular nutrition.
            </p>

            <button
              onClick={onGetNowClick}
              className="group px-7 py-3 sm:px-8 sm:py-3.5 rounded-full bg-[#29231F] text-[#F8EEDF] text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl flex items-center gap-2.5 sm:gap-3 cursor-pointer"
            >
              <span>GET NOW</span>
              <ArrowRight size={14} className="sm:w-[15px] sm:h-[15px] group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Center Column: Clear Stage for Mango */}
          <div className="hidden lg:flex lg:col-span-5 items-center justify-center relative">
            <div className="w-full min-h-[460px]" />
          </div>

          {/* Right Column: Key Feature Callouts & Social Links */}
          <div className="lg:col-span-3 flex flex-col justify-center items-center lg:items-end text-center lg:text-right space-y-2 lg:space-y-8 pb-14 sm:pb-16 lg:pb-0">
            {/* Single-line clean mobile tagline matching reference */}
            <p className="lg:hidden font-heading font-semibold text-xs min-[375px]:text-[13px] sm:text-sm text-[#29231F]/85 tracking-tight">
              100% Real Fruit. No Additives.{' '}
              <span className="text-amber-600 font-bold">Just Pure Crunch.</span>
            </p>

            <div className="hidden lg:block space-y-1.5">
              <h3 className="font-heading font-bold text-lg sm:text-xl text-[#29231F]">
                100% Real Fruit.
              </h3>
              <p className="font-heading font-bold text-lg sm:text-xl text-[#29231F]/90">
                No Additives.
              </p>
              <p className="font-heading font-bold text-lg sm:text-xl text-amber-600">
                Just Pure Crunch.
              </p>
            </div>

            <p className="hidden lg:block text-xs text-[#29231F]/70 max-w-[220px] leading-normal">
              Zero added sugars, no preservatives, non-GMO, and gluten-free.
            </p>

            {/* Social Icons matching reference */}
            <div className="hidden lg:flex items-center gap-4 text-[#29231F]/80">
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
        <div
          className={`max-lg:absolute max-lg:bottom-3 max-lg:inset-x-0 lg:relative z-10 flex flex-col items-center justify-center lg:mt-4 ${
            heroUiOpacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{
            opacity: heroUiOpacity,
            transform: `translate3d(0, ${heroUiLiftPx * 0.6}px, 0)`,
          }}
        >
          <button
            onClick={scrollToTransformation}
            className="group flex flex-col items-center gap-1 sm:gap-1.5 text-[#29231F]/70 hover:text-[#29231F] transition-all cursor-pointer"
            aria-label="Scroll to mango transformation"
          >
            <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border-2 border-[#29231F]/40 group-hover:border-[#29231F] flex items-start justify-center p-1 sm:p-1.5 transition-colors">
              <div className="w-1 h-2 sm:w-1.5 sm:h-2.5 rounded-full bg-[#29231F] animate-bounce" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest font-semibold uppercase group-hover:tracking-[0.2em] transition-all">
              SCROLL
            </span>
          </button>
        </div>

        {/* Phase 02 Texts Overlay: Appears Smoothly During Asset 02 Scroll Transformation */}
        <div
          className={`absolute inset-0 z-10 flex flex-col lg:justify-center justify-between pt-20 sm:pt-24 pb-5 sm:pb-8 lg:py-0 px-5 sm:px-6 ${
            phase2Opacity <= 0.05 ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
          style={{
            opacity: phase2Opacity,
            transform: `translate3d(0, ${phase2ShiftPx}px, 0)`,
          }}
        >
          <div className="max-w-[1400px] mx-auto w-full flex-1 lg:flex-none flex flex-col justify-between lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
            {/* Left Text: FRESH TO CRISPY. */}
            <div className="lg:col-span-3 text-left space-y-2 sm:space-y-3 lg:space-y-5 max-w-md lg:max-w-[300px]">
              <div>
                <span className="text-[11px] sm:text-xs font-mono font-bold text-[#29231F]/65 uppercase tracking-widest block mb-1">
                  Phase 02 — Technology
                </span>
                <h2 className="font-heading font-black text-[34px] min-[375px]:text-[38px] sm:text-5xl lg:text-6xl text-[#29231F] leading-[0.9] lg:leading-[0.92] tracking-tighter">
                  FRESH<br className="hidden lg:inline" />{' '}
                  TO<br />
                  CRISPY.
                </h2>
              </div>

              <p className="text-xs sm:text-sm text-[#29231F]/80 leading-relaxed max-w-sm lg:max-w-none">
                Witness how our gentle freeze-drying technology takes whole sun-ripened fruit and turns it into airy, brittle crunch without frying or baking.
              </p>
            </div>

            {/* Center Spacer: Leaves Mango-to-Chips Video Unobstructed */}
            <div className="hidden lg:block lg:col-span-6" />

            {/* Right Text: Real Fruit Metrics & Order Button */}
            <div className="lg:col-span-3 text-left space-y-2 sm:space-y-3 lg:space-y-6 max-w-md lg:max-w-[300px] lg:ml-auto">
              <div className="space-y-0.5 sm:space-y-1">
                <h3 className="font-heading font-extrabold text-lg min-[375px]:text-xl sm:text-2xl text-[#29231F]">
                  100% Real Fruit. <span className="lg:hidden font-bold text-[#29231F]/90">No Additives.</span>
                </h3>
                <p className="hidden lg:block font-heading font-bold text-lg sm:text-xl text-[#29231F]/90">
                  No Additives.
                </p>
                <p className="font-heading font-bold text-base min-[375px]:text-lg sm:text-xl text-amber-700">
                  Just Pure Crunch.
                </p>
              </div>

              <p className="hidden min-[375px]:block text-xs text-[#29231F]/75 leading-relaxed">
                Standard dehydrating bakes out vitamins and leaves fruit chewy. Our cold-vacuum process preserves 97% of vitamins, natural sweetness, and antioxidants.
              </p>

              <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4 pt-1">
                <a
                  href="#process-steps"
                  className="text-xs font-bold text-[#29231F] underline underline-offset-4 hover:text-amber-700 transition-colors flex items-center gap-1"
                >
                  <span>Read Process</span>
                  <ArrowRight size={12} />
                </a>

                <button
                  onClick={onOrderNowClick}
                  className="px-6 py-2.5 rounded-full bg-neutral-900 text-[#F8EEDF] text-xs font-bold tracking-wider uppercase hover:bg-neutral-800 hover:shadow-lg transition-all cursor-pointer"
                >
                  ORDER NOW
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dev Spec Overlay if Asset Ledger spec mode is toggled */}
        {showDevSpec && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[340px] z-30 pointer-events-none">
            {scrollProgress < 0.14 ? (
              <AssetPlaceholder
                config={ASSET_SPECS.heroMango}
                showDevSpec={true}
                customContent={<div className="h-24" />}
              />
            ) : (
              <DevSpecBadgeDirect
                config={ASSET_SPECS.transformationSequence}
                currentStage="Hero -> Asset 02 Scrub"
                progress={scrubFraction}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};
