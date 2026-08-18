# ⚡ Raihan — Futuristic Developer Portfolio & AI Showcase

A high-energy, dark-first futuristic personal portfolio website for **Raihan (Software Engineer & AI Systems Developer)**. Designed with bold oversized typography, electric violet neon glow accents, interactive 3D stacked project cards, a live browser terminal, and a sticky note social proof wall.

Based on the [GitReverse: rintacoders.vercel.app](https://gitreverse.com/designs/rintacoders-vercel-app) design system.

---

## 🚀 Live Preview & Features

- **⚡ Dark Futuristic Theme**: Deep *Ink Black* (`#000000`) canvas with *Electric Violet* (`#9810FA`) neon glow, *Deep Indigo* (`#1E1A4D`) surfaces, and *Warm Beige* (`#E5DBB2`) accents.
- **🟢 Real-Time Availability Status**: Pulsing indicator highlighting openness for internships and high-impact contract projects.
- **🃏 3D Stacked Work Deck**: Dynamic scroll-driven card stacking animation showcasing 4 signature production builds:
  1. **NexusAI Agent Studio**: Autonomous multi-agent orchestration platform with DAG visualizer.
  2. **Hyperion Core Engine**: High-throughput microservice event broker & distributed cache in Go.
  3. **VisionForge Neural Vision**: Sub-10ms edge computer vision & defect detection system.
  4. **PulseStream Analytics**: Real-time telemetry dashboard with WebSocket streaming.
- **💻 Interactive Developer Terminal (`raihan@core:~$`)**: In-browser CLI with interactive commands (`whoami`, `skills`, `projects`, `stats`, `cv`, `matrix`, `clear`) and audio synth feedback.
- **📌 Wall of Thoughts (Sticky Note Social Proof)**: Multi-colored sticky note board with pins, like reactions, and a live guestbook modal backed by `localStorage`.
- **⌨️ Command Palette (`Ctrl+K` / `⌘K`)**: Quick spotlight navigation for developer workflow.
- **🔊 Sci-Fi Sound FX Engine**: Lightweight Web Audio API synthesizer for tactile UI micro-interactions.
- **📄 Interactive CV / Resume Viewer**: Full-screen printable CV modal with 1-click print / PDF export.

---

## 🛠️ Tech Stack

- **Markup & Layout**: HTML5, Tailwind CSS (CDN)
- **Icons & Visuals**: Lucide Icons, HTML5 Canvas Particle Network
- **Typography**: Space Grotesk, Syne, Inter, JetBrains Mono
- **Interactivity & Audio**: Vanilla JavaScript (ES6+), Web Audio API

---

## 📂 Project Structure

```
├── index.html          # Semantic HTML structure & all components
├── css/
│   └── style.css       # Custom styles, 3D card deck stacking, glowing shadows, marquee
├── js/
│   ├── sound.js        # Web Audio API procedural sound engine
│   └── main.js         # Scroll observers, terminal logic, guestbook, command palette
└── README.md           # Project documentation
```

---

## 🏃 Getting Started Locally

No installation or build tools required. Simply open `index.html` in any modern web browser or run a local static server:

```bash
# Using Python
python -m http.server 8000

# Using Node (npx)
npx serve .
```

Open `http://localhost:8000` in your browser.
