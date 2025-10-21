"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import HeroButtons from "./HeroButtons";

export default function Hero() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: false, // 👈 animate every time it's in view
  });

  return (
    <section
      ref={ref}
      className="flex flex-col items-center justify-center text-center py-32 md:py-40 space-y-6 relative overflow-hidden"
    >
      {/* Name */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="text-5xl md:text-6xl font-extrabold leading-tight bg-gradient-to-r from-sky-400 via-blue-500 to-blue-700 bg-clip-text text-transparent drop-shadow-sm"
      >
        Nguyen Vinh Hoang Khoi
      </motion.h1>

      {/* Subtitle */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        className="text-lg md:text-xl text-gray-400"
      >
        Chemical Engineering Student | Researcher in Photocatalyst & CO₂
        Conversion
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        className="max-w-2xl text-gray-500"
      >
        I’m a Chemical Engineering student specializing in photocatalyst
        development, sulfate-radical advanced oxidation processes (SR-AOPs), and
        CO₂ conversion. My research focuses on designing functional materials
        that drive sustainable chemical transformations in line with the UN
        Sustainable Development Goals.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
      >
        <HeroButtons />
      </motion.div>
    </section>
  );
}
