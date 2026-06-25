import {
  Atom,
  Bot,
  Box,
  Braces,
  Cloud,
  Database,
  Gauge,
  GitBranch,
  Layers,
  LayoutDashboard,
  Palette,
  Rocket,
  Server,
  Shield,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

export interface StatItem {
  id: string;
  icon: LucideIcon;
  value: number | null;
  suffix: string;
  unit?: string;
  label: string;
  displayText?: string;
}

export interface PrimaryStackItem {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  details?: string[];
}

export interface TechCategory {
  id: string;
  title: string;
  technologies: string[];
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export const statsData: StatItem[] = [
  {
    id: "experience",
    icon: Rocket,
    value: 2,
    suffix: "+",
    unit: "Years",
    label: "Professional Experience",
  },
  {
    id: "features",
    icon: Zap,
    value: 20,
    suffix: "+",
    label: "Production Features Delivered",
  },
  {
    id: "technologies",
    icon: Cloud,
    value: 15,
    suffix: "+",
    label: "Modern Technologies",
  },
  {
    id: "focus",
    icon: Bot,
    value: null,
    suffix: "",
    label: "Full Stack Focus",
    displayText: "AI + Cloud",
  },
];

export const primaryStackData: PrimaryStackItem[] = [
  {
    id: "nextjs",
    name: "Next.js",
    description: "App Router, SSR, SEO & scalable React applications.",
    icon: Layers,
    details: ["App Router", "Server Components", "SSR", "ISR", "SEO"],
  },
  {
    id: "react",
    name: "React",
    description: "Component-driven UIs with modern state management.",
    icon: Atom,
    details: ["Hooks", "Context", "TanStack Query", "Zustand"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Type-safe codebases built for scale and maintainability.",
    icon: Braces,
    details: ["Strict Mode", "Generics", "Type Inference", "Interfaces"],
  },
  {
    id: "nodejs",
    name: "Node.js",
    description: "High-performance APIs and backend services.",
    icon: Server,
    details: ["REST APIs", "Authentication", "File Uploads", "Background Jobs"],
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    description: "Relational data modeling with optimized queries.",
    icon: Database,
    details: ["Schema Design", "Indexes", "Migrations", "Joins"],
  },
  {
    id: "mongodb",
    name: "MongoDB",
    description: "Flexible document storage for rapid iteration.",
    icon: Database,
    details: ["Aggregation", "Indexing", "Atlas", "Mongoose"],
  },
  {
    id: "tailwind",
    name: "TailwindCSS",
    description: "Utility-first styling for fast, consistent UI systems.",
    icon: Palette,
    details: ["Design Tokens", "Responsive", "Dark Mode", "Animations"],
  },
  {
    id: "docker",
    name: "Docker",
    description: "Containerized deployments for consistent environments.",
    icon: Box,
    details: ["Multi-stage Builds", "Compose", "Production Deployment"],
  },
  {
    id: "gcp",
    name: "Google Cloud",
    description: "Cloud Run, storage, and managed infrastructure.",
    icon: Cloud,
    details: ["Cloud Run", "Cloud Storage", "IAM", "Monitoring"],
  },
  {
    id: "openai",
    name: "OpenAI",
    description: "GPT integration, embeddings, and AI-powered features.",
    icon: Sparkles,
    details: ["GPT-4", "Embeddings", "Function Calling", "Assistants API"],
  },
];

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "JavaScript",
    ],
  },
  {
    id: "backend",
    title: "Backend",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
      "Authentication",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    technologies: [
      "Docker",
      "Kubernetes",
      "Google Cloud",
      "AWS",
      "Terraform",
      "Jenkins",
      "Linux",
      "GitHub Actions",
    ],
  },
  {
    id: "ai",
    title: "AI",
    technologies: [
      "OpenAI",
      "LangChain",
      "RAG",
      "AI Agents",
      "Prompt Engineering",
      "Vector Databases",
    ],
  },
  {
    id: "tools",
    title: "Tools",
    technologies: ["Git", "VS Code", "Cursor", "Postman", "Figma"],
  },
];

export const featureItems: FeatureItem[] = [
  {
    id: "saas",
    title: "SaaS Platforms",
    description: "Multi-tenant apps with billing, auth, and admin panels.",
    icon: Rocket,
  },
  {
    id: "ai",
    title: "AI Integrations",
    description: "GPT, RAG pipelines, and intelligent automation.",
    icon: Bot,
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure",
    description: "Scalable deployments on GCP, AWS, and Docker.",
    icon: Cloud,
  },
  {
    id: "fullstack",
    title: "Full Stack Applications",
    description: "End-to-end products from database to deployment.",
    icon: Layers,
  },
  {
    id: "auth",
    title: "Authentication Systems",
    description: "Secure login, OAuth, RBAC, and session management.",
    icon: Shield,
  },
  {
    id: "dashboards",
    title: "Admin Dashboards",
    description: "Data-rich interfaces with charts and real-time updates.",
    icon: LayoutDashboard,
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description: "Core Web Vitals, caching, and query tuning.",
    icon: Gauge,
  },
  {
    id: "cicd",
    title: "CI/CD Pipelines",
    description: "Automated testing, builds, and zero-downtime deploys.",
    icon: GitBranch,
  },
];

export const exploringBadges: string[] = [
  "MCP",
  "AI Agents",
  "Three.js",
  "WebXR",
  "Multi-Agent Systems",
  "Advanced RAG",
  "Edge Computing",
];
