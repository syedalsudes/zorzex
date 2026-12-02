export type PortfolioCategory = "Web" | "App" | "Figma" | "AI";

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: PortfolioCategory;
  year: string;
  metric: string;
  overview: string;
  listImage: string;
  techStack: string[];
  liveUrl?: string;
  // Case Study Detail Page Data
  challenge: string;
  solution: string;
  results: string[];
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: "01",
    slug: "transpulse-logistics-platform",
    title: "High-Frequency Logistics & Bidding Platform",
    client: "TransPulse Global",
    category: "Web",
    year: "2026",
    metric: "<140ms Global P95",
    overview:
      "Enterprise dispatch terminal featuring real-time spatial fleet mapping, automated rate negotiations, and strict SSR caching.",
    listImage: "/office.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    liveUrl: "https://example.com",
    challenge:
      "Legacy dispatch dashboard lagged under 5,000+ concurrent live shipments and suffered 4-second page reloads.",
    solution:
      "Re-engineered the frontend in Next.js App Router with edge caching, optimistic UI updates, and WebSocket telemetry.",
    results: [
      "Sub-140ms global API response latency",
      "99/100 Google Lighthouse Performance score",
      "42% faster broker bid execution",
    ],
  },
  {
    id: "02",
    slug: "arabian-prime-real-estate",
    title: "Luxury Real-Estate Interactive Showcase",
    client: "Arabian Prime",
    category: "Web",
    year: "2025",
    metric: "+64% Lead Conversion",
    overview:
      "Architectural property platform featuring interactive floorplans, headless CMS sync, and instant WhatsApp & Calendly booking.",
    listImage: "/office.png",
    techStack: ["Next.js", "Framer Motion", "Sanity CMS", "Tailwind"],
    liveUrl: "https://example.com",
    challenge:
      "High-net-worth international buyers bounced due to slow mobile load times and clunky inquiry forms.",
    solution:
      "Built an ultra-fast editorial showcase with progressive image loading and single-step qualified lead routing.",
    results: [
      "64% increase in qualified investor inquiries",
      "0.8s Largest Contentful Paint on 4G mobile",
      "Zero-downtime CMS publishing for 120+ listings",
    ],
  },
  {
    id: "03",
    slug: "fixbuddy-home-services-app",
    title: "On-Demand Home Services & Bidding App",
    client: "FixBuddy",
    category: "App",
    year: "2026",
    metric: "60fps Native Feel",
    overview:
      "Cross-platform customer & technician mobile app with real-time job bidding, live map tracking, and instant wallet payouts.",
    listImage: "/office.png",
    techStack: ["Flutter", "Dart", "REST API", "Push Notifications"],
    liveUrl: "https://example.com",
    challenge:
      "Needed a dual-role mobile app (Customer + Provider) that stays responsive even on low-end Android devices.",
    solution:
      "Built a modular Flutter architecture with local caching, real-time status streams, and streamlined 3-tap booking.",
    results: [
      "Consistent 60fps UI transitions across iOS & Android",
      "Under 90-second average technician bid response",
      "99.8% crash-free session stability",
    ],
  },
  {
    id: "04",
    slug: "omniguard-field-inspection-app",
    title: "Smart Fleet & Field Inspection Mobile App",
    client: "OmniGuard",
    category: "App",
    year: "2025",
    metric: "Offline-First Sync",
    overview:
      "Field operations app with local SQLite storage, automated photo compression, and background cloud synchronization.",
    listImage: "/office.png",
    techStack: ["Flutter", "SQLite", "WebSockets", "Node.js"],
    liveUrl: "https://example.com",
    challenge:
      "Field inspectors frequently worked in remote zones with zero cellular signal, losing inspection reports.",
    solution:
      "Implemented an offline-first queue engine that saves encrypted reports locally and auto-syncs once online.",
    results: [
      "Zero lost inspection records across 10,000+ audits",
      "55% reduction in daily reporting time",
      "Instant PDF report generation on device",
    ],
  },
  {
    id: "05",
    slug: "nexbit-autonomous-ai-agent",
    title: "Autonomous 24/7 Sales & Support Agent",
    client: "Nexbit Core",
    category: "AI",
    year: "2026",
    metric: "82% Ticket Automation",
    overview:
      "Custom RAG agent connected to company docs, WhatsApp, and CRM—qualifying inbound leads and booking calls autonomously.",
    listImage: "/office.png",
    techStack: ["OpenAI / Claude", "Vector DB", "FastAPI", "Webhooks"],
    liveUrl: "https://example.com",
    challenge:
      "Sales team spent 4+ hours daily answering repetitive pricing questions and manually logging leads into CRM.",
    solution:
      "Deployed a citation-backed RAG assistant with confidence guardrails, instant calendar booking, and human escalation.",
    results: [
      "82% of inbound queries resolved without human touch",
      "Lead response time cut from 3 hours to 4 seconds",
      "3.1x increase in booked discovery calls",
    ],
  },
  {
    id: "06",
    slug: "syncflow-invoice-ops-pipeline",
    title: "Automated Invoice & CRM Ops Pipeline",
    client: "SyncFlow Systems",
    category: "AI",
    year: "2026",
    metric: "14.5x Ops Velocity",
    overview:
      "Event-driven AI pipeline that parses incoming PDFs/emails, validates line items, updates ERP records, and triggers alerts.",
    listImage: "/office.png",
    techStack: ["Python", "LLM Structured Outputs", "REST APIs", "n8n"],
    challenge:
      "Operations staff manually keyed hundreds of supplier invoices every week, causing delays and data-entry errors.",
    solution:
      "Built a schema-enforced AI extraction pipeline with automated anomaly checks and one-click Slack approval.",
    results: [
      "99.4% field extraction accuracy across 40+ formats",
      "Saved 28+ hours of manual ops work per week",
      "Real-time audit trail in database",
    ],
  },
];

export interface FigmaShot {
  id: string;
  title: string;
  tag: string;
  image: string;
}

export const figmaDesigns: FigmaShot[] = [
  {
    id: "fig-01",
    title: "Fintech SaaS Dashboard UI",
    tag: "Web Application",
    image: "/office.png",
  },
  {
    id: "fig-02",
    title: "AI Trading Execution Terminal",
    tag: "Dark Mode System",
    image: "/office.png",
  },
  {
    id: "fig-03",
    title: "Luxury Watch Storefront",
    tag: "E-Commerce UX",
    image: "/office.png",
  },
  {
    id: "fig-04",
    title: "FixBuddy Mobile App Flow",
    tag: "iOS & Android UI",
    image: "/office.png",
  },
  {
    id: "fig-05",
    title: "Retnavia Design System",
    tag: "Figma Tokens",
    image: "/office.png",
  },
  {
    id: "fig-06",
    title: "Analytics Command Center",
    tag: "B2B SaaS",
    image: "/office.png",
  },
];