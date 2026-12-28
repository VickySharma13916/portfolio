export interface ProjectLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  architecture: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  role: string;
  highlight?: string;
  links?: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface StackGroup {
  index: string;
  title: string;
  items: string[];
}

export const PROFILE = {
  name: "Vicky Sharma",
  role: "Frontend Engineer",
  experience: "3.5+ years",
  location: "Delhi, India",
  availability: "Available for Frontend Roles · Delhi / Remote",
  email: "vickysharma13916@gmail.com",
  linkedin: "https://linkedin.com/in/vickysharma7678",
  linkedinLabel: "linkedin.com/in/vickysharma7678",
  github: "https://github.com/VickySharma13916",
  githubLabel: "github.com/VickySharma13916",
  x: "https://x.com/VickySharma8688",
  xLabel: "x.com/VickySharma8688",
  logoUrl: "https://drive.google.com/uc?export=view&id=1wlGFHMuVPnYID6cArqs9EqUVJfeuQKt_",
  resumeUrl: "https://drive.google.com/file/d/1M1Nlw5HznbHCGRk4wOWs37BZntt6QiAX/view",
  heroHeadline: "Frontend Engineer building low-latency web & fintech systems.",
  heroSubline:
    "3.5+ years shipping multi-tenant banking marketplaces, PCI-DSS checkout flows, and 60 FPS browser tools in Next.js, React, and TypeScript.",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "shapeo",
    index: "01",
    title: "Shapeo",
    category: "Vector Design Tool",
    year: "2025",
    role: "Creator & Frontend Architect",
    summary:
      "Browser-based vector design editor built as a fast Figma alternative. Engineered a deterministic scene graph with viewport-aware rendering so complex multi-layer boards stay responsive during continuous interaction.",
    architecture:
      "React 19 + TypeScript state partitioned through Zustand atomic selectors and a throttled requestAnimationFrame loop to isolate canvas pan, zoom, marquee selection, and immutable undo/redo stacks.",
    metrics: [
      { label: "Frame Budget", value: "60 FPS" },
      { label: "Input Latency", value: "<16ms" },
      { label: "History Stack", value: "Undo / Redo" },
    ],
    stack: ["React 19", "TypeScript", "Zustand", "HTML5 Canvas", "Vite"],
    highlight: "Sub-16ms pan, zoom, and selection pipeline",
    links: [{ label: "Live Demo", url: "https://shapeo.netlify.app/" }],
  },
  {
    id: "cross-llm-workspace",
    index: "02",
    title: "Cross-LLM Workspace",
    category: "Desktop Tooling",
    year: "2025",
    role: "Systems & UI Engineer",
    summary:
      "Local-first Electron desktop client that unifies Codex, Claude, and Antigravity CLIs in a single keyboard-driven workspace with isolated process management and instant full-text transcript retrieval.",
    architecture:
      "Sandboxed Electron IPC bridge separating renderer UI from CLI subprocesses, backed by SQLite FTS5 hybrid indexing for deterministic query latency across large local conversation histories.",
    metrics: [
      { label: "Transcript Index", value: "<100ms" },
      { label: "Prompt Benchmarking", value: "50% faster" },
      { label: "Runtime Model", value: "Local-first" },
    ],
    stack: ["Electron", "TypeScript", "SQLite FTS5", "Node.js", "IPC"],
    highlight: "Sandboxed CLI orchestration with FTS5 search",
    links: [
      {
        label: "Live Site",
        url: "https://vickysharma13916.github.io/cross-llm-workspace/",
      },
    ],
  },
  {
    id: "multi-tenant-banking",
    index: "03",
    title: "Multi-Tenant Banking Marketplaces",
    category: "Axis Bank & AU Bank",
    year: "2024",
    role: "Founding Engineer · Adneto",
    summary:
      "White-label banking marketplace architecture serving Axis Bank and AU Bank from a unified Next.js codebase. Dynamic subdomain resolution injects tenant branding, catalog rules, and compliance configuration at the edge.",
    architecture:
      "Next.js App Router middleware resolving hostnames to tenant configurations, paired with published Flutter SDKs (bankco_flutter_sdk and productmarketplace_flutter_sdk) for native mobile host apps.",
    metrics: [
      { label: "Launch Sprint", value: "4 weeks" },
      { label: "Enterprise Tenants", value: "Axis & AU" },
      { label: "Published SDKs", value: "2 Flutter" },
    ],
    stack: ["Next.js", "TypeScript", "Edge Middleware", "Flutter SDK", "Tailwind CSS"],
    highlight: "Dynamic subdomain routing shipped in a 4-week sprint",
    links: [
      { label: "AU Bank", url: "https://aubank.bankco.co.in/" },
      { label: "Axis Bank", url: "https://axis.bank.bankco.co.in/" },
      { label: "Marketplace", url: "https://axis.emify.co.in/" },
    ],
  },
  {
    id: "bankco-checkout",
    index: "04",
    title: "Bankco Checkout & Gratify Engine",
    category: "Fintech & Engagement",
    year: "2024",
    role: "Founding Engineer · Adneto",
    summary:
      "Hardened payment checkout integrated with PayU under SOC 2 and PCI-DSS controls including mandatory 2FA verification. Paired with the Gratify gamification engine delivering interactive Spin the Wheel and Scratch-to-Unlock mechanics.",
    architecture:
      "State-machine-driven checkout orchestration preventing duplicate submissions and network race conditions, alongside hardware-accelerated canvas/transform reward surfaces.",
    metrics: [
      { label: "Engagement Lift", value: "+35%" },
      { label: "Compliance", value: "SOC 2 · PCI-DSS" },
      { label: "Auth Layer", value: "2FA · PayU" },
    ],
    stack: ["React", "TypeScript", "Next.js", "PayU", "Framer Motion"],
    highlight: "35% engagement lift via interactive reward mechanics",
    links: [
      { label: "Bankco AU", url: "https://aubank.bankco.co.in/" },
      { label: "Bankco Axis", url: "https://axis.bank.bankco.co.in/" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "adneto",
    index: "01",
    company: "Adneto",
    role: "Founding Engineer",
    period: "05/2024 — Present",
    location: "Delhi, India",
    summary:
      "Lead frontend architecture across white-label banking marketplaces, compliant payment flows, and affiliate payout tooling.",
    bullets: [
      "Shipped multi-tenant Axis Bank and AU Bank marketplaces with dynamic Next.js subdomain routing in a 4-week sprint.",
      "Built Bankco SOC 2 & PCI-DSS compliant PayU checkout with 2FA and the Gratify engine (+35% engagement lift).",
      "Engineered Earnd commission payout workflows meeting strict 24h SLA settlement visibility.",
      "Published and maintained bankco_flutter_sdk and productmarketplace_flutter_sdk for partner integrations.",
    ],
    tags: ["Next.js", "TypeScript", "PayU", "Flutter SDK", "Multi-Tenant"],
  },
  {
    id: "turacoz",
    index: "02",
    company: "Turacoz Group",
    role: "Frontend Developer",
    period: "07/2023 — 01/2024",
    location: "Delhi, India",
    summary:
      "Owned React and MERN healthcare analytics dashboards with strict response-time targets.",
    bullets: [
      "Architected modular Redux Toolkit state slices for high-density clinical reporting views.",
      "Sustained sub-500ms page response times through memoized selectors and query caching.",
      "Accelerated sprint feature delivery by 30% with standardized table and form primitives.",
    ],
    tags: ["React", "Redux Toolkit", "MERN", "REST APIs"],
  },
  {
    id: "hq",
    index: "03",
    company: "HQ",
    role: "Jr. Frontend Developer",
    period: "01/2023 — 06/2023",
    location: "Delhi, India",
    summary:
      "Built core UI infrastructure shared across three production web platforms.",
    bullets: [
      "Delivered 3 production web platforms with a unified design system of 20+ reusable UI components.",
      "Reduced redundant API requests by 35% through request deduplication and client-side caching.",
    ],
    tags: ["React", "JavaScript", "Design Systems", "API Optimization"],
  },
  {
    id: "esports4g",
    index: "04",
    company: "Esports4g",
    role: "React.js Intern",
    period: "07/2022 — 12/2022",
    location: "Delhi, India",
    summary:
      "Contributed to high-volume digital asset exchange workflows and internal moderation tooling.",
    bullets: [
      "Built digital asset exchange flows and admin data grids supporting real-time listing review.",
      "Simplified onboarding and KYC verification steps, cutting verification drop-offs by 25%.",
    ],
    tags: ["React.js", "Data Grids", "Verification Flows"],
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    index: "01",
    title: "Core Frontend",
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "HTML5 Canvas"],
  },
  {
    index: "02",
    title: "State & Data",
    items: ["Zustand", "Redux Toolkit", "SQLite FTS5", "REST / Edge APIs", "Optimistic UI"],
  },
  {
    index: "03",
    title: "Motion & Systems",
    items: ["GSAP + ScrollTrigger", "Lenis", "Framer Motion", "Electron IPC", "Flutter SDK"],
  },
  {
    index: "04",
    title: "Fintech & Quality",
    items: ["Multi-Tenant Routing", "PCI-DSS / SOC 2", "PayU + 2FA", "Vercel", "Core Web Vitals"],
  },
];
