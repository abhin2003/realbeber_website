import React, { useEffect, useRef, useState } from 'react';
import { Snowflake, Wind, Sparkles } from 'lucide-react';
import { PROCESS_STEPS, ASSET_SPECS } from '../data/fruits';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';

interface ProcessSectionProps {
  showDevSpec: boolean;
  onSelectPouch?: (fruitId: string) => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  showDevSpec,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const activeStep = PROCESS_STEPS[activeStepIndex];

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Pause video when outside the viewport, keep slowed playbackRate (0.62x), and resume when visible
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || prefersReducedMotion) return;

    const applySpeed = () => {
      video.defaultPlaybackRate = 0.62;
      video.playbackRate = 0.62;
    };

    applySpeed();
    video.addEventListener('loadedmetadata', applySpeed);
    video.addEventListener('play', applySpeed);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          applySpeed();
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(section);
    return () => {
      video.removeEventListener('loadedmetadata', applySpeed);
      video.removeEventListener('play', applySpeed);
      observer.disconnect();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      id="process-steps"
      ref={sectionRef}
      data-theme="dark"
      className="relative py-14 sm:py-16 lg:py-20 bg-[#0B0B08] text-[#F8EEDF] overflow-hidden"
    >
      <div className="max-w-[1720px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
        {/* Mobile/Tablet Section Heading (above product showcase) */}
        <div className="lg:hidden text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            <span className="text-[11px] sm:text-xs font-mono tracking-widest text-neutral-400 uppercase">
              Sub-Zero Freeze-Drying Engineering
            </span>
          </div>
          <h2 className="font-heading font-black text-3xl min-[375px]:text-4xl sm:text-5xl tracking-tight text-white uppercase">
            THE PROCESS
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-6 items-center">
          {/* Left / Main Visual Area: Attached Asset 07 Video (1108x830, object-contain, near-black blend) */}
          <div className="lg:col-span-7 xl:col-span-8 flex items-center justify-center relative">
            {showDevSpec && (
              <div className="absolute inset-x-0 bottom-2 z-30 pointer-events-none">
                <DevSpecBadgeDirect
                  config={ASSET_SPECS.processOrbit}
                  currentStage={`Step ${activeStepIndex + 1}: ${activeStep.title}`}
                />
              </div>
            )}

            <div className="w-full max-w-[680px] lg:max-w-[1120px] lg:w-[calc(100%+3.5rem)] lg:-ml-10 aspect-[1108/830] flex items-center justify-center [mask-image:radial-gradient(ellipse_96%_96%_at_50%_50%,black_80%,transparent_100%)]">
              {prefersReducedMotion ? (
                <img
                  src="/assets/process-packets-poster.webp"
                  alt="Four Realbeber freeze-dried fruit packets surrounded by floating fruit chips"
                  width={1108}
                  height={830}
                  loading="lazy"
                  className="w-full h-full object-contain select-none"
                />
              ) : (
                <video
                  ref={videoRef}
                  src="/assets/process-packets.mp4"
                  poster="/assets/process-packets-poster.webp"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  width={1108}
                  height={830}
                  aria-label="Four floating Realbeber freeze-dried fruit pouches with mango chips, banana chips, and chikoo halves"
                  className="w-full h-full object-contain pointer-events-none select-none"
                />
              )}
            </div>
          </div>

          {/* Right / Content Area: THE PROCESS Heading & 3 Process Steps */}
          <div className="lg:col-span-5 xl:col-span-4 space-y-4 sm:space-y-6 lg:space-y-7">
            <div className="hidden lg:block">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
                  Sub-Zero Freeze-Drying Engineering
                </span>
              </div>
              <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase">
                THE PROCESS
              </h2>
            </div>

            {/* Process Steps */}
            <div className="space-y-3 sm:space-y-4">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStepIndex === idx;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full text-left p-4 sm:p-6 rounded-2xl border transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-neutral-900/90 border-amber-400/50'
                        : 'bg-neutral-900/40 border-neutral-800/80 hover:border-neutral-700 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          idx === 0
                            ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                            : idx === 1
                            ? 'bg-blue-500/15 text-blue-300 border border-blue-400/30'
                            : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                        }`}
                      >
                        {step.iconType === 'snowflake' && <Snowflake size={20} className="sm:w-[22px] sm:h-[22px]" />}
                        {step.iconType === 'vacuum' && <Wind size={20} className="sm:w-[22px] sm:h-[22px]" />}
                        {step.iconType === 'snack' && <Sparkles size={20} className="sm:w-[22px] sm:h-[22px]" />}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                          <h3 className="font-heading font-bold text-base sm:text-xl text-white">
                            {step.number}. {step.title}
                          </h3>
                          <span className="text-[10px] sm:text-[11px] font-mono text-neutral-400 px-2 py-0.5 rounded bg-black/50 shrink-0">
                            {step.temperature}
                          </span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-amber-300/80 font-mono mt-0.5">
                          {step.subtitle}
                        </p>
                        <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 sm:mt-2 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
