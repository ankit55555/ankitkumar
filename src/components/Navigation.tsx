"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "./MagneticButton";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Say Hi", href: "#contact" },
];

const RESUME_URL = "https://drive.google.com/file/d/1q9N3qYrxZyAMsMyDJoCfKkoynBUP9SNa/view?usp=sharing";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      setTime(
        new Date().toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        })
      );
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.5 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          scrolled ? "top-3" : "top-5"
        }`}
      >
        <nav className="flex items-center gap-1 px-2 py-2 rounded-full bg-white/80 backdrop-blur-xl border-2 border-[#1a1a1a] shadow-[4px_4px_0_#1a1a1a]">
          <a
            href="#top"
            className="px-3 py-1.5 rounded-full bg-[#1a1a1a] text-white font-bold text-sm mr-1"
            data-hover
          >
            AC
          </a>

          <div className="hidden md:flex items-center gap-0.5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-hover
                className="px-3 py-1.5 rounded-full text-sm font-medium text-[#1a1a1a] hover:bg-lime/20 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              data-hover
              className="px-3 py-1.5 rounded-full text-sm font-medium text-[#1a1a1a] hover:bg-cyan/20 transition-colors"
            >
              Resume
            </a>
          </div>

          <span className="hidden lg:block px-3 py-1 text-xs font-mono text-text-muted">
            {time} IST
          </span>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden px-3 py-1.5 text-sm font-bold"
            data-hover
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-lg flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08, type: "spring", stiffness: 200 }}
                onClick={() => setMobileOpen(false)}
                className="text-4xl font-bold text-text hover:text-lime transition-colors"
                data-hover
              >
                {link.label}
              </motion.a>
            ))}
            <motion.a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: links.length * 0.08, type: "spring", stiffness: 200 }}
              onClick={() => setMobileOpen(false)}
              className="text-4xl font-bold text-text hover:text-cyan transition-colors"
              data-hover
            >
              Resume
            </motion.a>
            <MagneticButton
              as="a"
              href="#contact"
              className="mt-4 sticker bg-lime text-[#1a1a1a]"
              onClick={() => setMobileOpen(false)}
            >
              Let&apos;s Talk →
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
