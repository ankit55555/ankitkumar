"use client";

import { motion, useInView, Reorder } from "framer-motion";
import { useRef, useState } from "react";

const marqueeItems = [
  "Shopify", "React", "Next.js", "Liquid", "JavaScript", "Tailwind",
  "HTML5", "CSS3", "Git", "Figma", "SEO", "Performance",
  "Shopify Plus", "Node.js", "TypeScript", "REST APIs",
];

const draggableSkills = [
  { label: "Shopify Plus", color: "bg-lime/20 border-lime/40", emoji: "🛍️" },
  { label: "Liquid", color: "bg-violet/20 border-violet/40", emoji: "💧" },
  { label: "React", color: "bg-cyan/20 border-cyan/40", emoji: "⚛️" },
  { label: "Next.js", color: "bg-text/10 border-text/20", emoji: "▲" },
  { label: "JavaScript", color: "bg-yellow/20 border-yellow/40", emoji: "🟨" },
  { label: "Tailwind CSS", color: "bg-cyan/20 border-cyan/40", emoji: "🎨" },
  { label: "HTML5", color: "bg-coral/20 border-coral/40", emoji: "📄" },
  { label: "CSS3", color: "bg-violet/20 border-violet/40", emoji: "🖌️" },
  { label: "Git", color: "bg-coral/20 border-coral/40", emoji: "🌿" },
  { label: "SEO", color: "bg-lime/20 border-lime/40", emoji: "📈" },
  { label: "Lighthouse", color: "bg-coral/20 border-coral/40", emoji: "🏎️" },
  { label: "Figma", color: "bg-pink/20 border-pink/40", emoji: "🎯" },
  { label: "Shopify Functions", color: "bg-lime/20 border-lime/40", emoji: "⚡" },
  { label: "Theme Dev", color: "bg-violet/20 border-violet/40", emoji: "🧩" },
  { label: "Store Migration", color: "bg-yellow/20 border-yellow/40", emoji: "🔄" },
  { label: "App Integrations", color: "bg-cyan/20 border-cyan/40", emoji: "🔌" },
  { label: "AI Tools", color: "bg-pink/20 border-pink/40", emoji: "🤖" },
  { label: "Automation", color: "bg-lime/20 border-lime/40", emoji: "⚙️" },
];

function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden py-4 -mx-6 relative">
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-bg to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-bg to-transparent z-10" />
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-4 text-4xl sm:text-5xl md:text-6xl font-bold text-card-border select-none"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStack() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [skills, setSkills] = useState(draggableSkills);

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6 overflow-hidden" ref={ref}>
      {/* Marquee background */}
      <Marquee />

      <div className="max-w-5xl mx-auto mt-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="sticker bg-lime/20 text-lime mb-4 inline-block">Tech Stack</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mt-4">
            My toolkit
            <br />
            <span className="text-gradient-coral">drag &apos;em around!</span>{" "}
            <span className="text-3xl">🧰</span>
          </h2>
          <p className="text-text-muted mt-3 text-sm font-mono">
            ↕ Drag to reorder your favorites
          </p>
        </motion.div>

        <Reorder.Group
          axis="y"
          values={skills}
          onReorder={setSkills}
          className="flex flex-wrap gap-3"
        >
          {skills.map((skill, i) => (
            <Reorder.Item
              key={skill.label}
              value={skill}
              whileDrag={{ scale: 1.1, rotate: 3, zIndex: 50 }}
              className={`${skill.color} border-2 rounded-xl px-4 py-2.5 font-semibold text-text text-sm flex items-center gap-2 select-none shadow-sm hover:shadow-md transition-shadow`}
              data-hover
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.03 * i, type: "spring", stiffness: 300 }}
            >
              <span>{skill.emoji}</span>
              {skill.label}
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>
    </section>
  );
}
