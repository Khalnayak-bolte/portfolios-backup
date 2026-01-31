

import React from 'react';
import { motion } from 'framer-motion';

function TimelineItem({ item, index }) {
  const isLeft = index % 2 === 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative w-full md:w-1/2 ${isLeft ? 'md:pr-8 md:pl-0' : 'md:pl-8 md:pr-0'}`}
    >
      <div className="bg-white/4 border border-white/8 rounded-lg p-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-sm text-white/70">{item.year}</div>
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <div className="text-sm text-white/70">{item.subtitle}</div>
          </div>
        </div>
        <p className="mt-2 text-sm text-white/80">{item.description}</p>
      </div>

      {/* Marker for timeline */}
      <div className={`hidden md:block absolute top-4 ${isLeft ? 'right-[-18px]' : 'left-[-18px]'}`}>
        <div className="w-4 h-4 rounded-full bg-cyan-400 shadow-neon" />
      </div>
    </motion.div>
  );
}

export default function Timeline({ items = [] }) {
  const sample = items.length ? items : [
    { id: 1, year: '2025', title: 'Frontend Developer', subtitle: 'Company A', description: 'Built user-facing features and improved performance.', type: 'work' },
    { id: 2, year: '2023', title: "BSc Computer Science", subtitle: 'University X', description: 'Graduated with honors.', type: 'edu' },
  ];

  return (
    <section id="timeline" className="pt-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold neon-text">Timeline</h2>
        <p className="mt-2 text-white/80">A brief timeline of my experience and education.</p>

        <div className="mt-8 md:grid md:grid-cols-2 md:gap-6">
          {/* Left & Right columns for timeline */}
          <div className="md:col-span-2 relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-px bg-white/6" />

            <div className="space-y-8">
              {sample.map((it, idx) => (
                <div key={it.id} className="flex md:items-start md:justify-between">
                  <div className={`w-full md:w-1/2 ${idx % 2 === 0 ? 'md:pr-8 md:order-1' : 'md:pl-8 md:order-2'}`}>
                    <TimelineItem item={it} index={idx} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
