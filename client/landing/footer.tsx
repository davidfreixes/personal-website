"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { Github, Linkedin, Mail } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";

export default function Footer() {
  const t = useTranslations("layout.footer");
  const locale = useLocale();
  return (
    <footer className="relative overflow-hidden py-12 border-t border-white/30 bg-slate-900">
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Brand */}
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="relative group">
            
              <div className="absolute inset-0 rounded-full border-2 border-indigo-400/0 group-hover:border-indigo-400/40 transition-all duration-300" />
            </div>
            <div>
              <h3 className="font-bold text-white">David Freixes Sans</h3>
              <p className="text-sm text-slate-400">{t("softwareDeveloper")}</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mb-6">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-400">
              <li>
                <Link
                  href={NAVIGATION_LINKS.HOME}
                  locale={locale}
                  className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-400 transition-all duration-200"
                >
                  {t("home")}
                </Link>
              </li>
              <li>
                <Link
                  href={NAVIGATION_LINKS.EXPERIENCE}
                  locale={locale}
                  className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-400 transition-all duration-200"
                >
                  {t("experience")}
                </Link>
              </li>
              <li>
                <Link
                  href={NAVIGATION_LINKS.PROJECTS}
                  locale={locale}
                  className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-400 transition-all duration-200"
                >
                  {t("projects")}
                </Link>
              </li>
              <li>
                <Link
                  href={NAVIGATION_LINKS.STUDIES}
                  locale={locale}
                  className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-400 transition-all duration-200"
                >
                  {t("studies")}
                </Link>
              </li>
              <li>
                <Link
                  href={NAVIGATION_LINKS.CONTACT}
                  locale={locale}
                  className="hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-400 transition-all duration-200"
                >
                  {t("contact")}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex justify-center space-x-4 mb-6">
            <a
              href={NAVIGATION_LINKS.LINKEDIN}
              className="w-10 h-10 glow-border bg-white/85 hover:-translate-y-0.5 text-slate-700 hover:text-indigo-600 rounded-full flex items-center justify-center shadow-[0_12px_32px_rgba(79,70,229,0.24)] transition-all duration-300"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={NAVIGATION_LINKS.GITHUB}
              className="w-10 h-10 glow-border bg-white/85 hover:-translate-y-0.5 text-slate-700 hover:text-slate-900 rounded-full flex items-center justify-center shadow-[0_12px_32px_rgba(15,23,42,0.18)] transition-all duration-300"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <Link
              href={NAVIGATION_LINKS.CONTACT}
              locale={locale}
              className="w-10 h-10 glow-border bg-white/85 hover:-translate-y-0.5 text-slate-700 hover:text-indigo-600 rounded-full flex items-center justify-center shadow-[0_12px_32px_rgba(79,70,229,0.24)] transition-all duration-300"
              aria-label="Contact"
            >
              <Mail className="w-5 h-5" />
            </Link>
          </div>

          {/* Legal */}
          <p className="text-slate-400">
            {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
