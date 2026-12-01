import React from 'react';
import type { FruitItem } from '../types';

interface ProductPouchMockupProps {
  fruit: FruitItem;
  className?: string;
  rotation?: string;
  scale?: number;
  interactive?: boolean;
  onClick?: () => void;
}

export const ProductPouchMockup: React.FC<ProductPouchMockupProps> = ({
  fruit,
  className = '',
  rotation = 'rotate-0',
  scale = 1,
  interactive = true,
  onClick,
}) => {
  // Pouch color styling matching video
  const pouchBg =
    fruit.id === 'chikoo'
      ? 'bg-neutral-900 text-white border-neutral-700'
      : fruit.id === 'jackfruit'
      ? 'bg-[#A3CD48] text-neutral-900 border-[#8EBA35]'
      : 'bg-white text-neutral-900 border-neutral-200';

  const badgeBg =
    fruit.id === 'chikoo'
      ? 'bg-amber-700/40 text-amber-200'
      : fruit.id === 'jackfruit'
      ? 'bg-white/70 text-lime-900'
      : 'bg-amber-100 text-amber-900';

  return (
    <div
      onClick={onClick}
      style={{ transform: `scale(${scale})` }}
      className={`relative w-[190px] h-[260px] rounded-2xl shadow-2xl border transition-all duration-500 select-none ${pouchBg} ${rotation} ${
        interactive ? 'hover:scale-105 hover:z-30 cursor-pointer hover:shadow-amber-500/20' : ''
      } ${className}`}
    >
      {/* Pouch Notch & Top Heat Seal */}
      <div className="absolute top-0 inset-x-0 h-5 border-b border-black/10 flex items-center justify-between px-3">
        <div className="w-1.5 h-1 rounded-sm bg-black/20" />
        <div className="text-[8px] uppercase tracking-widest font-mono opacity-50">REALBEBER SEAL</div>
        <div className="w-1.5 h-1 rounded-sm bg-black/20" />
      </div>

      {/* Main Pouch Content */}
      <div className="p-3.5 pt-6 flex flex-col items-center justify-between h-full text-center">
        {/* Brand Header */}
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] block opacity-70">
            100% FREEZE-DRIED
          </span>
          <h4 className="font-heading font-extrabold text-sm tracking-wide mt-0.5">
            REALBEBER
          </h4>
          <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full mt-1 inline-block ${badgeBg}`}>
            {fruit.name}
          </span>
        </div>

        {/* Fruit Illustration Silhouette */}
        <div className="relative w-24 h-24 my-auto flex items-center justify-center">
          {fruit.id === 'mango' && (
            <div className="relative w-20 h-20">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-orange-500 to-amber-300 mx-auto shadow-md" />
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded bg-amber-400 border border-amber-500" />
            </div>
          )}
          {fruit.id === 'jackfruit' && (
            <div className="relative w-20 h-20">
              <div className="w-16 h-20 rounded-[40%] bg-[#5A851C] mx-auto shadow-md border-2 border-dashed border-[#7EAA35]" />
            </div>
          )}
          {fruit.id === 'chikoo' && (
            <div className="relative w-20 h-20">
              <div className="w-16 h-16 rounded-full bg-[#B37344] mx-auto shadow-md border border-[#8C5229]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-6 bg-black rounded-full" />
              </div>
            </div>
          )}
          {fruit.id === 'banana' && (
            <div className="relative w-20 h-20">
              <div className="w-14 h-18 rounded-t-full rounded-bl-3xl bg-amber-300 mx-auto shadow-md border border-amber-400" />
              <div className="absolute top-1 left-2 w-4 h-4 rounded-full bg-white border border-amber-200" />
            </div>
          )}
        </div>

        {/* Nutritional Badges & Certification */}
        <div className="w-full pt-2 border-t border-black/10 flex items-center justify-between text-[9px] font-mono opacity-80">
          <span>0g Added Sugar</span>
          <span>100% Real</span>
        </div>
      </div>
    </div>
  );
};
