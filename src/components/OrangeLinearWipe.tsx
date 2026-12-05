import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OrangeLinearWipeProps {
  isActive: boolean;
  onWipeCovered: () => void;
  onWipeComplete: () => void;
  label?: string;
}

export const OrangeLinearWipe: React.FC<OrangeLinearWipeProps> = ({
  isActive,
  onWipeCovered,
  onWipeComplete,
  label = 'FOUR FRUIT WORLDS',
}) => {
  const [stage, setStage] = useState<'idle' | 'in' | 'covered' | 'out'>('idle');

  useEffect(() => {
    if (isActive) {
      setStage('in');

      // Midpoint: Screen is 100% covered. Execute the scroll jump invisibly underneath!
      const coveredTimer = setTimeout(() => {
        setStage('covered');
        onWipeCovered();
      }, 420);

      // Start wiping out to reveal the product page
      const outTimer = setTimeout(() => {
        setStage('out');
      }, 540);

      // Complete transition
      const completeTimer = setTimeout(() => {
        setStage('idle');
        onWipeComplete();
      }, 980);

      return () => {
        clearTimeout(coveredTimer);
        clearTimeout(outTimer);
        clearTimeout(completeTimer);
      };
    } else {
      setStage('idle');
    }
  }, [isActive, onWipeCovered, onWipeComplete]);

  return (
    <AnimatePresence>
      {stage !== 'idle' && (
        <div className="fixed inset-0 z-[9999] pointer-events-auto overflow-hidden">
          {/* Accent Gold/Amber Leading Edge Curtain */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: stage === 'out' ? '100%' : '0%' }}
            transition={{
              duration: stage === 'out' ? 0.46 : 0.42,
              ease: [0.77, 0, 0.175, 1],
              delay: stage === 'out' ? 0.05 : 0,
            }}
            className="absolute inset-0 bg-[#FFB82E] shadow-2xl"
          />

          {/* Main Juicy Orange Linear Wipe Curtain */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: stage === 'out' ? '100%' : '0%' }}
            transition={{
              duration: stage === 'out' ? 0.44 : 0.40,
              ease: [0.77, 0, 0.175, 1],
              delay: stage === 'out' ? 0 : 0.03,
            }}
            className="absolute inset-0 bg-gradient-to-r from-[#FF6700] via-[#FF7A00] to-[#FF9000] shadow-2xl flex flex-col items-center justify-center border-l-2 border-r-2 border-amber-300/40"
          >
            {/* Center Brand Identity (revealed at midpoint coverage) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: stage === 'covered' || stage === 'in' ? 1 : 0,
                scale: stage === 'covered' ? 1 : 0.95,
              }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-3 select-none pointer-events-none"
            >
              <img
                src="/assets/realbeber-logo-white.png"
                alt="Real Beber &co."
                className="h-16 sm:h-20 w-auto object-contain drop-shadow-xl"
              />
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-white/70" />
                <span className="text-white font-mono text-xs sm:text-sm uppercase tracking-widest font-extrabold drop-shadow-md">
                  {label}
                </span>
                <span className="w-8 h-[2px] bg-white/70" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
