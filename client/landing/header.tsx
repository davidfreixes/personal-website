"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { ExternalLink, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "./language-switcher";

export default function Header({ isScrolled }: { isScrolled: boolean }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const t = useTranslations("layout.header");
  const locale = useLocale();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const menuItems = [
    { href: NAVIGATION_LINKS.HOME, label: t("home") },
    { href: NAVIGATION_LINKS.EXPERIENCE, label: t("experience") },
    { href: NAVIGATION_LINKS.PROJECTS, label: t("projects") },
    { href: NAVIGATION_LINKS.STUDIES, label: t("studies") },
  ];

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          !isScrolled
            ? "bg-transparent"
            : "glass-panel bg-white/70 backdrop-blur-xl shadow-[0_20px_45px_rgba(15,23,42,0.12)] border-b border-white/40"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo + Nombre */}
            <Link
              className="flex items-center space-x-3"
              href={NAVIGATION_LINKS.HOME}
              locale={locale}
            >
              <div className="transition-colors duration-300">
                <h1
                  className={`font-bold leading-tight text-xl ${
                    isMobileMenuOpen ? "text-white" : "text-slate-900"
                  }`}
                >
                  David Freixes
                </h1>
                <p
                  className={`text-sm font-medium ${
                    isMobileMenuOpen ? "text-blue-200" : "text-slate-500"
                  }`}
                >
                  {t("softwareDeveloper")}
                </p>
              </div>
            </Link>

            {/* Menú Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  locale={locale}
                  className={`relative flex items-center font-medium transition-all duration-300 group ${
                    !isScrolled ? "text-slate-800" : "text-slate-700"
                  }`}
                >
                  <span className="transition-all duration-300 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-cyan-400">
                    {item.label}
                  </span>
                  <span
                    className={`absolute left-0 bottom-[-6px] h-[2px] w-0 rounded-full bg-gradient-to-r from-indigo-500 via-sky-400 to-cyan-300 transition-all duration-300 group-hover:w-full`}
                  ></span>
                </Link>
              ))}
            </div>

            {/* Desktop Contact Button and Language Switcher */}
            <div className="hidden md:flex items-center gap-4">
              <LanguageSwitcher isScrolled={isScrolled} />
              <Link
                href={NAVIGATION_LINKS.CONTACT}
                locale={locale}
                className="flex-1 inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_15px_35px_rgba(79,70,229,0.35)] hover:-translate-y-0.5 hover:shadow-[0_22px_50px_rgba(14,165,233,0.32)] transition-all duration-300 text-sm sm:text-base"
              >
                <Mail className="w-4 h-4 mr-2" />
                {t("contactMe")}
              </Link>
            </div>

            {/* Botón Menú Móvil */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className={`p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-200 ${
                  !isScrolled
                    ? "text-slate-800 hover:text-indigo-500"
                    : "text-slate-700 hover:text-indigo-500"
                }`}
                aria-label={isMobileMenuOpen ? t("closeMenu") : t("openMenu")}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-indigo-900/85 to-sky-900/80 backdrop-blur-2xl"
            onClick={closeMobileMenu}
          ></div>

          {/* Menu Content */}
          <div className="relative z-50 flex flex-col h-full">
            {/* Spacer for header */}
            <div className="h-16"></div>

            {/* Menu Items */}
            <div className="flex-1 flex flex-col justify-center px-6">
              <div className="space-y-8 text-center">
                {menuItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    locale={locale}
                    className="flex items-center justify-center space-x-3 text-2xl font-semibold text-white/90 hover:text-white transition-all duration-300 transform hover:scale-105"
                    onClick={closeMobileMenu}
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}

                {/* Mobile Language Switcher and Contact Button */}
                <div className="pt-8 space-y-4">
                  <div className="flex justify-center px-4">
                    <LanguageSwitcher isMobile={true} />
                  </div>
                  <Link
                    href={NAVIGATION_LINKS.CONTACT}
                    locale={locale}
                    className="inline-flex items-center px-8 py-4 rounded-full text-lg font-semibold text-slate-900 bg-white hover:bg-white/90 shadow-[0_15px_45px_rgba(79,70,229,0.35)] transform hover:scale-105 transition-all duration-300"
                    onClick={closeMobileMenu}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    {t("getInTouch")}
                  </Link>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="px-6 pb-8">
              <div className="border-t border-white/20 pt-6">
                <div className="text-center space-y-3">
                  <p className="text-white/80 text-sm">{t("readyToCollaborate")}</p>
                  <div className="flex justify-center space-x-4">
                    <a
                      href={NAVIGATION_LINKS.LINKEDIN}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-indigo-500 transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={NAVIGATION_LINKS.GITHUB}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-slate-200 hover:text-slate-900 transition-all duration-300"
                      aria-label="GitHub"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href={NAVIGATION_LINKS.GITHUB}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-green-600 transition-all duration-300"
                      aria-label="Portfolio"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
