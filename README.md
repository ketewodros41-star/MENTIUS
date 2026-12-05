# MENTIUS SOLUTIONS — High-Fidelity Enterprise Solutions Portal

MENTIUS SOLUTIONS is a premium, mission-critical digital enterprise consulting and software platform. Built for global scaling and high-performance, it acts as a centralized directory for advanced services, enterprise product solutions, custom industry ecosystems, quantitative ROI analysis tools, and technical insights.

---

## 🛠️ Technology Stack

- **Framework**: [Next.js 16.2](https://nextjs.org/) (App Router, Turbopack-ready)
- **Library**: [React 19](https://react.dev/)
- **Styling**: Tailwind CSS v4 & custom modern HSL-tailored vanilla CSS (glassmorphic cues, fluid clamps, micro-animations, and seamless dark modes)
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/) (orchestrated fade-ups, layout transitions, drag-to-scroll carousels)
- **Icons**: [Lucide React](https://lucide.dev/) (custom dynamic vector mapper component)
- **Language**: TypeScript

---

## ✨ Core Features

- **Integrated Premium Design System**: Responsive grid structures, bespoke typography (Geist Sans, Playfair Display, Plus Jakarta Sans), and custom dark mode filtering overrides.
- **Interactive Solutions Carousel**: Drag-and-slide motion carousel presenting enterprise modules (ERP, CRM, LMS, Hospital Systems) with dynamic responsiveness.
- **Dynamic Services Explorer**: Vertical category sidebar utilizing vector icons that auto-sync styles according to theme transitions.
- **Industries Ecosystem Navigator**: Segmented industry directory (Healthcare, Logistics, Agriculture, etc.) offering interactive tab-switching with dynamic, pixel-perfect smooth scrolling aligned right under the sticky navigation header.
- **Interactive ROI Calculator**: Real-time sliding calculators estimating operational efficiency boosts, cost reductions, and payback month predictions.
- **Dynamic Technical Insights Blog**: Searchable tech research directory complete with custom generated high-fidelity illustration cards.

---

## 📂 Project Structure

```text
negad-app/
├── app/                  # Next.js App Router (Layouts, Pages, Styles)
│   ├── about/            # About page route
│   ├── careers/          # Careers and benefits page route
│   ├── contact/          # Contact & inquiry form route
│   ├── industries/       # Dynamic Industries detail route
│   ├── insights/         # Technical perspective & blog route
│   ├── roi-calculator/   # Interactive ROI calculator route
│   ├── services/         # Services explorer route
│   ├── solutions/        # Enterprise solutions detail route
│   ├── globals.css       # Core layout systems, dark theme utilities
│   └── layout.tsx        # Global HTML wrapping, metadata definition
├── components/           # Reusable UI component modules
│   ├── Footer.tsx        # Responsive grid footer
│   ├── Navbar.tsx        # Fixed glassmorphic navigation header
│   └── AetherIcon.tsx    # Dynamic Lucide icon mapping utility
├── lib/                  # Business logic & static configurations
│   └── data.ts           # Unified data structures (Solutions, Industries, Careers, Case Studies)
└── public/               # Public assets (icons, custom generated illustrations)
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (v18.x or higher recommended).

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ketewodros41-star/MENTIUS.git
   cd MENTIUS
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

### Development Server

Launch the Next.js development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to inspect the application. The dev server supports instant hot-reloading as you make changes.

### Production Build

To compile a production-ready optimized build:
```bash
npm run build
npm run start
```
