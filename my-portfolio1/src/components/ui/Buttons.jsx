// src/components/ui/Button.jsx
import React from "react";
import { motion } from "framer-motion";

/**
 * Props:
 * - children: label
 * - href: (optional) if present renders <a> otherwise <button>
 * - external: boolean -> if true, anchor opens in new tab with rel noopener
 * - variant: "primary" | "secondary" | "ghost"
 * - className: extra tailwind classes
 * - onClick: handler for button
 */
export default function Button({
  children,
  href,
  external = false,
  variant = "primary",
  className = "",
  onClick,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-md transition-all focus:outline-none select-none";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#00fff9] to-[#ff00ff] text-black shadow-[0_8px_30px_rgba(0,255,249,0.12)]",
    secondary:
      "bg-[#111122] border border-[#00fff9]/30 text-[#00fff9] shadow-[0_6px_20px_rgba(0,255,249,0.06)]",
    ghost:
      "bg-transparent text-[#00fff9] hover:text-[#ff00ff] hover:shadow-[0_0_20px_#00fff9]",
  };

  // sizes: consistent padding for mobile-first
  const size = "px-4 py-2 text-sm sm:text-base";

  const composed = `${base} ${variants[variant] || variants.primary} ${size} ${className}`;

  const whileHover = { scale: 1.06, y: -2, boxShadow: "0 10px 30px rgba(0,0,0,0.12)" };
  const whileTap = { scale: 0.97, y: 0 };

  // link
  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={composed}
        whileHover={whileHover}
        whileTap={whileTap}
        onClick={onClick}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  // button
  return (
    <motion.button
      type="button"
      className={composed}
      whileHover={whileHover}
      whileTap={whileTap}
      onClick={onClick}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
