"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, GraduationCap } from "lucide-react";

const achievements = [
  {
    icon: <BookOpen className="w-6 h-6 text-sky-400" />,
    title: "MXene composites for Water Treatment",
    organization: "CRC Press (Taylor & Francis Group)",
    year: "2025",
    description: "",
  },
  {
    icon: <GraduationCap className="w-6 h-6 text-cyan-400" />,
    title: "IELTS 6.0 Certification",
    organization: "British Council",
    year: "2025",
    description: "",
  },
  {
    icon: <Award className="w-6 h-6 text-cyan-400" />,
    title:
      "The 7th International Conference on Chemical Engineering, Food and Biotechnology",
    organization: "ICCFB",
    year: "2025",
    description: "",
  },
  {
    icon: <Award className="w-6 h-6 text-cyan-400" />,
    title:
      "The International Symposium on Sustainable Chemical and Biological engineering",
    organization: "ISCBE",
    year: "2024",
    description: "",
  },
  {
    icon: <GraduationCap className="w-6 h-6 text-cyan-400" />,
    title: "Certificate Outstanding of Academical Learning",
    organization: "HCMC University of Technology (HCMUT)",
    year: "2021 - 2023",
    description: "",
  },
];

export default function AchievementsTimeline() {
  return (
    <section id="achievements" className="relative py-28 bg-transparent">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
      >
        Certificates & Publications
      </motion.h2>

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Vertical Line */}
        <div className="absolute left-1/2 top-0 -translate-x-1/2 h-full w-[2px] bg-gradient-to-b from-sky-500/50 to-transparent"></div>

        {achievements.map((item, index) => {
          const isLeft = index % 2 === 0;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative mb-20 flex flex-col md:flex-row ${
                isLeft ? "md:justify-start" : "md:justify-end"
              } items-center w-full`}
            >
              {/* Connector Node */}
              <div className="absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.5)] z-10"></div>

              {/* Card */}
              <div
                className={`relative w-full md:w-[46%] bg-[#0f172a]/70 border border-sky-800/40 backdrop-blur-md 
                            rounded-2xl p-6 shadow-[0_0_25px_rgba(56,189,248,0.1)] 
                            hover:shadow-[0_0_40px_rgba(56,189,248,0.25)] transition-all duration-500 
                            ${isLeft ? "md:pr-10" : "md:pl-10"}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-sky-900/40">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-sky-300">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-gray-300 font-medium mb-1">
                  {item.organization}
                </p>
                <p className="text-sm text-gray-400 mb-2">{item.year}</p>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
