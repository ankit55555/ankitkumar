"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import MagneticButton from "./MagneticButton";
import { EMAIL, WHATSAPP_URL } from "@/lib/site";

function makeParticles() {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: (Math.random() - 0.5) * 300,
    y: -(Math.random() * 200 + 50),
    rotate: Math.random() * 720 - 360,
    color: ["bg-lime", "bg-coral", "bg-violet", "bg-cyan", "bg-pink", "bg-yellow"][
      Math.floor(Math.random() * 6)
    ],
    size: Math.random() * 8 + 4,
  }));
}

function ConfettiPop() {
  // Lazy initializer: random values are generated once per mount, not on every render
  const [particles] = useState(makeParticles);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className={`absolute ${p.color} rounded-full`}
          style={{
            width: p.size,
            height: p.size,
            left: "50%",
            top: "50%",
          }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: p.y, opacity: 0, rotate: p.rotate }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

export default function Contact({ yearsExperience }: { yearsExperience: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [confetti, setConfetti] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);
    setConfetti(true);
    setTimeout(() => {
      setCopied(false);
      setConfetti(false);
    }, 2000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 dot-pattern" ref={ref}>
      <div className="max-w-4xl mx-auto text-center relative">
        {confetti && <ConfettiPop />}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="sticker bg-pink/20 text-pink mb-6 inline-block">Say Hello</span>

          <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mt-6 leading-[1]">
            Let&apos;s build
            <br />
            something{" "}
            <span className="text-gradient-lime inline-block">
              awesome
            </span>
            <motion.span
              className="inline-block text-5xl sm:text-6xl md:text-7xl ml-2"
              animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 1 }}
            >
              🤝
            </motion.span>
          </h2>

          <p className="text-lg text-text-muted mt-6 max-w-xl mx-auto leading-relaxed">
            Planning a Shopify Plus build, a multi-store rollout, or need a second opinion on your store&apos;s
            architecture or performance? Let&apos;s talk.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, type: "spring" }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            as="a"
            href={`mailto:${EMAIL}`}
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-lime rounded-xl text-lg"
            strength={0.2}
          >
            Drop a Mail 📧
          </MagneticButton>

          <MagneticButton
            as="button"
            onClick={handleCopy}
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-white rounded-xl text-lg"
            strength={0.2}
          >
            {copied ? "Copied! 🎉" : "Copy Email 📋"}
          </MagneticButton>

          <MagneticButton
            as="a"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="brutal-card px-8 py-4 font-bold text-[#1a1a1a] bg-[#25D366] rounded-xl text-lg"
            strength={0.2}
          >
            WhatsApp 💬
          </MagneticButton>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12 grid grid-cols-3 gap-4 max-w-md mx-auto"
        >
          {[
            { label: "Mumbai, India", emoji: "📍", sub: "Open to Remote" },
            { label: `${yearsExperience} Years`, emoji: "⏰", sub: "Shopify & eCommerce" },
            { label: "IST Zone", emoji: "🌏", sub: "UTC +5:30" },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <span className="text-2xl block mb-1">{item.emoji}</span>
              <p className="text-sm font-bold text-text">{item.label}</p>
              <p className="text-xs text-text-muted">{item.sub}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
