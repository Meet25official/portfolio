# Meet Sarvaiya — Personal Portfolio

A production-ready, minimalist personal portfolio website built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS 4**, and **Lenis**. Designed with an Awwwards-inspired "Site of the Day" aesthetic: quiet, light, smooth, and adhering to a strict monochromatic design system (white, black, and warm grays).

All text content, education, experience, skills, metrics, and links are strictly derived from the candidate's résumé as the single source of truth.

---

## 📋 Inputs Checklist (Asset Requirements for Handoffs)

When providing source files for new candidates or updating existing media, follow these specifications:

1. **🎥 Intro Video (`intro.mp4` or `.mov`)**:
   * **Duration**: 8–15 seconds total.
   * **Framing**: Filmed in landscape (16:9, e.g. 1920×1080), standing centered head-to-toe.
   * **Backdrop & Lighting**: Plain white or light neutral backdrop with flat, even lighting.
   * **Audio**: Clear, articulate voice recording with minimal room reverb.
   * **Timing**: Begin and end with a brief pause (~0.5s) of natural rest pose so the crossfade loop (`xfade` + `numpy` audio cross-fade) blends with zero visible jump and zero audible pop.

2. **📄 Résumé PDF (`resume.pdf`)**:
   * Latest single-page or two-page PDF with selectable text.
   * Working embedded hyperlinks for GitHub, LinkedIn, email, and live projects.
   * Acts as the single source of truth for all portfolio data.

3. **🖼️ Front-Facing Photo (`portrait-bust.webp` / Optional)**:
   * A clear, front-facing head-to-shirt photo for the lanyard ID badge.
   * If omitted, `scripts/build-hero-assets.py` automatically extracts and crops the sharpest frame from the video at 480×600.

---

## 🚀 Quick Start

### Prerequisites
* **Node.js**: v18.18+ or v20+ (tested on Node v24)
* **npm**: v9+ or v10+

### Installation & Run Commands
```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev

# 3. Open in browser
# Navigate to http://localhost:3000
```

### Production Build
```bash
# Build optimized static production bundle
npm run build

# Start production server
npm run start
```

---

## 📑 Portfolio Sections Table

| Order | Section | Component | Description & Key Features |
| :---: | :--- | :--- | :--- |
| **0.0** | **Navigation** | [`Navigation.tsx`](src/components/Navigation.tsx) | Fixed header with 2px ink scroll-progress bar, initials avatar that turns solid and spins 360° on hover, frosted glass pill (`backdrop-blur-md`), sliding indicator pill tracking active section via `IntersectionObserver`, and full-screen paper mobile overlay with clip-path. |
| **0.1** | **Hero** | [`Hero.tsx`](src/components/hero/Hero.tsx) | Centered seamless looping video (`768/960` aspect ratio) with `mix-blend-mode: multiply` blending into `--paper`. Giant uppercase outlined ghost name (`MEET`), audio unlock on first interaction, pause on scroll past 35% viewport visibility, 46px solid ink play/pause sound button, and clear CTAs. |
| **0.2** | **About** | [`About.tsx`](src/components/sections/About.tsx) | 3-column equal height layout: Left column with verbatim résumé summary and links; Centre column featuring a hanging lanyard ID card with damped pendulum swing physics, idle sway, and 3D flip on hover/tap/keyboard; Right column with quick facts and quote. |
| **0.3** | **Skills** | [`Skills.tsx`](src/components/sections/Skills.tsx) | "The periodic table of my stack" — 28 element tiles with atomic numbers, 2-letter symbols, diagonal wave reveal, family filter chips (Languages, Frontend, Backend, Databases, Tools, Concepts), and a 320px sticky inspector panel with official brand SVGs at 150px and soft glows. |
| **0.4** | **Work** | [`Work.tsx`](src/components/sections/Work.tsx) | Expanding accordion gallery with side-by-side panels (`flex 8` active, folding into slim spines with rotating `+` buttons). Contains résumé projects (AI Habit Tracker, Advanced Billing System), 2-column feature lists, tech chips, GitHub link, and custom grayscale illustrative mini-UIs. |
| **0.5** | **Certifications** | [`Certifications.tsx`](src/components/sections/Certifications.tsx) | Sits on a full-width white band with hairline borders. Sticky heading ("Always learning.") and count line on left; numbered list on right with an ink-flood hover animation (`scaleX(0→1)`) that turns text white and slides in a `↗` arrow. |
| **0.6** | **Experience** | [`Experience.tsx`](src/components/sections/Experience.tsx) | Chronological vertical timeline unifying B.E., Diploma, and full-stack internships into a single path. Dynamic ink spine that draws itself based on section scroll progress, illuminating each stop as it arrives, ending with a dashed "Next — Your team?" card. |
| **0.7** | **Achievements** | [`Achievements.tsx`](src/components/sections/Achievements.tsx) | Pinned horizontal gallery (sticky `100svh`, 260vh travel). Horizontal card track translating on scroll, thin progress bar, landscape cards with 72px icon tiles, center-card lift (12px), soft glow, and `easeOutQuart` count-up number animations (8.68, 7.64, 02, etc.). |
| **0.8** | **Contact + Footer** | [`Contact.tsx`](src/components/sections/Contact.tsx) | Large interactive heading where individual letters hop on cursor hover, prominent email link with instant copy-to-clipboard chip and `aria-live` feedback, telephone link, social profiles, slowly spinning circular "say hello" badge, and clean footer. |

---

## 🎥 Rebuilding the Hero Video Assets

The hero video pipeline turns the source video `intro.mp4` into seamless, background-whitened looping assets (`hero.mp4`, `hero.webm`, `portrait-bust.webp`, `og.jpg`).

### How It Works:
1. **Tight Crop & Centering**: Crops around the person (800×1000 at `x=560, y=70`), centered head-to-toe, and scales to 768×960.
2. **Whitening**: Applies `colorlevels=rimax=0.98:gimax=0.98:bimax=0.98` to turn the off-white studio backdrop into pure white, seamlessly disappearing into the page background with `mix-blend-mode: multiply`.
3. **Seamless Video Loop**: Uses `ffmpeg xfade` to blend the last 0.5s of picture into the first 0.5s over an offset of 9.0s (total looped duration 9.5s).
4. **Sample-Accurate Audio Crossfade**: Uses `numpy` with equal-power cosine/sine crossfade directly on 16-bit PCM 48kHz audio samples, avoiding audio drops or clicks while preserving lip sync.
5. **Dual Encoding**:
   - `hero.mp4`: H.264 `yuv420p`, CRF 24, `-preset slow`, AAC audio @ 96 kbps, `+faststart`.
   - `hero.webm`: VP9, CRF 36, Opus audio @ 80 kbps.
6. **Stills**: Extracts the clearest frame to generate `portrait-bust.webp` (480×600) and `og.jpg` (1200×630).

### Re-running the Pipeline:
```bash
# Run the Python build script
PYTHONPATH=./py_modules python3 scripts/build-hero-assets.py
```

Generated outputs:
* `public/hero/hero.mp4`
* `public/hero/hero.webm`
* `public/portrait-bust.webp`
* `public/og.jpg`

---

## 🎨 Design System

```css
--paper: #f4f2ee; /* warm off-white background */
--card: #ffffff;
--ink: #0d0d0d;   /* primary text, buttons, active states */
--ink-2: #3a3a3a;
--mute: #5c5a55;  /* secondary text (WCAG 2.2 AA compliant >= 4.5:1) */
--faint: #52504b;
--line: rgba(13, 13, 13, 0.1);
--soft: #e9e6e0;
--ease: cubic-bezier(0.16, 1, 0.3, 1);
--gutter: clamp(18px, 4vw, 64px);
```

### Self-Hosted Fonts (`src/fonts/`)
* **Inter Tight** (`woff2`): Primary display and body typography.
* **Instrument Serif** (`woff2`): Single italic accent word on each section heading.
* **JetBrains Mono** (`woff2`): Small tags, indices, badges, and numbers.

---

## ⚖️ Credits & Licenses

* **Icons & Logos**:
  * [Devicon](https://github.com/devicons/devicon) — MIT License.
  * [Simple Icons](https://github.com/simple-icons/simple-icons) — CC0 1.0 Universal License.
  * Full license text available at [`public/logos/LICENSE`](public/logos/LICENSE).
* **Smooth Scrolling**: [Lenis](https://github.com/darkroomengineering/lenis) — MIT License.
* **Fonts**: [Inter Tight](https://github.com/rsms/inter) (SIL OFL 1.1), [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) (SIL OFL 1.1), [JetBrains Mono](https://www.jetbrains.com/lp/mono/) (SIL OFL 1.1).
