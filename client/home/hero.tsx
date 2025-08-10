import {
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Share2,
} from "lucide-react";
import Image from "next/image";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Hero Section */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          {/* Profile Image */}
          <div className="relative inline-block mb-8">
            <div className="w-48 h-48 mx-auto relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full p-1 animate-pulse">
                <div className="w-full h-full bg-white rounded-full p-2">
                  <Image
                    src="/placeholder.svg?height=176&width=176"
                    alt="Antoni Galí Gimeno"
                    width={176}
                    height={176}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-slate-900 mb-4 tracking-tight">
            Antoni Galí Gimeno
          </h1>

          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 rounded-full text-lg font-medium mb-6 shadow-sm">
            <span className="relative">
              Software Developer
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-ping"></span>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"></span>
            </span>
          </div>

          {/* Location */}
          <div className="flex items-center justify-center text-slate-600 mb-8">
            <MapPin className="w-5 h-5 mr-2 text-slate-500" />
            <span className="text-lg">Barcelona, Spain</span>
          </div>

          {/* Bio Card */}
          <div className="max-w-3xl mx-auto mb-8 bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 hover:shadow-2xl transition-all duration-300">
            <p className="text-lg leading-relaxed text-slate-700">
              As an Industrial Engineer graduated from UPC, I have a deep
              passion for solving problems and creating autonomous systems
              through automation. I'm the Chief Technology Officer (CTO) at
              ENVIO X ENVIO, where I lead the development of digital tools that
              are reshaping the freight forwarding industry. With over 3 years
              of experience in the digital sector, I lead projects aimed at
              making life better, more sustainable, and more connected through
              technological solutions that provide genuine value to people.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
              <Mail className="w-5 h-5 mr-2" />
              Get In Touch
            </button>
            <button className="inline-flex items-center px-8 py-4 bg-white/80 backdrop-blur-sm border border-slate-300 text-slate-700 hover:bg-white hover:shadow-xl font-medium rounded-full shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
              <Share2 className="w-5 h-5 mr-2" />
              Share Profile
            </button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="group w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-blue-600 hover:text-white hover:bg-blue-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </a>
            <a
              href="#"
              className="group w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-700 hover:text-white hover:bg-slate-800 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </a>
            <a
              href="#"
              className="group w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center text-green-600 hover:text-white hover:bg-green-600 hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300"
              aria-label="Portfolio"
            >
              <ExternalLink className="w-6 h-6 group-hover:scale-110 transition-transform duration-200" />
            </a>
          </div>

          {/* Skills Pills */}
          <div className="mt-16 flex flex-wrap justify-center gap-3">
            {[
              "React",
              "Next.js",
              "TypeScript",
              "Node.js",
              "Python",
              "Docker",
              "AWS",
              "MongoDB",
            ].map((skill) => (
              <span
                key={skill}
                className="px-4 py-2 bg-white/60 backdrop-blur-sm text-slate-700 rounded-full text-sm font-medium shadow-sm hover:shadow-md hover:bg-white/80 transition-all duration-200 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </main>

      {/* Stats Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
            <div className="text-slate-600">Years Experience</div>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
            <div className="text-slate-600">Projects Completed</div>
          </div>
          <div className="text-center p-6 bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-3xl font-bold text-green-600 mb-2">100%</div>
            <div className="text-slate-600">Client Satisfaction</div>
          </div>
        </div>
      </section>
    </div>
  );
}
