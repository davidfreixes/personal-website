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

type Locale = "es" | "en" | "fr" | "de";

export const educationByLocale: Record<Locale, Education[]> = {
  en: [
    {
      institution: "Universitat Oberta de Catalunya",
      degree: "Bachelor's in Computer Engineering",
      period: "September 2020 - Expected before summer 2027",
      status: "In Progress",
      type: "degree",
      description:
        "Comprehensive computer engineering program covering software development, algorithms, databases, and system architecture.",
    },
    {
      institution: "Universidad a Distancia de Madrid (UDIMA)",
      degree: "Master's in Teacher Training for Secondary Education",
      period: "2022 - 2023",
      status: "Completed",
      type: "master",
      description:
        "Master's degree focused on secondary education teaching methodologies and pedagogical approaches.",
    },
    {
      institution: "Fundació Esplai",
      degree: "Java Web Full‑Stack Developer (376h)",
      period: "May 2024 - August 2024",
      status: "Completed",
      type: "Bootcamp certificate",
      description: [
        "Team-based project development in Java using GitHub",
        "REST API development with Java and Spring Boot",
        "User interface creation with React",
        "Database management with MySQL",
        "Application of object-oriented programming principles in Java (OOP)",
      ],
      current: false,
    },
    {
      institution: "EAE Business School",
      degree: "Digital Transformation Program focused on SMEs (150h)",
      period: "September 2023 - January 2024",
      status: "Completed",
      type: "intensive program",
      description:
        "Specialized program in digital transformation for small and medium enterprises, covering business strategy and technology implementation.",
    },
    {
      institution: "INEFC - Universitat de Barcelona",
      degree: "Bachelor's in Physical Activity and Sports Sciences",
      period: "September 2017 - June 2021",
      status: "Completed",
      type: "degree",
      description:
        "Bachelor's degree in Physical Activity and Sports Sciences, developing leadership and team management skills.",
    },
  ],
  es: [
    {
      institution: "Universitat Oberta de Catalunya",
      degree: "Grado en Ingeniería Informática",
      period: "Septiembre 2020 - Previsto antes del verano de 2027",
      status: "In Progress",
      type: "degree",
      description:
        "Programa integral de ingeniería informática que cubre desarrollo de software, algoritmos, bases de datos y arquitectura de sistemas.",
    },
    {
      institution: "Universidad a Distancia de Madrid (UDIMA)",
      degree: "Máster en Formación del Profesorado de Educación Secundaria",
      period: "2022 - 2023",
      status: "Completed",
      type: "master",
      description:
        "Máster centrado en metodologías de enseñanza de educación secundaria y enfoques pedagógicos.",
    },
    {
      institution: "Fundació Esplai",
      degree: "Desarrollador Java Web Full‑Stack (376h)",
      period: "Mayo 2024 - Agosto 2024",
      status: "Completed",
      type: "Bootcamp certificate",
      description: [
        "Desarrollo de proyectos en equipo en Java usando GitHub",
        "Desarrollo de API REST con Java y Spring Boot",
        "Creación de interfaces de usuario con React",
        "Gestión de bases de datos con MySQL",
        "Aplicación de principios de programación orientada a objetos en Java (OOP)",
      ],
      current: false,
    },
    {
      institution: "EAE Business School",
      degree: "Programa de Transformación Digital orientado a PYMES (150h)",
      period: "Septiembre 2023 - Enero 2024",
      status: "Completed",
      type: "intensive program",
      description:
        "Programa especializado en transformación digital para pequeñas y medianas empresas, cubriendo estrategia empresarial e implementación tecnológica.",
    },
    {
      institution: "INEFC - Universitat de Barcelona",
      degree: "Grado en Ciencias de la Actividad Física y del Deporte",
      period: "Septiembre 2017 - Junio 2021",
      status: "Completed",
      type: "degree",
      description:
        "Grado en Ciencias de la Actividad Física y del Deporte, desarrollando habilidades de liderazgo y gestión de equipos.",
    },
  ],
  fr: [
    {
      institution: "Universitat Oberta de Catalunya",
      degree: "Licence en Ingénierie Informatique",
      period: "Septembre 2020 - Prévu avant l'été 2027",
      status: "In Progress",
      type: "degree",
      description:
        "Programme complet d'ingénierie informatique couvrant le développement logiciel, les algorithmes, les bases de données et l'architecture des systèmes.",
    },
    {
      institution: "Universidad a Distancia de Madrid (UDIMA)",
      degree: "Master en Formation des Enseignants pour l'Enseignement Secondaire",
      period: "2022 - 2023",
      status: "Completed",
      type: "master",
      description:
        "Master axé sur les méthodologies d'enseignement de l'éducation secondaire et les approches pédagogiques.",
    },
    {
      institution: "Fundació Esplai",
      degree: "Développeur Java Web Full‑Stack (376h)",
      period: "Mai 2024 - Août 2024",
      status: "Completed",
      type: "Bootcamp certificate",
      description: [
        "Développement de projets en équipe en Java utilisant GitHub",
        "Développement d'API REST avec Java et Spring Boot",
        "Création d'interfaces utilisateur avec React",
        "Gestion de bases de données avec MySQL",
        "Application des principes de programmation orientée objet en Java (OOP)",
      ],
      current: false,
    },
    {
      institution: "EAE Business School",
      degree: "Programme de Transformation Numérique axé sur les PME (150h)",
      period: "Septembre 2023 - Janvier 2024",
      status: "Completed",
      type: "intensive program",
      description:
        "Programme spécialisé en transformation numérique pour les petites et moyennes entreprises, couvrant la stratégie commerciale et l'implémentation technologique.",
    },
    {
      institution: "INEFC - Universitat de Barcelona",
      degree: "Licence en Sciences de l'Activité Physique et du Sport",
      period: "Septembre 2017 - Juin 2021",
      status: "Completed",
      type: "degree",
      description:
        "Licence en Sciences de l'Activité Physique et du Sport, développant des compétences en leadership et gestion d'équipe.",
    },
  ],
  de: [
    {
      institution: "Universitat Oberta de Catalunya",
      degree: "Bachelor in Informatik",
      period: "September 2020 - Voraussichtlich vor Sommer 2027",
      status: "In Progress",
      type: "degree",
      description:
        "Umfassendes Informatikprogramm, das Softwareentwicklung, Algorithmen, Datenbanken und Systemarchitektur abdeckt.",
    },
    {
      institution: "Universidad a Distancia de Madrid (UDIMA)",
      degree: "Master in Lehrerausbildung für Sekundarstufe",
      period: "2022 - 2023",
      status: "Completed",
      type: "master",
      description:
        "Master-Abschluss mit Fokus auf Methodik des Sekundarschulunterrichts und pädagogischen Ansätzen.",
    },
    {
      institution: "Fundació Esplai",
      degree: "Java Web Full‑Stack Entwickler (376h)",
      period: "Mai 2024 - August 2024",
      status: "Completed",
      type: "Bootcamp certificate",
      description: [
        "Team-basierte Projektentwicklung in Java mit GitHub",
        "REST-API-Entwicklung mit Java und Spring Boot",
        "Erstellung von Benutzeroberflächen mit React",
        "Datenbankverwaltung mit MySQL",
        "Anwendung objektorientierter Programmierprinzipien in Java (OOP)",
      ],
      current: false,
    },
    {
      institution: "EAE Business School",
      degree: "Digitalisierungsprogramm für KMU (150h)",
      period: "September 2023 - Januar 2024",
      status: "Completed",
      type: "intensive program",
      description:
        "Spezialisiertes Programm für digitale Transformation kleiner und mittlerer Unternehmen, das Geschäftsstrategie und Technologieimplementierung abdeckt.",
    },
    {
      institution: "INEFC - Universitat de Barcelona",
      degree: "Bachelor in Sportwissenschaften",
      period: "September 2017 - Juni 2021",
      status: "Completed",
      type: "degree",
      description:
        "Bachelor-Abschluss in Sportwissenschaften, der Führungs- und Teammanagementfähigkeiten entwickelt.",
    },
  ],
};

export const certificationsByLocale: Record<Locale, Certification[]> = {
  en: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      type: "Cloud Computing",
    },
    {
      name: "Creation and Maintenance of Websites (advanced)",
      issuer: "Professional Certification",
      type: "Web Development",
    },
    {
      name: "Certificate in Leisure Activities for Children and Youth",
      issuer: "Youth Activities Certification",
      type: "Leadership",
    },
    {
      name: "Driving License C",
      issuer: "Driving License",
      type: "Professional License",
    },
    {
      name: "Driving License C1",
      issuer: "Driving License",
      type: "Professional License",
    },
  ],
  es: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      type: "Computación en la Nube",
    },
    {
      name: "Creación y Mantenimiento de Sitios Web (avanzado)",
      issuer: "Certificación Profesional",
      type: "Desarrollo Web",
    },
    {
      name: "Certificado en Actividades de Ocio para Niños y Jóvenes",
      issuer: "Certificación de Actividades Juveniles",
      type: "Liderazgo",
    },
    {
      name: "Carnet de Conducir C",
      issuer: "Permiso de Conducir",
      type: "Licencia Profesional",
    },
    {
      name: "Carnet de Conducir C1",
      issuer: "Permiso de Conducir",
      type: "Licencia Profesional",
    },
  ],
  fr: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      type: "Cloud Computing",
    },
    {
      name: "Création et Maintenance de Sites Web (avancé)",
      issuer: "Certification Professionnelle",
      type: "Développement Web",
    },
    {
      name: "Certificat en Activités de Loisirs pour Enfants et Jeunes",
      issuer: "Certification d'Activités de Jeunesse",
      type: "Leadership",
    },
    {
      name: "Permis de Conduire C",
      issuer: "Permis de Conduire",
      type: "Licence Professionnelle",
    },
    {
      name: "Permis de Conduire C1",
      issuer: "Permis de Conduire",
      type: "Licence Professionnelle",
    },
  ],
  de: [
    {
      name: "Microsoft Certified: Azure Fundamentals",
      issuer: "Microsoft",
      type: "Cloud Computing",
    },
    {
      name: "Erstellung und Wartung von Websites (fortgeschritten)",
      issuer: "Berufszertifizierung",
      type: "Webentwicklung",
    },
    {
      name: "Zertifikat für Freizeitaktivitäten für Kinder und Jugendliche",
      issuer: "Jugendaktivitäts-Zertifizierung",
      type: "Führung",
    },
    {
      name: "Führerschein C",
      issuer: "Führerschein",
      type: "Berufslizenz",
    },
    {
      name: "Führerschein C1",
      issuer: "Führerschein",
      type: "Berufslizenz",
    },
  ],
};

export const languagesByLocale: Record<Locale, Language[]> = {
  en: [
    { name: "Catalan", level: "Native" },
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2 certificate" },
  ],
  es: [
    { name: "Catalán", level: "Nativo" },
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Certificado B2" },
  ],
  fr: [
    { name: "Catalan", level: "Natif" },
    { name: "Espagnol", level: "Natif" },
    { name: "Anglais", level: "Certificat B2" },
  ],
  de: [
    { name: "Katalanisch", level: "Muttersprache" },
    { name: "Spanisch", level: "Muttersprache" },
    { name: "Englisch", level: "B2-Zertifikat" },
  ],
};

/**
 * Get education data for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of education entries for the specified locale, defaults to 'en' if locale not found
 */
export function getEducation(locale: string): Education[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en";
  return educationByLocale[validLocale];
}

/**
 * Get certifications for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of certifications for the specified locale, defaults to 'en' if locale not found
 */
export function getCertifications(locale: string): Certification[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en";
  return certificationsByLocale[validLocale];
}

/**
 * Get languages for a specific locale
 * @param locale - The locale code (es, en, fr, de)
 * @returns Array of languages for the specified locale, defaults to 'en' if locale not found
 */
export function getLanguages(locale: string): Language[] {
  const validLocale = (locale === "es" || locale === "en" || locale === "fr" || locale === "de")
    ? (locale as Locale)
    : "en";
  return languagesByLocale[validLocale];
}

// Export default for backward compatibility
export const education = educationByLocale.en;
export const certifications = certificationsByLocale.en;
export const languages = languagesByLocale.en;
