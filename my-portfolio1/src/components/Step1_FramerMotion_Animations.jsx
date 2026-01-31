

import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { InView } from 'react-intersection-observer';

// Basic animation variants
const variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  visibleDelay: (delay = 0.15) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] } }),
};

export function AnimatedSection({ children, id, className = '' }) {
  return (
    <InView triggerOnce rootMargin="-100px 0px">
      {({ inView, ref }) => (
        <section id={id} ref={ref} className={`pt-24 ${className}`}>
          <motion.div initial="hidden" animate={inView ? 'visible' : 'hidden'} variants={variants}>
            {children}
          </motion.div>
        </section>
      )}
    </InView>
  );
}

// Example Hero section
export function HeroExample() {
  return (
    <div className="max-w-4xl mx-auto text-center px-6">
      <motion.h1
        className="text-5xl md:text-6xl font-extrabold neon-text"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Hi, I'm Your Name.
      </motion.h1>

      <motion.p className="mt-6 text-lg max-w-2xl mx-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2, duration: 0.6 }}>
        I'm a Frontend Developer building reactive, accessible, and beautiful experiences.
      </motion.p>

      <motion.div className="mt-8 flex justify-center gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}>
        <a className="px-5 py-3 rounded-lg neon-hover border border-white/10" href="#projects">View Projects</a>
        <a className="px-5 py-3 rounded-lg bg-white/5" href="#contact">Contact</a>
      </motion.div>
    </div>
  );
}

// Example About
export function AboutExample() {
  return (
    <div className="max-w-3xl mx-auto px-6">
      <motion.h2 className="text-3xl font-bold neon-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        About Me
      </motion.h2>

      <motion.p className="mt-4 text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        I build apps with React, TailwindCSS and Firebase. I focus on performance and delightful UX.
      </motion.p>
    </div>
  );
}

// Example Skills grid (staggered)
export function SkillsExample({ skills = ['React', 'Tailwind', 'Firebase', 'TypeScript'] }) {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <motion.h2 className="text-3xl font-bold neon-text">Skills</motion.h2>
      <motion.div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map((s, i) => (
          <motion.div key={s} custom={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ hidden: { opacity: 0, y: 20 }, visible: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i } }) }} className="p-4 rounded-lg border border-white/10 text-center">
            {s}
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

// Example Projects list with subtle scale on hover
export function ProjectsExample({ projects = [] }) {
  const sample = projects.length ? projects : [
    { title: 'Project A', desc: 'Short description', url: '#' },
    { title: 'Project B', desc: 'Short description', url: '#' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6">
      <motion.h2 className="text-3xl font-bold neon-text">Projects</motion.h2>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {sample.map((p, idx) => (
          <motion.a key={p.title} href={p.url} className="block p-6 rounded-2xl border border-white/10 hover:shadow-xl transition-shadow" whileHover={{ scale: 1.02 }}>
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-2 text-sm">{p.desc}</p>
          </motion.a>
        ))}
      </div>
    </div>
  );
}

export default AnimatedSection;
