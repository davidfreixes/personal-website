export interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: string;
  category: string;
  image: string;
  live: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "Promptinity SaaS",
    description:
      "SaaS platform for organizing and managing AI prompts. Professional tool for teams working with ChatGPT, Claude, and Gemini to structure, optimize, and reuse prompts efficiently.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "React Query",
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/promptinity.png",
    live: "https://promptinity.vercel.app/",
  },
  {
    title: "Auriga",
    description:
      "AI-powered logistics platform that automates freight quotations, optimizes carrier rates with machine learning, and streamlines supplier communications.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "React Query",
      'Stripe',
      'SendGrid',
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/aurigaia.webp",
    live: "https://www.aurigaia.com/",
  },
  {
    title: "Divuit Studio Clothing Store",
    description:
      "Fashion e-commerce with a minimalist design, dynamic product catalog, and an optimized shopping experience.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "Shadcn UI",
      "Resend",
      "React Email",
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/divuit-studio.webp",
    live: "https://divuit-studio.vercel.app/",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Modern portfolio website showcasing my development skills and projects with responsive design and smooth animations.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    status: "Live",
    category: "Web Development",
    image: "/img/personal-website.webp",
    live: "https://dfreixes.vercel.app/",
  },
  {
    title: "Stabiaoil Company Website",
    description:
      "Corporate website for Stabiaoil company featuring modern design, company information, and professional presentation.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "In Development",
    category: "Web Development",
    image: "/img/stabiaoil.webp",
    live: "https://stabiaoil.vercel.app/",
  },
  {
    title: "Menorca Yacht Brokers Website",
    description:
      "Official website for yacht brokerage company with modern design and yacht listing functionality.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Live",
    category: "Web Development",
    image: "/img/myb.webp",
    live: "https://menorcabrokers.com",
  },
  {
    title: "ENVIOxENVIO",
    description:
      "Digital freight forwarding platform with GraphQL APIs, modern UI components, and data-driven logistics workflows.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "GraphQL",
      "Mantine UI",
      "Supabase",
    ],
    status: "Live",
    category: "Full Stack",
    image: "/img/exe.webp",
    live: "https://envioxenvio.es",
  },
  {
    title: "QueJuegoRegalar",
    description:
      "AI-assisted gift recommendation platform for board games, focused on fast discovery and personalized suggestions.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "React Query",
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/spent.webp",
    live: "https://quejuegoregalar.com",
  },
];

export const categories = [
  "All",
  "Web Development",
  "Full Stack",
  "Backend",
  "Frontend",
];
