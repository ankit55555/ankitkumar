"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  location: string;
  emoji: string;
  color: string;
  points: string[];
  current?: boolean;
  promoted?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    role: "Lead Developer · Solutions Architect",
    company: "Tenovia",
    period: "Oct 2026 — Present",
    location: "Bengaluru · Remote",
    emoji: "🚀",
    color: "bg-lime",
    points: [
      "Lead developer & Solutions Architect across Tenovia's Shopify Plus accounts — Jack & Jones India, Vero Moda India & Taruni. Own technical roadmaps, scoping and delivery",
      "Architected a shared Shopify Plus codebase now powering 4 Bestseller India storefronts, cutting setup time for each new sister store",
      "Designed a Shopify Functions enforcement layer restricting app-only coupons to app users; audited discount setups across stores",
      "Benchmarked Jack & Jones India PageSpeed against Levi's & Pepe Jeans, then ranked the performance fixes into a roadmap",
      "Assessed multi-store architecture for a possible US expansion; set up international stores with multi-currency & payment gateways",
      "Turn client requirements into technical plans, estimates & sprint tasks; coordinate designers, QA & developers through launch",
      "Own GitHub repos, code reviews & deployments; use Cursor & Claude to speed up architecture planning, scaffolding and reviews",
    ],
    current: true,
    promoted: true,
  },
  {
    role: "Senior Frontend Engineer · Solutions Architect",
    company: "Tenovia",
    period: "Sep 2025 — Oct 2026",
    location: "Bengaluru · Remote",
    emoji: "🧭",
    color: "bg-yellow",
    points: [
      "Led Shopify Plus projects for D2C & B2B brands — technical planning, solution architecture, team coordination & end-to-end delivery",
      "Built an employee-exclusive sales microsite for Bestseller with employee login & access control, so only verified staff could view and buy exclusive offers",
      "Technical advisory on a Swiggy integration: evaluated a custom app vs a lightweight Matrixify post-export transform for PII masking, and advised on deterministic vs reversible encryption",
      "Root-caused a multi-client shipping failure (no rates returned) to shipping-profile coverage gaps and rate-tier conditions",
    ],
  },
  {
    role: "Frontend Developer · Shopify Plus",
    company: "dear digital",
    period: "Jul 2022 — Aug 2025",
    location: "Ghent, Belgium · Remote",
    emoji: "💼",
    color: "bg-violet",
    points: [
      "Built and optimised Shopify & Shopify Plus stores for international clients, including Jeune Premier (37 countries) and David Gotlib",
      "Developed fully custom OS 2.0 themes in Liquid, JavaScript & Tailwind CSS — pixel-accurate from Figma, built to be maintained",
      "Integrated and evaluated third-party apps & services: Klaviyo, Appstle Subscriptions, CRMs, GA4 & Shopify APIs",
      "Improved site speed, mobile responsiveness & Core Web Vitals; applied on-page SEO and tracked results in Search Console",
      "Trained clients on post-launch store management and proactively resolved issues to reduce project risk & delays",
    ],
  },
  {
    role: "Web Developer Intern",
    company: "dear digital",
    period: "Jan 2022 — May 2022",
    location: "Remote",
    emoji: "🌱",
    color: "bg-cyan",
    points: [
      "Ramped up on Shopify Liquid, theme architecture & eCommerce fundamentals in under 3 months",
      "Shipped production code during the internship and was hired full-time after graduating",
    ],
  },
  {
    role: "Python & ML Intern",
    company: "Grroom",
    period: "Jul 2021 — Oct 2021",
    location: "Mumbai",
    emoji: "🤖",
    color: "bg-coral",
    points: [
      "Built web scrapers & data pipelines to feed ML model training for product recommendation research",
      "Strengthened core CS fundamentals — Python, data analysis, and automation scripting",
    ],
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
  exp: ExperienceItem;
  index: number;
  isInView: boolean;
}) {
  // The two Tenovia roles are open by default — recruiters shouldn't have to click to see recent work
  const [expanded, setExpanded] = useState(index < 2);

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
            {exp.promoted && (
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-yellow/30 text-[#1a1a1a] border-2 border-[#1a1a1a]">
                PROMOTED ↑
              </span>
            )}
          </div>
          <p className="text-sm text-text-muted mt-0.5">
            <span className="font-semibold text-text">{exp.company}</span> · {exp.location} ·{" "}
            <span className="font-mono text-xs">{exp.period}</span>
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

          <button
            className="text-xs font-mono text-text-muted mt-2 hover:text-text transition-colors"
            aria-expanded={expanded}
          >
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
