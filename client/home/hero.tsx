import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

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

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden flex items-center md:pt-10"
      >
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-100/20 to-purple-100/20"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]"></div>
        </div>

        <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 xl:gap-16 items-center">
            {/* Left Column - Profile Image and Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left mt-20 lg:mt-0"
            >
              {/* Profile Image */}
              <div className="relative mb-4 sm:mb-6 xl:mb-8">
                <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-52 md:h-52 xl:w-54 xl:h-54 relative">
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
                      src="/img/david-freixes.jpg"
                      alt="David Freixes"
                      width={280}
                      height={280}
                      priority
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </div>
              </div>

              {/* Name and Title */}
              <div className="mb-3 sm:mb-4 xl:mb-6">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-2xl sm:text-3xl md:text-4xl xl:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight"
                >
                  David Freixes Sans
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="inline-flex items-center px-4 sm:px-6 xl:px-8 py-2.5 sm:py-3 xl:py-4 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-lg sm:text-xl xl:text-2xl font-semibold mb-4 shadow-lg"
                >
                  <span className="relative pr-3">
                    Software Developer
                    <span className="absolute top-2 -right-3 w-2 h-2 xl:w-3 xl:h-3 bg-green-400 rounded-full animate-ping"></span>
                    <span className="absolute top-2 -right-3 w-2 h-2 xl:w-3 xl:h-3 bg-green-500 rounded-full"></span>
                  </span>
                </motion.div>
              </div>

              {/* Location */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex items-center justify-center lg:justify-start text-slate-600 mb-4 sm:mb-6 xl:mb-8"
              >
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 mr-2 text-slate-500" />
                <span className="text-sm sm:text-base xl:text-lg font-medium">
                  Barcelona, Spain
                </span>
              </motion.div>

              <div className="w-full">
                {/* Social Links */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="flex justify-center lg:justify-start space-x-2 sm:space-x-3 xl:space-x-4 mb-4 sm:mb-6 xl:mb-0"
                >
                  <a
                    href={NAVIGATION_LINKS.LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:text-white hover:bg-blue-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href={NAVIGATION_LINKS.GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-white hover:bg-slate-800 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <Github className="w-4 h-4 sm:w-5 sm:h-5 xl:w-6 xl:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="mailto:dfreixes32@gmail.com"
                    className="group w-10 h-10 sm:w-12 sm:h-12 xl:w-14 xl:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-green-600 hover:text-white hover:bg-green-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4 sm:w-4 sm:h-4 xl:w-5 xl:h-5 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Column - Bio and Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col justify-center mb-10 sm:mb-10 pt-8 lg:pt-12"
            >
              {/* Bio Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-2xl border border-white/30 p-4 sm:p-6 xl:p-8 mb-4 sm:mb-6 xl:mb-8 hover:shadow-3xl transition-all duration-300">
                <h2 className="text-lg sm:text-xl xl:text-2xl font-bold text-slate-900 mb-4 sm:mb-6 xl:mb-6">
                  About Me
                </h2>
                <p className="text-sm sm:text-base xl:text-lg leading-relaxed text-slate-700 mb-4 sm:mb-6 xl:mb-6">
                  I am a full-stack developer focused on TypeScript, React, and
                  Next.js, building modern web applications with GraphQL and
                  design systems (Shadcn, Mantine, MUI, and Tailwind). I combine product
                  mindset with hands-on engineering: I’m part of the ENVIO x
                  ENVIO team and co-founder/technical lead at Menorca Yacht
                  Brokers, where I drive the evolution of their website.
                </p>
                <p className="text-sm sm:text-base xl:text-lg leading-relaxed text-slate-700 hidden xl:block">
                  I come from a solid engineering foundation (UOC) and trained
                  as a Java Full-Stack developer. My previous career and a
                  Master’s in Teaching strengthen my communication, leadership,
                  and continuous learning skills. My goal: build scalable,
                  usable solutions with real-world impact.
                </p>
              </div>

              <div className="space-y-4">
                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 xl:gap-4">
                  <a
                    href={NAVIGATION_LINKS.CONTACT}
                    className="flex-1 inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2.5 sm:py-3 xl:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 text-sm sm:text-base xl:text-lg"
                  >
                    <Mail className="w-4 h-4 sm:w-4 sm:h-4 xl:w-5 xl:h-5 mr-2" />
                    Contact
                  </a>
                  <a
                    href="/cv/david-freixes-cv.pdf"
                    download
                    className="flex-1 inline-flex items-center justify-center px-4 sm:px-6 xl:px-8 py-2.5 sm:py-3 xl:py-4 bg-white/90 backdrop-blur-sm border border-slate-300 text-slate-700 hover:bg-white hover:shadow-xl font-semibold rounded-full shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-sm sm:text-base xl:text-lg"
                  >
                    <Download className="w-4 h-4 sm:w-4 sm:h-4 xl:w-5 xl:h-5 mr-2" />
                    Download CV
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </section>

      {/* About Section */}
      {/* <section
        id="about"
        className="py-20 bg-gradient-to-br from-slate-50 to-blue-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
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
      </section> */}
    </>
  );
}
