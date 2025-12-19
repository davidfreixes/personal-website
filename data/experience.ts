export interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string[];
  current: boolean;
  img?: string;
  link?: string;
}

export const experiences: Experience[] = [
  {
    company: "AurigaIA",
    position: "Full Stack Developer & Founding Engineer",
    period: "October 2025 - Present",
    location: "Remote",
    description: [
      "Built a full-stack multi-tenant SaaS platform for logistics management using Next.js 15, React 19, TypeScript, and Supabase",
      "Architected authentication system with role-based permissions, OAuth integration, and tenant protection pattern for secure data isolation",
      "Developed scalable backend with clean architecture and implemented logistics features (spot management, supplier services, automated notifications)",
      "Designed modern, responsive UI with TailwindCSS and Radix UI, integrating TanStack Query for efficient state management",
    ],
    current: true,
    img: "/img/aurigaia.webp",
    link: "https://aurigaia.com",
  },
  {
    company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
    position: "Full Stack Developer",
    period: "October 2024 - Present",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Developed enterprise-grade logistics platform with instant rate calculation engine using complex algorithms for freight pricing and Neo4j for graph-based routing optimization",
      "Built comprehensive order management system with real-time tracking, automated invoicing via Holded integration, Stripe payments, and accounting modules for debt and statement management",
      "Architected public REST API with ts-rest and GraphQL endpoints for third-party integrations, implementing rate limiting, API key authentication, and comprehensive monitoring with Datadog",
      "Created complex UI components with Mantine and TailwindCSS including interactive dashboards, multi-step forms, data visualization with ApexCharts, real-time chat integration, and OpenAI-powered features",
    ],
    current: true,
    img: "/img/exe.webp",
    link: "https://envioxenvio.es",
  },
  {
    company: "Menorca Yacht Brokers",
    position: "IT Developer & Co-Owner",
    period: "November 2024 - Present",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Co-owner and developer of the official Menorca Yacht Brokers website",
      "IT manager, overseeing the company's technological infrastructure",
      "Ensuring digital innovation and technological advancement",
    ],
    current: true,
  },

  {
    company: "CET10 / Fundació CET10",
    position: "Camp Coordinator",
    period: "June 2023 - July 2023",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Supervised a team of professionals",
      "Designed sports programs and activities",
      "Maintained effective communication with families, staff, and participants",
      "Handled conflict resolution to maintain a positive and productive environment",
    ],
    current: false,
  },
  {
    company: "CET10 / Fundació CET10",
    position: "After-school Activities Coordinator",
    period: "January 2023 - April 2023",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Coordinated and supervised a team delivering after-school activities",
      "Planned and managed educational programs and activities",
      "Maintained open communication with families, teachers, and students",
    ],
    current: false,
  },
  {
    company: "Clubs Claror",
    position: "Fitness Technician",
    period: "September 2021 - May 2022",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Provided professional guidance to members and supervised facilities",
      "Guided and supervised members during training",
      "Maintained fitness equipment",
      "Coordinated with the technical team to ensure high-quality service",
    ],
    current: false,
  },
];
