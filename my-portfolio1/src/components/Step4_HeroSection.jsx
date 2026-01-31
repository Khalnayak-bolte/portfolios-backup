
import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function HeroSection({ name = 'Your Name', role = 'Frontend Developer', resumeUrl = '#', socials = [] }) {
  const defaultSocials = [
    { name: 'GitHub', url: '#', icon: <FaGithub /> },
    { name: 'LinkedIn', url: '#', icon: <FaLinkedin /> },
    { name: 'Twitter', url: '#', icon: <FaTwitter /> },
  ];

  const list = socials.length ? socials : defaultSocials;

  return (
    <section id="hero" className="pt-24">
      <div className="max-w-5xl mx-auto px-6 min-h-[60vh] flex items-center">
        <div>
          <motion.h1 className="text-5xl md:text-6xl font-extrabold leading-tight neon-text" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            {name}
          </motion.h1>

          <motion.p className="mt-4 text-xl text-white/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            {role} — building fast, accessible, and beautiful web experiences.
          </motion.p>

          <motion.div className="mt-6 flex items-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
            <a href="#projects" className="px-5 py-3 rounded-lg neon-hover border border-white/10">View Projects</a>
            <a href={resumeUrl} target="_blank" rel="noreferrer" className="px-5 py-3 rounded-lg bg-white/5">Download Resume</a>
          </motion.div>

          <motion.div className="mt-6 flex items-center gap-3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
            {list.map((s) => (
              <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-full neon-hover border border-white/10">{s.icon}</a>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
