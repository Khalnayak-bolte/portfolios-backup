// src/components/Skills.jsx
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import NeonBackground from "./NeonBackground";

/**
 * Updated Skills.jsx
 * - keeps your neon card layout + framer-motion reveals
 * - adds animated skill progress bars that animate when the section enters the viewport
 * - accessible labels for progress bars
 *
 * Make sure your global CSS includes:
 * - .skill-bar and .skill-fill classes (I suggested styles earlier)
 * - framer / neon helpers we added to index.css
 */

export default function Skills() {
  // Skills with example proficiency percentages (adjust as you like)
  const skills = [
    {
      category: "Frontend",
      items: [
        { name: "HTML", pct: 95 },
        { name: "CSS", pct: 92 },
        { name: "JavaScript", pct: 88 },
        { name: "React", pct: 90 },
        { name: "Tailwind CSS", pct: 85 },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", pct: 86 },
        { name: "Express.js", pct: 82 },
        { name: "MongoDB", pct: 80 },
        { name: "JWT Auth", pct: 74 },
      ],
    },
    {
      category: "Tools & Others",
      items: [
        { name: "VS Code", pct: 95 },
        { name: "Cloudinary", pct: 70 },
        { name: "Firebase (Deployment)", pct: 78 },
        { name: "Postman", pct: 88 },
      ],
    },
  ];

  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const fills = Array.from(container.querySelectorAll<HTMLDivElement>(".skill-fill"));

    // ensure initial width 0 (in case CSS didn't)
    fills.forEach((f) => {
      f.style.width = "0%";
    });

    // IntersectionObserver to animate when section enters viewport
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Animate each fill to its data-pct
            fills.forEach((f) => {
              const pct = f.getAttribute("data-pct");
              const value = pct ? Number(pct) : 0;
              // trigger in next frame for smoother animation
              requestAnimationFrame(() => {
                f.style.width = `${value}%`;
              });
            });
            // we only need to run once
            obs.disconnect();
          }
        });
      },
      {
        root: null,
        threshold: 0.12,
      }
    );

    io.observe(container);

    return () => {
      io.disconnect();
    };
  }, []);

  return (
    <section
      id="skills"
      className="min-h-screen flex flex-col justify-center items-center py-20 px-6 relative overflow-hidden"
      aria-label="Skills"
    >
      <NeonBackground />

      <motion.div
        ref={containerRef}
        className="relative z-10 max-w-5xl w-full text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-10 text-[#00fff9] neon-glow">
          My <span className="text-[#ff00ff]">Skills</span>
        </h2>

        {/* Neon Divider */}
        <motion.div
          className="relative z-10 w-28 h-1 mb-14 bg-gradient-to-r from-[#ff00ff] to-[#00fff9] rounded-full shadow-[0_0_20px_#00fff9]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        {/* Skill Cards */}
        <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              className="bg-[#111122]/80 border border-[#00fff9]/30 rounded-xl p-6 backdrop-blur-sm shadow-[0_0_25px_#00fff940] hover:shadow-[0_0_25px_#ff00ff70] transition duration-300 group"
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.12, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold mb-6 text-[#00fff9] group-hover:text-[#ff00ff] transition duration-300">
                {skill.category}
              </h3>

              {/* For each skill item show a label + animated progress bar */}
              <div className="space-y-4">
                {skill.items.map((it, i) => (
                  <div key={it.name} className="w-full">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-200">{it.name}</span>
                      <span className="text-xs text-gray-400">{it.pct}%</span>
                    </div>

                    <div
                      className="skill-bar"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={it.pct}
                      aria-label={`${it.name} proficiency`}
                      style={{ marginBottom: 4 }}
                    >
                      <div className="skill-fill" data-pct={it.pct} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
