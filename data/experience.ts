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
      company: "ENVIO x ENVIO - The Digital Freight Forwarder",
      position: "Full Stack Developer",
      period: "October 2024 - October 2026",
      location: "Barcelona, Catalonia, Spain",
      description: [
        "Developed a digital freight forwarding platform with an instant freight quotation engine using React, Next.js and TypeScript",
        "Built order management and shipment tracking workflows, with automated invoicing through Holded and payments via Stripe",
        "Designed public REST APIs (ts-rest) and GraphQL endpoints for third-party integrations, including API key authentication",
        "Created reusable and responsive interfaces with Mantine UI and Tailwind CSS",
      ],
      current: false,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Full Stack Developer & Founding Engineer",
      period: "October 2025 - February 2026",
      location: "Barcelona, Catalonia, Spain",
      description: [
        "Built a multi-tenant logistics SaaS platform using Next.js 15, React 19, TypeScript and Supabase",
        "Architected secure authentication and authorization with OAuth, role-based access control (RBAC) and tenant data isolation",
        "Developed backend functionality following clean architecture principles",
        "Created responsive interfaces with Tailwind CSS, Radix UI and TanStack Query",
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
        "Managed the company's IT and technology infrastructure",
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
        "Maintained effective communication with families, staff and participants",
        "Handled conflict resolution to keep a positive and productive environment",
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
        "Maintained open communication with families, teachers and students",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Fitness Technician",
      period: "September 2021 - May 2022",
      location: "Barcelona, Catalonia, Spain",
      description: [
        "Guided and supervised members during training",
        "Supervised facilities and maintained fitness equipment",
        "Coordinated with the technical team to ensure high-quality service",
      ],
      current: false,
    },
  ],
  es: [
    {
      company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
      position: "Desarrollador Full Stack",
      period: "Octubre 2024 - Octubre 2026",
      location: "Barcelona, Cataluña, España",
      description: [
        "Desarrollé una plataforma digital de transitario con un motor de cotización instantánea de fletes usando React, Next.js y TypeScript",
        "Construí los flujos de gestión de pedidos y seguimiento de envíos, con facturación automática a través de Holded y pagos con Stripe",
        "Diseñé APIs REST públicas (ts-rest) y endpoints GraphQL para integraciones de terceros, con autenticación por API key",
        "Creé interfaces reutilizables y responsive con Mantine UI y Tailwind CSS",
      ],
      current: false,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Desarrollador Full Stack e Ingeniero Fundador",
      period: "Octubre 2025 - Febrero 2026",
      location: "Barcelona, Cataluña, España",
      description: [
        "Construí una plataforma SaaS multi-tenant de logística con Next.js 15, React 19, TypeScript y Supabase",
        "Diseñé la autenticación y autorización con OAuth, control de acceso basado en roles (RBAC) y aislamiento de datos por tenant",
        "Desarrollé el backend siguiendo principios de arquitectura limpia",
        "Creé interfaces responsive con Tailwind CSS, Radix UI y TanStack Query",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "Desarrollador IT y Copropietario",
      period: "Noviembre 2024 - Enero 2026",
      location: "Barcelona, Cataluña, España",
      description: [
        "Copropietario y desarrollador de la web oficial de Menorca Yacht Brokers",
        "Responsable de la infraestructura tecnológica e IT de la empresa",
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
        "Mantuve una comunicación eficaz con familias, personal y participantes",
        "Gestioné la resolución de conflictos para mantener un ambiente positivo y productivo",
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
        "Mantuve una comunicación abierta con familias, profesores y alumnos",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Técnico de Fitness",
      period: "Septiembre 2021 - Mayo 2022",
      location: "Barcelona, Cataluña, España",
      description: [
        "Guié y supervisé a los socios durante el entrenamiento",
        "Supervisé las instalaciones y mantuve el equipamiento",
        "Coordiné con el equipo técnico para garantizar un servicio de calidad",
      ],
      current: false,
    },
  ],
  fr: [
    {
      company: "ENVIO x ENVIO - Le Transitaire Digital d'Europe",
      position: "Développeur Full Stack",
      period: "Octobre 2024 - Octobre 2026",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Développé une plateforme de transit numérique avec un moteur de cotation de fret instantanée en React, Next.js et TypeScript",
        "Construit les flux de gestion des commandes et de suivi des expéditions, avec facturation automatisée via Holded et paiements via Stripe",
        "Conçu des API REST publiques (ts-rest) et des endpoints GraphQL pour les intégrations tierces, avec authentification par clé API",
        "Créé des interfaces réutilisables et responsives avec Mantine UI et Tailwind CSS",
      ],
      current: false,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Développeur Full Stack et Ingénieur Fondateur",
      period: "Octobre 2025 - Février 2026",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Construit une plateforme SaaS logistique multi-tenant avec Next.js 15, React 19, TypeScript et Supabase",
        "Conçu l'authentification et l'autorisation avec OAuth, contrôle d'accès basé sur les rôles (RBAC) et isolation des données par tenant",
        "Développé le backend selon les principes de l'architecture propre",
        "Créé des interfaces responsives avec Tailwind CSS, Radix UI et TanStack Query",
      ],
      current: false,
      img: "/img/aurigaia.webp",
      link: "https://aurigaia.com",
    },
    {
      company: "Menorca Yacht Brokers",
      position: "Développeur IT et Copropriétaire",
      period: "Novembre 2024 - Janvier 2026",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Copropriétaire et développeur du site officiel de Menorca Yacht Brokers",
        "Responsable de l'infrastructure technologique et IT de l'entreprise",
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
        "Maintenu une communication efficace avec les familles, le personnel et les participants",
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
        "Coordonné et supervisé une équipe proposant des activités périscolaires",
        "Planifié et géré des programmes et activités éducatifs",
        "Maintenu une communication ouverte avec les familles, enseignants et élèves",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Technicien de Fitness",
      period: "Septembre 2021 - Mai 2022",
      location: "Barcelone, Catalogne, Espagne",
      description: [
        "Guidé et supervisé les membres pendant l'entraînement",
        "Supervisé les installations et entretenu l'équipement",
        "Coordonné avec l'équipe technique pour assurer un service de qualité",
      ],
      current: false,
    },
  ],
  de: [
    {
      company: "ENVIO x ENVIO - Der Digitale Spediteur Europas",
      position: "Full Stack Entwickler",
      period: "Oktober 2024 - Oktober 2026",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Entwicklung einer digitalen Speditionsplattform mit sofortiger Frachtpreisberechnung in React, Next.js und TypeScript",
        "Aufbau von Auftragsverwaltung und Sendungsverfolgung mit automatisierter Rechnungsstellung über Holded und Zahlungen über Stripe",
        "Entwurf öffentlicher REST-APIs (ts-rest) und GraphQL-Endpunkte für Drittanbieter-Integrationen, inklusive API-Key-Authentifizierung",
        "Erstellung wiederverwendbarer, responsiver Oberflächen mit Mantine UI und Tailwind CSS",
      ],
      current: false,
      img: "/img/exe.webp",
      link: "https://envioxenvio.es",
    },
    {
      company: "AurigaIA",
      position: "Full Stack Entwickler & Gründungsingenieur",
      period: "Oktober 2025 - Februar 2026",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Aufbau einer Multi-Tenant-Logistik-SaaS-Plattform mit Next.js 15, React 19, TypeScript und Supabase",
        "Konzeption sicherer Authentifizierung und Autorisierung mit OAuth, rollenbasierter Zugriffskontrolle (RBAC) und Datenisolation pro Mandant",
        "Backend-Entwicklung nach den Prinzipien der Clean Architecture",
        "Erstellung responsiver Oberflächen mit Tailwind CSS, Radix UI und TanStack Query",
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
        "Mitinhaber und Entwickler der offiziellen Website von Menorca Yacht Brokers",
        "Verantwortlich für die IT- und Technologieinfrastruktur des Unternehmens",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Lagerkoordinator",
      period: "Juni 2023 - Juli 2023",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Leitung eines Teams von Fachkräften",
        "Gestaltung von Sportprogrammen und Aktivitäten",
        "Kommunikation mit Familien, Personal und Teilnehmenden",
        "Konfliktlösung für ein positives und produktives Umfeld",
      ],
      current: false,
    },
    {
      company: "CET10 / Fundació CET10",
      position: "Koordinator für Nachmittagsaktivitäten",
      period: "Januar 2023 - April 2023",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Koordination und Leitung eines Teams für Nachmittagsaktivitäten",
        "Planung und Verwaltung von Bildungsprogrammen und Aktivitäten",
        "Offene Kommunikation mit Familien, Lehrkräften und Schülern",
      ],
      current: false,
    },
    {
      company: "Clubs Claror",
      position: "Fitness-Techniker",
      period: "September 2021 - Mai 2022",
      location: "Barcelona, Katalonien, Spanien",
      description: [
        "Betreuung und Anleitung der Mitglieder beim Training",
        "Aufsicht über die Anlagen und Wartung der Geräte",
        "Abstimmung mit dem technischen Team für einen hochwertigen Service",
      ],
      current: false,
    },
  ],
};

const LOCALES: readonly Locale[] = ["es", "en", "fr", "de"];

/**
 * Get experiences for a specific locale (falls back to English).
 */
export function getExperiences(locale: string): Experience[] {
  const validLocale = (LOCALES as readonly string[]).includes(locale)
    ? (locale as Locale)
    : "en";
  return experiencesByLocale[validLocale];
}

export const experiences = experiencesByLocale.en;
