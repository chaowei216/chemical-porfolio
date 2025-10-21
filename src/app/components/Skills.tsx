"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FlaskConical, Microscope, Cpu } from "lucide-react";

type SkillCategory = {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    title: "Experimental & Analytical Techniques",
    icon: <FlaskConical className="w-8 h-8 text-sky-400" />,
    color: "",
    skills: ["Photocatalyst Reaction System", "DRIFT Spectroscopy"],
  },
  {
    title: "Analytical Instruments",
    icon: <Microscope className="w-8 h-8 text-blue-400" />,
    color: "",
    skills: ["XRD", "UV-Vis", "BET", "SEM", "GC-MS", "Raman", "PL Measurement"],
  },
  {
    title: "Others",
    icon: <Cpu className="w-8 h-8 text-cyan-400" />,
    color: "",
    skills: [
      "Academic and scientific writing",
      "Data interpretation and reaction mechanism analysis",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-transparent">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16 text-white"
      >
        Skills & Techniques
      </motion.h2>

      <div className="max-w-6xl mx-auto px-6 grid gap-10 md:grid-cols-3">
        {categories.map((category, i) => (
          <SkillCard key={i} category={category} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
}

function SkillCard({
  category,
  delay,
}: {
  category: SkillCategory;
  delay: number;
}) {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false,
  });

  return (
    <motion.div
      ref={ref}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className="flex flex-col items-start p-6 rounded-2xl border border-sky-900/40 
                 bg-[#0f172a]/60 backdrop-blur-sm 
                 hover:shadow-[0_0_25px_rgba(56,189,248,0.15)]
                 transition-all duration-500"
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <motion.div
          animate={inView ? { rotate: [0, 15, -15, 0] } : {}}
          transition={{ duration: 1.5, delay }}
          className={`p-3 rounded-xl bg-gradient-to-r ${category.color} opacity-90 shadow-[0_0_10px_rgba(56,189,248,0.4)]`}
        >
          {category.icon}
        </motion.div>
        <h3 className="text-lg font-semibold text-sky-300">{category.title}</h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-3">
        {category.skills.map((skill: string, idx: number) => (
          <motion.span
            key={idx}
            animate={
              inView
                ? { opacity: 1, y: 0, scale: 1 }
                : { opacity: 0, y: 10, scale: 0.95 }
            }
            transition={{
              duration: 0.5,
              delay: delay + idx * 0.1,
              ease: "easeOut",
            }}
            className="px-4 py-2 rounded-full text-sm text-sky-300 
                       bg-sky-950/30 border border-sky-800/50 
                       shadow-[inset_0_0_10px_rgba(56,189,248,0.15)] 
                       hover:bg-sky-800/40 hover:text-white 
                       transition-all duration-300"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
