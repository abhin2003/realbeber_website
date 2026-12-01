# REALBEBER — Interactive Website & Wireframe System (Phase 1)

This project is a high-fidelity frontend recreation of the **REALBEBER** freeze-dried fruit website, built directly from the Gemini-generated reference video (`media_1795629335229_4e9ea239.mp4`).

It represents **Phase 1 of development**: establishing the complete responsive layout, typography, organic color palettes, scroll-driven interactive state sequences, 3D orbiting animations, and integrated visual placeholders ready for future asset drops.

---

## 🎨 Frame-by-Frame Video Alignment & Section Architecture

### 1. Header & Navigation (`src/components/Navbar.tsx`)
- **Brand Logo:** `REALBEBER` with subtitle `Cocoa Ink #29231F`.
- **Navigation Links:** `Products`, `Process`, `Our Story`, `Shop` with scroll tracking & active underline indicator.
- **Actions:** Rounded `Sign up` button, user account icon, interactive cart counter.
- **Phase 1 Feature:** Interactive **"Dev Specs: ON / OFF"** toggle in the header to switch between developer specification overlay mode and clean client presentation mode.

---

### 2. Section 01 — Hero (`src/components/HeroSection.tsx`)
- **Background:** Warm cream `#F8EEDF` with subtle organic palm tree shadow in the top-right corner.
- **Left Typography:** 
  - Massive bold headline: `FRUIT JUST GOT FUN.`
  - Hand-drawn playful yellow loop overlaying `FRUIT`.
  - Body copy & `GET NOW` button with hover scale effects.
- **Center Hero Animation Container:**
  - Dedicated visual container for the future seamless looping video.
  - Currently renders a stylized dewy mango with water droplet highlights, golden orbital aura, and levitation float animation.
- **Right Content:**
  - Value propositions: `100% Real Fruit. / No Additives. / Just Pure Crunch.`
  - Social icons row: Facebook, Twitter/X, YouTube, Instagram, TikTok.
- **Bottom:** Interactive mouse scroll indicator with animated scroll wheel.

---

### 3. Section 02 — Mango Transformation Scroll Animation (`src/components/MangoTransformationSection.tsx`)
- **Visual Transition:** Direct scroll-controlled metamorphosis from whole fresh mango into freeze-dried mango chips.
- **Dual Fluid Wavy Background:**
  - Left wave: Fresh leaf green (`#CDE5CE` / `#B5D9B5`).
  - Right wave: Warm coral/peach (`#F8C8B5` / `#F3A894`).
- **Interactive Scroll System:**
  - Sticky container pinned during the 260vh scroll range.
  - Live progress tracker (0% to 100%) controlling visual states.
  - **Stage 0 (0% - 28%):** Whole fresh mango with dewy droplets.
  - **Stage 1 (28% - 58%):** Precision cut — mango sliced into juicy wedges and diced hedgehog grid.
  - **Stage 2 (58% - 82%):** Vacuum sublimation — ice snowflake crystallization and sublimation vapor.
  - **Stage 3 (82% - 100%):** Pure crispy crunch — porous freeze-dried mango chips, banana coins, and fruit slices bursting outward.
- **Phase 1 Developer Scrub Bar:** Includes auto-play demo scrubber and manual stage pills (`Whole Mango`, `Precision Cut`, `Vacuum Sublimation`, `Pure Crispy Crunch`) for testing without manual scrolling.

---

### 4. Section 03 — Four Interactive Fruit Worlds (`src/components/FruitWorldsSection.tsx`)
- **Heading:** `FOUR INTERACTIVE FRUIT WORLDS` with the signature hand-drawn yellow loop around `FRUIT`.
- **4 Individual Fruit Columns:**
  1. **MANGO:** Warm mango orange `#FFB82E`, titled `MANGO`, tagged `Mango Pop #FFB82E`.
  2. **JACKFRUIT:** Fresh matcha/lime `#D8E85A`, titled `JACKFRUIT`, tagged `Lime Splash #D8E85A`.
  3. **CHIKOO:** Deep cocoa `#29231F`, titled `CHIKOO`, tagged `Cocoa Ink #29231F`.
  4. **BANANA:** Vanilla cream `#F9EED9`, titled `BANANA`, tagged `3. Crispy Snack #F16F52`.
- **Interactions:**
  - Hovering lifts and highlights each card.
  - Clicking any card opens the **Fruit Detail Drawer** featuring tasting notes, crunch factor, and caloric metrics.
  - Bottom slider pagination dots.

---

### 5. Section 04 — The Process (`src/components/ProcessSection.tsx`)
- **Theme:** Dark luxury aesthetic (`#171514`) with starry orbital rings.
- **Left Showcase:**
  - Orbiting product pouch packaging mockups (`REALBEBER MANGO`, `JACKFRUIT`, `CHIKOO`, `BANANA`) floating around a central vacuum chamber glow with flying freeze-dried fruit chips.
- **Right Step Breakdown:**
  - `1. DEEP FREEZE`: Blast frozen at -40°C with crystalline ice snowflake icon.
  - `2. VACUUM DRY`: Sublimation vapor extraction with vacuum icon.
  - `3. CRISPY SNACK`: Pure fruit crunch with sparkling crispy snack icon.
  - Interactive stage clicking highlights the active process and rotates packaging focus.

---

### 6. Section 05 — Good Fruit Good Mood & Footer (`src/components/GoodFruitMoodSection.tsx`)
- **Top Ticker:** `100% Real Fruit ★ Zero Added Sugar ★ Sub-Zero Freeze-Dried Crunch`.
- **Heading:** `GOOD FRUIT. GOOD MOOD.` accented with minimalist 4-point sparkle stars.
- **Triumph Showcase:** Master multi-fruit pedestal with interactive tooltip pins (`(+) Vanilla Crunch #FFF8DB`, `(+) Mango Pop #FFB82E`, `(+) Lime Splash #D8E85A`).
- **Footer:** Full brand navigation columns, legal links, social handles, and an interactive **ORDER NOW** CTA button with celebratory confetti!

---

## 🛠️ How to Replace Placeholders with Final Assets (Phase 2)

All asset placeholders are managed through `src/data/fruits.ts` and `src/components/AssetPlaceholder.tsx`.

When final images or videos are generated, drop them into `public/assets/` and pass the path:

| Asset ID | Target Component | Recommended Format & Size |
|---|---|---|
| `ASSET-01-HERO-MANGO` | `HeroSection.tsx` | MP4 Loop / Transparent WebM (1200 x 1200 px) |
| `ASSET-02-TRANSFORMATION` | `MangoTransformationSection.tsx` | WebP Sequence / MP4 (1920 x 1080 px or 1440 x 1440 px) |
| `ASSET-03-MANGO-WORLD` | `FruitWorldsSection.tsx` | PNG / WebP with alpha (800 x 1000 px) |
| `ASSET-04-JACKFRUIT-WORLD` | `FruitWorldsSection.tsx` | PNG / WebP with alpha (800 x 1000 px) |
| `ASSET-05-CHIKOO-WORLD` | `FruitWorldsSection.tsx` | PNG / WebP with alpha (800 x 1000 px) |
| `ASSET-06-BANANA-WORLD` | `FruitWorldsSection.tsx` | PNG / WebP with alpha (800 x 1000 px) |
| `ASSET-07-PROCESS-PACKS` | `ProcessSection.tsx` | 3D Canvas / Multi-layer PNG (1400 x 1200 px) |
| `ASSET-08-FINAL-CROWN` | `GoodFruitMoodSection.tsx` | PNG / WebP with alpha (1600 x 1200 px) |

Simply pass `videoSrc="/assets/hero-loop.mp4"` or `imageSrc="/assets/mango-splash.png"` to `<AssetPlaceholder />`, and the container will automatically display the real media without any layout shift.

---

## 🚀 Running the Project

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
