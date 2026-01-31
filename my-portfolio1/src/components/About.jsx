// src/components/About.jsx
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col items-center justify-center px-6 py-20 bg-transparent text-center"
    >
      {/* 🟣 Profile Image with Neon Glow Animation */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="flex justify-center items-center mb-12"
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 25px #00fff9",
              "0 0 45px #ff00ff",
              "0 0 25px #00fff9",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative border-4 border-[#00fff9] overflow-hidden flex items-center justify-center"
          style={{
            width: "240px",
            height: "240px",
            borderRadius: "50%",
            clipPath: "circle(50%)",
            flexShrink: 0,
            aspectRatio: "1 / 1",
          }}
        >
          <img
            src="/your-image.jpg"
            alt="Yash Rajbhar"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center",
              borderRadius: "50%",
              display: "block",
            }}
          />
        </motion.div>
      </motion.div>

      {/* 🧠 About Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto space-y-6 text-[#cfcfee]"
      >
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl font-bold text-[#00fff9] mb-4 drop-shadow-[0_0_10px_#00fff9]">
          About <span className="text-[#ff00ff]">Me</span>
        </h2>

        {/* Introduction */}
        <p className="text-base sm:text-lg leading-relaxed">
          Hello! I’m{" "}
          <span className="text-[#ff00ff] font-semibold">Yash Rajbhar</span>, a
          passionate and dedicated BSc IT student from India. I specialize in
          creating engaging, user-friendly web applications that blend design
          and functionality seamlessly.
        </p>

        <p className="text-base sm:text-lg leading-relaxed">
          I focus on{" "}
          <span className="text-[#00fff9] font-semibold">
            full-stack development
          </span>{" "}
          using modern technologies like React, Node.js, and MongoDB. I’m driven
          by the challenge of transforming ideas into interactive digital
          experiences.
        </p>

        {/* 🎓 Education Section */}
        <div className="text-left sm:text-center mt-8">
          <h3 className="text-2xl sm:text-3xl font-semibold text-[#00fff9] mb-3">
            🎓 Education
          </h3>
          <p>
            <span className="font-semibold">Course:</span> Bachelor of Science
            in Information Technology
          </p>
          <p>
            <span className="font-semibold">Year:</span> 3rd Year (2025–2026)
          </p>
          <p>
            <span className="font-semibold">College:</span> K.V Pendharkar
            College
          </p>
        </div>

        {/* 📄 Neon Resume Button (uses neon-wrapper + neon-btn) */}
        <div className="mt-10 flex justify-center">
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
        </div>
      </motion.div>
    </section>
  );
}
