# Sistema de Traducciones - Personal Website

## Índice

1. [Introducción](#introducción)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Idiomas Soportados](#idiomas-soportados)
4. [Estructura de Archivos](#estructura-de-archivos)
5. [Tipos de Traducciones](#tipos-de-traducciones)
6. [Implementación](#implementación)
7. [Añadir Nuevas Traducciones](#añadir-nuevas-traducciones)
8. [Mejores Prácticas](#mejores-prácticas)

## Introducción

Este proyecto utiliza un sistema de traducciones multiidioma que soporta **4 idiomas**: Español (es), Inglés (en), Francés (fr) y Alemán (de). El sistema está implementado usando **next-intl** para la internacionalización y una estructura personalizada para datos traducibles (experiencias, proyectos y estudios).

## Arquitectura del Sistema

El sistema de traducciones utiliza dos enfoques complementarios:

1. **Traducciones de UI (Textos de Interfaz)**: Archivos JSON en `public/locales/` organizados por sección
2. **Datos Traducibles**: Archivos TypeScript en `data/` con objetos anidados por locale

```
┌─────────────────────────────────────────────────────────┐
│                    next-intl                             │
│  (Next.js i18n con soporte para es, en, fr, de)        │
└─────────────────────────────────────────────────────────┘
                        │
        ┌───────────────┴───────────────┐
        │                               │
┌───────▼────────┐            ┌─────────▼────────┐
│  JSON Locales  │            │  Data Files      │
│  (UI Text)     │            │  (Content)       │
│                │            │                  │
│  - layout/     │            │  - experience.ts │
│  - home/       │            │  - projects.ts   │
│  - projects/   │            │  - studies.ts    │
│  - experience/ │            │                  │
│  - studies/    │            │  Objetos por     │
│  - contact/    │            │  locale:         │
│  - github/     │            │  { es, en, fr,   │
│                │            │    de }          │
└────────────────┘            └──────────────────┘
```

## Idiomas Soportados

| Código | Idioma | Archivo de Config |
|--------|--------|-------------------|
| `es`   | Español | `next.config.ts` |
| `en`   | Inglés (default) | `next.config.ts` |
| `fr`   | Francés | `next.config.ts` |
| `de`   | Alemán | `next.config.ts` |

El idioma por defecto es **inglés** según la configuración en `next.config.ts`.

## Estructura de Archivos

### 1. Traducciones de UI (JSON)

Las traducciones de interfaz se organizan en carpetas por sección dentro de `public/locales/`:

```
public/locales/
├── layout/          # Textos del header, footer, navegación
│   ├── es.json
│   ├── en.json
│   ├── fr.json
│   └── de.json
├── home/            # Textos de la página principal
│   ├── es.json
│   ├── en.json
│   ├── fr.json
│   └── de.json
├── projects/        # Textos de la sección de proyectos
├── experience/      # Textos de la sección de experiencia
├── studies/         # Textos de la sección de estudios
├── contact/         # Textos de la sección de contacto
└── github/          # Textos del componente GitHub Activity
```

**Ejemplo de estructura JSON** (`public/locales/projects/es.json`):

```json
{
  "projects": {
    "title": "Proyectos Destacados",
    "description": "Una muestra de mi trabajo...",
    "all": "Todos",
    "workProjects": "Proyectos de Trabajo",
    "sideProjects": "Proyectos Personales",
    "status": {
      "live": "En Vivo",
      "inDevelopment": "En Desarrollo"
    }
  }
}
```

### 2. Datos Traducibles (TypeScript)

Los datos de contenido (experiencias, proyectos, estudios) se almacenan en archivos TypeScript con estructura por locale:

**Ubicación**: `data/experience.ts`, `data/projects.ts`, `data/studies.ts`

**Estructura**:

```typescript
type Locale = "es" | "en" | "fr" | "de";

export const experiencesByLocale: Record<Locale, Experience[]> = {
  en: [...], // Datos en inglés
  es: [...], // Datos en español
  fr: [...], // Datos en francés
  de: [...], // Datos en alemán
};

// Función helper para obtener datos según locale
export function getExperiences(locale: string): Experience[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en"; // Fallback a inglés
  return experiencesByLocale[validLocale];
}
```

## Tipos de Traducciones

### Tipo 1: Textos de Interfaz (JSON)

Textos estáticos de la UI como títulos, descripciones, botones, etiquetas, etc.

**Uso en componentes**:

```typescript
import { useTranslations } from "next-intl";

export default function MyComponent() {
  const t = useTranslations("projects");
  
  return (
    <h1>{t("title")}</h1>
    <p>{t("description")}</p>
  );
}
```

**Carga en páginas**:

```typescript
// pages/projects.tsx
export async function getStaticProps(context: { locale: string }) {
  const layoutContent = (
    await import(`../public/locales/layout/${context.locale}.json`)
  ).default;
  const pageContent = (
    await import(`../public/locales/projects/${context.locale}.json`)
  ).default;

  return {
    props: {
      messages: {
        ...layoutContent,
        ...pageContent,
      },
    },
  };
}
```

### Tipo 2: Contenido de Datos (TypeScript)

Datos estructurados que cambian según el idioma: experiencias profesionales, proyectos, estudios, certificaciones, idiomas.

**Uso en componentes**:

```typescript
import { getExperiences } from "@/data/experience";
import { useLocale } from "next-intl";

export default function Experience() {
  const locale = useLocale();
  const experiences = getExperiences(locale);
  
  return (
    <div>
      {experiences.map((exp) => (
        <div key={exp.company}>
          <h3>{exp.company}</h3>
          <p>{exp.position}</p>
          <p>{exp.description}</p>
        </div>
      ))}
    </div>
  );
}
```

## Implementación

### Configuración Base

**`next.config.ts`**:

```typescript
const nextConfig: NextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['es', 'en', 'fr', 'de'],
    defaultLocale: 'en',
    localeDetection: false, // El idioma se mantiene mediante cookie
  },
};
```

**`pages/_app.tsx`**:

```typescript
import { NextIntlClientProvider } from "next-intl";
import { useRouter } from "next/router";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <NextIntlClientProvider
      locale={router.locale}
      timeZone="Europe/Madrid"
      messages={pageProps.messages}
    >
      <Component {...pageProps} />
    </NextIntlClientProvider>
  );
}
```

### Cambio de Idioma

El componente `LanguageSwitcher` maneja el cambio de idioma y persiste la preferencia en una cookie:

```typescript
// client/landing/language-switcher.tsx
const changeLanguage = (newLocale: string) => {
  // Persist language preference in cookie
  document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=${
    60 * 60 * 24 * 365
  }; SameSite=Lax;`;

  // Change locale while keeping the same path
  router.push(asPath, asPath, { locale: newLocale });
};
```

### Navegación con Locale

Todos los links internos deben usar el componente `Link` de Next.js con la prop `locale`:

```typescript
import Link from "next/link";
import { useLocale } from "next-intl";

export default function MyComponent() {
  const locale = useLocale();
  
  return (
    <Link href="/projects" locale={locale}>
      Ver Proyectos
    </Link>
  );
}
```

## Archivos de Datos Traducibles

### 1. Experiencias (`data/experience.ts`)

**Estructura**:

```typescript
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

export const experiencesByLocale: Record<Locale, Experience[]> = {
  // Datos por idioma
};

export function getExperiences(locale: string): Experience[] {
  // Retorna experiencias según locale
}
```

**Campos traducibles**: `position`, `location`, `description`

**Campos NO traducibles**: `company` (nombres propios), `period`, `img`, `link`

### 2. Proyectos (`data/projects.ts`)

**Estructura**:

```typescript
export interface Project {
  title: string;
  description: string;
  technologies: string[];  // Se mantienen en inglés (estándar industria)
  status: string;
  category: string;
  image: string;
  live: string;
  github?: string;
}

export const projectsByLocale: Record<Locale, Project[]> = {
  // Datos por idioma
};

export const categoriesByLocale: Record<Locale, string[]> = {
  // Categorías traducidas
};

export function getProjects(locale: string): Project[] { }
export function getCategories(locale: string): string[] { }
```

**Campos traducibles**: `title`, `description`, `category`

**Campos NO traducibles**: `technologies` (estándar de industria), `status` (usa traducciones JSON), `image`, `live`, `github`

### 3. Estudios (`data/studies.ts`)

**Estructura**:

```typescript
export interface Education {
  institution: string;
  degree: string;
  period: string;
  status: string;
  type: string;
  description: string | string[];
  current?: boolean;
}

export interface Certification {
  name: string;
  issuer: string;
  type: string;
}

export interface Language {
  name: string;
  level: string;
}

export const educationByLocale: Record<Locale, Education[]> = { };
export const certificationsByLocale: Record<Locale, Certification[]> = { };
export const languagesByLocale: Record<Locale, Language[]> = { };

export function getEducation(locale: string): Education[] { }
export function getCertifications(locale: string): Certification[] { }
export function getLanguages(locale: string): Language[] { }
```

## Añadir Nuevas Traducciones

### Paso 1: Añadir Textos de UI (JSON)

1. Identifica la sección (layout, home, projects, etc.)
2. Añade las claves en todos los idiomas:

```json
// public/locales/home/es.json
{
  "home": {
    "nuevaSeccion": {
      "titulo": "Nuevo Título",
      "descripcion": "Nueva descripción"
    }
  }
}
```

3. Usa en el componente:

```typescript
const t = useTranslations("home.nuevaSeccion");
<h1>{t("titulo")}</h1>
```

### Paso 2: Añadir Datos Traducibles

1. Edita el archivo correspondiente en `data/`:

```typescript
// data/experience.ts
export const experiencesByLocale: Record<Locale, Experience[]> = {
  en: [
    {
      company: "Nueva Empresa",
      position: "New Position",
      // ...
    },
    // ... más experiencias
  ],
  es: [
    {
      company: "Nueva Empresa",
      position: "Nueva Posición",
      // ...
    },
    // ... más experiencias
  ],
  // ... otros idiomas
};
```

2. El componente ya usará las traducciones automáticamente si usa `getExperiences(locale)`.

### Paso 3: Añadir Nuevo Idioma

Si quieres añadir un nuevo idioma (ej: `it` para italiano):

1. **Actualizar `next.config.ts`**:

```typescript
i18n: {
  locales: ['es', 'en', 'fr', 'de', 'it'], // Añadir 'it'
  defaultLocale: 'en',
  localeDetection: false,
}
```

2. **Crear archivos JSON** para todas las secciones:
   - `public/locales/layout/it.json`
   - `public/locales/home/it.json`
   - `public/locales/projects/it.json`
   - etc.

3. **Actualizar tipos y datos**:

```typescript
// data/experience.ts
type Locale = "es" | "en" | "fr" | "de" | "it"; // Añadir 'it'

export const experiencesByLocale: Record<Locale, Experience[]> = {
  // ... idiomas existentes
  it: [
    // Datos en italiano
  ],
};
```

4. **Actualizar `LanguageSwitcher`**:

```typescript
const LANGUAGES: Language[] = [
  // ... idiomas existentes
  {
    code: "it",
    name: "Italiano",
    FlagComponent: IT,
  },
];
```

## Mejores Prácticas

### 1. Consistencia en Estructura

- Mantén la misma estructura de datos en todos los locales
- Asegúrate de que todos los arrays tengan la misma longitud
- Usa los mismos campos en todos los idiomas

### 2. Fallback a Inglés

- Todas las funciones helper tienen fallback a `'en'` si el locale no es válido
- Los formateadores de fecha usan códigos de locale estándar

### 3. Formateo de Fechas y Números

Usa los formateadores de `Intl` con el locale apropiado:

```typescript
const localeCode = locale === "es" ? "es-ES" : 
                   locale === "fr" ? "fr-FR" : 
                   locale === "de" ? "de-DE" : "en-US";

const dateFormatter = new Intl.DateTimeFormat(localeCode, {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
});
```

### 4. Links y Navegación

**Siempre usa `Link` con `locale`**:

```typescript
import Link from "next/link";
import { useLocale } from "next-intl";

const locale = useLocale();
<Link href="/projects" locale={locale}>Proyectos</Link>
```

### 5. Estados en Componentes

Cuando un componente tiene estado que depende de datos traducidos, resetea el estado cuando cambia el locale:

```typescript
const locale = useLocale();
const categories = getCategories(locale);
const [selectedCategory, setSelectedCategory] = useState(categories[0]);

useEffect(() => {
  setSelectedCategory(categories[0]);
}, [locale, categories]);
```

### 6. Testing de Traducciones

- Verifica que todos los idiomas tengan las mismas claves
- Comprueba que los datos traducibles tengan la misma estructura
- Prueba el cambio de idioma en todas las páginas

## Ejemplos de Uso

### Ejemplo 1: Componente con Textos de UI

```typescript
"use client";

import { useTranslations } from "next-intl";

export default function MyComponent() {
  const t = useTranslations("projects");
  
  return (
    <div>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      <button>{t("cta.button")}</button>
    </div>
  );
}
```

### Ejemplo 2: Componente con Datos Traducibles

```typescript
"use client";

import { getProjects } from "@/data/projects";
import { useLocale } from "next-intl";

export default function ProjectsList() {
  const locale = useLocale();
  const projects = getProjects(locale);
  
  return (
    <div>
      {projects.map((project) => (
        <div key={project.title}>
          <h2>{project.title}</h2>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}
```

### Ejemplo 3: Componente Mixto (UI + Datos)

```typescript
"use client";

import { getExperiences } from "@/data/experience";
import { useTranslations, useLocale } from "next-intl";

export default function Experience() {
  const t = useTranslations("experience");
  const locale = useLocale();
  const experiences = getExperiences(locale);
  
  return (
    <section>
      <h1>{t("title")}</h1>
      <p>{t("description")}</p>
      
      {experiences.map((exp) => (
        <div key={exp.company}>
          <h3>{exp.company}</h3>
          <p>{exp.position}</p>
          <span>{exp.status === "In Progress" ? t("status.inProgress") : t("status.completed")}</span>
        </div>
      ))}
    </section>
  );
}
```

## Archivos Clave

### Configuración

- `next.config.ts` - Configuración de i18n
- `pages/_app.tsx` - Provider de next-intl

### Componentes de Traducción

- `client/landing/language-switcher.tsx` - Selector de idioma
- `client/landing/header.tsx` - Header con navegación traducida

### Datos Traducibles

- `data/experience.ts` - Experiencias profesionales
- `data/projects.ts` - Proyectos y categorías
- `data/studies.ts` - Educación, certificaciones e idiomas

### Traducciones JSON

- `public/locales/layout/` - Textos del layout
- `public/locales/home/` - Textos de la página principal
- `public/locales/projects/` - Textos de proyectos
- `public/locales/experience/` - Textos de experiencia
- `public/locales/studies/` - Textos de estudios
- `public/locales/contact/` - Textos de contacto
- `public/locales/github/` - Textos de GitHub Activity

## Notas Importantes

1. **Persistencia de Idioma**: El idioma se guarda en una cookie (`NEXT_LOCALE`) y persiste entre navegaciones
2. **Fallback**: Si un locale no está disponible, se usa inglés como fallback
3. **Tecnologías**: Las tecnologías en proyectos se mantienen en inglés (estándar de la industria)
4. **Fechas**: Las fechas se formatean según el locale pero mantienen el formato original en los datos
5. **URLs y Links**: Los links externos y URLs no se traducen, solo los textos de la UI

## Troubleshooting

### El idioma no se mantiene al navegar

**Solución**: Asegúrate de usar `Link` de Next.js con la prop `locale`:

```typescript
<Link href="/projects" locale={locale}>Proyectos</Link>
```

### Los datos no se traducen

**Solución**: Verifica que:
1. El componente use `getExperiences()`, `getProjects()`, etc.
2. Se esté pasando el `locale` correcto
3. Los datos existan en el locale correspondiente

### Error "Translation key not found"

**Solución**: 
1. Verifica que el archivo JSON exista para ese locale
2. Comprueba que la clave esté definida en todos los idiomas
3. Revisa la estructura del namespace en `useTranslations("namespace.key")`

### Las categorías no funcionan al cambiar idioma

**Solución**: Resetea el estado cuando cambia el locale:

```typescript
useEffect(() => {
  setSelectedCategory(categories[0]);
}, [locale, categories]);
```

---

**Última actualización**: 2025-01-XX
**Versión del sistema**: 1.0
