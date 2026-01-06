"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { BookOpen, Calendar } from "lucide-react";
import { getEducation } from "@/data/studies";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function MiniStudies() {
  const t = useTranslations("home.miniStudies");
  const tStudies = useTranslations("studies");
  const locale = useLocale();
  const education = getEducation(locale);
  // Get first 4 education entries
  const miniEducation = education.slice(0, 4);

  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]" />
        <div className="absolute top-[-20%] left-[-8%] h-64 w-64 rounded-full blur-3xl bg-indigo-200/45" />
        <div className="absolute bottom-[-22%] right-[10%] h-[20rem] w-[20rem] rounded-full blur-3xl bg-cyan-200/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(79,70,229,0.1),transparent_55%)]" />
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
          {miniEducation.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.18)] transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  {edu.institution}
                </h3>
              </div>
              <p className="text-blue-700 font-medium mb-2">{edu.degree}</p>
              <div className="flex items-center gap-2 text-slate-600 text-sm mb-2">
                <Calendar className="w-4 h-4" />
                <span>{edu.period}</span>
              </div>
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${
                  edu.status === "In Progress"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {edu.status === "In Progress" ? tStudies("status.inProgress") : tStudies("status.completed")}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="relative mt-8 text-center">
          <Link
            href={NAVIGATION_LINKS.STUDIES}
            locale={locale}
            className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_16px_40px_rgba(79,70,229,0.32)] hover:-translate-y-0.5 hover:shadow-[0_22px_55px_rgba(14,165,233,0.35)] transition-all duration-300"
          >
            {t("viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
