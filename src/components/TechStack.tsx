"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const marqueeItems = [
  "Shopify Plus", "Liquid", "Shopify Functions", "Checkout Extensions", "React", "Next.js",
  "Node.js", "TypeScript", "JavaScript", "Tailwind", "Core Web Vitals", "SEO",
  "Shopify Markets", "Git", "Figma", "Cursor AI", "Claude AI",
];

const skillGroups = [
  {
    title: "Shopify Platform",
    emoji: "🛍️",
    color: "bg-lime/15",
    skills: [
      "Shopify Plus",
      "Liquid / OS 2.0 themes",
      "Shopify Functions",
      "Checkout UI Extensions",
      "Shopify Markets",
      "Custom apps",
      "Multi-store architecture",
      "Store migration",
    ],
  },
  {
    title: "Frontend",
    emoji: "🎨",
    color: "bg-cyan/15",
    skills: ["JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "HTML / CSS", "Figma to code"],
  },
  {
    title: "Backend & Integrations",
    emoji: "🔌",
    color: "bg-violet/15",
    skills: ["Node.js", "Shopify APIs", "ERP & CRM integrations", "Klaviyo", "Appstle Subscriptions", "GA4"],
  },
  {
    title: "Performance & SEO",
    emoji: "🏎️",
    color: "bg-coral/15",
    skills: ["Core Web Vitals", "Lighthouse / PageSpeed", "Competitor benchmarking", "Technical SEO", "Structured data", "Search Console"],
  },
  {
    title: "Leadership & Delivery",
    emoji: "🧭",
    color: "bg-yellow/15",
    skills: ["Solution architecture", "Store audits", "Technical roadmaps", "Estimates & scoping", "Code reviews", "Git / GitHub"],
  },
];

function Marquee() {
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <div className="overflow-hidden py-4 -mx-6 relative" aria-hidden>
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

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6 overflow-hidden" ref={ref}>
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
            What I work
            <br />
            <span className="text-gradient-coral">with every day</span> <span className="text-3xl">🧰</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-4">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, type: "spring", stiffness: 200, damping: 22 }}
              className={`brutal-card p-5 sm:p-6 ${group.color} ${i === 0 ? "sm:col-span-2" : ""}`}
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl" aria-hidden>
                  {group.emoji}
                </span>
                <h3 className="font-bold text-text text-lg">{group.title}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-white/70 border-2 border-[#1a1a1a] text-sm font-semibold text-text"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* AI Workflow card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, type: "spring" }}
          className="mt-8 brutal-card p-6 bg-linear-to-r from-violet/10 to-pink/10 border-2 border-[#1a1a1a]"
        >
          <div className="flex items-start gap-4">
            <span className="text-4xl shrink-0" aria-hidden>
              🧠
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <h3 className="font-bold text-text text-lg">AI-Assisted Workflow</h3>
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-violet/20 text-violet border-2 border-violet/40">
                  Daily Driver
                </span>
              </div>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                I use AI across my development routine — from planning &amp; architecture to scaffolding &amp; code review.
                It lets me ship faster and spend more time on the decisions that matter.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  { emoji: "🖱️", name: "Cursor AI", desc: "Code generation & refactoring" },
                  { emoji: "🤖", name: "Claude AI", desc: "Planning, architecture & review" },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/60 border-2 border-[#1a1a1a] text-sm"
                  >
                    <span className="text-lg" aria-hidden>
                      {tool.emoji}
                    </span>
                    <div>
                      <p className="font-bold text-text text-xs">{tool.name}</p>
                      <p className="text-text-muted text-xs">{tool.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
