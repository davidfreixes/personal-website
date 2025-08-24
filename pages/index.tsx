"use client";

import Hero from "@/client/home/hero";
import Header from "@/client/landing/header";
import {
  Briefcase,
  Code,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import Image from "next/image";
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
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Profile Image */}
              <div className="relative mb-6 lg:mb-8">
                <div className="w-48 h-48 lg:w-54 lg:h-54 relative">
                  {/* Fondo animado */}
                  <div className="absolute inset-0 rounded-full animate-pulse">
                    <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-500"></div>
                  </div>

                  {/* Imagen sin animación */}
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
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 tracking-tight leading-tight">
                  David Freixes Sans
                </h1>
                <div className="inline-flex items-center px-4 py-2 lg:px-6 lg:py-3 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-lg lg:text-xl font-semibold mb-4 shadow-lg">
                  <span className="relative pr-3">
                    Software Developer
                    <span className="absolute top-2 -right-3 w-2 h-2 lg:w-3 lg:h-3 bg-green-400 rounded-full animate-ping"></span>
                    <span className="absolute top-2 -right-3 w-2 h-2 lg:w-3 lg:h-3 bg-green-500 rounded-full"></span>
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center justify-center lg:justify-start text-slate-600 mb-6">
                <MapPin className="w-4 h-4 lg:w-5 lg:h-5 mr-2 text-slate-500" />
                <span className="text-base lg:text-lg font-medium">
                  Barcelona, Spain
                </span>
              </div>

              <div className="w-full">
                {/* Mobile Contact Info - Only visible on mobile */}
                <div className="lg:hidden bg-white/90 backdrop-blur-sm rounded-2xl p-4 mb-6 shadow-lg border border-white/30">
                  <div className="flex items-center justify-between text-sm text-slate-600 mb-3">
                    <div className="flex items-center">
                      <Mail className="w-4 h-4 mr-2 text-blue-600" />
                      <span>david@example.com</span>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Copy
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-sm text-slate-600">
                    <div className="flex items-center">
                      <span className="w-4 h-4 mr-2 text-green-600">📱</span>
                      <span>+34 123 456 789</span>
                    </div>
                    <button className="text-green-600 hover:text-green-700 font-medium">
                      Call
                    </button>
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center lg:justify-start space-x-3 lg:space-x-4 mb-6 lg:mb-0">
                  <a
                    href="#"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:text-white hover:bg-blue-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="#"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-white hover:bg-slate-800 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="GitHub"
                  >
                    <Github className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                  <a
                    href="#"
                    className="group w-12 h-12 lg:w-14 lg:h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-green-600 hover:text-white hover:bg-green-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
                    aria-label="Portfolio"
                  >
                    <ExternalLink className="w-5 h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform duration-200" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column - Bio and Actions */}
            <div className="flex flex-col justify-center">
              {/* Bio Card */}
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl shadow-2xl border border-white/30 p-6 lg:p-8 mb-6 lg:mb-8 hover:shadow-3xl transition-all duration-300">
                <h2 className="text-xl lg:text-2xl font-bold text-slate-900 mb-4 lg:mb-6">
                  About Me
                </h2>
                <p className="text-base lg:text-lg leading-relaxed text-slate-700 mb-4 lg:mb-6">
                  As a Software Engineer graduated from UPC, I have a deep
                  passion for solving problems and creating autonomous systems
                  through automation. I'm the Chief Technology Officer (CTO) at
                  ENVIO X ENVIO, where I lead the development of digital tools
                  that are reshaping the freight forwarding industry.
                </p>
                <p className="text-base lg:text-lg leading-relaxed text-slate-700 hidden lg:block">
                  With over 3 years of experience in the digital sector, I lead
                  projects aimed at making life better, more sustainable, and
                  more connected through technological solutions that provide
                  genuine value to people.
                </p>
              </div>

              <div className="space-y-4">
                {/* Primary Actions */}
                <div className="flex flex-col sm:flex-row gap-3 lg:gap-4">
                  <button className="flex-1 inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 text-base lg:text-lg">
                    <Mail className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    Get In Touch
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center px-6 lg:px-8 py-3 lg:py-4 bg-white/90 backdrop-blur-sm border border-slate-300 text-slate-700 hover:bg-white hover:shadow-xl font-semibold rounded-full shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-base lg:text-lg">
                    <Download className="w-4 h-4 lg:w-5 lg:h-5 mr-2" />
                    Download CV
                  </button>
                </div>

                {/* Mobile Share Actions - Only visible on mobile */}
                <div className="lg:hidden flex gap-3">
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                    <span className="mr-2">📱</span>
                    WhatsApp
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
                    <span className="mr-2">📤</span>
                    Share Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </section>

      {/* Skills Section with Animated Logos */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Technologies & Tools
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              I work with modern technologies to build scalable and efficient
              solutions
            </p>
          </div>

          <div className="relative">
            <div className="flex overflow-hidden">
              <div className="flex animate-[scroll_30s_linear_infinite] hover:[animation-play-state:paused] space-x-8">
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
              </div>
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
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-8">
                Passionate About Innovation
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Code className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Full-Stack Development
                    </h3>
                    <p className="text-slate-600">
                      Expert in modern web technologies, from React frontends to
                      Node.js backends and cloud infrastructure.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Briefcase className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Leadership & Strategy
                    </h3>
                    <p className="text-slate-600">
                      Leading technical teams and driving digital transformation
                      in the logistics industry as CTO.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <GraduationCap className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">
                      Continuous Learning
                    </h3>
                    <p className="text-slate-600">
                      Always exploring new technologies and methodologies to
                      solve complex problems efficiently.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border border-white/30">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">
                  Quick Stats
                </h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      3+
                    </div>
                    <div className="text-slate-600">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      50+
                    </div>
                    <div className="text-slate-600">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      10+
                    </div>
                    <div className="text-slate-600">Technologies</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      1
                    </div>
                    <div className="text-slate-600">CTO Position</div>
                  </div>
                </div>
              </div>
            </div>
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
              © 2024 David Freixes Sans. Crafted with passion and precision.
            </p>
            <div className="flex justify-center space-x-8 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-700 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-slate-700 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-slate-700 transition-colors">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
