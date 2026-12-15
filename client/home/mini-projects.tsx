"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { getProjects } from "@/data/projects";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function MiniProjects() {
  const t = useTranslations("home.miniProjects");
  const tProjects = useTranslations("projects");
  const locale = useLocale();
  const projects = getProjects(locale);
  // Get first 4 projects
  const miniProjects = projects.slice(0, 4);

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f5f9ff] to-[#e0f2fe]" />
        <div className="absolute top-[-18%] left-[12%] h-64 w-64 rounded-full blur-3xl bg-indigo-200/45" />
        <div className="absolute bottom-[-20%] right-[-8%] h-[22rem] w-[22rem] rounded-full blur-3xl bg-cyan-200/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(14,165,233,0.12),transparent_60%)]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {t("description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {miniProjects.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.18)] transition-all duration-300"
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
                  {p.status === "Live" ? tProjects("status.live") : p.status === "In Development" ? tProjects("status.inDevelopment") : p.status === "Completed" ? tProjects("status.completed") : p.status}
                </span>
              </div>
              <p className="text-slate-600 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.technologies.map((t, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-white/70 text-slate-700 text-sm rounded-full shadow-sm"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex">
                <a
                  href={p.live}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white shadow-[0_12px_32px_rgba(79,70,229,0.28)] hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(14,165,233,0.32)] transition-all duration-300"
                >
                  <ExternalLink className="w-4 h-4" />
                  {tProjects("live")}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="relative mt-8 text-center">
          <Link
            href={NAVIGATION_LINKS.PROJECTS}
            locale={locale}
            className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_16px_40px_rgba(79,70,229,0.32)] hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(14,165,233,0.35)] transition-all duration-300"
          >
            {t("seeMore")}
          </Link>
        </div>
      </div>
    </section>
  );
}
