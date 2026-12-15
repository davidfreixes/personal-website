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

type Locale = "es" | "en" | "fr" | "de";

export const projectsByLocale: Record<Locale, Project[]> = {
  en: [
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
      title: "Mandora",
      description:
        "Personal project: AI agents that answer small businesses' customers on WhatsApp, web chat, Instagram and phone, and book appointments into their online calendar. Multi-tenant platform plus the company website.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp Cloud API", "LLM agents"],
      status: "Live",
      category: "Full Stack",
      image: "/img/mandora.png",
      live: "https://mandora.es",
    },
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
      live: "https://quejuegoregalar.com/",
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
      status: "Completed",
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
      status: "Completed",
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
      status: "Completed",
      category: "Web Development",
      image: "/img/personal-website.webp",
      live: "https://dfreixes.vercel.app/",
    },
    {
      title: "Stabiaoil Company Website",
      description:
        "Corporate website for Stabiaoil company featuring modern design, company information, and professional presentation.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/stabiaoil.webp",
      live: "https://stabiaoil.vercel.app/",
    },
    {
      title: "Menorca Yacht Brokers Website",
      description:
        "Official website for yacht brokerage company with modern design and yacht listing functionality.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/myb.webp",
      live: "https://menorcabrokers.com",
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
  ],
  es: [
    {
      title: "Plataforma ENVIO x ENVIO",
      description:
        "Plataforma digital de forwarding con APIs GraphQL y componentes UI modernos.",
      technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
      status: "Live",
      category: "Full Stack",
      image: "/img/exe.webp",
      live: "https://envioxenvio.es",
    },
    {
      title: "Mandora",
      description:
        "Proyecto personal: agentes de IA que atienden a los clientes de pequeños negocios por WhatsApp, chat web, Instagram y teléfono, y reservan citas en su agenda online. Plataforma multi-tenant y web de la empresa.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp Cloud API", "LLM agents"],
      status: "Live",
      category: "Full Stack",
      image: "/img/mandora.png",
      live: "https://mandora.es",
    },
    {
      title: "RegalarJuego",
      description:
        "Plataforma de recomendación de juegos de mesa con IA que ayuda a los usuarios a encontrar el regalo perfecto en menos de 60 segundos usando datos de BoardGameGeek y emparejamiento inteligente.",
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
      live: "https://quejuegoregalar.com/",
    },
    {
      title: "Promptinity SaaS",
      description:
        "Plataforma SaaS para organizar y gestionar prompts de IA. Herramienta profesional para equipos que trabajan con ChatGPT, Claude y Gemini para estructurar, optimizar y reutilizar prompts eficientemente.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "React Query",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/promptinity.webp",
      live: "https://promptinity.vercel.app/",
    },
    {
      title: "AurigaAI",
      description:
        "Plataforma logística con IA que automatiza cotizaciones de transporte, optimiza tarifas de transportistas con machine learning y agiliza las comunicaciones con proveedores.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Stripe",
        "Sendgrid",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/aurigaia.webp",
      live: "https://www.aurigaia.com/",
    },
    {
      title: "Divuit Studio Clothing Store",
      description:
        "E-commerce de moda con diseño minimalista, catálogo dinámico de productos y una experiencia de compra optimizada.",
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
      title: "Sitio Web Portfolio Personal",
      description:
        "Sitio web portfolio moderno que muestra mis habilidades de desarrollo y proyectos con diseño responsive y animaciones fluidas.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
      status: "Completed",
      category: "Web Development",
      image: "/img/personal-website.webp",
      live: "https://dfreixes.vercel.app/",
    },
    {
      title: "Sitio Web de Stabiaoil",
      description:
        "Sitio web corporativo para la empresa Stabiaoil con diseño moderno, información de la empresa y presentación profesional.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/stabiaoil.webp",
      live: "https://stabiaoil.vercel.app/",
    },
    {
      title: "Sitio Web de Menorca Yacht Brokers",
      description:
        "Sitio web oficial de la empresa de corretaje de yates con diseño moderno y funcionalidad de listado de yates.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/myb.webp",
      live: "https://menorcabrokers.com",
    },
    {
      title: "Proyecto Java REST API",
      description:
        "Aplicación web full-stack construida durante el bootcamp de Fundación Esplai con Spring Boot y MySQL.",
      technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
      status: "Completed",
      category: "Backend",
      image: "/img/spent.webp",
      github: "https://github.com/Jaranag/Spent-API",
      live: "https://spent-alpha.vercel.app/",
    },
  ],
  fr: [
    {
      title: "Plateforme ENVIO x ENVIO",
      description:
        "Plateforme de transit numérique avec APIs GraphQL et composants UI modernes.",
      technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
      status: "Live",
      category: "Full Stack",
      image: "/img/exe.webp",
      live: "https://envioxenvio.es",
    },
    {
      title: "Mandora",
      description:
        "Projet personnel : agents d'IA qui répondent aux clients des petites entreprises sur WhatsApp, chat web, Instagram et par téléphone, et prennent les rendez-vous dans leur agenda en ligne. Plateforme multi-tenant et site de l'entreprise.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp Cloud API", "LLM agents"],
      status: "Live",
      category: "Full Stack",
      image: "/img/mandora.png",
      live: "https://mandora.es",
    },
    {
      title: "RegalarJuego",
      description:
        "Plateforme de recommandation de jeux de société alimentée par l'IA qui aide les utilisateurs à trouver le cadeau de jeu de société parfait en moins de 60 secondes en utilisant les données de BoardGameGeek et un appariement intelligent.",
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
      live: "https://quejuegoregalar.com/",
    },
    {
      title: "Promptinity SaaS",
      description:
        "Plateforme SaaS pour organiser et gérer les prompts IA. Outil professionnel pour les équipes travaillant avec ChatGPT, Claude et Gemini pour structurer, optimiser et réutiliser efficacement les prompts.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "React Query",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/promptinity.webp",
      live: "https://promptinity.vercel.app/",
    },
    {
      title: "AurigaAI",
      description:
        "Plateforme logistique alimentée par l'IA qui automatise les devis de fret, optimise les tarifs des transporteurs avec l'apprentissage automatique et rationalise les communications avec les fournisseurs.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Stripe",
        "Sendgrid",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/aurigaia.webp",
      live: "https://www.aurigaia.com/",
    },
    {
      title: "Divuit Studio Clothing Store",
      description:
        "E-commerce de mode avec un design minimaliste, catalogue de produits dynamique et une expérience d'achat optimisée.",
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
      title: "Site Web Portfolio Personnel",
      description:
        "Site web portfolio moderne présentant mes compétences de développement et projets avec un design responsive et des animations fluides.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
      status: "Completed",
      category: "Web Development",
      image: "/img/personal-website.webp",
      live: "https://dfreixes.vercel.app/",
    },
    {
      title: "Site Web de l'Entreprise Stabiaoil",
      description:
        "Site web d'entreprise pour Stabiaoil avec un design moderne, informations sur l'entreprise et présentation professionnelle.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/stabiaoil.webp",
      live: "https://stabiaoil.vercel.app/",
    },
    {
      title: "Site Web Menorca Yacht Brokers",
      description:
        "Site web officiel de l'entreprise de courtage de yachts avec un design moderne et fonctionnalité de listage de yachts.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/myb.webp",
      live: "https://menorcabrokers.com",
    },
    {
      title: "Projet Java REST API",
      description:
        "Application web full-stack construite pendant le bootcamp de Fundación Esplai avec Spring Boot et MySQL.",
      technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
      status: "Completed",
      category: "Backend",
      image: "/img/spent.webp",
      github: "https://github.com/Jaranag/Spent-API",
      live: "https://spent-alpha.vercel.app/",
    },
  ],
  de: [
    {
      title: "ENVIO x ENVIO Plattform",
      description:
        "Digitale Speditionsplattform mit GraphQL-APIs und modernen UI-Komponenten.",
      technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
      status: "Live",
      category: "Full Stack",
      image: "/img/exe.webp",
      live: "https://envioxenvio.es",
    },
    {
      title: "Mandora",
      description:
        "Persönliches Projekt: KI-Agenten, die Kunden kleiner Unternehmen über WhatsApp, Web-Chat, Instagram und Telefon betreuen und Termine im Online-Kalender buchen. Multi-Tenant-Plattform und Firmenwebsite.",
      technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "WhatsApp Cloud API", "LLM agents"],
      status: "Live",
      category: "Full Stack",
      image: "/img/mandora.png",
      live: "https://mandora.es",
    },
    {
      title: "RegalarJuego",
      description:
        "KI-gestützte Brettspiel-Empfehlungsplattform, die Benutzern hilft, das perfekte Brettspiel-Geschenk in weniger als 60 Sekunden zu finden, indem sie BoardGameGeek-Daten und intelligentes Matching verwendet.",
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
      live: "https://quejuegoregalar.com/",
    },
    {
      title: "Promptinity SaaS",
      description:
        "SaaS-Plattform zum Organisieren und Verwalten von KI-Prompts. Professionelles Tool für Teams, die mit ChatGPT, Claude und Gemini arbeiten, um Prompts effizient zu strukturieren, zu optimieren und wiederzuverwenden.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "React Query",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/promptinity.webp",
      live: "https://promptinity.vercel.app/",
    },
    {
      title: "AurigaAI",
      description:
        "KI-gestützte Logistikplattform, die Frachtangebote automatisiert, Spediteurstarife mit maschinellem Lernen optimiert und Lieferantenkommunikation rationalisiert.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Stripe",
        "Sendgrid",
      ],
      status: "Completed",
      category: "Full Stack",
      image: "/img/aurigaia.webp",
      live: "https://www.aurigaia.com/",
    },
    {
      title: "Divuit Studio Clothing Store",
      description:
        "Mode-E-Commerce mit minimalistischem Design, dynamischem Produktkatalog und optimiertem Einkaufserlebnis.",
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
      title: "Persönliche Portfolio-Website",
      description:
        "Moderne Portfolio-Website, die meine Entwicklungsfähigkeiten und Projekte mit responsivem Design und flüssigen Animationen präsentiert.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
      status: "Completed",
      category: "Web Development",
      image: "/img/personal-website.webp",
      live: "https://dfreixes.vercel.app/",
    },
    {
      title: "Stabiaoil Unternehmens-Website",
      description:
        "Unternehmens-Website für Stabiaoil mit modernem Design, Unternehmensinformationen und professioneller Präsentation.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/stabiaoil.webp",
      live: "https://stabiaoil.vercel.app/",
    },
    {
      title: "Menorca Yacht Brokers Website",
      description:
        "Offizielle Website der Yachtvermittlungsfirma mit modernem Design und Yachtlistungs-Funktionalität.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "Completed",
      category: "Web Development",
      image: "/img/myb.webp",
      live: "https://menorcabrokers.com",
    },
    {
      title: "Java REST API Projekt",
      description:
        "Full-Stack-Webanwendung, die während des Fundación Esplai Bootcamps mit Spring Boot und MySQL erstellt wurde.",
      technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
      status: "Completed",
      category: "Backend",
      image: "/img/spent.webp",
      github: "https://github.com/Jaranag/Spent-API",
      live: "https://spent-alpha.vercel.app/",
    },
  ],
};

export const categoriesByLocale: Record<Locale, string[]> = {
  en: ["All", "Web Development", "Full Stack", "Backend", "Frontend"],
  es: ["Todos", "Desarrollo Web", "Full Stack", "Backend", "Frontend"],
  fr: ["Tous", "Développement Web", "Full Stack", "Backend", "Frontend"],
  de: ["Alle", "Webentwicklung", "Full Stack", "Backend", "Frontend"],
};

/**
 * Get projects for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of projects for the specified locale, defaults to 'en' if locale not found
 */
export function getProjects(locale: string): Project[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en";
  return projectsByLocale[validLocale];
}

/**
 * Get categories for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of categories for the specified locale, defaults to 'en' if locale not found
 */
export function getCategories(locale: string): string[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en";
  return categoriesByLocale[validLocale];
}

// Export default for backward compatibility
export const projects = projectsByLocale.en;
export const categories = categoriesByLocale.en;
