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

type Locale = "es" | "en" | "fr" | "de";

export const experiencesByLocale: Record<Locale, Experience[]> = {
  en: [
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
      company: "AurigaIA",
      position: "Full Stack Developer & Founding Engineer",
      period: "October 2025 - February 2026",
      location: "Remote",
      description: [
        "Built a full-stack multi-tenant SaaS platform for logistics management using Next.js 15, React 19, TypeScript, and Supabase",
        "Architected authentication system with role-based permissions, OAuth integration, and tenant protection pattern for secure data isolation",
        "Developed scalable backend with clean architecture and implemented logistics features (spot management, supplier services, automated notifications)",
        "Designed modern, responsive UI with TailwindCSS and Radix UI, integrating TanStack Query for efficient state management",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "IT Developer & Co-Owner",
      period: "November 2024 - January 2026",
      location: "Barcelona, Catalonia, Spain",
      description: [
        "Co-owner and developer of the official Menorca Yacht Brokers website",
        "IT manager, overseeing the company's technological infrastructure",
        "Ensuring digital innovation and technological advancement",
      ],
      current: false,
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
  ],
  es: [
    {
      company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
      position: "Desarrollador Full Stack",
      period: "Octubre 2024 - Presente",
      location: "Barcelona, Cataluña, España",
      description: [
        "Desarrollé plataforma logística de nivel empresarial con motor de cálculo de tarifas instantáneas usando algoritmos complejos para precios de transporte y Neo4j para optimización de rutas basada en grafos",
        "Construí sistema integral de gestión de pedidos con seguimiento en tiempo real, facturación automatizada vía integración Holded, pagos Stripe y módulos contables para gestión de deudas y estados de cuenta",
        "Diseñé API REST pública con endpoints ts-rest y GraphQL para integraciones de terceros, implementando rate limiting, autenticación por API key y monitoreo exhaustivo con Datadog",
        "Creé componentes UI complejos con Mantine y TailwindCSS incluyendo dashboards interactivos, formularios multi-paso, visualización de datos con ApexCharts, integración de chat en tiempo real y características potenciadas por OpenAI",
      ],
      current: true,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Desarrollador Full Stack e Ingeniero Fundador",
      period: "Octubre 2025 - Febrero 2026",
      location: "Remoto",
      description: [
        "Construí una plataforma SaaS multi-tenant full-stack para gestión logística usando Next.js 15, React 19, TypeScript y Supabase",
        "Diseñé un sistema de autenticación con permisos basados en roles, integración OAuth y patrón de protección de tenant para aislamiento seguro de datos",
        "Desarrollé backend escalable con arquitectura limpia e implementé características logísticas (gestión de spots, servicios de proveedores, notificaciones automatizadas)",
        "Diseñé UI moderna y responsive con TailwindCSS y Radix UI, integrando TanStack Query para gestión eficiente del estado",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "Desarrollador IT y Co-propietario",
      period: "Noviembre 2024 - Enero 2026",
      location: "Barcelona, Cataluña, España",
      description: [
        "Co-propietario y desarrollador del sitio web oficial de Menorca Yacht Brokers",
        "Gerente IT, supervisando la infraestructura tecnológica de la empresa",
        "Asegurando innovación digital y avance tecnológico",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Coordinador de Campamentos",
      period: "Junio 2023 - Julio 2023",
      location: "Barcelona, Cataluña, España",
      description: [
        "Supervisé un equipo de profesionales",
        "Diseñé programas y actividades deportivas",
        "Mantuve comunicación efectiva con familias, personal y participantes",
        "Gestioné resolución de conflictos para mantener un ambiente positivo y productivo",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Coordinador de Actividades Extraescolares",
      period: "Enero 2023 - Abril 2023",
      location: "Barcelona, Cataluña, España",
      description: [
        "Coordiné y supervisé un equipo que impartía actividades extraescolares",
        "Planifiqué y gestioné programas y actividades educativas",
        "Mantuve comunicación abierta con familias, profesores y estudiantes",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Técnico de Fitness",
      period: "Septiembre 2021 - Mayo 2022",
      location: "Barcelona, Cataluña, España",
      description: [
        "Proporcioné orientación profesional a miembros y supervisé las instalaciones",
        "Guíe y supervisé miembros durante el entrenamiento",
        "Mantuve el equipo de fitness",
        "Coordine con el equipo técnico para garantizar un servicio de alta calidad",
      ],
      current: false,
    },
  ],
  fr: [
    {
      company: "AurigaIA",
      position: "Développeur Full Stack et Ingénieur Fondateur",
      period: "Octobre 2025 - Présent",
      location: "Distant",
      description: [
        "Construit une plateforme SaaS multi-tenant full-stack pour la gestion logistique",
        "Conçu un système d'authentification avec permissions basées sur les rôles, intégration OAuth et modèle de protection de tenant pour l'isolation sécurisée des données",
        "Développé un backend scalable avec une architecture propre et implémenté des fonctionnalités logistiques (gestion des spots, services fournisseurs, notifications automatisées)",
        "Conçu une interface utilisateur moderne et responsive avec TailwindCSS et Radix UI, intégrant TanStack Query pour une gestion efficace de l'état",
      ],
      current: true,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "ENVIO x ENVIO - La Transitaire Digitale d'Europe",
      position: "Développeur Full Stack",
      period: "Octobre 2024 - Présent",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Développé une plateforme logistique de niveau entreprise avec moteur de calcul de tarifs instantané utilisant des algorithmes complexes pour le pricing du fret et Neo4j pour l'optimisation de routage basée sur les graphes",
        "Construit un système complet de gestion des commandes avec suivi en temps réel, facturation automatisée via intégration Holded, paiements Stripe et modules comptables pour la gestion des dettes et relevés",
        "Conçu une API REST publique avec endpoints ts-rest et GraphQL pour intégrations tierces, implémentant rate limiting, authentification par clé API et surveillance complète avec Datadog",
        "Créé des composants UI complexes avec Mantine et TailwindCSS incluant des tableaux de bord interactifs, formulaires multi-étapes, visualisation de données avec ApexCharts, intégration de chat en temps réel et fonctionnalités alimentées par OpenAI",
      ],
      current: true,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Développeur Full Stack et Ingénieur Fondateur",
      period: "Octobre 2025 - Février 2026",
      location: "Distant",
      description: [
        "Construit une plateforme SaaS multi-tenant full-stack pour la gestion logistique utilisant Next.js 15, React 19, TypeScript et Supabase",
        "Conçu un système d'authentification avec permissions basées sur les rôles, intégration OAuth et modèle de protection de tenant pour l'isolation sécurisée des données",
        "Développé un backend scalable avec une architecture propre et implémenté des fonctionnalités logistiques (gestion des spots, services fournisseurs, notifications automatisées)",
        "Conçu une interface utilisateur moderne et responsive avec TailwindCSS et Radix UI, intégrant TanStack Query pour une gestion efficace de l'état",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "Développeur IT et Co-propriétaire",
      period: "Novembre 2024 - Janvier 2026",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Co-propriétaire et développeur du site web officiel de Menorca Yacht Brokers",
        "Gestionnaire IT, supervisant l'infrastructure technologique de l'entreprise",
        "Assurant l'innovation numérique et l'avancement technologique",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Coordinateur de Camp",
      period: "Juin 2023 - Juillet 2023",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Supervisé une équipe de professionnels",
        "Conçu des programmes et activités sportives",
        "Maintenu une communication effective avec les familles, le personnel et les participants",
        "Géré la résolution de conflits pour maintenir un environnement positif et productif",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Coordinateur d'Activités Périscolaires",
      period: "Janvier 2023 - Avril 2023",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Coordonné et supervisé une équipe fournissant des activités périscolaires",
        "Planifié et géré des programmes et activités éducatifs",
        "Maintenu une communication ouverte avec les familles, enseignants et étudiants",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Technicien de Fitness",
      period: "Septembre 2021 - Mai 2022",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Fourni des conseils professionnels aux membres et supervisé les installations",
        "Guidé et supervisé les membres pendant l'entraînement",
        "Maintenu l'équipement de fitness",
        "Coordonné avec l'équipe technique pour assurer un service de haute qualité",
      ],
      current: false,
    },
  ],
  de: [
    {
      company: "AurigaIA",
      position: "Full Stack Entwickler & Gründungsingenieur",
      period: "Oktober 2025 - Gegenwart",
      location: "Remote",
      description: [
        "Erstellt eine Multi-Tenant-SaaS-Plattform für Logistikmanagement",
        "Entworfenes Authentifizierungssystem mit rollenbasierter Berechtigung, OAuth-Integration und Tenant-Schutzmuster für sichere Datenisolation",
        "Entwickeltes skalierbares Backend mit Clean Architecture und implementierte Logistikfunktionen (Spot-Management, Lieferantenservices, automatisierte Benachrichtigungen)",
        "Entworfenes modernes, responsives UI mit TailwindCSS und Radix UI, Integration von TanStack Query für effizientes State Management",
      ],
      current: true,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "ENVIO x ENVIO - Der Digitale Spediteur Europas",
      position: "Full Stack Entwickler",
      period: "Oktober 2024 - Gegenwart",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Entwickelte Unternehmens-Logistikplattform mit Echtzeit-Tarifberechnungsmotor unter Verwendung komplexer Algorithmen für Frachtpreise und Neo4j für graphenbasierte Routing-Optimierung",
        "Erstelltes umfassendes Bestellverwaltungssystem mit Echtzeit-Tracking, automatisierter Rechnungsstellung über Holded-Integration, Stripe-Zahlungen und Buchhaltungsmodulen für Schulden- und Kontoauszugsverwaltung",
        "Entworfenes öffentliches REST-API mit ts-rest und GraphQL-Endpunkten für Drittanbieter-Integrationen, Implementierung von Rate Limiting, API-Schlüssel-Authentifizierung und umfassendem Monitoring mit Datadog",
        "Erstellte komplexe UI-Komponenten mit Mantine und TailwindCSS einschließlich interaktiver Dashboards, Multi-Step-Formularen, Datenvisualisierung mit ApexCharts, Echtzeit-Chat-Integration und OpenAI-gestützten Funktionen",
      ],
      current: true,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Full Stack Entwickler & Gründungsingenieur",
      period: "Oktober 2025 - Februar 2026",
      location: "Remote",
      description: [
        "Erstellt eine Multi-Tenant-SaaS-Plattform für Logistikmanagement mit Next.js 15, React 19, TypeScript und Supabase",
        "Entworfenes Authentifizierungssystem mit rollenbasierter Berechtigung, OAuth-Integration und Tenant-Schutzmuster für sichere Datenisolation",
        "Entwickeltes skalierbares Backend mit Clean Architecture und implementierte Logistikfunktionen (Spot-Management, Lieferantenservices, automatisierte Benachrichtigungen)",
        "Entworfenes modernes, responsives UI mit TailwindCSS und Radix UI, Integration von TanStack Query für effizientes State Management",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "IT-Entwickler & Mitinhaber",
      period: "November 2024 - Januar 2026",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Mitinhaber und Entwickler der offiziellen Menorca Yacht Brokers Website",
        "IT-Manager, Überwachung der technologischen Infrastruktur des Unternehmens",
        "Gewährleistung digitaler Innovation und technologischen Fortschritts",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Lagerkoordinator",
      period: "Juni 2023 - Juli 2023",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Überwachte ein Team von Fachkräften",
        "Entworfene Sportprogramme und Aktivitäten",
        "Pflegte effektive Kommunikation mit Familien, Personal und Teilnehmern",
        "Behandelte Konfliktlösung zur Aufrechterhaltung einer positiven und produktiven Umgebung",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Koordinator für Nachmittagsaktivitäten",
      period: "Januar 2023 - April 2023",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Koordiniert und überwacht ein Team, das Nachmittagsaktivitäten durchführt",
        "Geplante und verwaltete Bildungsprogramme und Aktivitäten",
        "Pflegte offene Kommunikation mit Familien, Lehrern und Schülern",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Fitness-Techniker",
      period: "September 2021 - Mai 2022",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Bot professionelle Beratung für Mitglieder und überwachte die Einrichtungen",
        "Führte und überwachte Mitglieder während des Trainings",
        "Wartete Fitnessgeräte",
        "Koordinierte mit dem technischen Team, um einen hochwertigen Service zu gewährleisten",
      ],
      current: false,
    },
  ],
};

/**
 * Get experiences for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of experiences for the specified locale, defaults to 'en' if locale not found
 */
export function getExperiences(locale: string): Experience[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? locale as Locale
    : "en";
  return experiencesByLocale[validLocale];
}

// Export default for backward compatibility
export const experiences = experiencesByLocale.en;
