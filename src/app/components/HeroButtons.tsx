"use client";

import { motion } from "framer-motion";

export default function HeroButtons() {
  return (
    <motion.div
      className="flex gap-6 pt-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 0.8,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {/* View Projects Button */}
      <motion.a
        href="#projects"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="relative px-8 py-3 rounded-full font-medium text-white 
                   bg-gradient-to-r from-blue-500 to-sky-400 
                   shadow-[0_0_20px_rgba(59,130,246,0.3)]
                   transition-all duration-300 ease-out
                   hover:shadow-[0_0_35px_rgba(59,130,246,0.6)]
                   overflow-hidden group"
      >
        <motion.span
          className="absolute inset-0 bg-gradient-to-r from-sky-300 via-blue-500 to-sky-300 opacity-0 blur-2xl"
          whileHover={{ opacity: 0.2, scale: 1.2 }}
          transition={{ duration: 0.6 }}
        />
        <span className="relative z-10">View Projects</span>
      </motion.a>

      {/* Contact Me Button */}
      <motion.a
        href="mailto:hoangkhoi3002@gmail.com"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className="relative flex items-center gap-2 px-8 py-3 rounded-full 
                   border border-blue-500 text-blue-400 font-medium
                   hover:text-white hover:bg-gradient-to-r 
                   hover:from-blue-500 hover:to-sky-400
                   transition-all duration-300 ease-out
                   hover:shadow-[0_0_25px_rgba(59,130,246,0.4)] group"
      >
        <motion.svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 12H8m0 0l4-4m-4 4l4 4"
          />
        </motion.svg>
        Contact Me
      </motion.a>
    </motion.div>
  );
}
