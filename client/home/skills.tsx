"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function Skills() {
  const t = useTranslations("home.skills");
  const skills = [
    { name: "Java", logo: "/img/logos/java.svg" },
    { name: "Spring Boot", logo: "/img/logos/spring-boot.svg" },
    { name: "React", logo: "/img/logos/react.svg" },
    { name: "Next.js", logo: "/img/logos/next-js.svg" },
    { name: "TypeScript", logo: "/img/logos/typescript.svg" },
    { name: "PostgreSQL", logo: "/img/logos/postgresql.svg" },
    { name: "MySQL", logo: "/img/logos/mysql.svg" },
    { name: "GraphQL", logo: "/img/logos/graphql.svg" },
    { name: "Tailwind CSS", logo: "/img/logos/tailwind-css.svg" },
    { name: "Git", logo: "/img/logos/git.svg" },
    { name: "C++", logo: "/img/logos/cpp.svg" },
    { name: "C#", logo: "/img/logos/csharp.svg" },
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#eef3ff] to-[#e0f2fe]" />
        <div className="absolute top-[-25%] left-[-5%] h-72 w-72 rounded-full blur-3xl bg-indigo-200/50" />
        <div className="absolute bottom-[-30%] right-[-10%] h-[22rem] w-[22rem] rounded-full blur-3xl bg-cyan-200/45" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(79,70,229,0.12),transparent_55%)]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            {t("title")}
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {t("description")}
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
                  className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 bg-white rounded-2xl"
                >
                  <Image
                    src={skill.logo || "/placeholder.svg"}
                    alt={`${skill.name} logo`}
                    width={50}
                    height={50}
                    className="w-auto h-10 mb-2"
                  />
                </div>
              ))}
              {/* Duplicate set for seamless loop */}
              {skills.map((skill, index) => (
                <div
                  key={`second-${index}`}
                  className="flex-shrink-0 flex flex-col items-center justify-center w-24 h-24 bg-white rounded-2xl"
                >
                  <Image
                    src={skill.logo || "/placeholder.svg"}
                    alt={`${skill.name} logo`}
                    width={50}
                    height={50}
                    className="w-auto h-10 mb-2"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
