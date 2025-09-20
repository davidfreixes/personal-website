"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function MiniProjects() {
  const projects = [
    {
      title: "Menorca Yacht Brokers Website",
      description: "Website oficial con diseño moderno y listado de yates.",
      technologies: ["Next.js", "TypeScript", "Tailwind"],
      status: "Live",
      live: "https://menorcabrokers.com",
    },
    {
      title: "ENVIO x ENVIO Platform",
      description:
        "Plataforma digital de freight forwarding con GraphQL y UI moderna.",
      technologies: ["React", "Next.js", "GraphQL"],
      status: "In Development",
      live: "https://envioxenvio.es",
    },
    {
      title: "Stabiaoil Company Website",
      description:
        "Corporate website for Stabiaoil company featuring modern design.",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      status: "In Development",
      live: "https://stabiaoil.vercel.app/",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "Modern portfolio website showcasing my development skills and projects with responsive design.",
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
      ],
      status: "Live",
      live: "https://dfreixes.vercel.app/",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Proyectos
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Proyectos personales y laborales
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-2xl shadow-md border border-slate-100 p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-slate-900">
                  {p.title}
                </h3>
                <span
                  className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                    p.status === "Live"
                      ? "bg-green-100 text-green-800"
                      : "bg-blue-100 text-blue-800"
                  }`}
                >
                  {p.status}
                </span>
              </div>
              <p className="text-slate-600 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.technologies.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex">
                <a
                  href={p.live}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={NAVIGATION_LINKS.PROJECTS}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            Ver más proyectos
          </a>
        </div>
      </div>
    </section>
  );
}
