

import React from 'react';
import { motion } from 'framer-motion';

function TechBadge({ name }) {
  return (
    <span className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/3">{name}</span>
  );
}

export function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      whileHover={{ scale: 1.02 }}
      className="group bg-gradient-to-br from-white/3 to-black/5 border border-white/8 rounded-2xl overflow-hidden shadow-sm"
    >
      <div className="relative">
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} className="w-full h-48 object-cover group-hover:scale-105 transition-transform" />
        ) : (
          <div className="w-full h-48 flex items-center justify-center bg-white/5">No image</div>
        )}

        <div className="absolute right-3 top-3 flex gap-2">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="px-3 py-1 text-xs rounded-md border border-white/10 neon-hover">Live</a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noreferrer" className="px-3 py-1 text-xs rounded-md border border-white/10 neon-hover">Code</a>
          )}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-sm text-white/80">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(project.tech || []).slice(0,6).map((t) => (
            <TechBadge key={t} name={t} />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-white/70">{project.year}</div>
          <div className="flex gap-2">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md neon-hover border border-white/10">View Project</a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="px-3 py-2 rounded-md bg-white/4">View Code</a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function ProjectsGrid({ projects = [] }) {
  const sample = projects.length ? projects : [
    {
      id: 'p1',
      title: 'Portfolio Website',
      description: 'Minimal portfolio built with React, Vite and Tailwind.',
      image: '',
      demoUrl: '#',
      repoUrl: '#',
      tech: ['React', 'Vite', 'Tailwind'],
      year: 2025,
    },
    {
      id: 'p2',
      title: 'Attendance Tracker',
      description: 'Realtime attendance app using Firebase and React.',
      image: '',
      demoUrl: '#',
      repoUrl: '#',
      tech: ['React', 'Firebase', 'Firestore'],
      year: 2025,
    },
  ];

  return (
    <section id="projects" className="pt-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold neon-text">Projects</h2>
        <p className="mt-2 text-white/80">Selected work — click to view demo or code.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sample.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Sample usage:
// <ProjectsGrid projects={[{ id:'1', title:'My App', description:'...', image:'/img.png', demoUrl:'', repoUrl:'', tech:['React'] }]} />
