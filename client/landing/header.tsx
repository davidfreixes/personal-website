import { NAVIGATION_LINKS } from "@/utils/navigation";
import { ExternalLink, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header({ isScrolled }: { isScrolled: boolean }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    { href: NAVIGATION_LINKS.HOME, label: "Home" },
    { href: NAVIGATION_LINKS.EXPERIENCE, label: "Experience" },
    { href: NAVIGATION_LINKS.PROJECTS, label: "Projects" },
    { href: NAVIGATION_LINKS.STUDIES, label: "Studies" },
  ];

  return (
    <>
      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          !isScrolled
            ? "bg-transparent"
            : "bg-white/40 backdrop-blur-xs shadow-lg"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo + Nombre */}
            <Link
              className="flex items-center space-x-3"
              href={NAVIGATION_LINKS.HOME}
            >
              <div className="relative group">
                <div className="w-12 h-12 bg-blue-600 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 border border-white/20">
                  <span className="text-white font-medium text-xl tracking-tight drop-shadow-sm">
                    DF
                  </span>
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="absolute inset-0 rounded-full border-2 border-blue-400/0 group-hover:border-blue-400/50 transition-all duration-300 animate-pulse"></div>
              </div>
              <div>
                <h1
                  className={`font-bold leading-tight ${
                    isMobileMenuOpen ? "text-white" : "text-slate-900"
                  }`}
                >
                  David Freixes
                </h1>
                <p className={`text-sm font-medium text-slate-500`}>
                  Software Developer
                </p>
              </div>
            </Link>

            {/* Menú Desktop */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center space-x-2 font-medium transition-all duration-300 group ${
                    !isScrolled
                      ? "text-slate-900 hover:text-blue-800"
                      : "text-slate-700 hover:text-blue-600"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-0 bottom-[-4px] w-0 h-[2px] bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full ${
                      !isScrolled
                        ? "from-blue-200 to-purple-200"
                        : "from-blue-600 to-purple-600"
                    }`}
                  ></span>
                </a>
              ))}
            </div>

            {/* Desktop Contact Button */}
            <div className="hidden md:block">
              <a
                href={NAVIGATION_LINKS.CONTACT}
                className="inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
              >
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </a>
            </div>

            {/* Botón Menú Móvil */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className={`p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition-colors duration-200 ${
                  !isScrolled
                    ? "text-slate-900 hover:text-blue-200"
                    : "text-slate-700 hover:text-blue-600"
                }`}
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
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
            className="absolute inset-0 bg-slate-900/95 backdrop-blur-md"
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
                  <a
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-center space-x-3 text-2xl font-semibold text-white hover:text-blue-300 transition-all duration-300 transform hover:scale-105"
                    onClick={closeMobileMenu}
                  >
                    <span>{item.label}</span>
                  </a>
                ))}

                {/* Mobile Contact Button */}
                <div className="pt-8">
                  <a
                    href={NAVIGATION_LINKS.CONTACT}
                    className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                    onClick={closeMobileMenu}
                  >
                    <Mail className="w-5 h-5 mr-2" />
                    Get In Touch
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="px-6 pb-8">
              <div className="border-t border-white/20 pt-6">
                <div className="text-center space-y-3">
                  <p className="text-white/80 text-sm">Ready to collaborate?</p>
                  <div className="flex justify-center space-x-4">
                    <a
                      href={NAVIGATION_LINKS.LINKEDIN}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={NAVIGATION_LINKS.GITHUB}
                      className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-slate-700 transition-all duration-300"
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
