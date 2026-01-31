// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-scroll";
import {
  FaSun,
  FaMoon,
  FaHome,
  FaUser,
  FaCode,
  FaProjectDiagram,
  FaEnvelope,
} from "react-icons/fa";

/**
 * Clean, accessible Navbar with:
 * - fixed transparent layout
 * - center-aligned nav links
 * - animated underline (requires .nav-link CSS in index.css)
 * - aria attributes and keyboard focusability
 * - theme toggle button on the right
 *
 * Make sure your index.css contains the .nav-link/.nav-link::after rules (I provided them earlier).
 */
export default function Navbar({ theme, setTheme }) {
  const [active, setActive] = useState("home");

  const links = [
    { id: "home", label: "Home", icon: <FaHome /> },
    { id: "about", label: "About", icon: <FaUser /> },
    { id: "skills", label: "Skills", icon: <FaCode /> },
    { id: "projects", label: "Projects", icon: <FaProjectDiagram /> },
    { id: "contact", label: "Contact", icon: <FaEnvelope /> },
  ];

  const toggleTheme = () => {
    if (!setTheme) return;
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 top-0 z-[99999] flex items-center"
      style={{
        height: "72px",
        backgroundColor: "transparent",
        WebkitBackfaceVisibility: "hidden",
        backdropFilter: "blur(6px)",
        borderBottom: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between w-full">
        {/* left spacer for balanced layout */}
        <div aria-hidden className="w-6" />

        {/* center nav links */}
        <ul
          className="flex items-center gap-6 m-0 p-0"
          style={{ listStyle: "none", margin: 0, padding: 0 }}
        >
          {links.map((item) => (
            <li key={item.id} style={{ listStyle: "none" }}>
              <Link
                to={item.id}
                spy
                smooth
                offset={-72}
                duration={450}
                onSetActive={() => setActive(item.id)}
                className={`nav-link inline-flex items-center gap-2 text-sm sm:text-base focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded ${
                  active === item.id ? "active text-cyan-400" : "text-gray-300 hover:text-cyan-300"
                }`}
                role="link"
                tabIndex={0}
                aria-current={active === item.id ? "page" : undefined}
              >
                <span className="text-lg" aria-hidden>
                  {item.icon}
                </span>
                <span className="hidden xs:inline">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>

        {/* right: theme toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title="Toggle theme"
            className="p-2 rounded-md transition-colors hover:bg-white/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
          >
            {theme === "dark" ? (
              <FaSun className="text-yellow-300" aria-hidden />
            ) : (
              <FaMoon className="text-gray-800" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}
