# 🌊 Ocean Depths

[![Vite](https://img.shields.io/badge/Vite-8.0-blueviolet?logo=vite&style=flat-round)](https://vite.dev/)
[![React](https://img.shields.io/badge/React-19.0-blue?logo=react&style=flat-round)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-blue?logo=typescript&style=flat-round)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-cyan?logo=tailwindcss&style=flat-round)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-orange?logo=framer&style=flat-round)](https://www.framer.com/motion/)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-Active-green?logo=github&style=flat-round)](https://pages.github.com/)

**Ocean Depths** is an interactive, highly immersive web experience designed to take users on a vertical scroll journey from the sunny ocean surface down to the deepest, darkest trenches of the planet. Through real-time telemetry, procedural ambient synthesizers, and bioluminescent visuals, the website explores the biological, historical, and mythical secrets hidden beneath the waves.

🔗 **Live Demo:** [https://p5patricio.github.io/ocean-depths/](https://p5patricio.github.io/ocean-depths/)

---

## 🌟 Key Features

### 📡 1. Card-Relative Depth Telemetry
Unlike traditional linear scroll tracking, Ocean Depths uses a **custom scroll interpolation algorithm** that calculates depth based on the proximity of surrounding cards to the viewport center. This guarantees:
- **Telemetry Precision:** The HUD displays the exact depth of the item currently occupying the center of the screen.
- **Dossier Stability:** Expanding scientific dossiers dynamically changes scroll height without shifting or skewing the current depth telemetry.
- **Accurate Navigation:** Sidebar timeline dots navigate smoothly and align precisely to the corresponding depth zone.

### 🎵 2. Procedural Ambient Synth & Visualizer
Built using the **Web Audio API** to generate a procedurally changing deep sea soundscape:
- **Custom White Noise Generator:** Generates custom ambient water noise filtered dynamically based on current depth.
- **Low-Frequency Sub-Bass Oscillator:** Adds a deep sub-bass hum that strengthens as the user descends into the abyss.
- **Click-to-Initialize Audio:** Features a canvas-based frequency visualizer that acts as a toggle to start audio smoothly at 50% volume.

### 🔦 3. Flashlight & Abyss Darkness Mask
As the user enters the Midnight and Abyssal zones, the page is covered by an interactive darkness mask.
- **Spotlight Cursor:** A radial gradient spotlight follows the mouse, simulating a flashlight beam illuminating the cards.
- **Mobile Touch Coordinates:** Fully adapted for touch viewports with touch event tracking (`touchstart`, `touchmove`) and an expanded flashlight radius for optimal readability.
- **Darkness Effect Switch:** A premium Framer Motion switch toggle inside the Settings Drawer allows users to deactivate the flashlight visual effect for a fully lit, clear view.

### 📖 4. Didactic Timeline (44 Unique Entries)
An expanded educational database of 44 unique entries spanning across all zones (Surface, Twilight, Midnight, Abyssal, Hadal):
- **Diverse Categories:** Categorized into **Biological** (deep-sea marine life), **Historical** (shipwrecks and submersibles), and **Mythical** (sea monsters, ancient folklore, and underwater ruins).
- **No Duplicates:** Contains distinct, scientifically-curated entries (including the Giant Amphipod, Mariana Snailfish, Izu-Ogasawara record-breaking fish, and USS Samuel B. Roberts).
- **Scientific Dossiers:** Clickable expanding dossiers that reveal binomial names, key facts in English and Spanish, and realistic underwater photography.

### 💼 5. Luminous Developer Footer
Located in the deepest trench, the developer card is placed above the darkness overlay (`z-45 relative`) and features a static bioluminescent cyan glow backdrop and custom styling for **pato-dev**. It links directly to social profiles and the personal portfolio.

---

## 🛠️ Tech Stack
- **Core:** React 19, TypeScript, Vite 8
- **Styling:** Tailwind CSS 4, Lucide React
- **Animations:** Framer Motion 12
- **Audio Logic:** Web Audio API (procedural oscillators, gain nodes, and biquad filters)
- **Image Compression:** WebP format (optimized for fast page load times and minimal repository footprints)

---

## 🚀 How to Run Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation & Run
1. Clone the repository:
   ```bash
   git clone https://github.com/p5Patricio/ocean-depths.git
   cd ocean-depths
   ```
2. Install dependencies:
   ```bash
   pnpm install
   # or npm install
   ```
3. Run the development server:
   ```bash
   pnpm dev
   # or npm run dev
   ```
4. Build the production package:
   ```bash
   pnpm build
   # or npm run build
   ```

---

## 📄 License
This project is open-source and available under the MIT License. Developed with 💙 by [pato-dev](https://patodev.com/).
