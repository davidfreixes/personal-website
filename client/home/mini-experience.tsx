"use client";

import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { Building2, Calendar } from "lucide-react";

export default function MiniExperience() {
  const experiences = [
    {
      company: "ENVIO x ENVIO - La Transitaria Digital de Europa",
      position: "Junior Full Stack Developer",
      period: "October 2024 - Present",
      bullets: [
        "React, Next.js, GraphQL, Cypher",
        "UI components with Mantine, MUI, and Tailwind",
      ],
    },
    {
      company: "Menorca Yacht Brokers",
      position: "IT Developer & Co-Owner",
      period: "November 2024 - Present",
      bullets: [
        "Development and evolution of the official website",
        "Technology management and continuous improvement",
      ],
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Experience
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Professional experience in web development and full‑stack applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-2xl shadow-md border border-slate-100 p-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  {exp.company}
                </h3>
              </div>
              <p className="text-blue-700 font-medium mb-2">{exp.position}</p>
              <div className="flex items-center gap-2 text-slate-600 text-sm mb-4">
                <Calendar className="w-4 h-4" />
                <span>{exp.period}</span>
              </div>
              <ul className="list-disc pl-5 space-y-1 text-slate-700">
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
      <div className="mt-8 text-center">
        <a
          href={NAVIGATION_LINKS.EXPERIENCE}
          className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-purple-700 transition-all"
        >
          View full experience
        </a>
      </div>
    </section>
  );
}
