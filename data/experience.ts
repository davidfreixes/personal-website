export interface Experience {
  company: string;
  position: string;
  period: string;
  location: string;
  description: string[];
  current: boolean;
}

export const experiences: Experience[] = [
  {
    company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
    position: "Junior Full Stack Developer",
    period: "October 2024 - Present",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Develop and maintain web applications using React and Next.js",
      "Create reusable components and engaging user interfaces with Mantine, MaterialUI, and TailwindUI",
      "Collaborate with the design team to transform prototypes into intuitive and functional user experiences",
      "Work with databases and APIs, including GraphQL and Cypher",
      "Write clean, scalable, and testable code following best practices",
      "Actively participate in code reviews, sprint planning, and continuous project improvements",
    ],
    current: true,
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
