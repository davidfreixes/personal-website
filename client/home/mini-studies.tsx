import { NAVIGATION_LINKS } from "@/utils/navigation";
import { motion } from "framer-motion";
import { BookOpen, Calendar } from "lucide-react";

export default function MiniStudies() {
  const education = [
    {
      institution: "Universitat Oberta de Catalunya",
      degree: "Bachelor's in Computer Engineering",
      period: "September 2020 - July 2026",
      status: "In Progress",
    },
    {
      institution: "Universidad UDIMA",
      degree: "Master's in Teacher Training for Secondary Education",
      period: "February 2023 - February 2024",
      status: "Completed",
    },
    {
      institution: "Bootcamp Java Web Fullstack Developer",
      degree: "Java Web Full‑Stack Developer (376h)",
      period: "May 2024 - August 2024",
      status: "Completed",
    },
    {
      institution: "Universitat de Barcelona",
      degree: "Bachelor's in Physical Activity and Sports Sciences",
      period: "September 2017 - June 2021",
      status: "Completed",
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
            Studies
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Education and training completed to develop expertise in this field.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-white rounded-2xl shadow-md border border-slate-100 p-6"
            >
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">
                  {edu.institution}
                </h3>
              </div>
              <p className="text-blue-700 font-medium mb-2">{edu.degree}</p>
              <div className="flex items-center gap-2 text-slate-600 text-sm mb-2">
                <Calendar className="w-4 h-4" />
                <span>{edu.period}</span>
              </div>
              <span
                className={`inline-block px-2.5 py-1 text-xs font-medium rounded-full ${
                  edu.status === "In Progress"
                    ? "bg-blue-100 text-blue-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {edu.status}
              </span>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href={NAVIGATION_LINKS.STUDIES}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:from-blue-700 hover:to-purple-700 transition-all"
          >
            View all studies
          </a>
        </div>
      </div>
    </section>
  );
}
