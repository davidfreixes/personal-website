import Head from "next/head";
import { useRouter } from "next/router";

export const SITE_URL = "https://dfreixes.vercel.app";
const LOCALES = ["en", "es", "fr", "de"] as const;
type Locale = (typeof LOCALES)[number];
type Page = "home" | "experience" | "projects" | "studies" | "contact";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_GB",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
};

const NAME = "David Freixes";

const COPY: Record<Locale, Record<Page, { title: string; description: string }>> = {
  en: {
    home: {
      title: `${NAME} · Full Stack Developer (React, Next.js, TypeScript)`,
      description:
        "Full stack developer in Barcelona: React, Next.js and TypeScript. Built the ENVIO x ENVIO freight platform; now building Mandora, AI agents for small businesses.",
    },
    experience: {
      title: `Experience · ${NAME}`,
      description: "Professional experience of David Freixes: ENVIO x ENVIO, AurigaIA and more.",
    },
    projects: {
      title: `Projects · ${NAME}`,
      description: "Web platforms, SaaS products and websites built by David Freixes.",
    },
    studies: {
      title: `Education · ${NAME}`,
      description: "Computer Engineering (UOC), Master's in Teaching, Java full stack training and certifications.",
    },
    contact: {
      title: `Contact · ${NAME}`,
      description: "Get in touch with David Freixes, full stack developer in Barcelona.",
    },
  },
  es: {
    home: {
      title: `${NAME} · Desarrollador Full Stack (React, Next.js, TypeScript)`,
      description:
        "Desarrollador full stack en Barcelona: React, Next.js y TypeScript. Desarrollé la plataforma de transporte ENVIO x ENVIO; ahora creo Mandora, agentes de IA para pequeños negocios.",
    },
    experience: {
      title: `Experiencia · ${NAME}`,
      description: "Experiencia profesional de David Freixes: ENVIO x ENVIO, AurigaIA y más.",
    },
    projects: {
      title: `Proyectos · ${NAME}`,
      description: "Plataformas web, productos SaaS y webs desarrolladas por David Freixes.",
    },
    studies: {
      title: `Estudios · ${NAME}`,
      description: "Ingeniería Informática (UOC), Máster en Profesorado, formación full stack Java y certificaciones.",
    },
    contact: {
      title: `Contacto · ${NAME}`,
      description: "Contacta con David Freixes, desarrollador full stack en Barcelona.",
    },
  },
  fr: {
    home: {
      title: `${NAME} · Développeur Full Stack (React, Next.js, TypeScript)`,
      description:
        "Développeur full stack à Barcelone : React, Next.js et TypeScript. J'ai développé la plateforme de fret ENVIO x ENVIO ; je crée aujourd'hui Mandora, des agents d'IA pour petites entreprises.",
    },
    experience: {
      title: `Expérience · ${NAME}`,
      description: "Expérience professionnelle de David Freixes : ENVIO x ENVIO, AurigaIA et plus.",
    },
    projects: {
      title: `Projets · ${NAME}`,
      description: "Plateformes web, produits SaaS et sites web réalisés par David Freixes.",
    },
    studies: {
      title: `Formation · ${NAME}`,
      description: "Ingénierie informatique (UOC), Master en enseignement, formation full stack Java et certifications.",
    },
    contact: {
      title: `Contact · ${NAME}`,
      description: "Contactez David Freixes, développeur full stack à Barcelone.",
    },
  },
  de: {
    home: {
      title: `${NAME} · Full Stack Entwickler (React, Next.js, TypeScript)`,
      description:
        "Full-Stack-Entwickler in Barcelona: React, Next.js und TypeScript. Entwickler der Frachtplattform ENVIO x ENVIO; heute baue ich Mandora, KI-Agenten für kleine Unternehmen.",
    },
    experience: {
      title: `Erfahrung · ${NAME}`,
      description: "Berufserfahrung von David Freixes: ENVIO x ENVIO, AurigaIA und mehr.",
    },
    projects: {
      title: `Projekte · ${NAME}`,
      description: "Webplattformen, SaaS-Produkte und Websites von David Freixes.",
    },
    studies: {
      title: `Ausbildung · ${NAME}`,
      description: "Informatik (UOC), Master in Lehramt, Java-Full-Stack-Weiterbildung und Zertifikate.",
    },
    contact: {
      title: `Kontakt · ${NAME}`,
      description: "Kontakt zu David Freixes, Full-Stack-Entwickler in Barcelona.",
    },
  },
};

function urlFor(locale: Locale, path: string) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  const suffix = path === "/" ? "" : path;
  return `${SITE_URL}${prefix}${suffix}` || SITE_URL;
}

export default function Seo({ page }: { page: Page }) {
  const router = useRouter();
  const locale = (LOCALES as readonly string[]).includes(router.locale ?? "")
    ? (router.locale as Locale)
    : "en";
  const path = router.pathname;
  const { title, description } = COPY[locale][page];
  const canonical = urlFor(locale, path) || SITE_URL;
  const image = `${SITE_URL}/img/david-freixes.jpg`;

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "David Freixes Sans",
    jobTitle: "Full Stack Developer",
    url: SITE_URL,
    image,
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    sameAs: [
      "https://www.linkedin.com/in/david-freixes",
      "https://github.com/davidfreixes",
    ],
  };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#f8fbff" />
      <link rel="canonical" href={canonical} />
      {LOCALES.map((l) => (
        <link key={l} rel="alternate" hrefLang={l} href={urlFor(l, path) || SITE_URL} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={urlFor("en", path) || SITE_URL} />

      <meta property="og:type" content="profile" />
      <meta property="og:site_name" content={NAME} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:locale" content={OG_LOCALE[locale]} />
      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {page === "home" && (
        <script
          type="application/ld+json"
          // Static object built above, no user input.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      )}
    </Head>
  );
}
