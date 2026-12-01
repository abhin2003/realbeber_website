import React, { useState } from 'react';
import { X, Check, Sparkles, Shield, Truck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { FRUITS } from '../data/fruits';

interface QuickOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOrderSuccess: () => void;
}

export const QuickOrderModal: React.FC<QuickOrderModalProps> = ({
  isOpen,
  onClose,
  onOrderSuccess,
}) => {
  const [selectedPack, setSelectedPack] = useState<'variety' | 'custom'>('variety');
  const [isOrdered, setIsOrdered] = useState(false);

  if (!isOpen) return null;

  const triggerCelebration = () => {
    setIsOrdered(true);
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FFB82E', '#D8E85A', '#F16F52', '#29231F'],
    });

    setTimeout(() => {
      onOrderSuccess();
      setIsOrdered(false);
      onClose();
    }, 2400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div
        className="relative w-full max-w-lg bg-[#F8EEDF] rounded-3xl p-6 sm:p-8 shadow-2xl border border-black/10 text-[#29231F] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-neutral-800 transition-colors"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {isOrdered ? (
          <div className="py-12 text-center space-y-4 animate-scale-in">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
              <Check size={32} />
            </div>
            <h3 className="font-heading font-black text-2xl text-[#29231F]">
              CRUNCH RESERVED!
            </h3>
            <p className="text-xs text-neutral-600 max-w-xs mx-auto">
              Your 100% Real Freeze-Dried Fruit variety pack has been reserved for the next production batch.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <span className="text-[11px] font-mono tracking-widest text-[#29231F]/60 uppercase block">
                Direct Harvest Batch
              </span>
              <h3 className="font-heading font-black text-2xl text-[#29231F]">
                GET YOUR CRUNCH PACK
              </h3>
              <p className="text-xs text-[#29231F]/70 mt-1">
                Zero added sugar. Zero frying oils. Just 100% real freeze-dried fruit.
              </p>
            </div>

            {/* Pack Selector */}
            <div className="space-y-3">
              <div
                onClick={() => setSelectedPack('variety')}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                  selectedPack === 'variety'
                    ? 'border-[#29231F] bg-white shadow-md'
                    : 'border-black/10 bg-white/50 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-sm">Four Fruit Worlds Pack</span>
                    <span className="text-[10px] bg-amber-400 text-black px-2 py-0.5 rounded-full font-bold uppercase">
                      Popular
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 mt-0.5">
                    1x Mango, 1x Jackfruit, 1x Chikoo, 1x Banana
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-heading font-black text-base">$24.00</span>
                  <span className="text-[10px] text-neutral-500 block">Free Shipping</span>
                </div>
              </div>

              {/* Flavor Pill Badges */}
              <div className="flex flex-wrap gap-2 pt-1">
                {FRUITS.map((f) => (
                  <span
                    key={f.id}
                    className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${f.bgClass} ${f.textClass} shadow-sm`}
                  >
                    {f.name} ({f.colorName})
                  </span>
                ))}
              </div>
            </div>

            {/* Guarantee badges */}
            <div className="grid grid-cols-2 gap-3 text-[11px] text-neutral-600 border-t border-black/10 pt-4">
              <div className="flex items-center gap-2">
                <Truck size={14} className="text-amber-600" />
                <span>Fast Climate-Proof Shipping</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={14} className="text-emerald-600" />
                <span>100% Satisfaction Guarantee</span>
              </div>
            </div>

            {/* Order Action Button */}
            <button
              onClick={triggerCelebration}
              className="w-full py-4 rounded-full bg-[#29231F] text-[#F8EEDF] font-heading font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 active:scale-95 transition-all shadow-xl flex items-center justify-center gap-2"
            >
              <Sparkles size={14} className="text-amber-400" />
              <span>PRE-ORDER CRUNCH BOX ($24)</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
