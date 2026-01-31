import { motion } from "framer-motion";

export default function NeonBackground() {
  const particles = Array.from({ length: 20 });

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Neon radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,255,0.05),rgba(0,0,0,1))]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(180deg,rgba(255,0,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] opacity-10" />

      {/* Floating particles */}
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#00fff9] rounded-full shadow-[0_0_8px_#00fff9]"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.4,
            scale: Math.random() * 1.2,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
            opacity: [0.2, 0.8, 0.2],
          }}
          transition={{
            duration: 8 + Math.random() * 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
