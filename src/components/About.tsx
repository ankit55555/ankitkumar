"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const bentoItems = (yearsExperience: string) => [
  {
    title: `${yearsExperience} yrs`,
    subtitle: "building on Shopify — agency to lead engineer",
    emoji: "⏳",
    color: "bg-lime/15",
    size: "col-span-1",
  },
  {
    title: "30+ Projects",
    subtitle: "eCommerce stores shipped across India, Europe & worldwide",
    emoji: "🚀",
    color: "bg-coral/15",
    size: "col-span-2 sm:col-span-1",
  },
  {
    title: "Global Reach",
    subtitle: "Clients across India 🇮🇳, Europe 🇪🇺 & worldwide 🌍",
    emoji: "🌐",
    color: "bg-yellow/15",
    size: "col-span-2",
  },
  {
    title: "Shopify Plus",
    subtitle: "OS 2.0 themes, Functions, Checkout UI Extensions, Markets & custom apps",
    emoji: "🛍️",
    color: "bg-violet/15",
    size: "col-span-1",
  },
  {
    title: "Solutions Architect",
    subtitle: "Store audits, multi-store architecture & technical roadmaps",
    emoji: "🧭",
    color: "bg-cyan/15",
    size: "col-span-1",
  },
  {
    title: "Performance",
    subtitle: "Core Web Vitals audits, competitor benchmarks & prioritised fixes",
    emoji: "🏎️",
    color: "bg-pink/15",
    size: "col-span-1",
  },
  {
    title: "Technical SEO",
    subtitle: "Structured data, crawlability & Search Console tracking",
    emoji: "📈",
    color: "bg-lime/15",
    size: "col-span-2 sm:col-span-1",
  },
];

function BentoCard({ item, index, isInView }: { item: ReturnType<typeof bentoItems>[number]; index: number; isInView: boolean }) {
  const [wiggle, setWiggle] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay: 0.1 * index,
        type: "spring",
        stiffness: 200,
        damping: 20,
      }}
      onClick={() => {
        setWiggle(true);
        setTimeout(() => setWiggle(false), 500);
      }}
      className={`${item.size} ${item.color} rounded-2xl border-2 border-[#1a1a1a] p-5 sm:p-6 transition-all duration-300 hover:shadow-[6px_6px_0_#1a1a1a] hover:-translate-x-1 hover:-translate-y-1 active:shadow-[2px_2px_0_#1a1a1a] active:translate-x-0 active:translate-y-0 select-none ${
        wiggle ? "animate-wiggle" : ""
      }`}
      data-hover
    >
      <span className="text-3xl sm:text-4xl block mb-3">{item.emoji}</span>
      <h3 className="text-lg sm:text-xl font-bold text-text">{item.title}</h3>
      <p className="text-sm text-text-muted mt-1 leading-relaxed">{item.subtitle}</p>
    </motion.div>
  );
}

export default function About({ yearsExperience }: { yearsExperience: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="relative py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <span className="sticker bg-violet/20 text-violet mb-4 inline-block">About Me</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mt-4">
            I turn business goals into
            <br />
            <span className="text-gradient-coral">Shopify Plus stores</span>{" "}
            <span className="inline-block animate-float-slow">🛍️</span>
          </h2>
          <p className="text-lg text-text-muted mt-6 max-w-2xl leading-relaxed">
            Over {yearsExperience} years I&apos;ve shipped <span className="font-bold text-text">30+ eCommerce builds</span> for
            brands across <span className="font-bold text-text">India, Europe and the US</span> — first at a Belgian agency
            (Jeune Premier, David Gotlib), now as <span className="font-bold text-text">Lead Developer at Tenovia</span> for
            Bestseller India (Jack &amp; Jones, Vero Moda, ONLY) and Taruni. I pair hands-on Shopify Plus development with an
            advisory lens: auditing stores, surfacing technical debt, and turning business goals into prioritised roadmaps.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
          {bentoItems(yearsExperience).map((item, i) => (
            <BentoCard key={item.title} item={item} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
