// src/components/Hero.jsx
import { motion } from "framer-motion";

export default function Hero({ theme }) {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden bg-transparent transition-colors duration-500"
      aria-label="Hero Section"
      style={{ paddingTop: "72px" }} // matches fixed navbar height
    >

      {/* === MAIN HERO CONTENT === */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative z-10 flex flex-col justify-center items-center max-w-4xl w-full px-4"
      >

        {/* NAME */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-[0_0_10px_#00fff9]"
        >
          <span className="text-[#00fff9]">Yash Rajbhar</span>
        </motion.h1>

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-lg sm:text-xl md:text-2xl mb-6 text-[#ff00ff] font-light tracking-wide drop-shadow-[0_0_10px_#ff00ff]"
        >
          Full-Stack Developer ⚡ — building modern, scalable & immersive experiences
        </motion.h2>

        {/* DESCRIPTION */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-3xl text-sm sm:text-base md:text-lg text-gray-400 mb-10 leading-relaxed px-2"
        >
          I specialize in{" "}
          <span className="text-[#00fff9] font-semibold">React</span>,{" "}
          <span className="text-[#ff00ff] font-semibold">Node.js</span>, and{" "}
          <span className="text-[#00fff9] font-semibold">MongoDB</span>.  
          I build fast, modern and visually stunning digital experiences.
        </motion.p>

        {/* === BUTTONS === */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.25 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center"
        >
          {/* Neon Button: VIEW MY WORK */}
          <div className="neon-wrapper">
            <button
              onClick={() => {
                const target = document.getElementById("projects");
                if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="neon-btn"
            >
              🚀 View My Work
            </button>
          </div>

          {/* Neon Button: DOWNLOAD RESUME */}
          <div className="neon-wrapper">
            <a
              href="/Yash_Rajbhar_Resume.pdf"
              download
              className="neon-btn"
              style={{ textDecoration: "none", display: "inline-block" }}
            >
              📄 Download Resume
            </a>
          </div>
        </motion.div>

      </motion.div>

      {/* DOWN ARROW INDICATOR */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: [0.3, 1, 0.6], y: [0, -8, 0] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
      >
        <div className="w-10 h-10 rounded-full border border-[#00fff9]/30 flex items-center justify-center">
          <div className="w-1 h-3 bg-[#00fff9] rounded" />
        </div>
      </motion.div>

    </section>
  );
}
