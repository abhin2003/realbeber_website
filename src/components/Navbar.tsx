import React, { useState } from 'react';
import { ShoppingBag, X, ArrowRight, MessageCircle } from 'lucide-react';

interface NavbarProps {
  showDevSpec: boolean;
  onToggleDevSpec: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenSignUp: () => void;
  activeSection?: string;
  isDarkTheme?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  showDevSpec,
  onToggleDevSpec,
  cartCount,
  onOpenCart,
  onOpenSignUp,
  isDarkTheme = false,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Products', href: '#fruit-worlds', number: '01' },
    { name: 'Process', href: '#transformation', number: '02' },
    { name: 'Our Story', href: '#process-steps', number: '03' },
    { name: 'Shop', href: '#final-showcase', number: '04' },
  ];

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hi Realbeber! I would like to learn more about your freeze-dried fruit crisps.');
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Transparent Header: ONLY the Logo on Left, WhatsApp & MENU Buttons on Right (No Bar / No Borders) */}
      <header className="fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between pointer-events-auto">
          
          {/* Top-Left: Brand Logo (Dynamically switches to White Logo on Dark Background) */}
          <div className="flex items-center">
            <a href="#" className="flex items-center group py-1" aria-label="Real Beber &co. Home">
              <img
                src={isDarkTheme ? "/assets/realbeber-logo-white.png" : "/assets/realbeber-logo.png"}
                alt="Real Beber &co."
                className="h-12 sm:h-14 w-auto object-contain group-hover:scale-105 transition-all duration-300 drop-shadow-sm"
              />
            </a>
          </div>

          {/* Top-Right: WhatsApp & MENU Buttons (Switches to White Buttons with Black Text on Dark Background) */}
          <div className="flex items-center gap-3">
            
            {/* WhatsApp Button */}
            <button
              onClick={handleWhatsAppClick}
              className={`w-12 h-12 rounded-[16px] active:scale-95 flex items-center justify-center transition-all duration-300 shadow-md group cursor-pointer ${
                isDarkTheme
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-[#121110] text-white hover:bg-[#252220]'
              }`}
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="group-hover:scale-110 transition-transform duration-200"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                <path d="M16 13.5c-.2-.1-1.3-.7-1.5-.7-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1.1-1.3-1.2-1.5-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.2-.3.1-.1 0-.3 0-.4s-.5-1.2-.7-1.7c-.2-.4-.4-.4-.5-.4h-.4c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2 1 2.3c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.6.2 1.1.2 1.5.1.5-.1 1.3-.6 1.5-1.1.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.5-.3z" />
              </svg>
            </button>

            {/* MENU Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className={`h-12 px-7 rounded-[16px] active:scale-95 flex items-center justify-center transition-all duration-300 shadow-md group cursor-pointer ${
                isDarkTheme
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-[#121110] text-white hover:bg-[#252220]'
              }`}
              aria-label="Open Navigation Menu"
            >
              <span className="font-heading font-black tracking-wider text-base uppercase group-hover:tracking-widest transition-all">
                MENU
              </span>
            </button>

          </div>
        </div>
      </header>

      {/* Full-Screen Premium Slide-Out Menu Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-md animate-fade-in">
          <div
            className="w-full max-w-lg bg-[#141312] text-[#F8EEDF] h-full shadow-2xl flex flex-col justify-between p-8 sm:p-10 border-l border-neutral-800 overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Top Header */}
            <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/realbeber-logo-white.png"
                  alt="Real Beber &co."
                  className="h-11 w-auto object-contain"
                />
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="w-11 h-11 rounded-[14px] bg-neutral-800 hover:bg-neutral-700 flex items-center justify-center text-white transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation Links inside Menu Drawer */}
            <div className="py-8 space-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="group flex items-center justify-between py-2 border-b border-neutral-800/60 hover:border-amber-400 transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-mono text-amber-400/80">
                      {link.number}
                    </span>
                    <span className="font-heading font-black text-3xl sm:text-4xl text-white group-hover:text-amber-400 group-hover:translate-x-2 transition-all">
                      {link.name}
                    </span>
                  </div>
                  <ArrowRight size={20} className="text-neutral-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>

            {/* Quick Actions inside Menu */}
            <div className="space-y-4 pt-6 border-t border-neutral-800">
              {/* WhatsApp Direct Action */}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  handleWhatsAppClick();
                }}
                className="w-full py-3.5 px-4 rounded-[14px] bg-emerald-950/60 border border-emerald-600/40 text-emerald-300 font-mono text-xs font-bold flex items-center justify-center gap-2.5 hover:bg-emerald-900/60 transition-colors"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp Directly</span>
              </button>

              {/* Pre-Order / Cart Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCart();
                  }}
                  className="py-3 px-4 rounded-[14px] bg-neutral-800 hover:bg-neutral-700 text-white font-mono text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag size={15} />
                  <span>Cart ({cartCount})</span>
                </button>
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSignUp();
                  }}
                  className="py-3 px-4 rounded-[14px] bg-amber-400 hover:bg-amber-300 text-black font-heading font-extrabold text-xs uppercase tracking-wider transition-colors"
                >
                  Pre-Order
                </button>
              </div>

              {/* Dev Specs Toggle inside Menu */}
              <div className="pt-2 flex items-center justify-between text-xs font-mono text-neutral-400">
                <span>Phase 1 Dev Specs:</span>
                <button
                  onClick={onToggleDevSpec}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all ${
                    showDevSpec ? 'bg-amber-400 text-black' : 'bg-neutral-800 text-neutral-300'
                  }`}
                >
                  {showDevSpec ? 'ON (VISIBLE)' : 'OFF (CLEAN)'}
                </button>
              </div>

              {/* Social Links */}
              <div className="pt-4 flex items-center justify-between text-xs text-neutral-500 font-mono">
                <span>© 2026 REALBEBER</span>
                <div className="flex gap-4">
                  <a href="#" className="hover:text-amber-400 transition-colors">Instagram</a>
                  <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
                  <a href="#" className="hover:text-amber-400 transition-colors">TikTok</a>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
