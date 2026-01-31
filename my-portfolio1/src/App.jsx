// src/App.jsx
import React from "react";

import Navbar from "./components/Step3_MobileNavbar";
import MotionBackground from "./components/Step8_MotionBackground";
import ScrollProgress from "./components/Step9_ScrollProgress";

// keep AnimatedSection for reveal wrappers
import AnimatedSection from "./components/Step1_FramerMotion_Animations";

// use your real About component (was in components/ui/About.jsx)
import About from "./components/About";

import HeroSection from "./components/Step4_HeroSection";
import SkillsGrid from "./components/Step5_SkillsGrid";
import ProjectsGrid from "./components/Step2_ProjectCards";
import Timeline from "./components/Step6_Timeline";
import ResumeSection from "./components/Step10_ResumeSection";
import ContactForm from "./components/Step7_ContactForm";

// Read Vite env safely
const {
  VITE_EMAILJS_SERVICE_ID = "",
  VITE_EMAILJS_TEMPLATE_ID = "",
  VITE_EMAILJS_USER_ID = "",
} = import.meta.env;

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050510] via-[#070718] to-[#000000] text-white">
      {/* Motion background sits behind everything */}
      <MotionBackground particleCount={60} />

      {/* Thin progress bar (optional showPercent) */}
      <ScrollProgress showPercent={false} />

      {/* Fixed navbar — only one instance */}
      <Navbar />

      {/* Main content */}
      <main className="pt-16">
        {/* Hero */}
        <HeroSection
          name="Your Name"
          role="Frontend Developer"
          resumeUrl="/resume.pdf"
          socials={[
            { name: "GitHub", url: "https://github.com/yourusername", icon: <>GH</> },
          ]}
        />

        {/* About — render your real About component (no duplicate nav) */}
        <AnimatedSection id="about">
          <About />
        </AnimatedSection>

        {/* Skills */}
        <AnimatedSection id="skills">
          <SkillsGrid />
        </AnimatedSection>

        {/* Projects */}
        <AnimatedSection id="projects">
          <ProjectsGrid
            projects={[
              {
                id: "p1",
                title: "Portfolio Website",
                description: "Minimal portfolio built with React, Vite and Tailwind.",
                image: "/screenshots/portfolio.png",
                demoUrl: "https://your-demo.com",
                repoUrl: "https://github.com/yourusername/portfolio",
                tech: ["React", "Vite", "Tailwind"],
                year: 2025,
              },
            ]}
          />
        </AnimatedSection>

        {/* Timeline */}
        <AnimatedSection id="timeline">
          <Timeline
            items={[
              { id: 1, year: "2025", title: "Frontend Developer", subtitle: "Company A", description: "Built user-facing features.", type: "work" },
              { id: 2, year: "2023", title: "BSc Computer Science", subtitle: "University X", description: "Graduated with honors.", type: "edu" },
            ]}
          />
        </AnimatedSection>

        {/* Resume */}
        <AnimatedSection id="resume">
          <ResumeSection resumeUrl="/resume.pdf" embed={false} />
        </AnimatedSection>

        {/* Contact */}
        <AnimatedSection id="contact">
          <ContactForm
            emailjsServiceId={VITE_EMAILJS_SERVICE_ID}
            emailjsTemplateId={VITE_EMAILJS_TEMPLATE_ID}
            emailjsUserId={VITE_EMAILJS_USER_ID}
          />
        </AnimatedSection>

        {/* Footer */}
        <footer className="mt-16 pb-12 text-center text-sm text-white/70">
          Built with ❤️ — Yash Rajbhar
        </footer>
      </main>
    </div>
  );
}
