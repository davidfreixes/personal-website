"use client";

import { motion } from "framer-motion";
import { Code, ExternalLink, Github, Plus, Rocket, Star } from "lucide-react";
import { useState } from "react";

const projects = [
  {
    title: "Menorca Yacht Brokers Website",
    description:
      "Official website for yacht brokerage company with modern design and yacht listing functionality.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    status: "Live",
    category: "Web Development",
    image: "/yacht-website-mockup.png",
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "ENVIO x ENVIO Platform",
    description:
      "Digital freight forwarding platform with GraphQL APIs and modern UI components.",
    technologies: ["React", "Next.js", "GraphQL", "Mantine UI", "Cypher"],
    status: "In Development",
    category: "Full Stack",
    image: "/logistics-dashboard.png",
    github: "#",
    live: "#",
    featured: true,
  },
  {
    title: "Java REST API Project",
    description:
      "Full-stack web application built during Fundación Esplai bootcamp with Spring Boot and MySQL.",
    technologies: ["Java", "Spring Boot", "MySQL", "React", "REST API"],
    status: "Completed",
    category: "Backend",
    image: "/java-spring-boot-api.png",
    github: "#",
    live: "#",
    featured: false,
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
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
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
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden hover:shadow-2xl transition-all duration-300"
            >
              {project.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-sm font-medium rounded-full">
                    <Star className="w-3 h-3" />
                    Featured
                  </div>
                </div>
              )}

              <div className="absolute top-4 right-4 z-10">
                <span
                  className={`px-3 py-1 text-sm font-medium rounded-full ${
                    project.status === "Live"
                      ? "bg-green-100 text-green-800"
                      : project.status === "In Development"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <div className="aspect-video bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Code className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-600">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <a
                    href={project.github}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a
                    href={project.live}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-lg transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Add New Project Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: filteredProjects.length * 0.1 }}
            className="group relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl shadow-xl border-2 border-dashed border-slate-300 hover:border-blue-400 overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer"
            onClick={() => setShowAddProject(true)}
          >
            <div className="aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Plus className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-700 mb-2">
                  Add New Project
                </h3>
                <p className="text-slate-500">Showcase your latest work</p>
              </div>
            </div>
          </motion.div>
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
              href="#contact"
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
