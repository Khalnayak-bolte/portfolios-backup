// src/components/Step3_MobileNavbar.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { HiMenu, HiX } from "react-icons/hi";
import { FaSun, FaMoon } from "react-icons/fa";

const NAV_ITEMS = ["Home", "About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => (localStorage.getItem("theme") || "dark"));

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed top-0 left-0 w-full z-50"
      role="navigation"
    >
      <div className="backdrop-blur-lg bg-white/6 dark:bg-black/6 border-b border-white/6">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold neon-text">YourName</h1>
          </div>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-6 text-base">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth
                  duration={600}
                  offset={-72}
                  className="nav-link neon-underline"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
              aria-label="Toggle theme"
              className="p-2 rounded-md bg-white/10 dark:bg-white/5 hover:bg-white/12 transition"
            >
              {theme === "dark" ? <FaSun /> : <FaMoon />}
            </button>

            <button
              onClick={() => setOpen((s) => !s)}
              aria-label="Open menu"
              className="p-2 rounded-md md:hidden bg-white/6 dark:bg-black/6"
            >
              {open ? <HiX size={22} /> : <HiMenu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile panel */}
      <div className={`md:hidden transition-transform ${open ? "block" : "hidden"}`}>
        <div className="px-6 pb-6 bg-white/6 dark:bg-black/6 border-b border-white/6">
          <ul className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <Link
                  to={item.toLowerCase()}
                  smooth
                  duration={600}
                  offset={-72}
                  onClick={() => setOpen(false)}
                  className="block py-2 neon-underline"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
