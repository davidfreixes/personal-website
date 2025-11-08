"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, ExternalLink, MapPin } from "lucide-react";
import Link from "next/link";

const experiences = [
  {
    company: "AurigaIA",
    position: "Full Stack Developer & Founding Engineer",
    period: "October 2025 - Present",
    location: "Remote",
    description: [
      "Built a full-stack multi-tenant SaaS platform for logistics management using Next.js 15, React 19, TypeScript, and Supabase",
      "Architected authentication system with role-based permissions, OAuth integration, and tenant protection pattern for secure data isolation",
      "Developed scalable backend with clean architecture and implemented logistics features (spot management, supplier services, automated notifications)",
      "Designed modern, responsive UI with TailwindCSS and Radix UI, integrating TanStack Query for efficient state management",
    ],
    current: true,
  },
  {
    company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
    position: "Full Stack Developer",
    period: "October 2024 - Present",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Developed enterprise-grade logistics platform with instant rate calculation engine using complex algorithms for freight pricing and Neo4j for graph-based routing optimization",
      "Built comprehensive order management system with real-time tracking, automated invoicing via Holded integration, Stripe payments, and accounting modules for debt and statement management",
      "Architected public REST API with ts-rest and GraphQL endpoints for third-party integrations, implementing rate limiting, API key authentication, and comprehensive monitoring with Datadog",
      "Created complex UI components with Mantine and TailwindCSS including interactive dashboards, multi-step forms, data visualization with ApexCharts, real-time chat integration, and OpenAI-powered features",
    ],
    current: true,
  },
  {
    company: "Menorca Yacht Brokers",
    position: "IT Developer & Co-Owner",
    period: "November 2024 - Present",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Co-owner and developer of the official Menorca Yacht Brokers website",
      "IT manager, overseeing the company's technological infrastructure",
      "Ensuring digital innovation and technological advancement",
    ],
    current: true,
  },

  {
    company: "CET10 / Fundació CET10",
    position: "Camp Coordinator",
    period: "June 2023 - July 2023",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Supervised a team of professionals",
      "Designed sports programs and activities",
      "Maintained effective communication with families, staff, and participants",
      "Handled conflict resolution to maintain a positive and productive environment",
    ],
    current: false,
  },
  {
    company: "CET10 / Fundació CET10",
    position: "After-school Activities Coordinator",
    period: "January 2023 - April 2023",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Coordinated and supervised a team delivering after-school activities",
      "Planned and managed educational programs and activities",
      "Maintained open communication with families, teachers, and students",
    ],
    current: false,
  },
  {
    company: "Clubs Claror",
    position: "Fitness Technician",
    period: "September 2021 - May 2022",
    location: "Barcelona, Catalonia, Spain",
    description: [
      "Provided professional guidance to members and supervised facilities",
      "Guided and supervised members during training",
      "Maintained fitness equipment",
      "Coordinated with the technical team to ensure high-quality service",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative min-h-screen py-20 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Professional Experience
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            My journey through different roles has shaped me into a versatile
            full-stack developer with strong leadership and coordination skills.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 to-purple-400 hidden md:block"></div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg hidden md:block"></div>

                <div className="md:ml-20">
                  <div className="glass-panel rounded-2xl p-8 shadow-[0_24px_50px_rgba(15,23,42,0.12)] hover:shadow-[0_30px_60px_rgba(15,23,42,0.18)] transition-all duration-300">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Building2 className="w-5 h-5 text-blue-600" />
                          <h3 className="text-xl font-bold text-slate-900">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                              Current
                            </span>
                          )}
                        </div>
                        <h4 className="text-lg font-semibold text-blue-600 mb-3">
                          {exp.position}
                        </h4>
                        <div className="flex flex-col sm:flex-row gap-4 text-slate-600 mb-6">
                          <div className="flex items-center gap-2 text-slate-600">
                            <Calendar className="w-4 h-4" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-600">
                            <MapPin className="w-4 h-4" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {exp.description.map((point, pointIndex) => (
                        <motion.div
                          key={pointIndex}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            delay: index * 0.1 + pointIndex * 0.05,
                          }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-slate-700 leading-relaxed">
                            {point}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="glass-panel rounded-2xl p-8 max-w-2xl mx-auto shadow-[0_24px_55px_rgba(79,70,229,0.18)]">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Ready for New Challenges
            </h3>
            <p className="text-slate-600 mb-6">
              I'm always looking for opportunities to grow and contribute to
              innovative projects. Let's discuss how my experience can benefit
              your team.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 via-sky-500 to-cyan-400 text-white font-semibold shadow-[0_18px_40px_rgba(79,70,229,0.32)] hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(14,165,233,0.35)] transition-all duration-300"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Get In Touch
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
