

import React from 'react';

export default function ResumeSection({ resumeUrl = '/resume.pdf', highlights = [], embed = false }) {
  const defaultHighlights = [
    '5+ years building responsive web apps',
    'React, TypeScript, TailwindCSS, Firebase',
    'Performance-first and accessibility-minded',
  ];
  const list = highlights.length ? highlights : defaultHighlights;

  return (
    <section id="resume" className="pt-24">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold neon-text">Resume</h2>
        <p className="mt-2 text-white/80">Download my resume or view it online.</p>

        <div className="mt-6 flex flex-col md:flex-row items-start gap-6">
          <div className="flex-1">
            <ul className="list-disc pl-5 space-y-2 text-white/80">
              {list.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3">
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-md neon-hover border border-white/10">View Online</a>
              <a href={resumeUrl} download className="px-4 py-2 rounded-md bg-white/5">Download Resume</a>
            </div>
          </div>

          {embed && (
            <div className="w-full md:w-96 h-64 border border-white/8 rounded-lg overflow-hidden">
              <iframe title="resume-preview" src={resumeUrl} className="w-full h-full" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
