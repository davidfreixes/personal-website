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
    title: "RegalarJuego",
    description:
      "AI-powered board game recommendation platform that helps users find the perfect board game gift in less than 60 seconds using BoardGameGeek data and intelligent matching.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "React Query",
      "NVIDIA API",
    ],
    status: "Live",
    category: "Full Stack",
    image: "/img/regalarjuego.webp",
    live: "https://regalarjuego.vercel.app/",
  },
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
    image: "/img/promptinity.webp",
    live: "https://promptinity.vercel.app/",
  },
  {
    title: "AurigaAI",
    description:
      "AI-powered logistics platform that automates freight quotations, optimizes carrier rates with machine learning, and streamlines supplier communications.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "Sendgrid",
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
    title: "ENVIO x ENVIO Platform",
    description:
      "Digital freight forwarding platform with GraphQL APIs and modern UI components.",
    technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
    status: "Live",
    category: "Full Stack",
    image: "/img/exe.webp",
    live: "https://envioxenvio.es",
  },
  {
    title: "Java REST API Project",
    description:
      "Full-stack web application built during Fundación Esplai bootcamp with Spring Boot and MySQL.",
    technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
    status: "Completed",
    category: "Backend",
    image: "/img/spent.webp",
    github: "https://github.com/Jaranag/Spent-API",
    live: "https://spent-alpha.vercel.app/",
  },
];

export const categories = [
  "All",
  "Web Development",
  "Full Stack",
  "Backend",
  "Frontend",
];
