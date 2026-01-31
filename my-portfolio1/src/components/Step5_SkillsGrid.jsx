
import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiTailwindcss, SiFirebase, SiTypescript } from 'react-icons/si';

function SkillCard({ skill }) {
  const { name, level = 75, icon } = skill;
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="p-4 rounded-xl border border-white/8 bg-white/3">
      <div className="flex items-center gap-4">
        <div className="text-2xl p-3 rounded-lg bg-white/5">
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-baseline">
            <div className="font-semibold">{name}</div>
            <div className="text-sm text-white/70">{level}%</div>
          </div>

          <div className="mt-2 h-2 bg-white/6 rounded-full overflow-hidden" role="progressbar" aria-valuenow={level} aria-valuemin={0} aria-valuemax={100} aria-label={`${name} proficiency`}>
            <div className="h-full rounded-full" style={{ width: `${level}%`, background: 'linear-gradient(90deg, rgba(0,255,255,0.9), rgba(120,0,255,0.9))' }} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsGrid({ skills = [] }) {
  const defaultSkills = [
    { name: 'React', level: 90, icon: <SiReact /> },
    { name: 'TailwindCSS', level: 88, icon: <SiTailwindcss /> },
    { name: 'Firebase', level: 80, icon: <SiFirebase /> },
    { name: 'TypeScript', level: 75, icon: <SiTypescript /> },
  ];

  const list = skills.length ? skills : defaultSkills;

  return (
    <section id="skills" className="pt-24">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold neon-text">Skills</h2>
        <p className="mt-2 text-white/80">Technologies I work with and my proficiency.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {list.map((s) => (
            <SkillCard key={s.name} skill={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
