"use client";

import { motion } from "framer-motion";

const PURITY_CARDS = [
  {
    title: "Carefully Selected\nSugarcane",
    desc: "Made using quality sugarcane for rich natural taste.",
    accent: "#C4A05B",
    icon: (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-11"
      >
        <circle cx="62" cy="18" r="10" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M62 3v4M62 29v4M77 18h-4M66 18h-4M73.5 6.5l-2.8 2.8M51 24l-2.8-2.8M73.5 29.5l-2.8-2.8M51 12l-2.8-2.8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M2 60 Q20 36 38 54 Q50 38 62 50 Q72 42 78 48 L78 78 H2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
          opacity="0.3"
        />
        <path
          d="M2 66 Q18 48 34 62 Q46 48 58 58 Q68 52 78 56 L78 78 H2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
        />
        <line x1="10" y1="66" x2="10" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="16" y1="64" x2="16" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="22" y1="66" x2="22" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="30" y1="64" x2="30" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="36" y1="66" x2="36" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="42" y1="64" x2="42" y2="76" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
    illustration: (
      <svg viewBox="0 0 140 56" className="w-full h-14" stroke="#C4A05B" fill="none" strokeWidth="1.2">
        <path d="M0 46 Q20 30 40 46 Q60 30 80 46 Q100 30 120 46 Q130 38 140 42" strokeLinecap="round" opacity="0.5" />
        <path d="M10 50 Q30 36 50 50 Q70 36 90 50 Q110 36 130 50" strokeLinecap="round" opacity="0.35" />
      </svg>
    ),
  },
  {
    title: "Traditional\nPreparation",
    desc: "Prepared using authentic methods to maintain purity and flavour.",
    accent: "#7A9A5A",
    icon: (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-11"
      >
        <path
          d="M40 72 C40 72 40 40 62 16 C40 16 26 26 26 26 C20 36 14 50 14 60 C24 56 34 54 40 54 C40 60 40 66 40 72Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
        />
        <path d="M40 54 Q34 40 26 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M40 50 Q44 38 52 28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <path d="M36 44 Q30 34 22 28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
        <path d="M44 44 Q50 36 58 30" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    illustration: (
      <svg viewBox="0 0 140 56" className="w-full h-14" stroke="#7A9A5A" fill="none" strokeWidth="1.2">
        <path d="M70 6 Q80 16 92 24 Q80 22 70 26 Q60 22 48 24 Q60 16 70 6Z" strokeLinecap="round" opacity="0.5" />
        <path d="M70 14 Q75 22 82 28 Q75 26 70 28 Q65 26 58 28 Q65 22 70 14Z" strokeLinecap="round" opacity="0.35" />
        <path d="M70 26 Q70 34 70 46" strokeLinecap="round" opacity="0.4" />
        <path d="M40 34 Q32 28 24 32 Q30 38 40 34Z" strokeLinecap="round" opacity="0.35" />
        <path d="M100 34 Q108 28 116 32 Q110 38 100 34Z" strokeLinecap="round" opacity="0.35" />
      </svg>
    ),
  },
  {
    title: "Hygienic\nPackaging",
    desc: "Packed safely to keep freshness and quality intact.",
    accent: "#C4A05B",
    icon: (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-11"
      >
        <rect x="18" y="24" width="44" height="40" rx="5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 20 L40 10 L68 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M32 42 L38 48 L50 34" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    illustration: (
      <svg viewBox="0 0 140 56" className="w-full h-14" stroke="#C4A05B" fill="none" strokeWidth="1.2">
        <rect x="52" y="18" width="36" height="26" rx="4" opacity="0.45" />
        <path d="M46 18 L70 8 L94 18" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Better Everyday\nChoice",
    desc: "A natural alternative for your daily sweetness needs.",
    accent: "#7A9A5A",
    icon: (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-11 h-11"
      >
        <path
          d="M40 66 C40 66 16 50 16 32 Q16 22 25 22 Q33 22 40 30 Q47 22 55 22 Q64 22 64 32 C64 50 40 66 40 66Z"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="none"
        />
        <path d="M32 38 L38 44 L50 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    illustration: (
      <svg viewBox="0 0 140 56" className="w-full h-14" stroke="#7A9A5A" fill="none" strokeWidth="1.2">
        <path d="M20 40 Q45 20 70 36 Q95 20 120 40" strokeLinecap="round" opacity="0.45" />
      </svg>
    ),
  },
];

export function MadeWithPuritySection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="block w-8 h-px bg-accent/50" />
            <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
              Why Families Love Devamrut
            </span>
            <span className="block w-8 h-px bg-accent/50" />
          </div>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.12] tracking-[-0.01em] text-content mb-6 font-medium">
            Made with Purity,{" "}
            <span className="italic font-light gradient-text">
              Loved by Families
            </span>
          </h2>
          <p className="text-content-secondary text-base md:text-lg leading-relaxed max-w-xl mx-auto">
            At Devamrut, we bring you the goodness of traditional jaggery made
            with care, purity and authentic taste — just the way it has been
            enjoyed for generations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PURITY_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative w-full min-h-[360px] flex flex-col justify-between bg-surface-elevated/80 backdrop-blur-sm rounded-[28px] border border-border/70 p-8 md:p-9 shadow-[0_4px_24px_-8px_rgba(196,160,91,0.12)] transition-all duration-[0.35s] ease-out hover:-translate-y-2 hover:shadow-[0_24px_72px_-16px_rgba(196,160,91,0.22)] hover:border-accent/40 cursor-default overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-surface-elevated/60 via-transparent to-surface-elevated/30 pointer-events-none rounded-[28px]" />
              <div className="relative z-10 text-center">
                <div className="flex justify-center mb-6">
                  <div
                    className="w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
                    style={{
                      backgroundColor: `${card.accent}14`,
                      color: card.accent,
                    }}
                  >
                    {card.icon}
                  </div>
                </div>
                <h3 className="font-serif text-xl font-medium text-content whitespace-pre-line leading-snug mb-3">
                  {card.title}
                </h3>
                <p className="text-content-secondary text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <div className="relative z-10 mt-6 opacity-70">
                {card.illustration}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
