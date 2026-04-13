"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

export default function MiniContact() {
  const t = useTranslations("home.miniContact");
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#f5f9ff] to-[#e0f2fe]" />
        <div className="absolute top-[-18%] right-[-8%] h-64 w-64 rounded-full blur-3xl bg-indigo-200/45" />
        <div className="absolute bottom-[-25%] left-[-10%] h-[22rem] w-[22rem] rounded-full blur-3xl bg-cyan-200/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_35%,rgba(79,70,229,0.1),transparent_55%)]" />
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
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-2xl p-6 shadow-[0_18px_45px_rgba(15,23,42,0.14)] hover:shadow-[0_24px_55px_rgba(15,23,42,0.18)] transition-all duration-300"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <Mail className="w-5 h-5 text-white" />
              </div>
              <a
                href="mailto:dfreixes32@gmail.com"
                className="text-indigo-600 font-medium hover:underline"
              >
                dfreixes32@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <span className="text-slate-700">{t("location")}</span>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={NAVIGATION_LINKS.LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 hover:brightness-110 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={NAVIGATION_LINKS.GITHUB}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900/90 hover:bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-900/30 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
