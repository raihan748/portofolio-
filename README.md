# ⚡ Raihan — Futuristic Developer Showcase & Portfolio

[![React](https://img.shields.io/badge/React-18-blue.svg?logo=react&logoColor=white)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A high-energy, dark-themed, futuristic personal portfolio for **Raihan (Software Engineer & AI Enthusiast)**. Built with an editorial showcase feel featuring **Electric Violet (`#9810FA`)** accents, **Ink Black (`#000000`)** canvas, interactive stacked project cards ("Deck of Cards" mechanism), and a live interactive **Sticky Note Social Proof Wall**.

---

## 🌟 Key Highlights & Architecture

- 🚀 **Dynamic Hero Header (96px Spec)**: Bold developer identity, live availability indicator (`🟢 Available for Internship & Projects`), and dual CTA.
- 🎴 **Stacked Project Cards ("Deck of Cards")**: Interactive card stack that overlays like playing cards, featuring category filters, live links, and deep-dive architectural modal breakdowns.
- 📌 **Interactive Sticky Note Wall**: Real-time social proof board with color-coded sticky notes, like counters, and visitor submission persistence via `localStorage`.
- ⚡ **Infinite Marquee Ticker**: Continuous animated statement ribbon highlighting technical domains.
- 🛠️ **Categorized Tech Stack Matrix**: Interactive filtering across AI & Systems, Frontend, Backend, and DevOps/Security with glowing neon hover states.
- 📜 **Chronological Journey Timeline**: Vertical timeline detailing milestones, academic foundation, and software engineering achievements.
- 📄 **Built-in Curriculum Vitae Modal**: Instant CV preview with one-click print-to-PDF functionality.
- 📬 **Interactive Terminal Contact Module**: Direct mail dispatcher, one-click copy email button with particle confetti celebration.

---

## 🎨 Design System Specifications

| Token | Semantic Role | Value / Treatment |
| :--- | :--- | :--- |
| **Primary Action** | Electric Violet | `#9810FA` (Pill-shaped, neon violet glow shadow) |
| **Supporting Accent** | Deep Indigo | `#1E1A4D` / `#282363` (Dark utility surfaces) |
| **Canvas** | Ink Black | `#050508` / `#000000` (Dense dark background) |
| **Typography** | Sans-Serif & Monospace | `Inter`, `Roboto`, and `JetBrains Mono` |
| **Interactive Accents** | Warm Beige & Emerald | `#E5DBB2` & `#34D399` |

---

## 🚀 Quick Start & Development

### Prerequisites
- Node.js `v18+` or `v20+` or `v24+`
- npm `v9+` or `v11+`

### Installation
```bash
# Clone the repository
git clone https://github.com/raihan748/portofolio-.git
cd portofolio-

# Install dependencies
npm install

# Start development server
npm run dev
```

### Production Build
```bash
# Compile TypeScript and bundle with Vite
npm run build

# Preview production build locally
npm run preview
```

---

## 📂 Project Structure

```
├── public/
├── src/
│   ├── components/
│   │   ├── AboutSection.tsx        # Developer philosophy & metric counters
│   │   ├── ContactSection.tsx     # Terminal contact form & copy-to-clipboard
│   │   ├── CvModal.tsx            # Printable interactive CV modal
│   │   ├── ExperienceTimeline.tsx # Vertical glowing journey timeline
│   │   ├── Footer.tsx             # Futuristic footer & back-to-top
│   │   ├── Hero.tsx               # 96px headline & dual CTA
│   │   ├── Icons.tsx              # Vector SVG icons
│   │   ├── MarqueeBanner.tsx      # Infinite scrolling ticker
│   │   ├── Navbar.tsx             # Floating glassmorphism navbar
│   │   ├── StackedProjects.tsx    # "Deck of Cards" stacked project showcase
│   │   ├── StickyNoteWall.tsx     # Interactive bulletin wall with localStorage
│   │   └── TechStack.tsx          # Categorized arsenal matrix
│   ├── data/
│   │   ├── portfolioData.ts       # Profile details, projects, timeline, initial notes
│   │   └── types.ts               # TypeScript data definitions
│   ├── styles/
│   │   └── index.css              # Custom Tailwind utilities & glow effects
│   ├── App.tsx                    # Main root component
│   └── main.tsx                   # Entry point
├── index.html                     # HTML shell with Google Fonts & OG tags
├── tailwind.config.js             # Design tokens & color palette
├── vite.config.ts                 # Bundler configuration
└── package.json
```

---

## 👨‍💻 Author

**Muhammad Raihan**  
- GitHub: [@raihan748](https://github.com/raihan748)  
- Role: Software Engineer & AI Enthusiast  

---
*Crafted with ⚡ and passion for high-performance software.*
