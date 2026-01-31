// src/components/Projects.jsx
import { motion } from "framer-motion";
import NeonBackground from "./NeonBackground";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function Projects() {
  const githubProfile = "https://github.com/Khalnayak-bolte";

  const projects = [
    {
      id: "lms",
      title: "LMS Website",
      description:
        "A full-stack Learning Management System with role-based dashboards, authentication, and course management — built using React, Node.js, Express, and MongoDB.",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      live: "#",
      code: githubProfile,
      image: "/projects/lms.png",
    },
    {
      id: "portfolio",
      title: "Portfolio Website",
      description:
        "A modern, cyberpunk-themed portfolio built with React + Tailwind CSS, showcasing projects, skills, and contact details with immersive animations.",
      tech: ["React", "Tailwind", "Framer Motion"],
      live: "#",
      code: githubProfile,
      image: "/projects/portfolio.png",
    },
    {
      id: "chat",
      title: "Chat Application",
      description:
        "A real-time chat app using WebSocket, featuring live user status, group chat, and emoji support — focused on smooth real-time communication.",
      tech: ["React", "Node.js", "Socket.io"],
      live: "#",
      code: githubProfile,
      image: "/projects/chat.png",
    },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06 } },
  };

  const cardVariant = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const openInNewTab = (url) => {
    if (!url || url === "#") return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="projects"
      className="min-h-screen flex flex-col justify-center items-center py-20 px-6 bg-[#0a0a0f] relative overflow-hidden"
      aria-label="Projects"
    >
      <NeonBackground />

      <motion.div
        className="relative z-10 max-w-6xl w-full text-center"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={container}
      >
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#00fff9] drop-shadow-[0_0_10px_#00fff9]">
          Featured <span className="text-[#ff00ff]">Projects</span>
        </h2>

        <div className="mx-auto mb-12 w-28 h-1 rounded-full bg-gradient-to-r from-[#ff00ff] to-[#00fff9] shadow-[0_0_20px_#00fff9]" />

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" variants={container}>
          {projects.map((project) => {
            const hasLive = project.live && project.live !== "#";
            const hasCode = project.code && project.code !== "#";

            return (
              <motion.article
                key={project.id}
                variants={cardVariant}
                className="tilt-card flex flex-col bg-[#111122]/80 border border-[#00fff9]/20 rounded-xl overflow-hidden shadow-[0_0_25px_#00fff940] transition-all duration-300"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.995 }}
                role="article"
                aria-labelledby={`project-${project.id}-title`}
              >
                {/* Thumbnail */}
                <div className="w-full h-40 sm:h-44 bg-[#0b0b12] flex items-center justify-center overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    onError={(e) => (e.currentTarget.style.display = "none")}
                    loading="lazy"
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 id={`project-${project.id}-title`} className="text-xl font-bold text-[#00fff9] mb-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-300 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 bg-[#1a1a2e] border border-[#ff00ff]/30 text-[#ff00ff] rounded-full shadow-[0_0_5px_#ff00ff70]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* --- NEON BUTTONS --- */}
                  <div className="mt-3 flex flex-col gap-3">
                    {/* View Live */}
                    <div className="neon-wrapper">
                      <button
                        className="neon-btn"
                        onClick={() => openInNewTab(project.live)}
                        disabled={!hasLive}
                        aria-disabled={!hasLive}
                        style={{
                          opacity: hasLive ? 1 : 0.5,
                          cursor: hasLive ? "pointer" : "not-allowed",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          justifyContent: "center",
                        }}
                      >
                        <FaExternalLinkAlt aria-hidden /> <span>{hasLive ? "View Live" : "No Live"}</span>
                      </button>
                    </div>

                    {/* View Code */}
                    <div className="neon-wrapper">
                      <button
                        className="neon-btn"
                        onClick={() => openInNewTab(project.code)}
                        disabled={!hasCode}
                        aria-disabled={!hasCode}
                        style={{
                          opacity: hasCode ? 1 : 0.5,
                          cursor: hasCode ? "pointer" : "not-allowed",
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          justifyContent: "center",
                        }}
                      >
                        <FaGithub aria-hidden /> <span>{hasCode ? "View Code" : "No Code"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
