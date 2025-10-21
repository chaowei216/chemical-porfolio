"use client";

import { motion, useInView } from "framer-motion";
import { Beaker, Atom, Droplets } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Project = {
  icon: React.ReactNode;
  title: string;
  role?: string;
  description: string;
  tags: string[];
};

const projects: Project[] = [
  {
    icon: <Droplets className="w-6 h-6 text-sky-400" />,
    title:
      "Synthesis of LaCoO₃/Co₃O₄ Derived from ZIF-67 Composite for Peroxymonosulfate Activation",
    role: "Lead Researcher",
    description:
      "This project aims to propose a synthesis route for LaCoO3/Co3O4 catalysts derived from ZIF-67 composites and to investigate their performance in activating peroxymonosulfate (PMS) for metronidazole degradation. The study focuses on optimizing reaction parameters to maximize degradation efficiency, evaluating residual PMS and cobalt leaching after reaction, and elucidating the roles of reactive radicals involved in the degradation mechanism.",
    tags: ["Catalysis", "PMS Activation", "Environmental Chemistry"],
  },
  {
    icon: <Beaker className="w-6 h-6 text-blue-400" />,
    title:
      "Synthesized Carbon Quantum Dots (CQDs) Decorated LaCoO3 via hydrothermal method for dye treatments",
    role: "Research Assistant",
    description:
      "This project focuses on developing a heterogeneous photocatalyst system for efficient dye degradation. By decorating LaCoO₃ with carbon quantum dots (CQDs) synthesized through a hydrothermal method, the catalyst can utilize visible light as an eco-friendly energy source. The study aims to enhance photocatalytic performance through improved charge separation and light absorption, contributing to sustainable wastewater treatment technologies.",
    tags: ["Photocatalyst", "CQDs", "Sustainability"],
  },
  {
    icon: <Atom className="w-6 h-6 text-cyan-400" />,
    title:
      "Layered Double Hydroxide (LDH) Materials for CO₂ Conversion via DRIFT Operation",
    role: "Graduate Researcher",
    description:
      "This project focuses on the synthesis and application of LDH-based materials for the conversion of CO2 into valuable chemical products. The catalytic activity of different metal compositions within the LDH framework is systematically evaluated to identify the most active sites. Reaction parameters are optimized to enhance conversion efficiency, and kinetic studies are conducted to understand the reaction mechanism. In-situ DRIFT spectroscopy is employed to analyze intermediate species and elucidate the reaction pathways involved in CO2 conversion.",
    tags: ["CO₂ Conversion", "LDH", "Green Chemistry"],
  },
];

export default function Projects() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="relative py-24 bg-transparent overflow-hidden"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-bold text-center mb-20 text-white"
      >
        Research Projects
      </motion.h2>

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Static vertical line */}
        <div className="absolute left-8 top-0 h-full w-[2px] bg-sky-900/50" />

        {/* Animated flowing gradient */}
        <motion.div
          className="absolute left-8 top-0 w-[2px] h-full bg-gradient-to-b from-transparent via-sky-400 to-transparent"
          animate={{
            backgroundPosition: ["0% 0%", "0% 100%", "0% 0%"],
          }}
          transition={{
            duration: activeIndex !== null ? 2.5 : 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            backgroundSize: "100% 200%",
            filter: "drop-shadow(0 0 6px rgba(56,189,248,0.5))",
          }}
        />

        <div className="space-y-16 relative z-10">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              project={project}
              index={index}
              setActiveIndex={setActiveIndex}
              isActive={activeIndex === index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
  setActiveIndex,
  isActive,
}: {
  project: Project;
  index: number;
  setActiveIndex: (i: number | null) => void;
  isActive: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: "-30% 0px -30% 0px" });

  useEffect(() => {
    if (inView) setActiveIndex(index);
  }, [inView, index, setActiveIndex]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="relative flex items-start gap-8"
    >
      {/* Node */}
      <motion.div
        animate={
          isActive
            ? {
                scale: [1, 1.3, 1],
                boxShadow: [
                  "0 0 15px rgba(56,189,248,0.6)",
                  "0 0 30px rgba(56,189,248,0.9)",
                  "0 0 15px rgba(56,189,248,0.6)",
                ],
              }
            : {
                scale: 1,
                boxShadow: "0 0 12px rgba(56,189,248,0.4)",
              }
        }
        transition={{
          duration: isActive ? 1.5 : 1,
          repeat: isActive ? Infinity : 0,
          ease: "easeInOut",
        }}
        className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full mt-2 ${
          isActive ? "bg-sky-400" : "bg-sky-600/70"
        }`}
      >
        <div
          className={`w-3 h-3 rounded-full ${
            isActive ? "bg-white" : "bg-sky-200"
          }`}
        />
      </motion.div>

      {/* Card */}
      <div
        className={`flex-1 bg-[#111827]/70 border backdrop-blur-md rounded-2xl p-6 transition-all duration-500 ${
          isActive
            ? "border-sky-400/60 shadow-[0_0_40px_rgba(56,189,248,0.35)]"
            : "border-sky-800/40 shadow-[0_0_25px_rgba(56,189,248,0.1)]"
        }`}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className={`p-3 rounded-xl bg-gradient-to-r ${
              isActive
                ? "from-sky-400/30 to-blue-500/30"
                : "from-sky-500/10 to-blue-600/10"
            }`}
          >
            {project.icon}
          </div>
          <h3
            className={`text-lg md:text-xl font-semibold leading-snug ${
              isActive ? "text-sky-300" : "text-sky-400/80"
            }`}
          >
            {project.title}
          </h3>
        </div>

        <p
          className={`font-medium mb-2 ${
            isActive ? "text-blue-400" : "text-blue-500/70"
          }`}
        >
          {project.role}
        </p>

        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string, idx: number) => (
            <span
              key={idx}
              className="text-xs bg-sky-900/40 text-sky-300 px-3 py-1 rounded-full border border-sky-700/30"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
