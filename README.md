# Royal Traditional Indian Wedding Invitation Website

A luxury, interactive, scrollable digital wedding invitation website featuring a **pinned Two Royal Curtains Scroll-Reveal opening experience** built with React, TypeScript, Tailwind CSS, Framer Motion, and HTML5 Canvas.

---

## 👑 Pinned Two Royal Curtains Architecture

### Sticky Scroll Architecture
- **Outer Scroll Track**: `relative w-full h-[280vh]` provides dedicated, smooth scroll travel.
- **Pinned Full-Screen Stage**: `sticky top-0 h-screen w-full overflow-hidden` remains firmly anchored in the viewport throughout the entire opening sequence.
- **Root Overflow Fix**: Configured with `overflow-x: clip` on `html` and `body` without `overflow-x: hidden` containers, guaranteeing 100% reliable `position: sticky` execution across all modern browsers.
- **Layer Stacking**:
  - `z-0`: **Welcome Section** (`WelcomeSection.tsx` rendered from the beginning behind the curtains, always mounted and 100% visible).
  - `z-20`: **Left Curtain Panel** (`calc(50vw + 3px)`, slides `0% → -105%`).
  - `z-20`: **Right Curtain Panel** (`calc(50vw + 3px)`, slides `0% → +105%`).
  - `z-25`: **Top Valance Pelmet Swag** (scalloped velvet arch with gold bullion tassels, lifts upward at 70%–85%).
  - `z-30`: **Center Seam Medallion & Prompts** (dissolves early between 10% and 22%).
  - `z-40`: **Skip Intro Control** (top-right corner).

---

## 📐 5-Stage Scroll Timeline

| Stage | Progress | Scroll Position | Visual Behavior |
| :--- | :--- | :--- | :--- |
| **Stage A: Fully Closed** | `0% – 15%` | `0` | Curtains completely closed with 0-gap center seam. Invocation and scroll guide visible. Welcome content concealed behind curtains. |
| **Stage B: Opening Begins** | `15% – 40%` | `~0.3 - 0.7vh` | Left curtain moves left (`0% → -45%`), right curtain moves right (`0% → +45%`). Prompts dissolve. Welcome section emerges through the center gap. |
| **Stage C: Grand Reveal** | `40% – 70%` | `~0.7 - 1.3vh` | Curtains travel to `±85%`. Welcome content transitions to full clarity (`opacity: 1`, `scale: 1`). |
| **Stage D: Fully Open** | `70% – 85%` | `~1.3 - 1.5vh` | Curtains move completely outside the viewport (`±105%`). Valance lifts up (`-140px`). Complete WelcomeSection is visible. |
| **Stage E: Continuous Flow**| `85% – 100%` | `~1.5 - 1.8vh` | Curtains are off-screen. WelcomeSection remains 100% visible. Past 100%, the stage naturally unpins and scrolls into `InvitationSection`. |

---

## 🛠️ Verification & Build

```powershell
npm run build
```

- **TypeScript**: 0 errors (`tsc` passed with strict flags).
- **Vite Bundler**: Production assets compiled in `dist/assets/`.
