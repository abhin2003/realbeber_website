import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, Pause, RotateCcw } from 'lucide-react';
import { ASSET_SPECS } from '../data/fruits';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';

interface MangoTransformationProps {
  showDevSpec: boolean;
  onGetNowClick: () => void;
  onOrderNowClick: () => void;
}

export const MangoTransformationSection: React.FC<MangoTransformationProps> = ({
  showDevSpec,
  onGetNowClick,
  onOrderNowClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0); // 0 to 1
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  // Monitor scroll progression through this section
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress across scrollable distance
      const totalDistance = rect.height - windowHeight;
      if (totalDistance <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalDistance));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-play demo mode if user wants to watch the transition
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setScrollProgress((prev) => {
        if (prev >= 1) return 0;
        return Math.min(1, prev + 0.015);
      });
    }, 40);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Determine current transformation stage (0 to 3)
  const currentStage =
    scrollProgress < 0.28
      ? 0 // Whole Mango
      : scrollProgress < 0.58
      ? 1 // Slicing & Cubing
      : scrollProgress < 0.82
      ? 2 // Freeze-Drying Sublimation
      : 3; // Crispy Freeze-Dried Chips & Burst

  const stageLabels = [
    { title: '1. Whole Mango', sub: 'Sun-ripened & hand-picked' },
    { title: '2. Precision Cut', sub: 'Sliced into juicy wedges' },
    { title: '3. Vacuum Sublimation', sub: 'Ice sublimates at -40°C' },
    { title: '4. Pure Crispy Crunch', sub: 'Porous, airy freeze-dried chips' },
  ];

  return (
    <div
      id="transformation"
      ref={containerRef}
      className="relative min-h-[260vh] bg-[#F8EEDF]"
    >
      {/* Sticky Fullscreen Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        
        {/* Organic wavy background split matching video frame:
            Left is fresh leaf green, Right is warm coral/peach */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="w-full h-full opacity-90"
          >
            <defs>
              <linearGradient id="waveGreen" x1="0%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor="#CDE5CE" />
                <stop offset="60%" stopColor="#B3DCB5" />
                <stop offset="100%" stopColor="#9BCB9F" />
              </linearGradient>
              <linearGradient id="waveCoral" x1="50%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F9D2C4" />
                <stop offset="50%" stopColor="#F7B29F" />
                <stop offset="100%" stopColor="#F29A84" />
              </linearGradient>
            </defs>

            {/* Left green wave shape */}
            <path
              d="M0 0 L480 0 C420 220 380 400 480 620 C540 760 480 840 420 900 L0 900 Z"
              fill="url(#waveGreen)"
              opacity="0.85"
            />
            {/* Bottom green accent wave */}
            <path
              d="M0 650 C120 620 220 680 260 780 C300 870 200 900 0 900 Z"
              fill="#82BA87"
              opacity="0.4"
            />

            {/* Right coral wave shape */}
            <path
              d="M1440 0 L880 0 C960 180 1020 320 940 520 C880 680 940 820 1020 900 L1440 900 Z"
              fill="url(#waveCoral)"
              opacity="0.75"
            />
          </svg>
        </div>

        {/* Section Top Header Bar */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full pt-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping" />
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-[#29231F]/80">
              Interactive Scroll Metamorphosis
            </span>
          </div>

          {/* Interactive Scrub & Play Controls */}
          <div className="flex items-center gap-3 bg-white/70 backdrop-blur-md px-4 py-2 rounded-full border border-black/10 shadow-sm">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="p-1.5 rounded-full hover:bg-black/10 text-neutral-800 transition-colors"
              title={isAutoPlaying ? 'Pause Auto-Scrub' : 'Auto-Play Sequence'}
            >
              {isAutoPlaying ? <Pause size={14} /> : <Play size={14} />}
            </button>
            <button
              onClick={() => setScrollProgress(0)}
              className="p-1.5 rounded-full hover:bg-black/10 text-neutral-800 transition-colors"
              title="Reset to State 1"
            >
              <RotateCcw size={14} />
            </button>
            <span className="text-[11px] font-mono text-neutral-600 font-medium">
              {(scrollProgress * 100).toFixed(0)}%
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.005"
              value={scrollProgress}
              onChange={(e) => setScrollProgress(parseFloat(e.target.value))}
              className="w-24 sm:w-32 h-1.5 bg-neutral-300 rounded-lg appearance-none cursor-pointer accent-[#29231F]"
            />
          </div>
        </div>

        {/* Central Content Grid: Left Text, Center Animation, Right Text */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text: FRESH TO CRISPY */}
          <div className="lg:col-span-3 text-left space-y-5">
            <div>
              <span className="text-xs font-mono font-bold text-[#29231F]/60 uppercase tracking-widest block mb-1">
                Phase 02 — Technology
              </span>
              <h2 className="font-heading font-black text-5xl sm:text-6xl text-[#29231F] leading-[0.92] tracking-tighter">
                FRESH<br />
                TO<br />
                CRISPY.
              </h2>
            </div>

            <p className="text-sm text-[#29231F]/80 leading-relaxed">
              Witness how our gentle freeze-drying technology takes whole sun-ripened fruit and turns it into airy, brittle crunch without frying or baking.
            </p>

            <button
              onClick={onGetNowClick}
              className="px-6 py-3 rounded-full bg-[#29231F] text-[#F8EEDF] text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2"
            >
              <span>GET NOW</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* Center Stage: Interactive Transformation Sequence Visual */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-[540px] aspect-square flex items-center justify-center">
              
              {/* Dev Spec Badge if active */}
              {showDevSpec && (
                <DevSpecBadgeDirect
                  config={ASSET_SPECS.transformationSequence}
                  currentStage={stageLabels[currentStage].title}
                  progress={scrollProgress}
                />
              )}

              {/* Transformation Visual Canvas / SVG Sequence */}
              <TransformationCanvas progress={scrollProgress} stage={currentStage} />
            </div>

            {/* Stage Timeline Navigation Pills */}
            <div className="flex items-center gap-2 mt-4 bg-white/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-black/5">
              {stageLabels.map((stg, idx) => (
                <button
                  key={stg.title}
                  onClick={() => setScrollProgress(idx / 3)}
                  className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-all ${
                    currentStage === idx
                      ? 'bg-[#29231F] text-white shadow'
                      : 'text-neutral-600 hover:text-black hover:bg-black/5'
                  }`}
                >
                  {stg.title.split('. ')[1]}
                </button>
              ))}
            </div>
          </div>

          {/* Right Text: Real Fruit Metrics & Order Button */}
          <div className="lg:col-span-3 text-left space-y-6">
            <div className="space-y-1">
              <h3 className="font-heading font-extrabold text-2xl text-[#29231F]">
                100% Real Fruit.
              </h3>
              <p className="font-heading font-bold text-xl text-[#29231F]/90">
                No Additives.
              </p>
              <p className="font-heading font-bold text-xl text-amber-700">
                Just Pure Crunch.
              </p>
            </div>

            <p className="text-xs text-[#29231F]/70 leading-relaxed">
              Standard dehydrating bakes out vitamins and leaves fruit chewy. Our cold-vacuum process preserves 97% of vitamins, natural sweetness, and antioxidants.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2">
              <a
                href="#process-steps"
                className="text-xs font-bold text-[#29231F] underline underline-offset-4 hover:text-amber-700 transition-colors flex items-center gap-1"
              >
                <span>Read Process</span>
                <ArrowRight size={12} />
              </a>

              <button
                onClick={onOrderNowClick}
                className="px-6 py-2.5 rounded-full bg-neutral-900 text-[#F8EEDF] text-xs font-bold tracking-wider uppercase hover:bg-neutral-800 hover:shadow-lg transition-all"
              >
                ORDER NOW
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Progress Bar Track */}
        <div className="relative z-20 w-full bg-black/5 h-1.5">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-orange-500 transition-all duration-100"
            style={{ width: `${scrollProgress * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

// Canvas / SVG Transformation Renderer representing the 4 metamorphic stages
const TransformationCanvas: React.FC<{ progress: number; stage?: number }> = ({
  progress,
}) => {
  // Interpolation variables
  const wholeScale = Math.max(0, 1 - progress * 1.3);
  const wholeOpacity = Math.max(0, 1 - progress * 2.2);

  const sliceScale = Math.min(1.1, progress * 1.4);
  const sliceOpacity = progress > 0.15 && progress < 0.75 ? 1 : 0;

  const freezeEffect = progress > 0.45 && progress < 0.85 ? (progress - 0.45) / 0.4 : 0;

  const chipsScale = Math.min(1, Math.max(0, (progress - 0.5) * 2));
  const chipsOpacity = Math.max(0, (progress - 0.45) * 2.2);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Dynamic Background Aura */}
      <div
        className="absolute w-[80%] h-[80%] rounded-full transition-all duration-500 blur-2xl"
        style={{
          background:
            progress < 0.3
              ? 'radial-gradient(circle, rgba(255,184,46,0.4) 0%, transparent 70%)'
              : progress < 0.7
              ? 'radial-gradient(circle, rgba(108,212,255,0.35) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(255,107,74,0.4) 0%, transparent 70%)',
        }}
      />

      {/* STAGE 1: Whole Fresh Mango */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-transform duration-100"
        style={{
          opacity: wholeOpacity,
          transform: `scale(${wholeScale}) translateY(${progress * -40}px)`,
          pointerEvents: wholeOpacity <= 0 ? 'none' : 'auto',
        }}
      >
        <svg viewBox="0 0 360 420" className="w-[320px] drop-shadow-2xl">
          <defs>
            <linearGradient id="tfGrad" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#E94F37" />
              <stop offset="40%" stopColor="#FF7733" />
              <stop offset="70%" stopColor="#FFA600" />
              <stop offset="100%" stopColor="#87B328" />
            </linearGradient>
          </defs>
          <path d="M175 70 C175 45 190 25 195 20 C188 25 170 50 168 75 Z" fill="#52391C" />
          <path d="M185 50 C220 25 265 35 290 75 C260 75 220 65 185 50 Z" fill="#2E7D32" />
          <path
            d="M180 70 
               C270 75 320 160 310 270 
               C300 360 230 410 170 400 
               C110 390 60 320 65 220 
               C70 120 120 65 180 70 Z"
            fill="url(#tfGrad)"
          />
          {/* Dew droplets */}
          <circle cx="190" cy="160" r="4" fill="white" opacity="0.8" />
          <circle cx="210" cy="190" r="3" fill="white" opacity="0.75" />
          <circle cx="170" cy="220" r="4.5" fill="white" opacity="0.7" />
        </svg>
      </div>

      {/* STAGE 2: Mango Sliced into Wedges & Hedgehog */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-all duration-200"
        style={{
          opacity: sliceOpacity,
          transform: `scale(${sliceScale})`,
          pointerEvents: sliceOpacity <= 0 ? 'none' : 'auto',
        }}
      >
        <svg viewBox="0 0 400 400" className="w-[340px] drop-shadow-xl overflow-visible">
          {/* Central Hedgehog mango half */}
          <g transform={`translate(${progress * 15}, ${progress * -10})`}>
            <ellipse cx="200" cy="200" rx="85" ry="65" fill="#FFA500" stroke="#FF7700" strokeWidth="2" />
            {/* Grid cut lines */}
            <line x1="140" y1="170" x2="260" y2="170" stroke="#E66A00" strokeWidth="2.5" />
            <line x1="130" y1="200" x2="270" y2="200" stroke="#E66A00" strokeWidth="2.5" />
            <line x1="140" y1="230" x2="260" y2="230" stroke="#E66A00" strokeWidth="2.5" />
            <line x1="170" y1="150" x2="170" y2="250" stroke="#E66A00" strokeWidth="2.5" />
            <line x1="200" y1="140" x2="200" y2="260" stroke="#E66A00" strokeWidth="2.5" />
            <line x1="230" y1="150" x2="230" y2="250" stroke="#E66A00" strokeWidth="2.5" />
          </g>

          {/* Sliced wedges flying outward */}
          <path
            d="M80 120 C110 100 150 140 120 180 C90 160 70 140 80 120 Z"
            fill="#FF8C00"
            transform={`translate(${progress * -30}, ${progress * -20}) rotate(-15 100 140)`}
          />
          <path
            d="M280 110 C320 90 350 130 330 160 C300 150 270 130 280 110 Z"
            fill="#FFA500"
            transform={`translate(${progress * 30}, ${progress * -25}) rotate(20 300 130)`}
          />
        </svg>
      </div>

      {/* STAGE 3: Sublimation Frost / Vapor Crystal Effect */}
      {freezeEffect > 0 && (
        <div
          className="absolute inset-0 pointer-events-none flex items-center justify-center transition-opacity"
          style={{ opacity: freezeEffect }}
        >
          <div className="absolute w-[75%] h-[75%] rounded-full border-2 border-cyan-300/40 animate-ping" />
          <svg viewBox="0 0 300 300" className="w-[300px] text-cyan-400">
            {/* Ice snowflake & sublimation vapor clouds */}
            <circle cx="150" cy="150" r="80" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" className="animate-spin-slow" />
            <path d="M150 70 L150 230 M70 150 L230 150" stroke="currentColor" strokeWidth="2" />
            <path d="M95 95 L205 205 M95 205 L205 95" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
      )}

      {/* STAGE 4: Exploding Freeze-Dried Crisps & Chips Final State */}
      <div
        className="absolute inset-0 flex items-center justify-center transition-all duration-300"
        style={{
          opacity: chipsOpacity,
          transform: `scale(${chipsScale})`,
          pointerEvents: chipsOpacity <= 0 ? 'none' : 'auto',
        }}
      >
        <svg viewBox="0 0 450 450" className="w-full max-w-[420px] drop-shadow-2xl overflow-visible">
          {/* Central mango crisp hedgehog */}
          <g transform="translate(180, 210) scale(1.1)">
            <ellipse cx="0" cy="0" rx="65" ry="50" fill="#FFA500" stroke="#D96E00" strokeWidth="2" />
            {/* Porous freeze-dried texture spots */}
            <circle cx="-25" cy="-15" r="3" fill="#D96E00" opacity="0.6" />
            <circle cx="-10" cy="10" r="4" fill="#D96E00" opacity="0.6" />
            <circle cx="15" cy="-5" r="3.5" fill="#D96E00" opacity="0.6" />
            <circle cx="30" cy="15" r="3" fill="#D96E00" opacity="0.6" />
          </g>

          {/* Golden Mango Chips bursting out */}
          <path
            d="M60 140 C100 120 130 160 100 200 C70 180 50 160 60 140 Z"
            fill="#FF7733"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"
          />
          <path
            d="M310 130 C350 110 380 150 350 190 C320 180 300 150 310 130 Z"
            fill="#FFA600"
            filter="drop-shadow(0 4px 6px rgba(0,0,0,0.15))"
          />
          <path
            d="M90 280 C120 250 150 290 130 330 C100 320 80 300 90 280 Z"
            fill="#E65100"
          />
          <path
            d="M300 290 C330 260 370 290 350 330 C320 330 290 310 300 290 Z"
            fill="#FFB300"
          />

          {/* Sliced Banana Coin Chips */}
          <g transform="translate(200, 70)">
            <circle cx="18" cy="18" r="18" fill="#FFF4B8" stroke="#E3B330" strokeWidth="2" />
            <circle cx="18" cy="18" r="5" fill="#D4A120" opacity="0.5" />
          </g>
          <g transform="translate(190, 360)">
            <circle cx="16" cy="16" r="16" fill="#FFF4B8" stroke="#E3B330" strokeWidth="2" />
            <circle cx="16" cy="16" r="4" fill="#D4A120" opacity="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
};
