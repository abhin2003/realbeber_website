import React, { useState } from 'react';
import { Snowflake, Wind, Sparkles } from 'lucide-react';
import { PROCESS_STEPS, FRUITS, ASSET_SPECS } from '../data/fruits';
import { ProductPouchMockup } from './ProductPouchMockup';
import { DevSpecBadgeDirect } from './DevSpecBadgeDirect';

interface ProcessSectionProps {
  showDevSpec: boolean;
  onSelectPouch: (fruitId: string) => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({
  showDevSpec,
  onSelectPouch,
}) => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const activeStep = PROCESS_STEPS[activeStepIndex];

  return (
    <section id="process-steps" data-theme="dark" className="relative py-24 bg-[#171514] text-[#F8EEDF] overflow-hidden">
      {/* Constellation & Orbit Background Lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg viewBox="0 0 1200 900" className="w-full h-full">
          <circle cx="350" cy="450" r="280" fill="none" stroke="#F8EEDF" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="350" cy="450" r="380" fill="none" stroke="#F8EEDF" strokeWidth="0.8" />
          {/* Subtle star specks */}
          <circle cx="150" cy="180" r="1.5" fill="#FFF" />
          <circle cx="850" cy="120" r="2" fill="#FFF" />
          <circle cx="700" cy="720" r="1.5" fill="#FFF" />
          <circle cx="280" cy="780" r="2" fill="#FFF" />
          <circle cx="980" cy="420" r="2.5" fill="#FFF" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Orbiting Product Pouches & Floating Freeze-Dried Chips */}
          <div className="lg:col-span-6 flex items-center justify-center relative min-h-[520px]">
            {showDevSpec && (
              <DevSpecBadgeDirect
                config={ASSET_SPECS.processOrbit}
                currentStage={`Step ${activeStepIndex + 1}: ${activeStep.title}`}
              />
            )}

            {/* Orbit container */}
            <div className="relative w-full max-w-[500px] aspect-square flex items-center justify-center">
              
              {/* Outer Orbit Path */}
              <div className="absolute w-[90%] h-[90%] rounded-full border border-neutral-700/60 pointer-events-none animate-spin-slow" />
              
              {/* Central Energy / Vacuum Glow */}
              <div className="absolute w-48 h-48 rounded-full bg-gradient-to-tr from-amber-500/10 via-cyan-500/15 to-transparent blur-2xl" />

              {/* 4 Floating Product Pouches positioned in orbit */}
              {/* Mango Pouch (Top-Left) */}
              <div className="absolute top-4 left-6 z-20 animate-float-gentle">
                <ProductPouchMockup
                  fruit={FRUITS[0]}
                  rotation="-rotate-6"
                  scale={0.92}
                  onClick={() => onSelectPouch('mango')}
                />
              </div>

              {/* Jackfruit Pouch (Top-Right) */}
              <div className="absolute top-8 right-8 z-10 animate-float-slow">
                <ProductPouchMockup
                  fruit={FRUITS[1]}
                  rotation="rotate-6"
                  scale={0.88}
                  onClick={() => onSelectPouch('jackfruit')}
                />
              </div>

              {/* Chikoo Pouch (Bottom-Left) */}
              <div className="absolute bottom-6 left-10 z-15 animate-float-slow">
                <ProductPouchMockup
                  fruit={FRUITS[2]}
                  rotation="rotate-3"
                  scale={0.86}
                  onClick={() => onSelectPouch('chikoo')}
                />
              </div>

              {/* Banana Pouch (Bottom-Right) */}
              <div className="absolute bottom-2 right-12 z-25 animate-float-gentle">
                <ProductPouchMockup
                  fruit={FRUITS[3]}
                  rotation="-rotate-3"
                  scale={0.9}
                  onClick={() => onSelectPouch('banana')}
                />
              </div>

              {/* Orbiting Freeze-Dried Fruit Chips */}
              <div className="absolute -top-4 right-1/3 p-2 bg-[#FF8A24] rounded-lg shadow-lg rotate-12 animate-bounce">
                <span className="text-[10px] font-bold text-white uppercase">Mango Crisp</span>
              </div>
              <div className="absolute bottom-16 -left-2 p-2 bg-[#FFF4B8] text-neutral-900 border border-amber-300 rounded-full shadow-lg -rotate-12">
                <span className="text-[10px] font-bold uppercase">Banana Coin</span>
              </div>
              <div className="absolute top-1/2 -right-4 p-2 bg-[#8DB338] text-white rounded-lg shadow-lg rotate-45">
                <span className="text-[10px] font-bold uppercase">Jackfruit Bulb</span>
              </div>
            </div>
          </div>

          {/* Right Column: The 3 Process Steps Breakdown */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-xs font-mono tracking-widest text-neutral-400 uppercase">
                  Sub-Zero Freeze-Drying Engineering
                </span>
              </div>
              <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase">
                THE PROCESS
              </h2>
            </div>

            {/* Interactive Step Cards */}
            <div className="space-y-4">
              {PROCESS_STEPS.map((step, idx) => {
                const isActive = activeStepIndex === idx;

                return (
                  <div
                    key={step.number}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-neutral-800/90 border-amber-400/60 shadow-xl shadow-amber-500/10 scale-[1.01]'
                        : 'bg-neutral-900/50 border-neutral-800 hover:border-neutral-700 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Step Icon with glowing effects matching video */}
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          idx === 0
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/40'
                            : idx === 1
                            ? 'bg-blue-500/20 text-blue-300 border border-blue-400/40'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                        }`}
                      >
                        {step.iconType === 'snowflake' && <Snowflake size={24} className="animate-pulse" />}
                        {step.iconType === 'vacuum' && <Wind size={24} />}
                        {step.iconType === 'snack' && <Sparkles size={24} />}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="font-heading font-bold text-lg sm:text-xl text-white">
                            {step.number}. {step.title}
                          </h3>
                          <span className="text-xs font-mono text-neutral-400 px-2 py-0.5 rounded bg-black/40">
                            {step.temperature}
                          </span>
                        </div>
                        <p className="text-xs text-amber-300/80 font-mono mt-0.5">
                          {step.subtitle}
                        </p>
                        <p className="text-sm text-neutral-300 mt-2 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Step Indicator Bar */}
            <div className="flex items-center gap-3 pt-2">
              {PROCESS_STEPS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeStepIndex === idx ? 'w-12 bg-amber-400' : 'w-4 bg-neutral-700'
                  }`}
                  aria-label={`Step ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
