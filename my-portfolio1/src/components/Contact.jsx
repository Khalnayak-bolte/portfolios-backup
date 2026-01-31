// src/components/Contact.jsx
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import NeonBackground from "./NeonBackground";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const shouldReduceMotion = useReducedMotion();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    // basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2200);
      return;
    }

    setStatus("sending");

    // simulate network send
    setTimeout(() => {
      setStatus("success");
      // clear inputs after success
      setForm({ name: "", email: "", message: "" });
      // hide success message after 3s
      setTimeout(() => setStatus("idle"), 3000);
    }, 900);
  };

  const inputBase =
    "w-full p-3 rounded-md bg-[#111122] border border-[#00fff9]/40 text-white focus:outline-none placeholder-gray-500 transition duration-300";

  return (
    <section
      id="contact"
      className="min-h-screen flex flex-col justify-center items-center py-20 px-6 bg-[#0a0a0f] relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <NeonBackground />

      <motion.div
        className="relative z-10 w-full max-w-2xl text-center"
        initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
        whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* Section Title */}
        <h2 id="contact-heading" className="text-4xl md:text-5xl font-extrabold mb-6 text-[#00fff9] drop-shadow-[0_0_10px_#00fff9]">
          Get In <span className="text-[#ff00ff]">Touch</span>
        </h2>

        {/* Divider */}
        <motion.div
          className="w-24 h-1 mx-auto mb-6 bg-gradient-to-r from-[#ff00ff] to-[#00fff9] rounded-full shadow-[0_0_20px_#00fff9]"
          initial={shouldReduceMotion ? {} : { scaleX: 0 }}
          whileInView={shouldReduceMotion ? {} : { scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />

        <p className="text-gray-400 mb-8 text-lg max-w-xl mx-auto leading-relaxed">
          Have a project in mind or want to collaborate? Drop me a message —
          I’m always open to discussing creative ideas and opportunities.
        </p>

        {/* CONTACT FORM */}
        <form className="space-y-6 mb-8" onSubmit={onSubmit} noValidate>
          <div className="flex flex-col gap-4">
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              aria-label="Your name"
              type="text"
              placeholder="Your Name"
              className={inputBase}
              required
            />
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              aria-label="Your email"
              type="email"
              placeholder="Your Email"
              className={inputBase}
              required
            />
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              aria-label="Your message"
              placeholder="Your Message"
              rows="5"
              className={inputBase}
              required
            />
          </div>

          {/* NEON SEND MESSAGE BUTTON (consistent with all other neon buttons) */}
          <div className="flex justify-center mt-6">
            <div className="neon-wrapper w-full sm:w-auto">
              <button
                type="submit"
                className="neon-btn w-full sm:w-auto text-center"
                aria-live="polite"
                aria-busy={status === "sending"}
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "🚀 Send Message"}
              </button>
            </div>
          </div>
        </form>

        {/* Success / Error microcopy */}
        <div className="min-h-[36px]">
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36 }}
              className="inline-block px-4 py-2 rounded-md bg-green-800/60 text-green-200 font-medium"
              role="status"
            >
              Message queued — I’ll get back to you soon!
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36 }}
              className="inline-block px-4 py-2 rounded-md bg-red-800/60 text-red-200 font-medium"
              role="alert"
            >
              Please fill all fields before sending.
            </motion.div>
          )}
        </div>

        {/* CONTACT DETAILS (kept concise) */}
        <div className="mt-8 text-left bg-[#0b0b10]/50 border border-[#00fff9]/20 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-[#00fff9] mb-4">Contact Details</h3>
          <ul className="space-y-3 text-gray-300">
            <li>
              <strong>📞 Phone:</strong>{" "}
              <a href="tel:+919029703989" className="underline hover:text-[#00fff9]">
                +91 90297 03989
              </a>
            </li>
            <li>
              <strong>📧 Email:</strong>{" "}
              <a href="mailto:yashrajbhar41@gmail.com" className="underline hover:text-[#00fff9]">
                yashrajbhar41@gmail.com
              </a>
            </li>
            <li>
              <strong>💼 LinkedIn:</strong>{" "}
              <a href="https://www.linkedin.com/in/yash-rajbhar-5b6b622a3/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#00fff9]">
                Yash Rajbhar
              </a>
            </li>
            <li>
              <strong>🐙 GitHub:</strong>{" "}
              <a href="https://github.com/Khalnayak-bolte" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#00fff9]">
                github.com/Khalnayak-bolte
              </a>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="relative z-10 mt-20 text-gray-500 text-sm text-center">
        <p>
          © {new Date().getFullYear()} <span className="text-[#00fff9] font-semibold">Yash Rajbhar</span> — Built with ❤️ using React + Tailwind CSS.
        </p>
      </footer>
    </section>
  );
}
