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

export const education: Education[] = [
  {
    institution: "Universitat Oberta de Catalunya",
    degree: "Bachelor's in Computer Engineering",
    period: "September 2020 - July 2026",
    status: "In Progress",
    type: "degree",
    description:
      "Comprehensive computer engineering program covering software development, algorithms, databases, and system architecture.",
  },
  {
    institution: "Universidad UDIMA",
    degree: "Master's in Teacher Training for Secondary Education",
    period: "February 2023 - February 2024",
    status: "Completed",
    type: "master",
    description:
      "Master's degree focused on secondary education teaching methodologies and pedagogical approaches.",
  },
  {
    institution: "Bootcamp Java Web Fullstack Developer",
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
    degree:
      "Digital Transformation Program focused on SMEs (150h)",
    period: "September 2023 - January 2024",
    status: "Completed",
    type: "intensive program",
    description:
      "Specialized program in digital transformation for small and medium enterprises, covering business strategy and technology implementation.",
  },
  {
    institution: "Universitat de Barcelona",
    degree: "Bachelor's in Physical Activity and Sports Sciences",
    period: "September 2017 - June 2021",
    status: "Completed",
    type: "degree",
    description:
      "Bachelor's degree in Physical Activity and Sports Sciences, developing leadership and team management skills.",
  },
];

export const certifications: Certification[] = [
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
];

export const languages: Language[] = [
  { name: "Catalan", level: "Native" },
  { name: "Spanish", level: "Native" },
  { name: "English", level: "B2 certificate" },
];
