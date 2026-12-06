import React, { useState } from 'react';
import { X, Minus, Plus } from 'lucide-react';
import type { FruitItem } from '../types';
import { ProductPouchMockup } from './ProductPouchMockup';

interface BuildOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  fruit: FruitItem | null;
}

export const BuildOrderModal: React.FC<BuildOrderModalProps> = ({
  isOpen,
  onClose,
  fruit,
}) => {
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !fruit) return null;

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleWhatsAppOrder = () => {
    const total = fruit.priceInr * quantity;
    const text = encodeURIComponent(
      `Hi Realbeber! I'd like to order ${quantity}x ${fruit.name} (${fruit.weightGrams}g Pack - ₹${fruit.priceInr} each, Total ₹${total}). Please share the delivery details!`
    );
    window.open(`https://wa.me/919143169444?text=${text}`, '_blank');
  };

  // Muted olive/sage background matching user reference image
  const cardBgColor =
    fruit.id === 'jackfruit'
      ? 'bg-[#556049]'
      : fruit.id === 'mango'
      ? 'bg-[#615438]'
      : fruit.id === 'chikoo'
      ? 'bg-[#4B3D34]'
      : 'bg-[#5B5B49]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[420px] rounded-[32px] overflow-hidden shadow-2xl bg-white border border-black/10 select-none animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Upper Visual Stage (with olive/sage background like user reference) */}
        <div className={`relative ${cardBgColor} pt-10 pb-8 px-6 min-h-[360px] flex flex-col justify-between overflow-hidden`}>
          
          {/* Subtle Watermark in background matching the "330" in user image */}
          <div className="absolute right-3 top-12 font-heading font-black text-[130px] leading-none text-white/10 pointer-events-none select-none">
            {fruit.id === 'mango' ? '100%' : 'PURE'}
          </div>

          {/* Central Product Presentation: Floating angled mockup / visual */}
          <div className="relative z-10 flex items-center justify-center my-auto -rotate-6 hover:rotate-0 transition-transform duration-500">
            <div className="w-48 h-56 drop-shadow-2xl flex items-center justify-center">
              <ProductPouchMockup
                fruit={fruit}
                scale={1.05}
                rotation="-rotate-3"
                interactive={false}
              />
            </div>
          </div>

          {/* --- FLOATING DARK CARD: "Build your order" --- */}
          {/* Exactly matching user's uploaded reference screenshot */}
          <div className="relative z-20 w-[92%] ml-auto -mb-14 bg-[#141412] text-white p-5 rounded-[24px] shadow-2xl border border-white/10">
            
            {/* Header: "Build your order" in lime italic font */}
            <h4 className="font-heading italic font-bold text-xl text-[#CDE643] tracking-wide">
              Build your order
            </h4>

            {/* Stepper Pill: [ — ]  1  [ + ] */}
            <div className="my-3 py-2 px-5 rounded-full border border-white/20 bg-black/30 flex items-center justify-between">
              <button
                onClick={handleDecrement}
                className="text-white/70 hover:text-white p-1 transition-colors active:scale-75"
                aria-label="Decrease quantity"
              >
                <Minus size={18} strokeWidth={2.5} />
              </button>
              
              <span className="font-mono font-bold text-lg text-white">
                {quantity}
              </span>

              <button
                onClick={handleIncrement}
                className="text-white/70 hover:text-white p-1 transition-colors active:scale-75"
                aria-label="Increase quantity"
              >
                <Plus size={18} strokeWidth={2.5} />
              </button>
            </div>

            {/* Action Button: [ ✆ Order via WhatsApp ] */}
            <button
              onClick={handleWhatsAppOrder}
              className="w-full py-3.5 px-5 rounded-full bg-white hover:bg-neutral-100 active:scale-95 text-black font-heading font-bold text-sm flex items-center justify-center gap-2.5 transition-all shadow-md group cursor-pointer"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:scale-110 transition-transform"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                <path d="M16 13.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1.1-1.3-1.2-1.5-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4s-.5-1.2-.7-1.7c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.3c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.3-.6 1.5-1.1.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3z" />
              </svg>
              <span>Order via WhatsApp</span>
            </button>

            {/* Subtext below button */}
            <p className="text-[11px] text-neutral-400 text-center mt-2.5 leading-snug">
              We'll reply via WhatsApp with the price and delivery information.
            </p>
          </div>
        </div>

        {/* Bottom Bar: Fruit Name, 25G, Price, and Caption on left, (X) close button on right */}
        <div className="pt-20 pb-6 px-6 bg-white flex items-center justify-between">
          <div className="space-y-1 pr-3">
            <div className="flex items-baseline gap-2">
              <span className="font-heading font-black text-2xl text-neutral-900 tracking-tight leading-none uppercase">
                {fruit.name}
              </span>
              <div className="flex items-baseline gap-0.5 text-neutral-500">
                <span className="font-heading font-black text-lg leading-none">{fruit.weightGrams}</span>
                <span className="font-heading font-bold text-xs uppercase">G</span>
              </div>
              <span className="font-heading font-black text-lg text-amber-700 leading-none">
                · ₹{fruit.priceInr}
              </span>
            </div>
            <p className="text-xs text-neutral-600 font-sans leading-snug">
              {fruit.subTitle}. 100% natural crunch.
            </p>
          </div>

          {/* Black circle with white X close button matching reference */}
          <button
            onClick={onClose}
            className="w-12 h-12 rounded-full bg-black hover:bg-neutral-800 active:scale-90 text-white flex items-center justify-center transition-all shadow-lg cursor-pointer"
            aria-label="Close"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

      </div>
    </div>
  );
};
