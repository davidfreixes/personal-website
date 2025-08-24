"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
    position: "Junior Full Stack Developer",
    period: "octubre 2024 - Present",
    location: "Barcelona, Cataluña, España",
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
    period: "noviembre 2024 - Present",
    location: "Barcelona, Cataluña, España",
    description: [
      "Co-owner and developer of the official Menorca Yacht Brokers website",
      "IT manager, overseeing the company's technological infrastructure",
      "Ensuring digital innovation and technological advancement",
    ],
    current: true,
  },
  {
    company: "Fundación Esplai - Ciudadanía Comprometida",
    position: "Java Web Fullstack Developer (376h)",
    period: "mayo 2024 - agosto 2024",
    location: "Barcelona, Cataluña, España",
    description: [
      "Desarrollo de proyectos en equipo con Java utilizando GitHub",
      "Desarrollo de APIs REST con Java y Spring Boot",
      "Creación de interfaces de usuario con React",
      "Gestión de bases de datos con MySQL",
      "Aplicación de los principios del desarrollo orientado a objetos con Java (POO)",
    ],
    current: false,
  },
  {
    company: "CET10 / Fundació CET10",
    position: "Coordinador de campus",
    period: "junio 2023 - julio 2023",
    location: "Barcelona, Cataluña, España",
    description: [
      "Supervisión a un equipo de profesionales",
      "Diseño de programas y actividades deportivas",
      "Comunicación constante y efectiva con las familias, equipo de monitores y con los participantes",
      "Responsabilidad de resolución de conflictos para mantener un ambiente positivo y productivo",
    ],
    current: false,
  },
  {
    company: "CET10 / Fundació CET10",
    position: "Coordinador de actividades extraescolares",
    period: "enero 2023 - abril 2023",
    location: "Barcelona, Cataluña, España",
    description: [
      "Coordinación y supervisión a un equipo de personal cualificado para llevar a cabo actividades extraescolares",
      "Planificación y gestión de programas y actividades educativas",
      "Comunicación constante y abierta con las familias, el profesorado y el alumnado",
    ],
    current: false,
  },
  {
    company: "Clubs Claror",
    position: "Técnico de Fitness",
    period: "septiembre 2021 - mayo 2022",
    location: "Barcelona, Cataluña, España",
    description: [
      "Asesoramiento profesional a los socios y supervisando las instalaciones",
      "Orientación y supervisión a los socios durante su entrenamiento",
      "Mantenimiento de los equipos de fitness",
      "Coordinación con el equipo de técnicos para garantizar un servicio de alta calidad",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="min-h-screen py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Professional Experience
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My journey through different roles has shaped me into a versatile
            full-stack developer with strong leadership and coordination skills.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                <div className="md:ml-20">
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-8 hover:shadow-2xl transition-all duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="w-5 h-5 text-blue-600" />
                          <h3 className="text-xl font-bold text-slate-900">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg font-semibold text-blue-600 mb-3">
                          {exp.position}
                        </h4>
                        <div className="flex flex-col sm:flex-row gap-4 text-slate-600 mb-6">
                          <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {exp.description.map((point, pointIndex) => (
                        <motion.div
                          key={pointIndex}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.1 + pointIndex * 0.05,
                          }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-slate-700 leading-relaxed">
                            {point}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Ready for New Challenges
            </h3>
            <p className="text-slate-600 mb-6">
              I'm always looking for opportunities to grow and contribute to
              innovative projects. Let's discuss how my experience can benefit
              your team.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Get In Touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
