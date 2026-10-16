"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { getExperienceYearsLabel } from "@/lib/experience";

const roles = [
  "Shopify Plus Developer",
  "Solutions Architect",
  "eCommerce Technical Advisor",
  "Multi-store Architect",
  "Performance Auditor",
  "AI-Assisted Engineer",
];

const RESUME_URL = "https://drive.google.com/file/d/1q9N3qYrxZyAMsMyDJoCfKkoynBUP9SNa/view?usp=sharing";

const floatingEmojis = [
  { emoji: "🛒", x: "8%", y: "20%", delay: 0, size: "text-3xl" },
  { emoji: "⚡", x: "85%", y: "15%", delay: 0.5, size: "text-4xl" },
  { emoji: "🎨", x: "75%", y: "70%", delay: 1, size: "text-3xl" },
  { emoji: "🚀", x: "12%", y: "75%", delay: 1.5, size: "text-2xl" },
  { emoji: "🌐", x: "90%", y: "50%", delay: 0.3, size: "text-2xl" },
  { emoji: "💻", x: "5%", y: "45%", delay: 0.8, size: "text-3xl" },
  { emoji: "🔧", x: "80%", y: "35%", delay: 1.2, size: "text-2xl" },
  { emoji: "📦", x: "18%", y: "55%", delay: 0.6, size: "text-2xl" },
];

function useTypewriter(words: string[], speed = 80, deleteSpeed = 40, pause = 2200) {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const tick = useCallback(() => {
    const w = words[wordIdx];
    setText(deleting ? w.slice(0, text.length - 1) : w.slice(0, text.length + 1));
  }, [deleting, text, wordIdx, words]);

  useEffect(() => {
    const w = words[wordIdx];
    let t: NodeJS.Timeout;
    if (!deleting && text === w) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx((i) => (i + 1) % words.length);
    } else {
      t = setTimeout(tick, deleting ? deleteSpeed : speed);
    }
    return () => clearTimeout(t);
  }, [text, deleting, wordIdx, words, tick, speed, deleteSpeed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);
  const [mounted, setMounted] = useState(false);
  const [yearsExperience, setYearsExperience] = useState("0.0+");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setYearsExperience(getExperienceYearsLabel());
  }, []);

  return (
    <section id="top" className="relative min-h-screen flex items-center justify-center overflow-hidden dot-pattern">
      {/* Floating emojis */}
      {mounted &&
        floatingEmojis.map((item, i) => (
          <motion.div
            key={i}
            className={`absolute ${item.size} select-none pointer-events-none`}
            style={{ left: item.x, top: item.y }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + item.delay, type: "spring", stiffness: 200 }}
          >
            <motion.span
              className="inline-block animate-float-slow"
              style={{ animationDelay: `${item.delay}s` }}
            >
              {item.emoji}
            </motion.span>
          </motion.div>
        ))}

      {/* Colorful shapes */}
      <div className="absolute top-20 right-[15%] w-20 h-20 rounded-full bg-lime/20 animate-spin-slow" />
      <div className="absolute bottom-32 left-[10%] w-16 h-16 rounded-lg bg-coral/20 rotate-12 animate-float-slow" />
      <div className="absolute top-[40%] right-[8%] w-12 h-12 rounded-full bg-violet/20" />
      <div className="absolute top-[30%] left-[5%] w-10 h-10 rounded-full border-4 border-pink/20 animate-spin-slow" style={{ animationDuration: "15s" }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Availability sticker */}
        <motion.div
          initial={{ opacity: 0, y: 30, rotate: -5 }}
          animate={{ opacity: 1, y: 0, rotate: -2 }}
          transition={{ delay: 0.3, type: "spring" }}
          className="inline-block mb-8"
        >
          <span className="sticker bg-lime text-[#1a1a1a]">
            <span className="inline-block w-2 h-2 rounded-full bg-[#1a1a1a] mr-2 animate-pulse" />
            Open to Work
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.95]">
            <span className="inline-block">Hey</span>{" "}
            <motion.span
              className="inline-block origin-bottom-right animate-wave text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
            >
              👋
            </motion.span>
            <br />
            <span className="inline-block">I&apos;m{" "}</span>
            <span className="inline-block text-gradient-lime">Ankit</span>
          </h1>
        </motion.div>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 mb-8"
        >
          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1a1a1a] text-white font-mono text-sm sm:text-base">
            <span className="text-lime">~</span>
            <span className="text-white/50">$</span>
            <span>{typed}</span>
            <span className="w-0.5 h-5 bg-lime animate-pulse" />
          </div>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-lg sm:text-xl text-text-muted max-w-2xl mx-auto mb-6 leading-relaxed"
        >
          I build and architect <span className="font-bold text-text">Shopify Plus stores</span> for global brands —
          and help teams make the right technical calls: audits, roadmaps, performance.
          Fast. Scalable. <span className="font-bold text-text">Revenue-ready.</span>
        </motion.p>

        {/* Capability pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {[
            { label: "Shopify Plus", color: "bg-lime/20 text-[#1a1a1a] border-lime" },
            { label: "Solutions Architect", color: "bg-violet/20 text-violet border-violet/40" },
            { label: "Shopify Functions", color: "bg-cyan/20 text-[#1a1a1a] border-cyan/40" },
            { label: "Store Audits", color: "bg-coral/20 text-[#1a1a1a] border-coral/40" },
            { label: "AI-Assisted Dev", color: "bg-pink/20 text-[#1a1a1a] border-pink/40" },
          ].map((pill, i) => (
            <motion.span
              key={pill.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.15 + i * 0.07, type: "spring", stiffness: 300 }}
              whileHover={{ scale: 1.08, rotate: 2 }}
              whileTap={{ scale: 0.95 }}
              className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold border-2 cursor-default select-none ${pill.color}`}
            >
              {pill.label}
            </motion.span>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            as="a"
            href="#work"
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-lime rounded-xl"
          >
            See My Work ↓
          </MagneticButton>
          <MagneticButton
            as="a"
            href="#contact"
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-white rounded-xl"
          >
            Let&apos;s Chat 💬
          </MagneticButton>
          <MagneticButton
            as="a"
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-cyan/30 rounded-xl"
          >
            View Resume 📄
          </MagneticButton>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
        >
          {[
            { value: "30+", label: "Projects Shipped" },
            { value: yearsExperience, label: "Years Experience" },
            { value: "🌍", label: "India · Europe · Global" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.6 + i * 0.1, type: "spring", stiffness: 200 }}
              className="text-center"
            >
              <p className="text-3xl sm:text-4xl font-bold text-text">{stat.value}</p>
              <p className="text-xs sm:text-sm text-text-muted font-mono mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-20"
        >
          <motion.a
            href="#about"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex flex-col items-center gap-2 text-text-muted text-sm font-mono hover:text-text transition-colors cursor-pointer"
            data-hover
          >
            <span>scroll down</span>
            <span className="text-lg">↓</span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
