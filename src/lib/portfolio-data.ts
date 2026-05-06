import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

export const profile = {
  name: "Huzni Muhammad",
  role: "Designer & Developer",
  tagline: "Crafting digital experiences at the intersection of design and code.",
  location: "Jakarta, Indonesia",
  email: "hello@huznimuhammad.dev",
  available: true,
};

export const stats = [
  { value: "8+", label: "Years of craft" },
  { value: "60+", label: "Shipped projects" },
  { value: "24", label: "Happy clients" },
  { value: "12", label: "Awards" },
];

export const skills = [
  { category: "Design", items: ["Figma", "Framer", "Webflow", "Typography", "Brand Systems"] },
  { category: "Frontend", items: ["React", "TypeScript", "Next.js", "Tailwind", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "PostgreSQL", "tRPC", "Edge Functions"] },
  { category: "Tools", items: ["Git", "Linear", "Notion", "VS Code"] },
];

export type Project = {
  id: string; title: string; year: string; category: string;
  description: string; image: string; tags: string[]; liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: "1", title: "Solace — Meditation App", year: "2026", category: "Mobile",
    description: "End-to-end design and build of a calm-first meditation companion.",
    image: p3, tags: ["React Native", "Design", "Animation"], liveUrl: "#"
  },
  {
    id: "2", title: "Northwind Analytics", year: "2025", category: "Web",
    description: "Dashboard reimagined for clarity at a glance.",
    image: p2, tags: ["Next.js", "TypeScript", "Charts"], liveUrl: "#"
  },
  {
    id: "3", title: "Foundry Identity System", year: "2025", category: "Brand",
    description: "A modern identity for an independent type foundry.",
    image: p4, tags: ["Branding", "Print", "Web"], liveUrl: "#"
  },
  {
    id: "4", title: "Curve Studio Site", year: "2024", category: "Web",
    description: "Editorial-led portfolio for an architecture practice.",
    image: p1, tags: ["Webflow", "Motion"], liveUrl: "#"
  },
];

export const experience = [
  {
    role: "Senior Product Designer", company: "Linear", period: "2024 — Present",
    description: "Lead design on the issue tracking core. Shipping at speed across web and desktop."
  },
  {
    role: "Design Engineer", company: "Vercel", period: "2022 — 2024",
    description: "Built marketing surfaces and internal tools used by millions of developers."
  },
  {
    role: "Product Designer", company: "Stripe", period: "2020 — 2022",
    description: "Designed parts of the Dashboard and Checkout used worldwide."
  },
  {
    role: "Freelance", company: "Independent", period: "2018 — 2020",
    description: "Worked with startups across fintech, health, and creative tools."
  },
];

export const socials = [
  { label: "GitHub", url: "https://github.com" },
  { label: "LinkedIn", url: "https://linkedin.com" },
  { label: "Twitter", url: "https://twitter.com" },
  { label: "Dribbble", url: "https://dribbble.com" },
];
