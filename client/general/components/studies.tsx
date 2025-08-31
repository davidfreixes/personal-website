"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Briefcase as Certificate,
  GraduationCap,
} from "lucide-react";

const education = [
  {
    institution: "Universitat Oberta de Catalunya",
    degree: "Grado en Ingeniería Informática",
    period: "septiembre 2020 - julio 2026",
    status: "In Progress",
    type: "degree",
    description:
      "Comprehensive computer engineering program covering software development, algorithms, databases, and system architecture.",
  },
  {
    institution: "Universidad UDIMA",
    degree: "Máster en Formación del Profesorado de Educación Secundaria",
    period: "febrero 2023 - febrero 2024",
    status: "Completed",
    type: "master",
    description:
      "Master's degree focused on secondary education teaching methodologies and pedagogical approaches.",
  },
  {
    institution: "Fundación Esplai - Ciudadanía Comprometida",
    degree: "Java Web Fullstack Developer (376h)",
    period: "mayo 2024 - agosto 2024",
    status: "Completed",
    type: "Bootcamp certificate",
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
    institution: "EAE Business School",
    degree:
      "Programa en Transformación Digital enfocado a Empresas PYMEs (150h)",
    period: "septiembre 2023 - enero 2024",
    status: "Completed",
    type: "intensive program",
    description:
      "Specialized program in digital transformation for small and medium enterprises, covering business strategy and technology implementation.",
  },
  {
    institution: "Universitat de Barcelona",
    degree: "Grado en Ciencias de la Actividad Física y Deporte",
    period: "septiembre 2017 - junio 2021",
    status: "Completed",
    type: "degree",
    description:
      "Bachelor's degree in Physical Activity and Sports Sciences, developing leadership and team management skills.",
  },
];

const certifications = [
  {
    name: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft",
    type: "Cloud Computing",
    icon: "☁️",
  },
  {
    name: "Creación y Mantenimiento de Páginas Web (nivel avanzado)",
    issuer: "Professional Certification",
    type: "Web Development",
    icon: "🌐",
  },
  {
    name: "Diploma de monitor/ora de actividades de ocio infantil y juvenil",
    issuer: "Youth Activities Certification",
    type: "Leadership",
    icon: "👥",
  },
  {
    name: "Permiso de conducir C",
    issuer: "Driving License",
    type: "Professional License",
    icon: "🚛",
  },
  {
    name: "Permiso de conducir C1",
    issuer: "Driving License",
    type: "Professional License",
    icon: "🚐",
  },
];

const languages = [
  { name: "Catalán", level: "Native", proficiency: 100 },
  { name: "Español", level: "Native", proficiency: 100 },
  { name: "Inglés", level: "Professional Working", proficiency: 80 },
];

export default function Studies() {
  return (
    <section
      id="studies"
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
            Education & Qualifications
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My academic journey and professional certifications that have shaped
            my expertise in software development and leadership.
          </p>
        </motion.div>

        {/* Education Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              Academic Education
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400 hidden md:block"></div>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-6 w-4 h-4 rounded-full border-4 border-white shadow-lg hidden md:block ${
                      edu.type === "degree"
                        ? "bg-gradient-to-r from-blue-500 to-purple-500"
                        : edu.type === "master"
                        ? "bg-gradient-to-r from-green-500 to-emerald-500"
                        : "bg-gradient-to-r from-orange-500 to-red-500"
                    }`}
                  ></div>

                  <div className="md:ml-20">
                    <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-8 hover:shadow-2xl transition-all duration-300">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <h3 className="text-xl font-bold text-slate-900">
                              {edu.institution}
                            </h3>
                            <span
                              className={`px-3 py-1 text-sm font-medium rounded-full ${
                                edu.status === "In Progress"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-green-100 text-green-800"
                              }`}
                            >
                              {edu.status}
                            </span>
                          </div>
                          <h4 className="text-lg font-semibold text-blue-600 mb-3">
                            {edu.degree}
                          </h4>
                          <div className="flex items-center gap-2 text-slate-600 mb-4">
                            <Calendar className="w-4 h-4" />
                            <span>{edu.period}</span>
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {edu.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center gap-3 mb-12"
          >
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full flex items-center justify-center">
              <Certificate className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900">
              Certifications & Licenses
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-6 hover:shadow-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center text-2xl">
                    {cert.icon}
                  </div>
                  <div>
                    <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                      {cert.type}
                    </span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-slate-600">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Languages Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xl">🌍</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Languages</h2>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/30 p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {languages.map((lang, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 + index * 0.1 }}
                  className="text-center"
                >
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {lang.name}
                  </h3>
                  <p className="text-slate-600 mb-4">{lang.level}</p>
                  <div className="w-full bg-slate-200 rounded-full h-3 mb-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${lang.proficiency}%` }}
                      transition={{ duration: 1, delay: 1 + index * 0.2 }}
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full"
                    ></motion.div>
                  </div>
                  <span className="text-sm text-slate-500">
                    {lang.proficiency}%
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
