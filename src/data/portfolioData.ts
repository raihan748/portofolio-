import { Project, SkillCategory, TimelineItem, StickyNote, StatMetric } from './types';

export const personalInfo = {
  name: "Raihan",
  fullName: "Muhammad Raihan",
  role: "Software Engineer & AI Enthusiast",
  headline: "ARCHITECTING INTELLIGENT SYSTEMS & HIGH-PERFORMANCE WEB EXPERIENCES.",
  shortBio: "Passionate developer specialized in modern full-stack engineering, generative AI integration, autonomous agent workflows, and resilient cloud architecture. Crafting clean, scalable, and futuristic digital products.",
  status: "Available for Internship & High-Impact Projects",
  location: "Indonesia",
  email: "raihan.engineer748@gmail.com",
  github: "https://github.com/raihan748",
  linkedin: "https://linkedin.com/in/raihan-dev",
  resumeUrl: "#",
};

export const statMetrics: StatMetric[] = [
  {
    label: "Projects Shipped",
    value: "20+",
    subtext: "Production-ready web & AI apps",
    icon: "Rocket"
  },
  {
    label: "Code Precision",
    value: "99.8%",
    subtext: "Test coverage & type safety",
    icon: "CheckCircle"
  },
  {
    label: "Continuous Learning",
    value: "3+ Yrs",
    subtext: "Deep diving tech & systems",
    icon: "Terminal"
  },
  {
    label: "AI Agents Built",
    value: "10+",
    subtext: "RAG & multi-tool integrations",
    icon: "Cpu"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Intelligent Systems",
    iconName: "Sparkles",
    skills: [
      { name: "LLM Orchestration & Prompting", level: "Advanced", highlight: true },
      { name: "RAG & Vector Embeddings", level: "Advanced", highlight: true },
      { name: "Agentic Tool Use (MCP / APIs)", level: "Advanced", highlight: true },
      { name: "Python / PyTorch Basics", level: "Proficient" },
      { name: "LangChain / LlamaIndex", level: "Proficient" },
      { name: "OpenAI & Anthropic APIs", level: "Advanced", highlight: true }
    ]
  },
  {
    title: "Frontend Engineering",
    iconName: "Layers",
    skills: [
      { name: "React 18 / 19 & Next.js", level: "Expert", highlight: true },
      { name: "TypeScript (Strict)", level: "Expert", highlight: true },
      { name: "Tailwind CSS & Styling", level: "Expert", highlight: true },
      { name: "Framer Motion & Micro-UI", level: "Advanced" },
      { name: "State Management (Zustand/Redux)", level: "Advanced" },
      { name: "Vite / Modern Tooling", level: "Expert" }
    ]
  },
  {
    title: "Backend & Systems",
    iconName: "Server",
    skills: [
      { name: "Node.js & Express / Fastify", level: "Advanced", highlight: true },
      { name: "REST & GraphQL APIs", level: "Advanced" },
      { name: "PostgreSQL / Supabase", level: "Advanced", highlight: true },
      { name: "Prisma & Drizzle ORM", level: "Proficient" },
      { name: "Redis Caching & Queues", level: "Proficient" },
      { name: "Authentication (OAuth, JWT)", level: "Advanced" }
    ]
  },
  {
    title: "DevOps, Security & Tools",
    iconName: "Shield",
    skills: [
      { name: "Git & GitHub Automation", level: "Expert", highlight: true },
      { name: "Docker & Containerization", level: "Proficient" },
      { name: "CI/CD (GitHub Actions)", level: "Proficient" },
      { name: "Cloud Deployment (Vercel/AWS)", level: "Advanced" },
      { name: "Web Security & OWASP", level: "Proficient", highlight: true },
      { name: "Linux & Bash Scripting", level: "Advanced" }
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: "project-nexus-ai",
    title: "OmniAgent AI Workspace",
    tagline: "Autonomous multi-agent system with real-time web browsing & code execution",
    category: "AI & Systems",
    description: "An agentic workspace that coordinates specialized LLM subagents to analyze codebases, execute safe sandboxed tasks, and synthesize live research with low-latency streaming UI.",
    longDescription: "Built from the ground up to explore agentic reasoning patterns, OmniAgent features tool-calling loops, context pruning, and automated error-recovery protocols. Includes a rich terminal-styled interface with instant reactive feedback.",
    architecture: [
      "Dynamic Agent Coordinator with memory buffer",
      "Streaming token rendering via Server-Sent Events (SSE)",
      "Vector search indexing for large markdown docs",
      "Encrypted client-side API key vault with DPAPI concepts"
    ],
    metrics: [
      "40% faster code generation workflows",
      "Sub-200ms initial response streaming",
      "Zero server log retention for privacy"
    ],
    tags: ["React", "TypeScript", "TailwindCSS", "Node.js", "OpenAI / Claude API", "Vector Embeddings"],
    liveUrl: "https://github.com/raihan748",
    githubUrl: "https://github.com/raihan748/portofolio-",
    featured: true,
    accentColor: "#9810FA",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "project-cyber-vault",
    title: "PulseGuard Security Dashboard",
    tagline: "Real-time threat monitoring and endpoint posture visualizer",
    category: "DevOps & Security",
    description: "A futuristic cybersecurity telemetry dashboard designed for SOC operations, displaying live anomalous event graphs, heuristic threat scores, and instant incident triage playbooks.",
    longDescription: "PulseGuard transforms complex network logs and endpoint telemetry into actionable visual cards and dark-mode charts. Designed with extreme responsiveness and instant search across millions of synthetic events.",
    architecture: [
      "High-throughput WebSocket telemetry stream",
      "Canvas-rendered anomaly heatmaps",
      "Custom Sigma rule evaluator engine",
      "Role-based privilege matrix with audit logging"
    ],
    metrics: [
      "60fps real-time data visualizer",
      "Instant search across 10,000+ log lines",
      "WCAG AAA dark-mode accessibility"
    ],
    tags: ["TypeScript", "Tailwind CSS", "WebSockets", "ChartJS / D3", "PostgreSQL", "Docker"],
    liveUrl: "https://github.com/raihan748",
    githubUrl: "https://github.com/raihan748",
    featured: true,
    accentColor: "#38BDF8",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "project-quantum-commerce",
    title: "Vortex Hyper-Commerce Engine",
    tagline: "Blazing fast headless e-commerce with micro-animations and instantaneous checkout",
    category: "Full-Stack Web",
    description: "An ultra-responsive modern storefront with optimistic UI updates, integrated payment gateway simulator, and frictionless customer journey.",
    longDescription: "Engineered for speed, Vortex leverages Edge API routes, predictive prefetching, and zero-layout-shift UI cards to achieve a 100/100 Lighthouse performance score across all devices.",
    architecture: [
      "Next.js App Router with Server Components",
      "Optimistic cart state using Zustand & LocalStorage",
      "Stripe webhook idempotency handling",
      "Edge cached dynamic product catalog"
    ],
    metrics: [
      "100/100 Google Lighthouse Score",
      "Sub-50ms page transition latency",
      "Zero cumulative layout shift (CLS)"
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "Stripe API"],
    liveUrl: "https://github.com/raihan748",
    githubUrl: "https://github.com/raihan748",
    featured: true,
    accentColor: "#E5DBB2",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "project-dev-deck",
    title: "SyntaxFlow Code Visualizer",
    tagline: "Interactive AST & memory execution debugger for learning algorithms",
    category: "Mobile & Tools",
    description: "A web-based interactive compiler visualizer that renders memory pointers, recursion trees, and execution stacks step-by-step with rich animations.",
    longDescription: "Created to help junior engineers and students grasp tricky algorithmic concepts such as dynamic programming tables and graph traversals through intuitive spatial visual nodes.",
    architecture: [
      "Custom AST traversal parser in WebAssembly",
      "Interactive SVG canvas with zoom & pan kinematics",
      "Step-by-step backward/forward execution replay",
      "Exportable code breakdown infographics"
    ],
    metrics: [
      "Visualizes 20+ core computer science algorithms",
      "WASM engine executes in under 5ms",
      "Zero external runtime dependencies"
    ],
    tags: ["TypeScript", "Canvas API", "WebAssembly", "Tailwind CSS", "Algorithm Design"],
    liveUrl: "https://github.com/raihan748",
    githubUrl: "https://github.com/raihan748",
    featured: true,
    accentColor: "#34D399",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"
  }
];

export const timelineData: TimelineItem[] = [
  {
    id: "timeline-1",
    period: "2024 — Present",
    role: "Full-Stack & AI Systems Engineer",
    organization: "Independent Projects & Open-Source",
    location: "Indonesia",
    type: "Work",
    description: "Developing intelligent web applications, AI agent tool pipelines, and participating in tech communities while shipping high-performance full-stack solutions.",
    highlights: [
      "Engineered multi-agent LLM systems with autonomous tool calling",
      "Created modern responsive portfolio architectures and web apps with React & Vite",
      "Active contributor to open-source developer tooling on GitHub"
    ],
    skills: ["React", "TypeScript", "Tailwind CSS", "Node.js", "AI Tooling", "Git"]
  },
  {
    id: "timeline-2",
    period: "2023 — 2024",
    role: "Software Engineering Fellow & Learner",
    organization: "Tech Acceleration & Coding Cohorts",
    location: "Indonesia",
    type: "Education",
    description: "Intensive training in data structures, algorithms, modern web frameworks, database architecture, and collaborative agile engineering practices.",
    highlights: [
      "Built 10+ full-stack web applications from concept to deployment",
      "Mastered clean code principles, REST API standards, and testing methodologies",
      "Collaborated on cross-functional team projects with high code quality"
    ],
    skills: ["JavaScript/TypeScript", "PostgreSQL", "React", "Express", "REST APIs"]
  },
  {
    id: "timeline-3",
    period: "2022 — 2023",
    role: "Computer Science & Tech Foundation",
    organization: "Academic Journey & Research",
    location: "Indonesia",
    type: "Education",
    description: "Foundational mastery in object-oriented programming, computer networks, database systems, and logic solving.",
    highlights: [
      "Top grade in Data Structures and Algorithmic Analysis",
      "Participated in national competitive programming & hackathons",
      "Created foundational desktop and web utilities"
    ],
    skills: ["Algorithms", "Data Structures", "C++", "Python", "Database Design"]
  }
];

export const initialStickyNotes: StickyNote[] = [
  {
    id: "note-1",
    author: "Dimas Aditya",
    role: "Senior Frontend Lead",
    avatar: "DA",
    content: "Raihan's attention to micro-interactions and clean architecture is exceptional. The stacked card showcase is mind-blowing!",
    date: "2 days ago",
    colorScheme: "violet",
    likes: 24,
    rotation: -2
  },
  {
    id: "note-2",
    author: "Sarah Wijaya",
    role: "AI Product Designer",
    avatar: "SW",
    content: "Futuristic vibes done right. The color harmony between Electric Violet and Ink Black makes this stand out from 99% of developer portfolios.",
    date: "1 week ago",
    colorScheme: "cyan",
    likes: 19,
    rotation: 3
  },
  {
    id: "note-3",
    author: "Kevin Santoso",
    role: "Full-Stack Colleague",
    avatar: "KS",
    content: "A quick learner and super solid collaborator. Whenever we tackle complex state or API integration, Raihan always delivers clean code.",
    date: "2 weeks ago",
    colorScheme: "emerald",
    likes: 31,
    rotation: -1
  },
  {
    id: "note-4",
    author: "Nabila Putri",
    role: "Tech Recruiter",
    avatar: "NP",
    content: "Direct, confident, and highly skilled. Ready for high-impact engineering roles and internships. Highly recommended!",
    date: "3 weeks ago",
    colorScheme: "yellow",
    likes: 15,
    rotation: 2
  },
  {
    id: "note-5",
    author: "Alex Morgan",
    role: "Open Source Contributor",
    avatar: "AM",
    content: "Love the AI integrations and speed. You've got an amazing future ahead in systems & agentic AI!",
    date: "1 month ago",
    colorScheme: "amber",
    likes: 42,
    rotation: -3
  }
];
