import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MangoTransformationSection } from './components/MangoTransformationSection';
import { FruitWorldsSection } from './components/FruitWorldsSection';
import { ProcessSection } from './components/ProcessSection';
import { GoodFruitMoodSection } from './components/GoodFruitMoodSection';
import { SideFloatingNav } from './components/SideFloatingNav';
import { FruitDetailModal } from './components/FruitDetailModal';
import { QuickOrderModal } from './components/QuickOrderModal';
import { CartDrawer } from './components/CartDrawer';
import { DevSpecGuideModal } from './components/DevSpecGuideModal';
import { BuildOrderModal } from './components/BuildOrderModal';
import { OrangeLinearWipe } from './components/OrangeLinearWipe';
import { Layers } from 'lucide-react';
import { FRUITS } from './data/fruits';
import type { FruitItem } from './types';

export function App() {
  const [showDevSpec, setShowDevSpec] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isOrderOpen, setIsOrderOpen] = useState(false);
  const [selectedFruit, setSelectedFruit] = useState<FruitItem | null>(null);
  const [buildOrderFruit, setBuildOrderFruit] = useState<FruitItem | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [isOrangeWiping, setIsOrangeWiping] = useState(false);
  const [cartItems, setCartItems] = useState<Array<{ fruit: FruitItem; quantity: number }>>([
    { fruit: FRUITS[0], quantity: 1 },
    { fruit: FRUITS[1], quantity: 1 },
  ]);

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      const sections = [
        { id: 'hero', el: document.querySelector('header') },
        { id: 'transformation', el: document.querySelector('#transformation') },
        { id: 'fruit-worlds', el: document.querySelector('#fruit-worlds') },
        { id: 'process-steps', el: document.querySelector('#process-steps') },
        { id: 'final-showcase', el: document.querySelector('#final-showcase') },
      ];

      for (let i = sections.length - 1; i >= 0; i--) {
        const item = sections[i];
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          if (scrollPos >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }

      // Detect if top header (Y ≈ 50px) is over a dark-background section
      const darkElements = document.querySelectorAll('[data-theme="dark"], #process-steps, footer');
      let isDark = false;
      const headerThreshold = 50;
      darkElements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= headerThreshold && rect.bottom >= headerThreshold) {
          isDark = true;
        }
      });
      setIsDarkTheme(isDark);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (fruit: FruitItem) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.fruit.id === fruit.id);
      if (existing) {
        return prev.map((item) =>
          item.fruit.id === fruit.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { fruit, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (fruitId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.fruit.id === fruitId) {
            return { ...item, quantity: item.quantity + delta };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleGetNowNavigation = () => {
    setIsOrangeWiping(true);
  };

  const handleWipeCovered = () => {
    const target = document.getElementById('fruit-worlds');
    if (target) {
      const yOffset = -20;
      const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'instant' });
    }
  };

  const handleWipeComplete = () => {
    setIsOrangeWiping(false);
  };

  return (
    <div className="relative min-h-screen bg-[#F8EEDF] text-[#29231F] selection:bg-[#FFB82E]">
      {/* Top Navbar */}
      <Navbar
        showDevSpec={showDevSpec}
        onToggleDevSpec={() => setShowDevSpec(!showDevSpec)}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSignUp={() => setIsOrderOpen(true)}
        activeSection={activeSection}
        isDarkTheme={isDarkTheme}
      />

      <main>
        {/* Section 01: Hero */}
        <HeroSection
          showDevSpec={showDevSpec}
          onGetNowClick={handleGetNowNavigation}
        />

        {/* Section 02: Mango Transformation Scroll Animation */}
        <MangoTransformationSection
          showDevSpec={showDevSpec}
          onGetNowClick={handleGetNowNavigation}
          onOrderNowClick={() => setIsOrderOpen(true)}
        />

        {/* Section 03: Four Interactive Fruit Worlds */}
        <FruitWorldsSection
          showDevSpec={showDevSpec}
          onSelectFruit={(fruit) => setSelectedFruit(fruit)}
          onOpenBuildOrder={(fruit) => setBuildOrderFruit(fruit)}
        />

        {/* Section 04: The Process */}
        <ProcessSection
          showDevSpec={showDevSpec}
          onSelectPouch={(fruitId) => {
            const fruit = FRUITS.find((f) => f.id === fruitId);
            if (fruit) setSelectedFruit(fruit);
          }}
        />

        {/* Section 05: Good Fruit Good Mood & Footer */}
        <GoodFruitMoodSection
          showDevSpec={showDevSpec}
          onOrderNowClick={() => setIsOrderOpen(true)}
          onOpenProduct={(fruitId) => {
            const fruit = FRUITS.find((f) => f.id === fruitId);
            if (fruit) setSelectedFruit(fruit);
          }}
          onOpenBuildOrder={(fruitId) => {
            const fruit = FRUITS.find((f) => f.id === fruitId);
            if (fruit) setBuildOrderFruit(fruit);
          }}
        />
      </main>

      {/* Floating Side Nav & Chat Assistant */}
      <SideFloatingNav activeSection={activeSection} />

      {/* Bottom-Left Phase 1 Spec Guide Button */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <button
          onClick={() => setIsGuideOpen(true)}
          className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1A1918] text-[#F8EEDF] border border-amber-500/30 text-xs font-mono shadow-xl hover:bg-black hover:scale-105 active:scale-95 transition-all"
        >
          <Layers size={14} className="text-amber-400 group-hover:rotate-12 transition-transform" />
          <span>Asset Ledger / Spec Guide</span>
        </button>
      </div>

      {/* Modals & Drawers */}
      <BuildOrderModal
        isOpen={!!buildOrderFruit}
        onClose={() => setBuildOrderFruit(null)}
        fruit={buildOrderFruit}
      />

      <FruitDetailModal
        fruit={selectedFruit}
        onClose={() => setSelectedFruit(null)}
        onAddToCart={handleAddToCart}
        showDevSpec={showDevSpec}
      />

      <QuickOrderModal
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        onOrderSuccess={() => setIsOrderOpen(false)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onCheckout={() => setIsOrderOpen(true)}
      />

      <DevSpecGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        showDevSpec={showDevSpec}
        onToggleDevSpec={() => setShowDevSpec(!showDevSpec)}
      />

      {/* Horizontal Orange Linear Wipe Transition */}
      <OrangeLinearWipe
        isActive={isOrangeWiping}
        onWipeCovered={handleWipeCovered}
        onWipeComplete={handleWipeComplete}
      />
    </div>
  );
}

export default App;
