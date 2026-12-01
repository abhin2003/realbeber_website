import React from 'react';
import { X, ArrowRight, ShoppingBag } from 'lucide-react';
import type { FruitItem } from '../types';

interface CartItem {
  fruit: FruitItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (fruitId: string, delta: number) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onCheckout,
}) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.quantity * 6.5, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-md bg-[#F8EEDF] h-full shadow-2xl flex flex-col justify-between p-6 text-[#29231F] border-l border-black/10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-black/10">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} />
              <h3 className="font-heading font-black text-xl tracking-tight">
                YOUR CRUNCH CART
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-black/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Items List */}
          <div className="py-6 space-y-4 max-h-[60vh] overflow-y-auto">
            {items.length === 0 ? (
              <div className="text-center py-12 text-neutral-500">
                <p className="text-sm">Your cart is empty.</p>
                <p className="text-xs mt-1">Explore our 4 fruit worlds to add your favorite crisp snacks.</p>
              </div>
            ) : (
              items.map(({ fruit, quantity }) => (
                <div
                  key={fruit.id}
                  className="p-3.5 rounded-2xl bg-white border border-black/10 flex items-center justify-between shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl ${fruit.bgClass} flex items-center justify-center font-bold text-xs uppercase shadow-inner`}>
                      {fruit.name.slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm">
                        {fruit.name}
                      </h4>
                      <span className="text-[11px] text-neutral-500">
                        $6.50 each • 100% pure
                      </span>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(fruit.id, -1)}
                      className="w-6 h-6 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-xs font-bold"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold w-4 text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(fruit.id, 1)}
                      className="w-6 h-6 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-xs font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Checkout Footer */}
        {items.length > 0 && (
          <div className="pt-4 border-t border-black/10 space-y-3">
            <div className="flex items-center justify-between text-sm font-bold">
              <span>Subtotal:</span>
              <span className="font-heading text-lg">${total.toFixed(2)}</span>
            </div>
            <button
              onClick={() => {
                onClose();
                onCheckout();
              }}
              className="w-full py-4 rounded-full bg-[#29231F] text-[#F8EEDF] font-heading font-bold text-xs uppercase tracking-widest hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>PROCEED TO PRE-ORDER</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
