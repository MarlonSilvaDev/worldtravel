# 🌍 Travel Discover — Luxury Travel Experience

A modern, immersive, and high-end web application for discovering and planning bespoke luxury journeys worldwide, built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and cinematic animations powered by **Framer Motion**.

---

## 📸 Visual Showcase (UI / UX Showcase)

### 🖥️ Desktop (PC)
<div align="center">
  <table>
    <tr>
      <td align="center" width="33%">
        <strong>Home Hero</strong><br/>
        <img src="public/images/home.png" alt="Home Desktop" width="100%" />
      </td>
      <td align="center" width="33%">
        <strong>Destinations</strong><br/>
        <img src="public/images/destination.png" alt="Destinations Desktop" width="100%" />
      </td>
      <td align="center" width="33%">
        <strong>Gallery</strong><br/>
        <img src="public/images/gallery.png" alt="Gallery Desktop" width="100%" />
      </td>
    </tr>
  </table>
</div>

### 📱 Mobile Experience
<div align="center">
  <table>
    <tr>
      <td align="center" width="25%">
        <strong>Home Mobile</strong><br/>
        <img src="public/images/home_mobile.png" alt="Home Mobile" width="100%" />
      </td>
      <td align="center" width="25%">
        <strong>Destinations Mobile</strong><br/>
        <img src="public/images/destination_moobile.png" alt="Destinations Mobile" width="100%" />
      </td>
      <td align="center" width="25%">
        <strong>Search & Calendar</strong><br/>
        <img src="public/images/search_mobile.png" alt="Search Mobile" width="100%" />
      </td>
      <td align="center" width="25%">
        <strong>Gallery Mobile</strong><br/>
        <img src="public/images/gallery_mobile.png" alt="Gallery Mobile" width="100%" />
      </td>
    </tr>
  </table>
</div>

---

## ✨ Architectural Highlights & Implementation

### 🤖 1. SEO Techniques & Google Crawling (Robots & Metadata)
- **`robots.ts`**: Automated crawler permissions for search engine bots (`Googlebot`, `Bingbot`) with path allow/disallow rules and dynamic reference to `sitemap.xml`.
- **`sitemap.ts`**: Dynamic XML sitemap generator with priority scoring (`priority: 1.0`), change frequencies (`daily` / `weekly`), and last modification timestamps.
- **OpenGraph & Twitter Cards**: Comprehensive semantic social metadata inside `layout.tsx` for rich link previews with high-resolution imagery, titles, and descriptions.
- **Schema.org Structured Data (JSON-LD)**: Injected structured data schemas for **`TravelAgency`** and **`WebSite`** to enable Google Rich Snippets and Knowledge Graph cards.
- **Web App Manifest (`manifest.ts`)**: Progressive Web App (PWA) configuration for standalone mobile installation with adaptive vector SVG icons.

---

### 🌗 2. Theming System (Light & Dark Mode)
- **Semantic CSS Custom Properties**: Dynamic tokens defined in `app/globals.css` integrated with Tailwind CSS v4 `@theme` (`--color-bg-base`, `--color-bg-elevated`, `--color-text-primary`, `--color-border-token`).
- **Instant Header Toggle**: Interactive theme switcher with smooth rotation and scale morphing between **Sun** and **Moon** icons.
- **Persistent User Preference**: Automatic synchronization with `localStorage` (`wt_theme`) and immediate application to the root `<html>` element to eliminate visual flashes.

---

### 🎨 3. UI / UX & Motion Design
- **Cinematic Slow Transitions**: Custom cubic-bezier easing curves (`cubic-bezier(0.16, 1, 0.3, 1)`) with soft optical motion blurs for an organic, luxurious feel.
- **3D Horizontal Accordion Gallery (Desktop)**: Interactive expanding strips with landmark cards and shared-element inspection modals.
- **Dedicated Touch Carousel (Mobile)**:
  - Gesture-friendly navigation with floating control arrows.
  - Animated pill pagination indicators.
  - Full-width country selector with mathematical auto-centering scroll.
- **Booking Engine Simulation & Dual Calendar**:
  - **Dual-Month Range Date Picker** displaying current and next month simultaneously with orange highlight tracking (`#fd9029`).
  - Dropdown selector featuring **9 curated global destinations** with thumbnail previews.
  - Interactive traveler count selector (Adults & Children) with instant preset chips.
  - Real-time simulation of First Class flights and luxury resort reservations with booking confirmation modals.

---

## 🚀 Technologies

- **[Next.js 16](https://nextjs.org/)** (App Router)
- **[React 19](https://react.dev/)** & **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS v4](https://tailwindcss.com/)**
- **[Framer Motion](https://www.framer.com/motion/)** (Layout animations & page transitions)
- **[Lucide React](https://lucide.dev/)** (Vector icons)
- **Google Fonts** (`Fraunces` & `Inter`)

---

## 📦 Getting Started

### 1. Clone repository and install dependencies:
```bash
git clone https://github.com/MarlonSilvaDev/worldtravel.git
cd worldtravel
npm install
```

### 2. Run local development server:
```bash
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 3. Production Build (Optional):
```bash
npm run build
npm start
```
