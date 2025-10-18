import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { Code, ExternalLink, Github, Rocket } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "AurigaAI",
    description:
      "AI-powered logistics platform that automates freight quotations, optimizes carrier rates with machine learning, and streamlines supplier communications.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "Sendgrid",
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/aurigaia.webp",
    live: "https://www.aurigaia.com/",
  },
  {
    title: "Divuit Studio Clothing Store",
    description:
      "Fashion e-commerce with a minimalist design, dynamic product catalog, and an optimized shopping experience.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Stripe",
      "Shadcn UI",
      "Resend",
      "React Email",
    ],
    status: "In Development",
    category: "Full Stack",
    image: "/img/divuit-studio.webp",
    live: "https://divuit-studio.vercel.app/",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Modern portfolio website showcasing my development skills and projects with responsive design and smooth animations.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    status: "Live",
    category: "Web Development",
    image: "/img/personal-website.webp",
    live: "https://dfreixes.vercel.app/",
  },
  {
    title: "Stabiaoil Company Website",
    description:
      "Corporate website for Stabiaoil company featuring modern design, company information, and professional presentation.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "In Development",
    category: "Web Development",
    image: "/img/stabiaoil.webp",
    live: "https://stabiaoil.vercel.app/",
  },
  {
    title: "Menorca Yacht Brokers Website",
    description:
      "Official website for yacht brokerage company with modern design and yacht listing functionality.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Live",
    category: "Web Development",
    image: "/img/myb.webp",
    live: "https://menorcabrokers.com",
  },
  {
    title: "ENVIO x ENVIO Platform",
    description:
      "Digital freight forwarding platform with GraphQL APIs and modern UI components.",
    technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
    status: "Live",
    category: "Full Stack",
    image: "/img/exe.webp",
    live: "https://envioxenvio.es",
  },
  {
    title: "Java REST API Project",
    description:
      "Full-stack web application built during Fundación Esplai bootcamp with Spring Boot and MySQL.",
    technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
    status: "Completed",
    category: "Backend",
    image: "/img/spent.webp",
    github: "https://github.com/Jaranag/Spent-API",
    live: "https://spent-alpha.vercel.app/",
  },
];

const categories = [
  "All",
  "Web Development",
  "Full Stack",
  "Backend",
  "Frontend",
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showAddProject, setShowAddProject] = useState(false);
  // Track expanded technologies per project card by index
  const [expandedTechs, setExpandedTechs] = useState<Record<number, boolean>>(
    {}
  );

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="min-h-screen py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Featured Projects
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            A showcase of my work spanning web development, full-stack
            applications, and innovative solutions that solve real-world
            problems.
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 cursor-pointer ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={index}
              onClick={() => window.open(project.live, "_blank")}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer block"
            >
              {/* {project.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-sm font-medium rounded-full">
                    <Star className="w-3 h-3" />
                    Featured
                  </div>
                </div>
              )} */}

              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center gap-2 mb-3">
                  <div className="flex justify-between items-center gap-2">
                    <Code className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-600">
                      {project.category}
                    </span>
                  </div>
                  <div
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      project.status === "Live"
                        ? "bg-green-100 text-green-800"
                        : project.status === "In Development"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-slate-100 text-slate-800"
                    }`}
                  >
                    {project.status}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 mb-6">
                  {(expandedTechs[index]
                    ? project.technologies
                    : project.technologies.slice(0, 5)
                  ).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}

                  {project.technologies.length > 5 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedTechs((prev) => ({
                          ...prev,
                          [index]: !prev[index],
                        }));
                      }}
                      className="cursor-pointer hover:border-slate-300 px-3 py-1 text-sm rounded-full border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      {expandedTechs[index]
                        ? "Ver menos"
                        : `Ver más (${project.technologies.length - 5})`}
                    </button>
                  )}
                </div>

                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors duration-300"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  )}
                  <div className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg">
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
            <Rocket className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Let's Build Something Amazing Together
            </h3>
            <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
              I'm always excited to work on new projects and collaborate with
              innovative teams. Have an idea? Let's discuss how we can bring it
              to life.
            </p>
            <a
              href={NAVIGATION_LINKS.CONTACT}
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Start a Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
