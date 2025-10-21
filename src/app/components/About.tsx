"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-semibold mb-10 text-center"
      >
        About Me
      </motion.h2>

      <div className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-56 h-56 md:w-64 md:h-64 rounded-full overflow-hidden 
                     border-4 border-blue-300 shadow-[0_0_25px_rgba(59,130,246,0.2)] 
                     hover:shadow-[0_0_35px_rgba(59,130,246,0.4)] transition-all duration-500"
        >
          <img
            src="/avatar.jpg"
            alt="Nguyen Vinh Hoang Khoi"
            className="w-full h-full object-cover [object-position:50%_90%]"
          />
          {/* Optional subtle glowing ring */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-blue-400/50"
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* About Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-xl text-gray-600 leading-relaxed"
        >
          <p className="mb-4">
            Hello! I’m <strong>Nguyen Vinh Hoang Khoi</strong>, a Chemical
            Engineering student with hands-on experience in photocatalyst
            development, sulfate-radical advanced oxidation processes (SR-AOPs),
            and CO₂ conversion. My research focuses on designing functional
            materials that enable sustainable chemical transformations.
          </p>
          <p>
            I’m deeply passionate about materials science and its potential to
            address global challenges in clean energy and environmental
            protection, aligning with the UN Sustainable Development Goals
            (SDGs).
          </p>
        </motion.div>
      </div>
    </section>
  );
}
