/**
 * MAIN INTERACTION ENGINE: RAIHAN PORTFOLIO
 * Features: 3D Stacked Card Engine, Particle Background, Terminal CLI,
 * Sticky Note Wall with LocalStorage, Command Palette, Project Modal, and Audio Bindings.
 */

// Initial Seed Data for Sticky Notes
const DEFAULT_STICKY_NOTES = [
    {
        id: 'note-1',
        author: 'Alexandre Chen',
        role: 'Tech Lead @ CloudForge AI',
        color: 'violet',
        rotation: -2,
        likes: 24,
        date: '2 weeks ago',
        message: 'Raihan’s deep grasp of LangGraph and agent orchestration is exceptional. He cut our API latency by 40% during the pilot phase.'
    },
    {
        id: 'note-2',
        author: 'Sarah Jenkins',
        role: 'Senior Product Designer',
        color: 'indigo',
        rotation: 3,
        likes: 18,
        date: '1 month ago',
        message: 'Rare breed of engineer who obsessively cares about micro-interactions, responsive precision, and visual flair without sacrificing clean code.'
    },
    {
        id: 'note-3',
        author: 'Dimas Pratama',
        role: 'Hackathon Co-Founder',
        color: 'amber',
        rotation: -1,
        likes: 31,
        date: '3 weeks ago',
        message: 'Built an entire edge-inference pipeline in 36 hours together and took 1st place! Pure problem-solver with crazy stamina.'
    },
    {
        id: 'note-4',
        author: 'Elena Rostova',
        role: 'Open Source Maintainer',
        color: 'emerald',
        rotation: 2.5,
        likes: 15,
        date: 'Just now',
        message: 'Great PR contributions on the distributed vector indexing cache. Clean commits, solid benchmarks, and top-notch documentation.'
    }
];

// Project Detailed Data for Modals
const PROJECTS_DATA = {
    'nexus-ai': {
        title: 'NexusAI Agent Studio',
        tagline: 'Autonomous Multi-Agent Orchestration Platform with Tool Calling & Visual DAGs',
        category: 'AI & Machine Learning',
        badge: 'Featured Flagship',
        overview: 'NexusAI is a full-stack platform designed to build, test, and deploy collaborative multi-agent LLM teams capable of planning, executing shell commands, and synthesizing deep multi-source research in real time.',
        metrics: [
            { label: 'Token Efficiency', val: '+45%' },
            { label: 'Task Completion', val: '94.2%' },
            { label: 'Subagent Concurrency', val: '16 Workers' }
        ],
        stack: ['Python', 'FastAPI', 'LangGraph', 'Next.js 14', 'pgvector', 'Tailwind CSS', 'Docker'],
        features: [
            'Dynamic Directed Acyclic Graph (DAG) state visualization',
            'Real-time streaming token response with WebSocket RPC',
            'Sandboxed execution environment for code synthesis',
            'Vector memory retrieval with cosine re-ranking'
        ],
        github: 'https://github.com/raihan-dev/nexus-ai-studio',
        demo: 'https://nexus-ai-demo.vercel.app'
    },
    'hyperion-core': {
        title: 'Hyperion Core Engine',
        tagline: 'High-Throughput Microservice Event Broker & Distributed Cache',
        category: 'Systems & Backend',
        badge: 'High Performance',
        overview: 'Hyperion is a lightweight, low-latency event broker built in Go for real-time telemetry streaming and distributed caching, achieving over 50,000 requests per second per node with sub-millisecond response times.',
        metrics: [
            { label: 'Peak Throughput', val: '52,000 rps' },
            { label: 'P99 Latency', val: '< 1.2ms' },
            { label: 'Memory Footprint', val: '38 MB' }
        ],
        stack: ['Go (Golang)', 'gRPC', 'Redis Streams', 'PostgreSQL', 'Docker', 'Prometheus', 'Grafana'],
        features: [
            'Zero-allocation serialization using Protocol Buffers',
            'Lock-free in-memory ring buffer for telemetry ingestion',
            'Automated backpressure management and circuit breaking',
            'OpenTelemetry tracing and Prometheus metrics exporter'
        ],
        github: 'https://github.com/raihan-dev/hyperion-core-engine',
        demo: 'https://hyperion-benchmark.fly.dev'
    },
    'vision-forge': {
        title: 'VisionForge Neural Vision',
        tagline: 'Edge Computer Vision & Real-Time Anomaly Detection Engine',
        category: 'Deep Learning & Edge AI',
        badge: 'Computer Vision',
        overview: 'A high-speed industrial vision inspection system that processes multiple RTSP video streams simultaneously, running custom quantized YOLO and TensorRT models on edge hardware for sub-10ms defect classification.',
        metrics: [
            { label: 'Inference Speed', val: '8.4 ms / frame' },
            { label: 'Defect Precision', val: '99.4%' },
            { label: 'Video Streams', val: '8 Channels' }
        ],
        stack: ['PyTorch', 'TensorRT', 'OpenCV', 'FastAPI', 'WebRTC', 'React', 'TypeScript'],
        features: [
            'FP16/INT8 model quantization pipeline with ONNX runtime',
            'Ultra low-latency WebRTC video streaming with bounding box overlays',
            'Custom ROI (Region of Interest) polygon tracking',
            'Instant webhook alerting to Discord, Slack, and Telegram'
        ],
        github: 'https://github.com/raihan-dev/vision-forge-edge',
        demo: 'https://vision-forge.vercel.app'
    },
    'pulse-stream': {
        title: 'PulseStream Real-Time Analytics',
        tagline: 'Distributed Telemetry & Log Intelligence Dashboard with Live WebSockets',
        category: 'Full-Stack & Data Viz',
        badge: 'Observability',
        overview: 'PulseStream provides instant real-time visualization of gigabytes of distributed server logs and application events with interactive heatmaps, anomaly score clustering, and custom threshold alerting.',
        metrics: [
            { label: 'Event Ingestion', val: '1M+ daily' },
            { label: 'Live UI FPS', val: '60 FPS' },
            { label: 'Query Speed', val: '< 50ms' }
        ],
        stack: ['TypeScript', 'Next.js', 'Apache Kafka', 'ClickHouse', 'Tailwind CSS', 'D3.js'],
        features: [
            'Dynamic time-series charts powered by Canvas & D3.js',
            'Log anomaly detection based on z-score sliding windows',
            'Interactive drill-down filtering by service, region, and status',
            'Exportable incident forensic reports in JSON / CSV'
        ],
        github: 'https://github.com/raihan-dev/pulse-stream-analytics',
        demo: 'https://pulsestream-demo.vercel.app'
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initCanvasParticles();
    initStackedCardsScroll();
    initTerminal();
    initTechStackFilter();
    initStickyNotes();
    initCommandPalette();
    initSoundButtons();
    initProjectModals();
    initCVModal();
    initClipboardToast();
    initMobileMenu();
});

/* ==========================================================================
   1. CANVAS PARTICLES NETWORK
   ========================================================================== */
function initCanvasParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];
    let mouse = { x: null, y: null, radius: 120 };

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', resize);
    resize();

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });

    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.8;
            this.baseX = this.x;
            this.baseY = this.y;
            this.density = (Math.random() * 20) + 1;
            this.vx = (Math.random() - 0.5) * 0.6;
            this.vy = (Math.random() - 0.5) * 0.6;
            this.color = Math.random() > 0.4 ? 'rgba(152, 16, 250, 0.45)' : 'rgba(255, 255, 255, 0.3)';
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.closePath();
            ctx.fill();
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx = -this.vx;
            if (this.y < 0 || this.y > height) this.vy = -this.vy;

            if (mouse.x != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const directionX = (dx / distance) * force * this.density * 0.4;
                    const directionY = (dy / distance) * force * this.density * 0.4;
                    this.x -= directionX;
                    this.y -= directionY;
                }
            }
        }
    }

    const particleCount = Math.min(Math.floor(window.innerWidth / 20), 65);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            for (let j = i + 1; j < particles.length; j++) {
                let dx = particles[i].x - particles[j].x;
                let dy = particles[i].y - particles[j].y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    ctx.strokeStyle = `rgba(152, 16, 250, ${0.15 * (1 - dist / 100)})`;
                    ctx.lineWidth = 0.6;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

/* ==========================================================================
   2. STACKED CARDS SCROLL ENGINE (Card Deck Effect)
   ========================================================================== */
function initStackedCardsScroll() {
    const cards = document.querySelectorAll('.project-card-sticky');
    if (!cards.length) return;

    function handleScroll() {
        const viewportHeight = window.innerHeight;
        cards.forEach((card, index) => {
            const rect = card.getBoundingClientRect();
            // Check if card is sticky pinned
            const cardTop = rect.top;
            const stickyThreshold = 105; // 6.5rem

            if (cardTop <= stickyThreshold + 2) {
                // If there are subsequent cards coming up
                const nextCard = cards[index + 1];
                if (nextCard) {
                    const nextRect = nextCard.getBoundingClientRect();
                    const diff = stickyThreshold - nextRect.top;
                    
                    if (diff > -viewportHeight) {
                        const progress = Math.max(0, Math.min(1, (nextRect.top - stickyThreshold) / (viewportHeight * 0.75)));
                        const scale = 0.94 + (0.06 * progress);
                        const brightness = 0.7 + (0.3 * progress);
                        const translateY = (1 - progress) * -15;

                        card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
                        card.style.filter = `brightness(${brightness})`;
                    }
                }
            } else {
                card.style.transform = 'scale(1) translateY(0px)';
                card.style.filter = 'brightness(1)';
            }
        });
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
}

/* ==========================================================================
   3. INTERACTIVE TERMINAL ENGINE
   ========================================================================== */
function initTerminal() {
    const outputElem = document.getElementById('terminal-output');
    const inputElem = document.getElementById('terminal-input');
    const pills = document.querySelectorAll('.terminal-cmd-pill');

    if (!inputElem || !outputElem) return;

    const commands = {
        'help': () => `
Available system commands:
  <span class="text-[#9810FA] font-bold">whoami</span>       - Display engineer identity & mission
  <span class="text-[#9810FA] font-bold">skills</span>       - List primary tech stack & tools
  <span class="text-[#9810FA] font-bold">projects</span>     - Display signature production builds
  <span class="text-[#9810FA] font-bold">contact</span>      - Get direct contact endpoints
  <span class="text-[#9810FA] font-bold">stats</span>        - Show development metrics
  <span class="text-[#9810FA] font-bold">cv</span>           - Open interactive curriculum vitae
  <span class="text-[#9810FA] font-bold">matrix</span>       - Activate cybernetic quote generator
  <span class="text-[#9810FA] font-bold">clear</span>        - Clear terminal screen
`,
        'whoami': () => `
<span class="text-[#E5DBB2] font-bold">RAIHAN</span> | Software Engineer & AI Systems Builder
Location: Indonesia • Available Globally (Remote / Onsite)
Specialization: Agentic LLMs, High-Throughput APIs, Modern Frontends.
Philosophy: "Code is not just logic; it is craft, performance, and impact."
`,
        'skills': () => `
<span class="text-purple-400 font-bold">[AI & ML]</span>: Python, PyTorch, LangGraph, FastAPI, pgvector, HuggingFace
<span class="text-blue-400 font-bold">[Backend]</span>: Go (Golang), Node.js, PostgreSQL, Redis Streams, gRPC, Docker
<span class="text-emerald-400 font-bold">[Frontend]</span>: TypeScript, Next.js, React, Tailwind CSS, WebSockets, D3.js
<span class="text-amber-400 font-bold">[DevOps]</span>: Linux, CI/CD, Git, Kubernetes, Prometheus, Cloudflare
`,
        'projects': () => `
1. <span class="text-white font-bold">NexusAI Agent Studio</span> - Autonomous multi-agent workspace (LangGraph + Next.js)
2. <span class="text-white font-bold">Hyperion Core Engine</span> - 50k+ rps event broker in Go & gRPC
3. <span class="text-white font-bold">VisionForge Neural Vision</span> - 8ms edge computer vision detector
4. <span class="text-white font-bold">PulseStream Analytics</span> - Real-time Kafka & ClickHouse telemetry stream
<span class="text-xs text-zinc-400">Type 'cv' or scroll down to explore project cards.</span>
`,
        'contact': () => `
Email: <a href="mailto:raihan.dev.ai@gmail.com" class="text-[#E5DBB2] underline">raihan.dev.ai@gmail.com</a>
GitHub: <a href="https://github.com" target="_blank" class="text-purple-400 underline">github.com/raihan-dev</a>
LinkedIn: <a href="https://linkedin.com" target="_blank" class="text-blue-400 underline">linkedin.com/in/raihan-dev</a>
Status: 🟢 Available for Full-Time, Internship, and Freelance Contracts
`,
        'stats': () => `
- 15+ Shipped Production Builds
- 3+ Years Specialized Software & AI Dev
- 99.9% Performance Uptime Focus
- 1st Place AI Hackathon Winner (2023)
`,
        'cv': () => {
            openCVModal();
            return 'Launching Curriculum Vitae modal window...';
        },
        'matrix': () => {
            const quotes = [
                '"Simplicity is prerequisite for reliability." - Edsger W. Dijkstra',
                '"First, solve the problem. Then, write the code." - John Johnson',
                '"Autonomous agents are the new compilers of intent." - Raihan',
                '"Latency is the enemy of user immersion."'
            ];
            return `<span class="text-emerald-400 italic">${quotes[Math.floor(Math.random() * quotes.length)]}</span>`;
        },
        'clear': () => {
            outputElem.innerHTML = '';
            return '';
        }
    };

    function executeCommand(rawCmd) {
        const cmd = rawCmd.trim().toLowerCase();
        if (window.soundEngine) window.soundEngine.playTerminalKey();

        if (!cmd) return;

        // Print command prompt line
        const cmdLine = document.createElement('div');
        cmdLine.className = 'mb-1 text-zinc-300';
        cmdLine.innerHTML = `<span class="text-purple-400 font-bold">raihan@core:~$</span> <span class="text-white">${escapeHTML(rawCmd)}</span>`;
        outputElem.appendChild(cmdLine);

        // Result
        const resLine = document.createElement('div');
        resLine.className = 'mb-3 text-zinc-300';

        if (commands[cmd]) {
            const result = commands[cmd]();
            if (result) {
                resLine.innerHTML = result;
                outputElem.appendChild(resLine);
            }
        } else {
            resLine.innerHTML = `<span class="text-red-400">command not found: "${escapeHTML(cmd)}". Type <span class="text-[#9810FA] font-bold underline cursor-pointer" onclick="document.getElementById('terminal-input').value='help'; document.getElementById('terminal-input').focus();">help</span> for commands.</span>`;
            outputElem.appendChild(resLine);
        }

        outputElem.scrollTop = outputElem.scrollHeight;
    }

    inputElem.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const value = inputElem.value;
            inputElem.value = '';
            executeCommand(value);
        }
    });

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const cmd = pill.dataset.cmd;
            inputElem.value = cmd;
            executeCommand(cmd);
            inputElem.value = '';
            inputElem.focus();
        });
    });
}

function escapeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/* ==========================================================================
   4. TECH STACK FILTER TABS
   ========================================================================== */
function initTechStackFilter() {
    const tabs = document.querySelectorAll('.stack-tab-btn');
    const items = document.querySelectorAll('.stack-item-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            if (window.soundEngine) window.soundEngine.playClick();
            tabs.forEach(t => {
                t.classList.remove('bg-[#9810FA]', 'text-white', 'border-[#9810FA]', 'glow-primary');
                t.classList.add('bg-[#1E1A4D]/50', 'text-zinc-300', 'border-zinc-800');
            });
            tab.classList.add('bg-[#9810FA]', 'text-white', 'border-[#9810FA]', 'glow-primary');
            tab.classList.remove('bg-[#1E1A4D]/50', 'text-zinc-300', 'border-zinc-800');

            const category = tab.dataset.category;
            items.forEach(item => {
                if (category === 'all' || item.dataset.category === category) {
                    item.style.display = 'flex';
                    item.classList.add('animate-fadeIn');
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

/* ==========================================================================
   5. STICKY NOTES SOCIAL PROOF WALL (LocalStorage Integrated)
   ========================================================================== */
function initStickyNotes() {
    const grid = document.getElementById('sticky-notes-grid');
    const openModalBtn = document.getElementById('btn-open-note-modal');
    const modal = document.getElementById('note-modal');
    const closeModalBtn = document.getElementById('btn-close-note-modal');
    const noteForm = document.getElementById('sticky-note-form');

    if (!grid) return;

    // Load from localStorage or defaults
    let notes = JSON.parse(localStorage.getItem('raihan_sticky_notes')) || DEFAULT_STICKY_NOTES;

    function renderNotes() {
        grid.innerHTML = '';
        notes.forEach((note) => {
            const card = document.createElement('div');
            card.className = `sticky-note sticky-note-${note.color} group`;
            card.style.transform = `rotate(${note.rotation}deg)`;
            card.dataset.id = note.id;

            card.innerHTML = `
                <div class="relative z-10">
                    <div class="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-white/10">
                        <div class="flex items-center gap-2 min-w-0">
                            <div class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs uppercase text-white shrink-0 border border-white/20">
                                ${escapeHTML(note.author.substring(0, 2))}
                            </div>
                            <div class="min-w-0">
                                <h4 class="font-bold text-sm text-white truncate">${escapeHTML(note.author)}</h4>
                                <p class="text-[11px] text-zinc-300 truncate">${escapeHTML(note.role)}</p>
                            </div>
                        </div>
                        <span class="text-[10px] text-zinc-400 font-mono shrink-0">${note.date}</span>
                    </div>
                    <p class="text-sm leading-relaxed text-zinc-100 font-medium mb-4">"${escapeHTML(note.message)}"</p>
                </div>
                <div class="relative z-10 flex items-center justify-between pt-2 border-t border-white/10">
                    <span class="text-[10px] font-mono uppercase tracking-wider text-purple-300/80">#VerifiedPeer</span>
                    <button class="btn-like-note inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/30 hover:bg-black/60 border border-white/15 text-xs text-zinc-200 transition-all active:scale-95" data-id="${note.id}">
                        <svg class="w-3.5 h-3.5 text-rose-400 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        <span class="likes-count font-mono">${note.likes}</span>
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });

        // Attach like button events
        document.querySelectorAll('.btn-like-note').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                if (window.soundEngine) window.soundEngine.playSuccess();
                const noteId = btn.dataset.id;
                const noteObj = notes.find(n => n.id === noteId);
                if (noteObj) {
                    noteObj.likes += 1;
                    btn.querySelector('.likes-count').textContent = noteObj.likes;
                    localStorage.setItem('raihan_sticky_notes', JSON.stringify(notes));
                }
            });
        });
    }

    renderNotes();

    // Modal Events
    if (openModalBtn && modal && closeModalBtn) {
        openModalBtn.addEventListener('click', () => {
            if (window.soundEngine) window.soundEngine.playClick();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });

        const hideModal = () => {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.body.style.overflow = '';
        };

        closeModalBtn.addEventListener('click', hideModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) hideModal();
        });

        if (noteForm) {
            noteForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('note-name').value.trim();
                const role = document.getElementById('note-role').value.trim() || 'Visitor & Tech Enthusiast';
                const message = document.getElementById('note-message').value.trim();
                const color = document.querySelector('input[name="note-color"]:checked')?.value || 'violet';

                if (!name || !message) return;

                const newNote = {
                    id: 'note-' + Date.now(),
                    author: name,
                    role: role,
                    color: color,
                    rotation: (Math.random() * 6 - 3).toFixed(1),
                    likes: 1,
                    date: 'Just now',
                    message: message
                };

                notes.unshift(newNote);
                localStorage.setItem('raihan_sticky_notes', JSON.stringify(notes));
                renderNotes();
                noteForm.reset();
                hideModal();

                if (window.soundEngine) window.soundEngine.playSuccess();
                showToast('🎉 Sticky note pinned to Raihan\'s wall!');
            });
        }
    }
}

/* ==========================================================================
   6. COMMAND PALETTE (Spotlight Quick Jump: Ctrl+K / Cmd+K)
   ========================================================================== */
function initCommandPalette() {
    const palette = document.getElementById('command-palette');
    const input = document.getElementById('palette-input');
    const list = document.getElementById('palette-list');
    const triggers = document.querySelectorAll('.trigger-cmd-palette');

    if (!palette || !input || !list) return;

    const items = [
        { title: 'Home / Hero', desc: 'Jump to top intro & availability status', icon: 'zap', action: () => scrollToSection('hero') },
        { title: 'Featured Projects Deck', desc: 'Browse autonomous AI agents & backend engines', icon: 'layers', action: () => scrollToSection('projects') },
        { title: 'Tech Stack & Skills Matrix', desc: 'Inspect languages, frameworks & AI tools', icon: 'cpu', action: () => scrollToSection('stack') },
        { title: 'Engineering Terminal CLI', desc: 'Interactive developer console playground', icon: 'terminal', action: () => scrollToSection('terminal-section') },
        { title: 'Experience Timeline', desc: 'Career trajectory, internships & achievements', icon: 'activity', action: () => scrollToSection('experience') },
        { title: 'Wall of Thoughts (Sticky Notes)', desc: 'Read & post visitor feedback notes', icon: 'message-square', action: () => scrollToSection('wall') },
        { title: 'Curriculum Vitae / Resume', desc: 'Open full-screen CV viewer & download', icon: 'file-text', action: () => openCVModal() },
        { title: 'Copy Email Address', desc: 'raihan.dev.ai@gmail.com', icon: 'copy', action: () => copyEmailToClipboard() },
        { title: 'Toggle Sound Effects', desc: 'Mute / Unmute sci-fi audio synthesizer', icon: 'volume-2', action: () => toggleSoundFX() },
        { title: 'Initiate Contact Form', desc: 'Send direct proposal or message', icon: 'mail', action: () => scrollToSection('contact') }
    ];

    let activeIndex = 0;
    let filteredItems = [...items];

    function renderList() {
        list.innerHTML = '';
        if (!filteredItems.length) {
            list.innerHTML = `<div class="p-6 text-center text-zinc-500 font-mono text-sm">No matching commands found.</div>`;
            return;
        }

        filteredItems.forEach((item, idx) => {
            const el = document.createElement('div');
            const isActive = idx === activeIndex;
            el.className = `p-3 rounded-lg flex items-center justify-between cursor-pointer transition-all ${isActive ? 'bg-[#9810FA]/20 border border-[#9810FA]/50 text-white' : 'hover:bg-white/5 text-zinc-300'}`;
            el.innerHTML = `
                <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-lg ${isActive ? 'bg-[#9810FA] text-white' : 'bg-[#1E1A4D] text-purple-300'} flex items-center justify-center text-xs shrink-0">
                        <i data-lucide="${item.icon}" class="w-4 h-4"></i>
                    </div>
                    <div>
                        <p class="font-bold text-sm text-white">${item.title}</p>
                        <p class="text-xs text-zinc-400">${item.desc}</p>
                    </div>
                </div>
                <span class="text-[11px] font-mono text-zinc-500 px-2 py-0.5 rounded bg-black/40 border border-white/5">↵ Select</span>
            `;
            el.addEventListener('click', () => {
                item.action();
                hidePalette();
            });
            list.appendChild(el);
        });

        if (window.lucide) window.lucide.createIcons();
    }

    function showPalette() {
        if (window.soundEngine) window.soundEngine.playClick();
        palette.classList.remove('hidden');
        palette.classList.add('flex');
        input.value = '';
        filteredItems = [...items];
        activeIndex = 0;
        renderList();
        input.focus();
        document.body.style.overflow = 'hidden';
    }

    function hidePalette() {
        palette.classList.add('hidden');
        palette.classList.remove('flex');
        document.body.style.overflow = '';
    }

    triggers.forEach(t => t.addEventListener('click', showPalette));

    window.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (palette.classList.contains('hidden')) {
                showPalette();
            } else {
                hidePalette();
            }
        } else if (e.key === 'Escape' && !palette.classList.contains('hidden')) {
            hidePalette();
        } else if (!palette.classList.contains('hidden')) {
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                activeIndex = (activeIndex + 1) % filteredItems.length;
                renderList();
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                activeIndex = (activeIndex - 1 + filteredItems.length) % filteredItems.length;
                renderList();
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (filteredItems[activeIndex]) {
                    filteredItems[activeIndex].action();
                    hidePalette();
                }
            }
        }
    });

    input.addEventListener('input', () => {
        const query = input.value.toLowerCase().trim();
        filteredItems = items.filter(it => it.title.toLowerCase().includes(query) || it.desc.toLowerCase().includes(query));
        activeIndex = 0;
        renderList();
    });

    palette.addEventListener('click', (e) => {
        if (e.target === palette) hidePalette();
    });
}

function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
    }
}

/* ==========================================================================
   7. PROJECT DETAIL MODALS
   ========================================================================== */
function initProjectModals() {
    const modal = document.getElementById('project-detail-modal');
    const closeBtn = document.getElementById('btn-close-project-modal');
    const modalContent = document.getElementById('project-modal-body');
    const detailButtons = document.querySelectorAll('.btn-project-details');

    if (!modal || !modalContent) return;

    detailButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            if (window.soundEngine) window.soundEngine.playClick();
            const projectId = btn.dataset.project;
            const p = PROJECTS_DATA[projectId];
            if (!p) return;

            modalContent.innerHTML = `
                <div class="mb-6">
                    <div class="flex items-center gap-2 mb-2">
                        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#9810FA]/20 border border-[#9810FA] text-purple-300">${p.badge}</span>
                        <span class="text-xs text-zinc-400 font-mono">${p.category}</span>
                    </div>
                    <h3 class="text-2xl sm:text-3xl font-display font-extrabold text-white mb-2">${p.title}</h3>
                    <p class="text-zinc-300 text-sm leading-relaxed">${p.tagline}</p>
                </div>

                <div class="grid grid-cols-3 gap-3 mb-6 p-4 rounded-xl bg-black/60 border border-white/10">
                    ${p.metrics.map(m => `
                        <div class="text-center">
                            <p class="text-lg sm:text-xl font-bold font-mono text-[#9810FA]">${m.val}</p>
                            <p class="text-[11px] text-zinc-400 font-sans uppercase">${m.label}</p>
                        </div>
                    `).join('')}
                </div>

                <div class="mb-6">
                    <h4 class="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2 font-mono">Architecture & Overview</h4>
                    <p class="text-zinc-300 text-sm leading-relaxed">${p.overview}</p>
                </div>

                <div class="mb-6">
                    <h4 class="text-sm font-bold uppercase tracking-wider text-purple-300 mb-3 font-mono">Core Capabilities</h4>
                    <ul class="space-y-2">
                        ${p.features.map(f => `
                            <li class="flex items-start gap-2.5 text-xs text-zinc-200">
                                <span class="text-[#9810FA] font-bold text-sm">▹</span>
                                <span>${f}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>

                <div class="mb-6">
                    <h4 class="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2 font-mono">Technology Stack</h4>
                    <div class="flex flex-wrap gap-2">
                        ${p.stack.map(st => `<span class="tech-badge">${st}</span>`).join('')}
                    </div>
                </div>

                <div class="flex items-center gap-3 pt-4 border-t border-white/10">
                    <a href="${p.demo}" target="_blank" class="btn-pill-primary text-xs flex-1">
                        <i data-lucide="external-link" class="w-4 h-4"></i> Live Deployment
                    </a>
                    <a href="${p.github}" target="_blank" class="btn-pill-secondary text-xs flex-1">
                        <i data-lucide="github" class="w-4 h-4"></i> GitHub Repository
                    </a>
                </div>
            `;

            if (window.lucide) window.lucide.createIcons();
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
        });
    });

    const hide = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', hide);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hide();
    });
}

/* ==========================================================================
   8. INTERACTIVE CV / RESUME MODAL
   ========================================================================== */
function initCVModal() {
    const modal = document.getElementById('cv-modal');
    const closeBtn = document.getElementById('btn-close-cv-modal');
    const triggers = document.querySelectorAll('.trigger-cv-modal');
    const printBtn = document.getElementById('btn-print-cv');

    if (!modal) return;

    triggers.forEach(t => t.addEventListener('click', (e) => {
        e.preventDefault();
        openCVModal();
    }));

    const hide = () => {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', hide);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hide();
    });

    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }
}

function openCVModal() {
    const modal = document.getElementById('cv-modal');
    if (modal) {
        if (window.soundEngine) window.soundEngine.playClick();
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

/* ==========================================================================
   9. CLIPBOARD TOAST & EMAIL COPY
   ========================================================================== */
function initClipboardToast() {
    const copyBtns = document.querySelectorAll('.btn-copy-email');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            copyEmailToClipboard();
        });
    });
}

function copyEmailToClipboard() {
    const email = 'raihan.dev.ai@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        if (window.soundEngine) window.soundEngine.playSuccess();
        showToast(`📋 Copied "${email}" to clipboard!`);
    }).catch(() => {
        showToast(`✉️ Email: ${email}`);
    });
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'glass-panel px-4 py-3 rounded-xl border border-[#9810FA]/50 text-white text-sm font-medium shadow-2xl flex items-center gap-3 animate-fadeIn backdrop-blur-xl';
    toast.innerHTML = `
        <div class="w-2.5 h-2.5 rounded-full bg-[#9810FA] animate-ping"></div>
        <span>${message}</span>
    `;

    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

/* ==========================================================================
   10. AUDIO SOUND FX BINDINGS & TOGGLE
   ========================================================================== */
function initSoundButtons() {
    const soundToggleBtns = document.querySelectorAll('.btn-sound-toggle');

    function updateIcons(enabled) {
        soundToggleBtns.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) {
                icon.setAttribute('data-lucide', enabled ? 'volume-2' : 'volume-x');
            }
            btn.title = enabled ? 'Sound FX: ON' : 'Sound FX: MUTED';
        });
        if (window.lucide) window.lucide.createIcons();
    }

    if (window.soundEngine) {
        updateIcons(window.soundEngine.enabled);
    }

    soundToggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.soundEngine) {
                const newState = window.soundEngine.toggle();
                updateIcons(newState);
                showToast(newState ? '🔊 Sci-Fi Sound FX Enabled' : '🔇 Sound FX Muted');
            }
        });
    });

    // Add subtle hover sounds to interactive elements
    document.querySelectorAll('.btn-pill-primary, .btn-pill-secondary, .tech-badge, .stack-tab-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
            if (window.soundEngine) window.soundEngine.playHover();
        });
    });
}

function toggleSoundFX() {
    if (window.soundEngine) {
        const newState = window.soundEngine.toggle();
        const btns = document.querySelectorAll('.btn-sound-toggle');
        btns.forEach(btn => {
            const icon = btn.querySelector('i');
            if (icon) icon.setAttribute('data-lucide', newState ? 'volume-2' : 'volume-x');
        });
        if (window.lucide) window.lucide.createIcons();
        showToast(newState ? '🔊 Sci-Fi Sound FX Enabled' : '🔇 Sound FX Muted');
    }
}

/* ==========================================================================
   11. MOBILE MENU TOGGLE
   ========================================================================== */
function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const menu = document.getElementById('mobile-menu');
    if (!toggleBtn || !menu) return;

    toggleBtn.addEventListener('click', () => {
        if (window.soundEngine) window.soundEngine.playClick();
        menu.classList.toggle('hidden');
    });

    menu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            menu.classList.add('hidden');
        });
    });
}
