"use client";

import Hero from "@/client/home/hero";
import Header from "@/client/landing/header";
import { useEffect, useState } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const skills = [
    { name: "React", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Next.js", logo: "/placeholder.svg?height=40&width=40" },
    { name: "TypeScript", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Node.js", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Python", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Docker", logo: "/placeholder.svg?height=40&width=40" },
    { name: "AWS", logo: "/placeholder.svg?height=40&width=40" },
    { name: "MongoDB", logo: "/placeholder.svg?height=40&width=40" },
    { name: "PostgreSQL", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Git", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Figma", logo: "/placeholder.svg?height=40&width=40" },
    { name: "Tailwind", logo: "/placeholder.svg?height=40&width=40" },
  ];

  return (
    <>
      <Header isScrolled={isScrolled} />
      <Hero />

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">DF</span>
              </div>
              <div>
                <h3 className="font-bold text-slate-900">David Freixes Sans</h3>
                <p className="text-sm text-slate-500">Software Developer</p>
              </div>
            </div>
            <p className="text-slate-600 mb-6">
              © 2024 David Freixes Sans. Creado con pasión y precisión.
            </p>
            <div className="flex justify-center space-x-8 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-700 transition-colors">
                Política de Privacidad
              </a>
              <a href="#" className="hover:text-slate-700 transition-colors">
                Términos de Servicio
              </a>
              <a href="#" className="hover:text-slate-700 transition-colors">
                Mapa del Sitio
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
