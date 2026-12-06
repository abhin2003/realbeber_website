import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import type { FruitItem } from '../types';
import { AssetPlaceholder } from './AssetPlaceholder';
import { ASSET_SPECS } from '../data/fruits';

interface FruitDetailModalProps {
  fruit: FruitItem | null;
  onClose: () => void;
  onAddToCart: (fruit: FruitItem) => void;
  showDevSpec: boolean;
}

export const FruitDetailModal: React.FC<FruitDetailModalProps> = ({
  fruit,
  onClose,
  onAddToCart,
  showDevSpec,
}) => {
  if (!fruit) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#F8EEDF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-2xl border border-black/10 text-[#29231F]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-neutral-800 transition-colors z-20"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          {/* Visual Showcase Side */}
          <div className={`rounded-2xl p-6 flex flex-col items-center justify-center ${fruit.bgClass} shadow-inner min-h-[280px]`}>
            <div className="w-full h-48 flex items-center justify-center">
              <AssetPlaceholder
                config={ASSET_SPECS[`${fruit.id}World`] || ASSET_SPECS.mangoSplash}
                variant={fruit.id}
                showDevSpec={showDevSpec}
                className="w-full h-full"
              />
            </div>
            <div className="mt-2 text-center">
              <span className="font-heading font-bold text-xs uppercase px-3 py-1 rounded-full bg-white/70 text-black">
                {fruit.colorName} ({fruit.hexCode})
              </span>
            </div>
          </div>

          {/* Details & Nutritional Stats */}
          <div className="space-y-4">
            <div>
              <span className="text-xs font-mono font-bold tracking-widest text-[#29231F]/60 uppercase">
                100% Freeze-Dried Fruit
              </span>
              <h3 className="font-heading font-black text-3xl tracking-tight text-[#29231F]">
                {fruit.name}
              </h3>
              <p className="text-xs text-amber-800 font-bold mt-0.5">
                {fruit.subTitle} · {fruit.weightGrams}g Pack · ₹{fruit.priceInr}
              </p>
            </div>

            <p className="text-xs text-[#29231F]/80 leading-relaxed">
              {fruit.description}
            </p>

            {/* Flavor notes */}
            <div className="space-y-1.5 pt-1">
              <span className="text-[11px] font-mono font-bold uppercase text-neutral-500">
                Tasting Notes:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {fruit.flavorNotes.map((note) => (
                  <span
                    key={note}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/80 border border-black/10 text-neutral-800 font-medium"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Nutrition metrics grid */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/10 text-xs">
              <div className="p-2 rounded-xl bg-white/60">
                <span className="text-[10px] text-neutral-500 block">Crunch Factor</span>
                <span className="font-bold text-amber-700">{fruit.nutrition.crunchFactor}</span>
              </div>
              <div className="p-2 rounded-xl bg-white/60">
                <span className="text-[10px] text-neutral-500 block">Energy</span>
                <span className="font-bold">{fruit.nutrition.calories}</span>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => {
                onAddToCart(fruit);
                onClose();
              }}
              className="w-full py-3 rounded-full bg-[#29231F] text-[#F8EEDF] text-xs font-bold uppercase tracking-wider hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Add to Tasting Box</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
