import React from 'react';
import { Sparkles, Video, Image as ImageIcon, Layers } from 'lucide-react';
import type { AssetPlaceholderConfig } from '../types';

interface AssetPlaceholderProps {
  config: AssetPlaceholderConfig;
  className?: string;
  showDevSpec?: boolean;
  videoSrc?: string;
  imageSrc?: string;
  variant?: 
    | 'mango'
    | 'hero-mango' 
    | 'mango-transformation' 
    | 'mango-splash' 
    | 'jackfruit' 
    | 'chikoo' 
    | 'banana' 
    | 'pouch-mango'
    | 'pouch-jackfruit'
    | 'pouch-chikoo'
    | 'pouch-banana'
    | 'composition-splash'
    | 'freeze-chip';
  customContent?: React.ReactNode;
}

export const AssetPlaceholder: React.FC<AssetPlaceholderProps> = ({
  config,
  className = '',
  showDevSpec = false,
  videoSrc,
  imageSrc,
  variant = 'hero-mango',
  customContent,
}) => {
  // If final media is available, render real asset seamlessly
  if (videoSrc) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <video
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-contain"
        />
        {showDevSpec && <DevSpecBadge config={config} />}
      </div>
    );
  }

  if (imageSrc) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={imageSrc}
          alt={config.name}
          className="w-full h-full object-contain"
        />
        {showDevSpec && <DevSpecBadge config={config} />}
      </div>
    );
  }

  // Render high-fidelity SVG/Canvas stylized visual placeholder
  return (
    <div
      className={`relative group flex items-center justify-center select-none ${className}`}
      data-asset-id={config.id}
    >
      {customContent ? (
        customContent
      ) : (
        <PlaceholderVisual variant={variant} />
      )}

      {/* Dev Spec Overlay */}
      {showDevSpec && <DevSpecBadge config={config} />}
    </div>
  );
};

const DevSpecBadge: React.FC<{ config: AssetPlaceholderConfig }> = ({ config }) => (
  <div className="absolute inset-x-2 bottom-2 z-30 pointer-events-none transition-opacity duration-200">
    <div className="backdrop-blur-md bg-black/80 text-white border border-amber-400/40 rounded-lg p-2.5 shadow-xl text-left font-mono text-[11px] leading-tight flex items-start gap-2.5">
      <div className="p-1.5 rounded bg-amber-500/20 text-amber-300 mt-0.5">
        {config.type === 'video' ? <Video size={14} /> : config.type === 'sequence' ? <Layers size={14} /> : <ImageIcon size={14} />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-amber-300 truncate">{config.id}</span>
          <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-400 text-black font-semibold uppercase tracking-wider">
            {config.type}
          </span>
        </div>
        <p className="text-gray-300 text-[10px] mt-0.5 truncate">{config.name}</p>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[10px] text-gray-400">
          <span><strong className="text-gray-200">Size:</strong> {config.recommendedDimensions}</span>
          <span><strong className="text-gray-200">Fmt:</strong> {config.format}</span>
        </div>
      </div>
    </div>
  </div>
);

// High-fidelity stylized SVG art matching the video's fruits & graphics
const PlaceholderVisual: React.FC<{ variant: string }> = ({ variant }) => {
  switch (variant) {
    case 'mango':
    case 'hero-mango':
    case 'mango-splash':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Orbital glowing ring */}
          <div className="absolute w-[110%] h-[110%] rounded-full border border-amber-300/40 -rotate-12 animate-pulse-glow" />
          
          {/* Mango Body with gradient and organic curve */}
          <svg viewBox="0 0 400 480" className="w-full h-full max-w-[420px] drop-shadow-2xl overflow-visible">
            <defs>
              <linearGradient id="mangoGrad" x1="20%" y1="0%" x2="80%" y2="100%">
                <stop offset="0%" stopColor="#E94F37" />
                <stop offset="35%" stopColor="#FF7733" />
                <stop offset="70%" stopColor="#FFA600" />
                <stop offset="100%" stopColor="#87B328" />
              </linearGradient>
              <radialGradient id="dewGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
              </radialGradient>
              <filter id="shadowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="18" stdDeviation="15" floodColor="#3F2512" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Stem and Leaf */}
            <path
              d="M195 90 C195 65 210 40 215 35 C208 40 190 70 188 95 Z"
              fill="#52391C"
            />
            <path
              d="M205 70 C240 45 285 55 310 95 C280 95 240 85 205 70 Z"
              fill="#2E7D32"
            />
            <path
              d="M210 70 C250 58 290 82 305 92"
              stroke="#66BB6A"
              strokeWidth="2"
              fill="none"
            />

            {/* Mango Fruit Outline */}
            <path
              d="M200 90 
                 C290 95 340 180 330 290 
                 C320 380 250 430 190 420 
                 C130 410 80 340 85 240 
                 C90 140 140 85 200 90 Z"
              fill="url(#mangoGrad)"
              filter="url(#shadowFilter)"
            />

            {/* Highlights & Dew Droplets */}
            <ellipse cx="270" cy="190" rx="35" ry="55" fill="white" fillOpacity="0.2" transform="rotate(15 270 190)" />
            <circle cx="210" cy="180" r="4.5" fill="white" fillOpacity="0.75" />
            <circle cx="230" cy="210" r="3.5" fill="white" fillOpacity="0.7" />
            <circle cx="195" cy="235" r="5" fill="white" fillOpacity="0.65" />
            <circle cx="220" cy="270" r="4" fill="white" fillOpacity="0.7" />
            <circle cx="180" cy="285" r="3" fill="white" fillOpacity="0.6" />

            {/* Floating leaf particles */}
            <path d="M70 130 C60 115 85 105 100 115 C85 125 75 135 70 130 Z" fill="#4CAF50" fillOpacity="0.8" />
            <circle cx="340" cy="340" r="5" fill="#FFA600" />
            <circle cx="60" cy="310" r="4" fill="#87B328" />
          </svg>
        </div>
      );

    case 'jackfruit':
      return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <svg viewBox="0 0 320 380" className="w-full h-full max-w-[280px] drop-shadow-xl overflow-visible">
            <defs>
              <radialGradient id="jackGrad" cx="40%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#8DB338" />
                <stop offset="60%" stopColor="#6B8D24" />
                <stop offset="100%" stopColor="#435914" />
              </radialGradient>
            </defs>
            {/* Stem */}
            <path d="M155 75 L165 40 L178 43 L168 76 Z" fill="#5A4426" />
            {/* Jackfruit Body */}
            <ellipse cx="160" cy="220" rx="100" ry="135" fill="url(#jackGrad)" />
            {/* Spiky bumps pattern simulation */}
            {Array.from({ length: 48 }).map((_, i) => {
              const row = Math.floor(i / 6);
              const col = i % 6;
              const cx = 95 + col * 23 + (row % 2 ? 10 : 0);
              const cy = 120 + row * 24;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r="3.5"
                  fill="#A4CD43"
                  fillOpacity="0.85"
                />
              );
            })}
            {/* Floating leaves */}
            <path d="M80 90 C60 60 110 50 120 75 C100 85 90 95 80 90 Z" fill="#4B771D" />
            <path d="M240 110 C270 90 280 130 255 140 C240 130 235 115 240 110 Z" fill="#6A9E27" />
          </svg>
        </div>
      );

    case 'chikoo':
      return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <svg viewBox="0 0 320 380" className="w-full h-full max-w-[280px] drop-shadow-xl overflow-visible">
            <defs>
              <radialGradient id="chikooFlesh" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#D99B6A" />
                <stop offset="65%" stopColor="#B37344" />
                <stop offset="100%" stopColor="#784724" />
              </radialGradient>
              <linearGradient id="splashGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#C9946B" />
                <stop offset="100%" stopColor="#5E381A" />
              </linearGradient>
            </defs>
            {/* Creamy Milk/Caramel Splash Base */}
            <path
              d="M40 310 C80 290 120 350 160 310 C200 270 240 340 280 300 C270 340 230 360 160 360 C90 360 50 340 40 310 Z"
              fill="url(#splashGrad)"
              opacity="0.9"
            />
            {/* Chikoo Halves */}
            <ellipse cx="140" cy="200" rx="75" ry="85" fill="url(#chikooFlesh)" />
            {/* Inner seed cavity */}
            <ellipse cx="145" cy="205" rx="14" ry="26" fill="#1C140D" transform="rotate(15 145 205)" />
            <ellipse cx="143" cy="202" rx="4" ry="10" fill="white" opacity="0.3" transform="rotate(15 143 202)" />
            {/* Second cut half behind */}
            <ellipse cx="205" cy="180" rx="55" ry="65" fill="#9C6237" opacity="0.95" />
            <ellipse cx="200" cy="180" rx="10" ry="20" fill="#1C140D" transform="rotate(-20 200 180)" />
          </svg>
        </div>
      );

    case 'banana':
      return (
        <div className="relative w-full h-full flex items-center justify-center p-4">
          <svg viewBox="0 0 320 380" className="w-full h-full max-w-[280px] drop-shadow-xl overflow-visible">
            <defs>
              <linearGradient id="bananaPeel" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFF275" />
                <stop offset="60%" stopColor="#FFD400" />
                <stop offset="100%" stopColor="#E09F00" />
              </linearGradient>
              <linearGradient id="bananaFlesh" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFEE8" />
                <stop offset="50%" stopColor="#FFF8CC" />
                <stop offset="100%" stopColor="#EBD7A0" />
              </linearGradient>
            </defs>
            {/* Banana Flesh (Upright peeled) */}
            <path
              d="M165 90 C175 140 180 200 160 260 C150 220 148 150 155 90 Z"
              fill="url(#bananaFlesh)"
            />
            {/* Open Peels */}
            <path
              d="M150 210 C120 200 90 230 80 280 C110 270 135 245 150 210 Z"
              fill="url(#bananaPeel)"
            />
            <path
              d="M170 210 C200 195 230 220 245 270 C220 265 190 245 170 210 Z"
              fill="url(#bananaPeel)"
            />
            <path
              d="M155 240 C150 290 145 330 140 360 C160 355 175 320 170 240 Z"
              fill="#E09F00"
            />
            {/* Banana sliced coins floating */}
            <g transform="translate(60, 110)">
              <circle cx="18" cy="18" r="18" fill="#FFF4B8" stroke="#E3B330" strokeWidth="2" />
              <circle cx="18" cy="18" r="5" fill="#D4A120" opacity="0.5" />
            </g>
            <g transform="translate(225, 100)">
              <circle cx="16" cy="16" r="16" fill="#FFF4B8" stroke="#E3B330" strokeWidth="2" />
              <circle cx="16" cy="16" r="4" fill="#D4A120" opacity="0.5" />
            </g>
            <g transform="translate(210, 290)">
              <circle cx="18" cy="18" r="18" fill="#FFF4B8" stroke="#E3B330" strokeWidth="2" />
              <circle cx="18" cy="18" r="5" fill="#D4A120" opacity="0.5" />
            </g>
          </svg>
        </div>
      );

    case 'composition-splash':
      return (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Circular Pedestal splash */}
          <div className="absolute w-[95%] h-[95%] rounded-full bg-gradient-to-tr from-amber-200/50 via-yellow-100/40 to-transparent blur-md" />
          <svg viewBox="0 0 500 450" className="w-full h-full drop-shadow-2xl overflow-visible">
            {/* Splash Crown */}
            <path
              d="M70 340 C150 310 220 380 320 320 C380 280 430 330 460 340 C430 390 330 420 250 420 C140 420 80 380 70 340 Z"
              fill="#F9D776"
              fillOpacity="0.6"
            />
            {/* Central Mango */}
            <ellipse cx="220" cy="230" rx="75" ry="95" fill="#FF8A24" transform="rotate(-10 220 230)" />
            {/* Jackfruit behind right */}
            <ellipse cx="320" cy="210" rx="60" ry="80" fill="#78A128" />
            {/* Peeled Banana foreground right */}
            <path d="M340 260 C370 250 400 300 370 360 C340 330 330 290 340 260 Z" fill="#FFE248" />
            {/* Chikoo half foreground left */}
            <circle cx="150" cy="290" r="42" fill="#9E6138" />
            <ellipse cx="150" cy="290" rx="9" ry="16" fill="#1C140D" />
            {/* Mango diced cube hedgehog */}
            <rect x="130" y="320" width="45" height="35" rx="8" fill="#FFB92D" stroke="#E38E00" strokeWidth="2" />
            {/* Floating freeze-dried fruit chips */}
            <path d="M100 170 C120 150 145 180 130 205 C110 200 90 185 100 170 Z" fill="#E67332" />
            <path d="M380 170 C410 155 425 185 410 210 C390 200 375 180 380 170 Z" fill="#E5B239" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="w-full h-full flex items-center justify-center bg-amber-50/50 border border-amber-200/50 rounded-2xl p-6 text-center">
          <div>
            <Sparkles className="w-8 h-8 text-amber-500 mx-auto mb-2 animate-bounce" />
            <p className="font-heading font-semibold text-neutral-800">{variant}</p>
            <p className="text-xs text-neutral-500 mt-1">Placeholder Asset Ready</p>
          </div>
        </div>
      );
  }
};
