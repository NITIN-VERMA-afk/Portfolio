import {
  BrainCircuit,
  CloudCog,
  Code2,
  Gauge,
  LayoutDashboard,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  challenge?: string;
  solution?: string;
  benefits: string[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "full-stack",
    title: "Full Stack Development",
    description:
      "Production-ready web applications built with React, Next.js, Node.js, PostgreSQL, MongoDB and TypeScript.",
    icon: Code2,
    challenge:
      "Need a scalable application instead of another template website?",
    solution:
      "Custom-built software designed around your business, users, and future growth.",
    benefits: [
      "Fast loading",
      "SEO optimized",
      "Secure authentication",
      "Responsive",
      "Clean architecture",
      "Easy maintenance",
    ],
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    description:
      "Bring AI into your product using OpenAI, RAG, AI Agents and intelligent automation.",
    icon: BrainCircuit,
    challenge: "Want AI features that actually improve your product?",
    solution:
      "Integrate GPT, document search, AI assistants and workflow automation without rebuilding everything.",
    benefits: [
      "AI Chatbots",
      "Knowledge Base Search",
      "RAG Systems",
      "GPT Integration",
      "Workflow Automation",
      "AI APIs",
    ],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Deployment, CI/CD, Docker, Kubernetes and Google Cloud infrastructure.",
    icon: CloudCog,
    benefits: [
      "Docker",
      "Cloud Run",
      "Kubernetes",
      "GitHub Actions",
      "Monitoring",
      "Logging",
      "Infrastructure Automation",
    ],
  },
  {
    id: "startup-mvp",
    title: "Startup MVP Development",
    description: "Launch your startup faster with production-ready MVPs.",
    icon: Rocket,
    benefits: [
      "Authentication",
      "Payments",
      "Admin Dashboard",
      "Analytics",
      "API Integrations",
      "AI Ready",
    ],
  },
  {
    id: "ui-ux",
    title: "UI/UX Engineering",
    description:
      "Beautiful interfaces designed for speed, accessibility and user experience.",
    icon: LayoutDashboard,
    benefits: [
      "Responsive",
      "Accessibility",
      "Mobile First",
      "Design System",
      "Tailwind",
      "Framer Motion",
    ],
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Optimize Core Web Vitals, SEO, database queries and frontend performance.",
    icon: Gauge,
    benefits: [
      "Better Lighthouse",
      "Faster Loading",
      "Lower Cloud Costs",
      "Better SEO",
      "Optimized APIs",
      "Better UX",
    ],
  },
];
