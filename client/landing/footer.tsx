import { NAVIGATION_LINKS } from "@/utils/navigation";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 border-t border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Brand */}
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="relative group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-600 to-indigo-700 rounded-full flex items-center justify-center shadow-xl border border-white/20">
                <span className="text-white font-semibold text-lg tracking-tight">DF</span>
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-blue-400/0 group-hover:border-blue-400/40 transition-all duration-300"></div>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">David Freixes Sans</h3>
              <p className="text-sm text-slate-500">Software Developer</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mb-6">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
              <li>
                <a href={NAVIGATION_LINKS.HOME} className="text-slate-600 hover:text-blue-700 transition-colors">Inicio</a>
              </li>
              <li>
                <a href={NAVIGATION_LINKS.EXPERIENCE} className="text-slate-600 hover:text-blue-700 transition-colors">Experiencia</a>
              </li>
              <li>
                <a href={NAVIGATION_LINKS.PROJECTS} className="text-slate-600 hover:text-blue-700 transition-colors">Proyectos</a>
              </li>
              <li>
                <a href={NAVIGATION_LINKS.STUDIES} className="text-slate-600 hover:text-blue-700 transition-colors">Estudios</a>
              </li>
              <li>
                <a href={NAVIGATION_LINKS.CONTACT} className="text-slate-600 hover:text-blue-700 transition-colors">Contacto</a>
              </li>
            </ul>
          </nav>

          {/* Socials */}
          <div className="flex justify-center space-x-4 mb-6">
            <a
              href={NAVIGATION_LINKS.LINKEDIN}
              className="w-10 h-10 bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white rounded-full flex items-center justify-center shadow-sm transition-colors"
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={NAVIGATION_LINKS.GITHUB}
              className="w-10 h-10 bg-slate-100 hover:bg-slate-800 text-slate-700 hover:text-white rounded-full flex items-center justify-center shadow-sm transition-colors"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href={NAVIGATION_LINKS.CONTACT}
              className="w-10 h-10 bg-slate-100 hover:bg-purple-700 text-slate-700 hover:text-white rounded-full flex items-center justify-center shadow-sm transition-colors"
              aria-label="Contacto"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Legal */}
          <p className="text-slate-600">
            &copy; {new Date().getFullYear()} David Freixes
          </p>
        </div>
      </div>
    </footer>
  );
}
