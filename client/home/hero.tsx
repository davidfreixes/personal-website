import { motion } from "framer-motion";
import {
  Briefcase,
  Code,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import Header from "../landing/header";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);

      // Update active section based on scroll position
      const sections = [
        "home",
        "about",
        "experience",
        "projects",
        "studies",
        "contact",
      ];
      const currentSection = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const skills = [
    { name: "Java", logo: "/java-logo.png" },
    { name: "Spring Boot", logo: "/spring-boot-logo.png" },
    { name: "React", logo: "/react-logo.png" },
    { name: "Next.js", logo: "/nextjs-logo.png" },
    { name: "TypeScript", logo: "/typescript-logo.png" },
    { name: "PostgreSQL", logo: "/postgresql-logo.png" },
    { name: "MySQL", logo: "/mysql-logo.png" },
    { name: "GraphQL", logo: "/graphql-logo.png" },
    { name: "Tailwind CSS", logo: "/tailwind-css-logo.png" },
    { name: "Git", logo: "/git-logo.png" },
    { name: "C++", logo: "/cpp-logo.png" },
    { name: "C#", logo: "/csharp-logo.png" },
  ];

  return (
    <>
      <Header isScrolled={isScrolled} />

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden flex items-center"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-purple-100/20"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        </div>

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Column - Profile Image and Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              {/* Profile Image */}
              <div className="relative mb-6 lg:mb-8">
                <div className="w-48 h-48 lg:w-54 lg:h-54 relative">
                  {/* Animated background */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 20,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full"
                  >
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>
                  </motion.div>

                  {/* Profile image */}
                  <div className="relative w-full h-full rounded-full shadow-2xl p-1 bg-white">
                    <Image
                      src="/img/david-freixes.webp"
                      alt="David Freixes"
                      width={280}
                      height={280}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Name and Title */}
              <div className="mb-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight"
                >
                  David Freixes Sans
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="inline-flex items-center px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-lg lg:text-xl font-semibold mb-4 shadow-lg"
                >
                  <span className="relative pr-3">
                    Software Developer
                    <span className="absolute top-2 -right-3 w-2 h-2 lg:w-3 lg:h-3 bg-green-400 rounded-full animate-ping"></span>
                    <span className="absolute top-2 -right-3 w-2 h-2 lg:w-3 lg:h-3 bg-green-500 rounded-full"></span>
                  </span>
                </motion.div>
              </div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex items-center justify-center lg:justify-start text-slate-600 mb-6"
              >
                <MapPin className="w-4 h-4 lg:w-5 lg:h-5 mr-2 text-slate-500" />
                <span className="text-base lg:text-lg font-medium">
                  Barcelona, España
                </span>
              </motion.div>

              <div className="w-full">
                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex justify-center lg:justify-start space-x-3 lg:space-x-4 mb-6 lg:mb-0"
                >
                  <a
                    href="https://www.linkedin.com/in/david-freixes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:text-white hover:bg-blue-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="https://github.com/davidfreixes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-white hover:bg-slate-800 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="mailto:dfreixes32@gmail.com"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-green-600 hover:text-white hover:bg-green-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Bio and Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col justify-center"
            >
              {/* Bio Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-2xl border border-white/30 p-6 lg:p-8 mb-6 lg:mb-8 hover:shadow-3xl transition-all duration-300">
                <h2 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 lg:mb-6">
                  Sobre Mí
                </h2>
                <p className="text-base lg:text-lg leading-relaxed text-slate-700 mb-4 lg:mb-6">
                  Soy un programador full-stack formado en Ingeniería
                  Informática. Mi pasión por la informática comenzó en la
                  universidad, donde descubrí mi interés por el desarrollo de
                  software. Desde entonces, he perfeccionado mis habilidades en
                  lenguajes y herramientas como Java, C++, C# y React.
                </p>
                <p className="text-base lg:text-lg leading-relaxed text-slate-700 hidden lg:block">
                  Me especializo en el desarrollo de software, combinando un
                  enfoque integral en back-end y front-end, para crear
                  soluciones completas, funcionales y escalables.
                </p>
              </div>

              <div className="space-y-4">
                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
                  <a
                    href="#contact"
                    className="flex-1 inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 text-base lg:text-lg"
                  >
                    <Mail className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    Contactar
                  </a>
                  <a
                    href="/cv-david-freixes.pdf"
                    download
                    className="flex-1 inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-white/90 backdrop-blur-sm border border-slate-300 text-slate-700 hover:bg-white hover:shadow-xl font-semibold rounded-full shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-base lg:text-lg"
                  >
                    <Download className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    Descargar CV
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </section>

      {/* Skills Section with Animated Logos */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Tecnologías & Herramientas
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Trabajo con tecnologías modernas para construir soluciones
              escalables y eficientes
            </p>
          </motion.div>

          <div className="relative">
            <div className="flex overflow-hidden">
              <motion.div
                animate={{ x: "-50%" }}
                transition={{
                  duration: 30,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
                className="flex space-x-8"
              >
                {/* First set of skills */}
                {skills.map((skill, index) => (
                  <div
                    key={`first-${index}`}
                    className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100"
                  >
                    <Image
                      src={skill.logo || "/placeholder.svg"}
                      alt={`${skill.name} logo`}
                      width={40}
                      height={40}
                      className="mb-2"
                    />
                    <span className="text-xs font-medium text-slate-700 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
                {/* Duplicate set for seamless loop */}
                {skills.map((skill, index) => (
                  <div
                    key={`second-${index}`}
                    className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-100"
                  >
                    <Image
                      src={skill.logo || "/placeholder.svg"}
                      alt={`${skill.name} logo`}
                      width={40}
                      height={40}
                      className="mb-2"
                    />
                    <span className="text-xs font-medium text-slate-700 text-center">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 bg-gradient-to-br from-slate-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8">
                Apasionado por la Innovación
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Code className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Desarrollo Full-Stack
                    </h3>
                    <p className="text-slate-600">
                      Experto en tecnologías web modernas, desde frontends con
                      React hasta backends con Java Spring Boot y bases de
                      datos.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Briefcase className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Liderazgo & Coordinación
                    </h3>
                    <p className="text-slate-600">
                      Experiencia liderando equipos técnicos y coordinando
                      proyectos, desarrollando habilidades de gestión aplicables
                      al desarrollo de software.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <GraduationCap className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Aprendizaje Continuo
                    </h3>
                    <p className="text-slate-600">
                      Siempre explorando nuevas tecnologías y metodologías para
                      resolver problemas complejos de manera eficiente.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/30">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Estadísticas Rápidas
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      2+
                    </div>
                    <div className="text-slate-600">Años Experiencia</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      10+
                    </div>
                    <div className="text-slate-600">Proyectos Completados</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      8+
                    </div>
                    <div className="text-slate-600">Tecnologías</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      3
                    </div>
                    <div className="text-slate-600">Idiomas</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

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
