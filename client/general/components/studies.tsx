"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Briefcase as Certificate,
  GraduationCap,
  Languages,
} from "lucide-react";

const education = [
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

const certifications = [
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

const languages = [
  { name: "Catalan", level: "Native" },
  { name: "Spanish", level: "Native" },
  { name: "English", level: "B2 certificate" },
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
              <span className="text-white text-xl">
                <Languages />
              </span>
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
                  <p className="text-slate-600">{lang.level}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
