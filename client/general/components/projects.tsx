"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { Code, ExternalLink, Github, Rocket } from "lucide-react";
import { useState, useEffect } from "react";
import { getProjects, getCategories } from "@/data/projects";
import { useTranslations, useLocale } from "next-intl";

export default function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale();
  const projects = getProjects(locale);
  const categories = getCategories(locale);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  // Reset selected category when locale changes
  useEffect(() => {
    setSelectedCategory(categories[0]);
  }, [locale, categories]);
  // Track expanded technologies per project card by index
  const [expandedTechs, setExpandedTechs] = useState<Record<string, boolean>>(
    {}
  );

  // Separate projects into professional and side projects
  // Use live URL to identify projects since titles are translated
  const professionalProjects = projects.filter(
    (project) =>
      project.live === "https://www.aurigaia.com/" || 
      project.live === "https://envioxenvio.es"
  );
  const sideProjects = projects.filter(
    (project) =>
      project.live !== "https://www.aurigaia.com/" && 
      project.live !== "https://envioxenvio.es"
  );

  const filteredProfessionalProjects =
    selectedCategory === categories[0]
      ? professionalProjects
      : professionalProjects.filter(
          (project) => project.category === selectedCategory
        );

  const filteredSideProjects =
    selectedCategory === categories[0]
      ? sideProjects
      : sideProjects.filter((project) => project.category === selectedCategory);

  return (
    <section
      id="projects"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f3f7ff] to-[#e0f2fe]"></div>
        <div className="absolute top-[-20%] left-[15%] h-72 w-72 rounded-full blur-3xl bg-indigo-100/55"></div>
        <div className="absolute bottom-[-30%] right-[5%] h-[24rem] w-[24rem] rounded-full blur-3xl bg-sky-200/45"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(14,165,233,0.12),transparent_60%)]"></div>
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
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            {t("description")}
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-[0_12px_30px_rgba(79,70,229,0.28)] hover:-translate-y-0.5"
                    : "glow-border bg-white/70 text-slate-600 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(79,70,229,0.15)]"
                }`}
              >
                {category === categories[0] ? t("all") : category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Professional Projects Section */}
        {filteredProfessionalProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-16"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              {t("workProjects")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProfessionalProjects.map((project, index) => (
                <motion.div
                  key={`professional-${index}`}
                  onClick={() => window.open(project.live, "_blank")}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative glass-panel rounded-2xl overflow-hidden hover:shadow-[0_28px_60px_rgba(15,23,42,0.2)] transition-all duration-300 cursor-pointer block"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-center gap-2 mb-3">
                      <div className="flex justify-between items-center gap-2">
                        <Code className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-indigo-500">
                          {project.category}
                        </span>
                      </div>
                      <div
                        className={`px-3 py-1 text-sm font-medium rounded-full ${
                          project.status === "Live"
                            ? "bg-emerald-100 text-emerald-700"
                            : project.status === "In Development"
                            ? "bg-sky-100 text-sky-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {project.status === "Live" ? t("status.live") : project.status === "In Development" ? t("status.inDevelopment") : project.status === "Completed" ? t("status.completed") : project.status}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-500 transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      {(expandedTechs[`professional-${index}`]
                        ? project.technologies
                        : project.technologies.slice(0, 5)
                      ).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/70 text-slate-700 text-sm rounded-full shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}

                      {project.technologies.length > 5 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedTechs((prev) => ({
                              ...prev,
                              [`professional-${index}`]:
                                !prev[`professional-${index}`],
                            }));
                          }}
                          className="cursor-pointer px-3 py-1 text-sm rounded-full glow-border bg-white/60 text-slate-700 hover:-translate-y-0.5 transition-all duration-300"
                        >
                          {expandedTechs[`professional-${index}`]
                            ? t("viewLess")
                            : `${t("viewMore")} (${project.technologies.length - 5})`}
                        </button>
                      )}
                    </div>

                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg glow-border bg-white/85 text-slate-900 hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <Github className="w-4 h-4" />
                          {t("code")}
                        </a>
                      )}
                      <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-[0_12px_30px_rgba(79,70,229,0.28)] group-hover:shadow-[0_18px_40px_rgba(79,70,229,0.32)] transition-all duration-300">
                        <ExternalLink className="w-4 h-4" />
                        {t("live")}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Side Projects Section */}
        {filteredSideProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              {t("sideProjects")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSideProjects.map((project, index) => (
                <motion.div
                  key={`side-${index}`}
                  onClick={() => window.open(project.live, "_blank")}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative glass-panel rounded-2xl overflow-hidden hover:shadow-[0_28px_60px_rgba(15,23,42,0.2)] transition-all duration-300 cursor-pointer block"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  <div className="p-6">
                    <div className="flex justify-between items-center gap-2 mb-3">
                      <div className="flex justify-between items-center gap-2">
                        <Code className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-indigo-500">
                          {project.category}
                        </span>
                      </div>
                      <div
                        className={`px-3 py-1 text-sm font-medium rounded-full ${
                          project.status === "Live"
                            ? "bg-emerald-100 text-emerald-700"
                            : project.status === "In Development"
                            ? "bg-sky-100 text-sky-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {project.status === "Live" ? t("status.live") : project.status === "In Development" ? t("status.inDevelopment") : project.status === "Completed" ? t("status.completed") : project.status}
                      </div>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-500 transition-colors duration-300">
                      {project.title}
                    </h3>

                    <p className="text-slate-600 mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mb-6">
                      {(expandedTechs[`side-${index}`]
                        ? project.technologies
                        : project.technologies.slice(0, 5)
                      ).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-white/70 text-slate-700 text-sm rounded-full shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}

                      {project.technologies.length > 5 && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setExpandedTechs((prev) => ({
                              ...prev,
                              [`side-${index}`]: !prev[`side-${index}`],
                            }));
                          }}
                          className="cursor-pointer px-3 py-1 text-sm rounded-full glow-border bg-white/60 text-slate-700 hover:-translate-y-0.5 transition-all duration-300"
                        >
                          {expandedTechs[`side-${index}`]
                            ? t("viewLess")
                            : `${t("viewMore")} (${project.technologies.length - 5})`}
                        </button>
                      )}
                    </div>

                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg glow-border bg-white/85 text-slate-900 hover:-translate-y-0.5 transition-all duration-300"
                        >
                          <Github className="w-4 h-4" />
                          {t("code")}
                        </a>
                      )}
                      <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-[0_12px_30px_rgba(79,70,229,0.28)] group-hover:shadow-[0_18px_40px_rgba(79,70,229,0.32)] transition-all duration-300">
                        <ExternalLink className="w-4 h-4" />
                        {t("live")}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_55px_rgba(79,70,229,0.18)]">
            <Rocket className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              {t("cta.title")}
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              {t("cta.description")}
            </p>
            <a
              href={NAVIGATION_LINKS.CONTACT}
              className="inline-flex items-center px-8 py-4 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_18px_40px_rgba(79,70,229,0.32)] hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(14,165,233,0.35)] transition-all duration-300"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              {t("cta.button")}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
