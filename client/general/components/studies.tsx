"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Briefcase as Certificate,
  GraduationCap,
  Languages,
} from "lucide-react";
import { getEducation, getCertifications, getLanguages } from "@/data/studies";
import { useTranslations, useLocale } from "next-intl";

export default function Studies() {
  const t = useTranslations("studies");
  const locale = useLocale();
  const education = getEducation(locale);
  const certifications = getCertifications(locale);
  const languages = getLanguages(locale);
  return (
    <section
      id="studies"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]"></div>
        <div className="absolute top-[-25%] right-[-10%] h-80 w-80 rounded-full blur-3xl bg-indigo-200/50"></div>
        <div className="absolute bottom-[-30%] left-[10%] h-[24rem] w-[24rem] rounded-full blur-3xl bg-sky-200/45"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(79,70,229,0.12),transparent_60%)]"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            {t("title")}
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            {t("description")}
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
              {t("academicEducation")}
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
                    <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_50px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.18)] transition-all duration-300">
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
                              {edu.status === "In Progress" ? t("status.inProgress") : t("status.completed")}
                            </span>
                          </div>
                          <h4 className="text-lg font-semibold text-blue-600 mb-3">
                            {edu.degree}
                          </h4>
                          <div className="flex items-center gap-2 text-slate-600 mb-4">
                            <Calendar className="w-4 h-4" />
                            <span>{edu.period}</span>
                          </div>
                          {typeof edu.description === "string" ? (
                            <p className="text-slate-700 leading-relaxed">
                              {edu.description}
                            </p>
                          ) : (
                            <ul className="space-y-2">
                              {edu.description.map((point, pointIndex) => (
                                <li
                                  key={pointIndex}
                                  className="flex items-start gap-2 text-slate-700 leading-relaxed"
                                >
                                  <span className="text-blue-600 mt-1">•</span>
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>
                          )}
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
              {t("certifications")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="glass-panel rounded-2xl p-6 hover:shadow-[0_26px_55px_rgba(15,23,42,0.18)] transition-all duration-300"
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
            <h2 className="text-3xl font-bold text-slate-900">{t("languages")}</h2>
          </div>

          <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_55px_rgba(79,70,229,0.18)]">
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
