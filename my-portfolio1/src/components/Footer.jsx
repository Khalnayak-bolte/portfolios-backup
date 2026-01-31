// src/components/Footer.jsx
import { FaLinkedin, FaGithub, FaArrowUp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="w-full py-10 sm:py-12 bg-transparent relative border-t border-[#00fff9]/8"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Neon divider */}
        <div className="h-[2px] w-full mb-6 bg-gradient-to-r from-[#ff00ff] via-[#00fff9] to-[#ff00ff] rounded" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Left: Title + short text */}
          <div className="text-center md:text-left">
            <h4 className="text-lg font-semibold text-[#00fff9]">Connect With Me</h4>
            <p className="text-sm text-gray-400 mt-2">Let's build something amazing together.</p>
          </div>

          {/* Right: Social icons + scroll-to-top + copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-end">
            <div className="flex items-center gap-4">
              {/* LinkedIn - floaty for subtle motion */}
              <motion.div whileHover={{ scale: 1.06 }} className="neon-wrapper floaty" title="LinkedIn">
                <a
                  href="https://www.linkedin.com/in/yash-rajbhar-5b6b622a3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-btn flex items-center justify-center text-xl p-3"
                  aria-label="Open LinkedIn (new tab)"
                >
                  <FaLinkedin aria-hidden />
                </a>
              </motion.div>

              {/* GitHub */}
              <motion.div whileHover={{ scale: 1.06 }} className="neon-wrapper" title="GitHub">
                <a
                  href="https://github.com/Khalnayak-bolte"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-btn flex items-center justify-center text-xl p-3"
                  aria-label="Open GitHub (new tab)"
                >
                  <FaGithub aria-hidden />
                </a>
              </motion.div>

              {/* Scroll to top */}
              <motion.div whileHover={{ scale: 1.06 }} className="neon-wrapper" title="Scroll to top">
                <button
                  onClick={scrollToTop}
                  className="neon-btn flex items-center justify-center text-xl p-3"
                  aria-label="Scroll to top"
                >
                  <FaArrowUp aria-hidden />
                </button>
              </motion.div>
            </div>

            <div className="text-center sm:text-right">
              <p className="text-sm text-gray-300">
                © {year} <span className="text-[#00fff9] font-semibold">Yash Rajbhar</span>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Built with <span className="text-[#ff00ff] font-semibold">React</span> +{" "}
                <span className="text-[#00fff9] font-semibold">Tailwind</span> · Hosted on{" "}
                <span className="text-[#ff00ff] font-semibold">Firebase</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom note */}
        <div className="mt-6 text-xs text-gray-500 text-center">
          Design inspired by cyberpunk neon aesthetics — responsive & accessible.
        </div>
      </div>
    </footer>
  );
}
