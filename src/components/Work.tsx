"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import TiltCard from "./TiltCard";

type Project = {
  title: string;
  subtitle: string;
  /** Omit for private / login-only builds */
  url?: string;
  privateNote?: string;
  repoUrl?: string;
  tags: string[];
  color: string;
  emoji: string;
  description: string;
};

const clientProjects: Project[] = [
  {
    title: "Jack & Jones",
    subtitle: "Fashion Retail — India",
    url: "https://jackjones.in/",
    tags: ["Shopify Plus", "Multi-store", "Performance"],
    color: "bg-lime",
    emoji: "👔",
    description:
      "Official India storefront for Bestseller's menswear brand — and the shared Shopify Plus codebase now powering 4 Bestseller storefronts.",
  },
  {
    title: "Bestseller Employee Store",
    subtitle: "Private Sales Platform — India",
    privateNote: "Login-only · not public",
    tags: ["Access Control", "Employee Auth", "Microsite"],
    color: "bg-yellow",
    emoji: "🔐",
    description:
      "Employee-exclusive sales microsite integrated with the main Bestseller store — employee login and access control so only verified staff can view and buy exclusive offers.",
  },
  {
    title: "Vero Moda",
    subtitle: "Fashion Retail — India",
    url: "https://www.veromoda.in/",
    tags: ["Collection Filters", "Accessibility", "Performance"],
    color: "bg-cyan",
    emoji: "👗",
    description: "Modern womenswear storefront with refined UI, advanced filters, and fast checkout.",
  },
  {
    title: "Jeune Premier",
    subtitle: "Premium Brand — Belgium",
    url: "https://www.jeunepremier.com/",
    tags: ["Shopify Plus", "37 Countries", "Liquid"],
    color: "bg-violet",
    emoji: "🎒",
    description:
      "Premium Belgian school bags & backpacks brand selling across 37 countries — Shopify Plus storefront built and optimised for first-class design.",
  },
  {
    title: "ONLY India",
    subtitle: "Fashion E-commerce",
    url: "https://www.only.in/",
    tags: ["Shopify Plus", "High-Traffic", "Conversion UX"],
    color: "bg-pink",
    emoji: "🛒",
    description: "High-traffic fashion storefront for the Indian market with optimized collection pages.",
  },
  {
    title: "Taruni",
    subtitle: "Ethnic Fashion — India",
    url: "https://taruni.in/",
    tags: ["Custom Theme", "Ethnic Fashion", "SEO"],
    color: "bg-yellow",
    emoji: "🥻",
    description:
      "Traditional & ethnic dresses for women and kids across India — clean storefront with schema SEO and a smooth cart experience.",
  },
  {
    title: "Paragon Footwear",
    subtitle: "Footwear Retail — India",
    url: "https://paragonfootwear.com/",
    tags: ["Custom Theme", "Performance", "Mobile-First"],
    color: "bg-coral",
    emoji: "👟",
    description:
      "One of India's largest footwear brands — Shopify storefront with lazy-loading optimisations, predictive search, and a fast mobile-first experience.",
  },
  {
    title: "Selected India",
    subtitle: "Curated Fashion — India",
    url: "https://www.selectedhomme.in/",
    tags: ["Custom Theme", "Shopify", "Fashion"],
    color: "bg-violet",
    emoji: "🧥",
    description: "Curated fashion storefront for the Indian market with a clean, modern shopping experience.",
  },
  {
    title: "Union Home Furniture",
    subtitle: "Sustainable Furniture — USA",
    url: "https://unionhomefurniture.com/",
    tags: ["B2B Trade", "Shopify Plus", "Sustainability"],
    color: "bg-lime",
    emoji: "🛋️",
    description:
      "Sustainably crafted, organically inspired furniture brand with a dedicated B2B trade program and multi-showroom presence across the USA.",
  },
  {
    title: "David Gotlib",
    subtitle: "Luxury Cufflinks — Belgium",
    url: "https://www.davidgotlib.com/",
    tags: ["Custom Theme", "Luxury E-com", "Performance"],
    color: "bg-pink",
    emoji: "💎",
    description: "Premium Belgian cufflinks store with elegant design and performance optimization.",
  },
  {
    title: "Swiggy Store",
    subtitle: "Fleet & Merchandise",
    privateNote: "Private B2B store",
    tags: ["B2B", "Custom Integrations", "Fleet Ordering"],
    color: "bg-coral",
    emoji: "🍕",
    description: "Fleet ordering and merchandise store with streamlined ordering and custom integrations.",
  },
];

const sideProjects: Project[] = [
  {
    title: "Portfolio Tracker",
    subtitle: "Investment portfolio analytics",
    url: "https://portfolio-tracker-eight-iota.vercel.app/",
    repoUrl: "https://github.com/ankit55555/portfolio-tracker",
    tags: ["React", "Dashboard"],
    color: "bg-cyan",
    emoji: "📈",
    description: "Track holdings, performance and allocation in a clean, fast dashboard.",
  },
];

const INITIAL_COUNT = 6;

function ProjectCard({ project, num }: { project: Project; num: number }) {
  return (
    <TiltCard>
      <article className="block brutal-card overflow-hidden group h-full">
        <div className={`${project.color}/20 px-6 py-4 flex items-center justify-between border-b-2 border-[#1a1a1a]`}>
          <span className="text-4xl" aria-hidden>
            {project.emoji}
          </span>
          <span className="font-mono text-sm text-text-muted">{String(num).padStart(2, "0")}</span>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              {project.url ? (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold text-text group-hover:text-gradient-lime transition-all"
                >
                  {project.title}
                </a>
              ) : (
                <h3 className="text-xl font-bold text-text">{project.title}</h3>
              )}
              <p className="text-sm text-text-muted">{project.subtitle}</p>
            </div>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl mt-1"
                aria-label={`Open ${project.title}`}
              >
                <motion.span whileHover={{ x: 4, y: -4 }} className="inline-block">
                  ↗
                </motion.span>
              </a>
            )}
          </div>

          <p className="text-sm text-text-muted leading-relaxed mt-3 mb-4">{project.description}</p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-bg-secondary text-text-muted border border-card-border"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-lime/20 text-[#1a1a1a] border border-lime"
              >
                Visit Live Site
              </a>
            ) : (
              <span className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-bg-secondary text-text-muted border border-card-border">
                🔒 {project.privateNote ?? "Private"}
              </span>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-full text-xs font-mono font-semibold bg-violet/20 text-violet border border-violet/40"
              >
                GitHub Repo
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  );
}

export default function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [showAll, setShowAll] = useState(false);

  const visible = showAll ? clientProjects : clientProjects.slice(0, INITIAL_COUNT);
  const hidden = clientProjects.length - INITIAL_COUNT;

  return (
    <section id="work" className="relative py-24 sm:py-32 px-6 stripe-pattern" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="sticker bg-coral/20 text-coral mb-4 inline-block">Selected Work</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mt-4">
            Things I&apos;ve
            <br />
            <span className="text-gradient-violet">built & shipped</span> <span className="text-4xl">🚀</span>
          </h2>
          <p className="text-text-muted mt-4 max-w-2xl">
            A selection of the 30+ storefronts I&apos;ve built or led — for brands in India, Europe and the US.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {visible.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1 : 1 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: i < INITIAL_COUNT ? 0.1 * i : 0, type: "spring", stiffness: 150, damping: 20 }}
            >
              <ProjectCard project={project} num={i + 1} />
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {!showAll && hidden > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-col items-center gap-3"
            >
              <p className="text-sm text-text-muted font-mono">+ {hidden} more projects</p>
              <motion.button
                onClick={() => setShowAll(true)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-white rounded-xl flex items-center gap-2"
                data-hover
              >
                See All Projects <span className="text-lg">↓</span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {showAll && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-10 flex justify-center">
            <motion.button
              onClick={() => setShowAll(false)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-white rounded-xl flex items-center gap-2"
              data-hover
            >
              Show Less <span className="text-lg">↑</span>
            </motion.button>
          </motion.div>
        )}

        {/* Side projects — kept separate from client work */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold tracking-tight mb-1">Side projects</h3>
          <p className="text-sm text-text-muted mb-6">Things I build outside client work.</p>
          <div className="grid md:grid-cols-2 gap-5">
            {sideProjects.map((project, i) => (
              <ProjectCard key={project.title} project={project} num={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
