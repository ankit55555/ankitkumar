"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import TiltCard from "./TiltCard";

const projects = [
  {
    title: "Jack & Jones",
    subtitle: "Fashion Retail — India",
    url: "https://jackjones.in/",
    tags: ["Custom Theme", "Performance", "SEO"],
    color: "bg-lime",
    emoji: "👔",
    description: "High-street fashion storefront with custom theme, performance tuning, and conversion-focused UX.",
    num: "01",
  },
  {
    title: "Jeune Premier",
    subtitle: "Premium Belgian Brand",
    url: "https://www.jeunepremier.com/",
    tags: ["Shopify Plus", "Premium UI", "Liquid"],
    color: "bg-violet",
    emoji: "🎒",
    description: "Premium school bags & backpacks store combining first-class design with high quality.",
    num: "02",
  },
  {
    title: "David Gotlib",
    subtitle: "Luxury Cufflinks",
    url: "https://www.davidgotlib.com/",
    tags: ["Custom Theme", "Luxury E-com", "Performance"],
    color: "bg-coral",
    emoji: "💎",
    description: "Premium Belgian cufflinks store with elegant design and performance optimization.",
    num: "03",
  },
  {
    title: "Vero Moda",
    subtitle: "Fashion Retail — India",
    url: "https://www.veromoda.in/",
    tags: ["Collection Filters", "Accessibility", "Performance"],
    color: "bg-cyan",
    emoji: "👗",
    description: "Modern womenswear storefront with refined UI, advanced filters, and fast checkout.",
    num: "04",
  },
  {
    title: "Swiggy Store",
    subtitle: "Fleet & Merchandise",
    url: "https://de-merch-store-swiggy.myshopify.com/",
    tags: ["B2B", "Custom Integrations", "Fleet Ordering"],
    color: "bg-pink",
    emoji: "🍕",
    description: "Fleet ordering and merchandise store with streamlined ordering and custom integrations.",
    num: "05",
  },
  {
    title: "ONLY India",
    subtitle: "Fashion E-commerce",
    url: "https://www.onlyindia.com/",
    tags: ["Shopify Plus", "High-Traffic", "Conversion UX"],
    color: "bg-yellow",
    emoji: "🛒",
    description: "High-traffic fashion storefront for the Indian market with optimized collection pages.",
    num: "06",
  },
];

export default function Work() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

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
            <span className="text-gradient-violet">built & shipped</span>{" "}
            <span className="text-4xl">🚀</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40, rotate: i % 2 === 0 ? -1 : 1 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: 0.1 * i, type: "spring", stiffness: 150, damping: 20 }}
            >
              <TiltCard>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block brutal-card overflow-hidden group"
                  data-hover
                >
                  {/* Color header */}
                  <div className={`${project.color}/20 px-6 py-4 flex items-center justify-between border-b-2 border-[#1a1a1a]`}>
                    <span className="text-4xl">{project.emoji}</span>
                    <span className="font-mono text-sm text-text-muted">{project.num}</span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-bold text-text group-hover:text-gradient-lime transition-all">
                          {project.title}
                        </h3>
                        <p className="text-sm text-text-muted">{project.subtitle}</p>
                      </div>
                      <motion.span
                        className="text-xl mt-1"
                        whileHover={{ x: 4, y: -4 }}
                      >
                        ↗
                      </motion.span>
                    </div>

                    <p className="text-sm text-text-muted leading-relaxed mt-3 mb-4">
                      {project.description}
                    </p>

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
                  </div>
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
