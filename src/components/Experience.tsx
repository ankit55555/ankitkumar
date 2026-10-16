"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const experiences = [
  {
    role: "Senior Web Developer · Solutions Architect",
    company: "Tenovia",
    period: "Sep 2025 — Present",
    emoji: "🚀",
    color: "bg-lime",
    points: [
      "Solutions Architect across Shopify Plus accounts (Jack & Jones India, Vero Moda India, Taruni) — scoping projects, owning technical roadmaps & advising stakeholders",
      "Architected a shared Shopify Plus codebase now powering 4 Bestseller storefronts, cutting setup time for sister sites",
      "Benchmarked Jack & Jones India PageSpeed against Levi's & Pepe Jeans; identified and prioritised performance bottlenecks",
      "Designed a Shopify Functions enforcement layer restricting app-exclusive coupons to app users; audited discount configurations",
      "Assessed multi-store architecture for a potential US expansion; set up international stores with multi-currency & payment gateways",
      "Own GitHub repos, code reviews & deployments; use Cursor & Claude to plan architecture, scaffold code and speed up reviews",
    ],
    current: true,
  },
  {
    role: "Frontend Developer",
    company: "dear digital",
    period: "Jul 2022 — Sep 2025",
    emoji: "💼",
    color: "bg-violet",
    points: [
      "Built and optimised Shopify & Shopify Plus stores for international clients, including Jeune Premier (37 countries) and David Gotlib",
      "Developed fully custom OS 2.0 themes in Liquid, JavaScript & Tailwind CSS — pixel-accurate from Figma, built to be maintained",
      "Integrated and evaluated third-party apps & services: Klaviyo, Appstle Subscriptions, CRMs, GA4 & Shopify APIs",
      "Improved site speed, mobile responsiveness & Core Web Vitals; applied on-page SEO and tracked results in Search Console",
      "Trained clients on post-launch store management and proactively resolved issues to reduce project risk & delays",
    ],
    current: false,
  },
  {
    role: "Web Dev Intern → Full-Time",
    company: "dear digital",
    period: "Dec 2021 — Jun 2022",
    emoji: "🌱",
    color: "bg-cyan",
    points: [
      "Ramped up on Shopify Liquid, theme architecture & eCommerce fundamentals in under 3 months",
      "Contributed production-ready code from day one — fast-tracked to full-time for performance 🎉",
    ],
    current: false,
  },
  {
    role: "Python & ML Intern",
    company: "Grroom",
    period: "Jul 2021 — Oct 2021",
    emoji: "🤖",
    color: "bg-coral",
    points: [
      "Built web scrapers & data pipelines to feed ML model training for product recommendation research",
      "Strengthened core CS fundamentals — Python, data analysis, and automation scripting",
    ],
    current: false,
  },
];

const education = {
  degree: "B.E. — Information Technology",
  school: "VCET, Mumbai University",
  period: "2018 — 2022",
  cgpa: "7.86",
};

const certs = [
  {
    title: "Upgrade Shopify Checkout",
    from: "Shopify",
    url: "https://www.credly.com/badges/dc31b994-6ad7-4822-9011-8e0ac766f492",
    emoji: "🏅",
  },
  {
    title: "JavaScript Full Stack (MERN)",
    from: "StackRoute Learning",
    url: "https://drive.google.com/file/d/1_ZXbqk4os_qDrCvuApu5QI6qOoUaS14m/view",
    emoji: "📜",
  },
];

function TimelineCard({
  exp,
  index,
  isInView,
}: {
  exp: (typeof experiences)[0];
  index: number;
  isInView: boolean;
}) {
  const [expanded, setExpanded] = useState(exp.current);

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.15 * index, type: "spring", stiffness: 150, damping: 20 }}
      onClick={() => setExpanded(!expanded)}
      className={`brutal-card p-5 sm:p-6 ${exp.color}/10 select-none`}
      data-hover
    >
      <div className="flex items-start gap-3">
        <span className="text-3xl shrink-0">{exp.emoji}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-bold text-text">{exp.role}</h3>
            {exp.current && (
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-lime text-[#1a1a1a] border-2 border-[#1a1a1a]">
                NOW
              </span>
            )}
          </div>
          <p className="text-sm text-text-muted mt-0.5">
            {exp.company} · <span className="font-mono text-xs">{exp.period}</span>
          </p>

          <motion.div
            initial={false}
            animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <ul className="mt-3 space-y-1.5">
              {exp.points.map((p) => (
                <li key={p} className="text-sm text-text-muted flex items-start gap-2">
                  <span className="text-lime font-bold mt-0.5">→</span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>

          <button className="text-xs font-mono text-text-muted mt-2 hover:text-text transition-colors">
            {expanded ? "collapse ↑" : "expand ↓"}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="relative py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="sticker bg-cyan/20 text-cyan mb-4 inline-block">My Journey</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mt-4">
            Where I&apos;ve been
            <br />
            <span className="text-gradient-lime">&amp; what I did</span>{" "}
            <span className="text-4xl">📍</span>
          </h2>
          <p className="text-text-muted mt-3 text-sm font-mono">
            Click cards to expand / collapse →
          </p>
        </motion.div>

        <div className="grid gap-4 mb-12">
          {experiences.map((exp, i) => (
            <TimelineCard key={exp.company + exp.period} exp={exp} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Education + Certs side by side */}
        <div className="grid sm:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, type: "spring" }}
            className="brutal-card p-5 sm:p-6 bg-yellow/10"
          >
            <span className="text-3xl mb-3 block">🎓</span>
            <h3 className="font-bold text-text">{education.degree}</h3>
            <p className="text-sm text-text-muted">{education.school}</p>
            <p className="text-xs font-mono text-text-muted mt-1">{education.period}</p>
            <div className="mt-3 sticker bg-yellow/20 text-yellow inline-block text-xs">
              CGPA: {education.cgpa}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, type: "spring" }}
            className="brutal-card p-5 sm:p-6 bg-pink/10"
          >
            <span className="text-3xl mb-3 block">🏆</span>
            <h3 className="font-bold text-text mb-3">Certifications</h3>
            <div className="space-y-3">
              {certs.map((c) => (
                <a
                  key={c.title}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 group"
                  data-hover
                >
                  <span className="text-lg">{c.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-text group-hover:text-gradient-lime transition-all">
                      {c.title}
                    </p>
                    <p className="text-xs text-text-muted">{c.from}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
