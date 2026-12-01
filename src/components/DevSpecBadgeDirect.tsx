import React from 'react';
import { Layers } from 'lucide-react';
import type { AssetPlaceholderConfig } from '../types';

interface DevSpecBadgeDirectProps {
  config: AssetPlaceholderConfig;
  currentStage?: string;
  progress?: number;
}

export const DevSpecBadgeDirect: React.FC<DevSpecBadgeDirectProps> = ({
  config,
  currentStage,
  progress,
}) => {
  return (
    <div className="absolute top-2 inset-x-2 z-40 pointer-events-none">
      <div className="backdrop-blur-md bg-black/85 text-white border border-amber-400/50 rounded-xl p-3 shadow-2xl font-mono text-[11px] leading-tight flex items-start gap-3">
        <div className="p-2 rounded-lg bg-amber-500/20 text-amber-300 mt-0.5">
          <Layers size={16} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-amber-300">{config.id}</span>
            <span className="px-2 py-0.5 rounded text-[10px] bg-amber-400 text-black font-extrabold uppercase">
              {config.type}
            </span>
          </div>
          <p className="text-gray-200 text-xs mt-1 font-semibold">{config.name}</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1.5 text-[10px] text-gray-300">
            <span><strong className="text-amber-400">Dimensions:</strong> {config.recommendedDimensions}</span>
            <span><strong className="text-amber-400">Format:</strong> {config.format}</span>
            {currentStage && (
              <span className="col-span-2 text-emerald-400 font-bold">
                Active State: {currentStage} ({((progress || 0) * 100).toFixed(0)}% Scrolled)
              </span>
            )}
          </div>
          <p className="text-[10px] text-gray-400 mt-1 italic">{config.notes}</p>
        </div>
      </div>
    </div>
  );
};
