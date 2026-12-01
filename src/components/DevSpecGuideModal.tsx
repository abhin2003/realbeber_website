import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { ASSET_SPECS } from '../data/fruits';

interface DevSpecGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  showDevSpec: boolean;
  onToggleDevSpec: () => void;
}

export const DevSpecGuideModal: React.FC<DevSpecGuideModalProps> = ({
  isOpen,
  onClose,
  showDevSpec,
  onToggleDevSpec,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      <div
        className="relative w-full max-w-3xl bg-[#1A1918] text-[#F8EEDF] rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-500/30 overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] bg-amber-400 text-black font-extrabold font-mono uppercase">
                Phase 1 Wireframe Mode
              </span>
              <h3 className="font-heading font-black text-xl text-white">
                ASSET REPLACEMENT SPECIFICATIONS
              </h3>
            </div>
            <p className="text-xs text-neutral-400 mt-1 font-mono">
              Ready-to-replace asset ledger preserving dimensions, positions, aspect ratios, and animations.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Global Toggle */}
        <div className="py-3 px-4 my-4 rounded-2xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Sparkles size={16} className="text-amber-400" />
            <span className="text-xs font-mono">In-Page Dev Spec Badges:</span>
          </div>
          <button
            onClick={onToggleDevSpec}
            className={`px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all ${
              showDevSpec
                ? 'bg-amber-400 text-black'
                : 'bg-neutral-800 text-neutral-400 hover:text-white'
            }`}
          >
            {showDevSpec ? 'VISIBLE ON WEBPAGE' : 'HIDDEN (CLEAN PRESENTATION)'}
          </button>
        </div>

        {/* Assets List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {Object.values(ASSET_SPECS).map((asset) => (
            <div
              key={asset.id}
              className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 font-mono text-xs hover:border-amber-500/40 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-300">{asset.id}</span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-neutral-800 text-neutral-300 uppercase">
                  {asset.type}
                </span>
              </div>
              <p className="text-white text-sm font-sans font-semibold mt-1">
                {asset.name}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 mt-2 text-[11px] text-neutral-400">
                <span><strong className="text-neutral-200">Recommended Size:</strong> {asset.recommendedDimensions}</span>
                <span><strong className="text-neutral-200">Format:</strong> {asset.format}</span>
              </div>
              <p className="text-[11px] text-neutral-400 mt-1 italic font-sans">
                {asset.notes}
              </p>
            </div>
          ))}
        </div>

        {/* Instructions Footer */}
        <div className="pt-4 border-t border-neutral-800 mt-4 text-xs font-mono text-neutral-400 flex items-center justify-between">
          <span>Drop assets into <code className="text-amber-300">/public/assets/</code> to link</span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-white text-black font-sans font-bold hover:bg-neutral-200 transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
