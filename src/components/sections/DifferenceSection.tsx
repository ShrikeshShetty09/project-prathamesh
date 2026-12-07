"use client";

import { motion } from "framer-motion";

const DIFFERENCE_CARDS = [
  {
    title: "Farm Fresh",
    desc: "Sourced from trusted sugarcane farms for authentic taste.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <path d="M40 16 L40 50" stroke="#7A9A5A" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M35 50 L35 68 L45 68 L45 50" fill="#8B7355" opacity="0.4" />
        <path d="M35 48 L45 48" stroke="#8B7355" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M10 62 L18 56 L22 60" stroke="#7A9A5A" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M58 60 L62 56 L70 62" stroke="#7A9A5A" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="16" cy="48" r="2" fill="#7A9A5A" opacity="0.5" />
        <circle cx="64" cy="48" r="2" fill="#7A9A5A" opacity="0.5" />
      </svg>
    ),
  },
  {
    title: "Quality Tested",
    desc: "Every batch checked for purity, freshness and taste.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <path d="M28 12 L52 12 L52 24 Q52 32 58 38 L68 52 Q72 58 66 64 L24 64 Q18 58 22 52 L32 38 Q38 32 38 24 L38 12" fill="#D4CEB0" opacity="0.6" />
        <path d="M25 58 Q35 48 40 52 Q48 48 55 58 L55 62 L25 62Z" fill="#C4A05B" opacity="0.5" />
        <path d="M28 12 L52 12 L52 24 Q52 32 58 38 L68 52 Q72 58 66 64 L24 64 Q18 58 22 52 L32 38 Q38 32 38 24 L38 12" stroke="#7A9A5A" strokeWidth="1.6" fill="none" />
      </svg>
    ),
  },
  {
    title: "Pan-India & Bulk Supply",
    desc: "Reliable fulfillment for homes, offices, and wholesale partners.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <rect x="6" y="34" width="48" height="30" rx="4" fill="#D4CEB0" opacity="0.7" stroke="#8B7355" strokeWidth="1.4" />
        <path d="M54 34 L68 34 Q70 34 72 36 L76 48 Q78 50 78 52 L78 64 L54 64" fill="#D4CEB0" opacity="0.55" stroke="#8B7355" strokeWidth="1.4" />
        <circle cx="24" cy="60" r="5" fill="#8B7355" opacity="0.65" />
        <circle cx="64" cy="60" r="5" fill="#8B7355" opacity="0.65" />
      </svg>
    ),
  },
  {
    title: "Hygienic Packing",
    desc: "Safe, clean packaging that keeps freshness intact.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <rect x="16" y="22" width="48" height="44" rx="5" fill="#D4CEB0" opacity="0.6" />
        <path d="M10 16 L40 6 L70 16" fill="#7A9A5A" opacity="0.4" stroke="#7A9A5A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M28 40 L36 48 L44 40" stroke="#7A9A5A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="40" cy="36" r="6" fill="#7A9A5A" opacity="0.35" />
      </svg>
    ),
  },
  {
    title: "Traditional Taste",
    desc: "Authentic recipes passed down through generations.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <path d="M40 62 C40 62 16 46 16 32 Q16 22 24 22 Q32 22 40 30 Q48 22 56 22 Q64 22 64 32 C64 46 40 62 40 62Z" fill="#C4A05B" opacity="0.65" stroke="#C4A05B" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    title: "100% Natural",
    desc: "Pure jaggery with zero synthetic chemicals or bleaches.",
    icon: (
      <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[56px] h-[56px]">
        <path d="M40 68 C40 68 40 36 60 16 C40 16 24 28 24 28 C18 38 16 50 18 58 C26 54 34 52 40 52Z" fill="#7A9A5A" opacity="0.65" />
        <path d="M40 52 Q34 38 24 28" stroke="#5A7A4A" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function DifferenceSection() {
  return (
    <section className="relative overflow-hidden py-[100px]">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[clamp(200px,50%,400px)] h-px bg-gradient-to-r from-transparent via-[#C4A05B]/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#FDF6E9] via-[#FCF1E0] to-[#F7E8D0]" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FAF0DC] opacity-60 blur-[100px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[#F5E6CA] opacity-50 blur-[80px]" />

      <div className="max-w-[1300px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-5">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent via-[#C4A05B]/60 to-transparent" />
            <span className="block w-12 h-px bg-gradient-to-r from-transparent via-[#C4A05B]/60 to-transparent" />
          </div>
          <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-[#C4A05B] mb-6">
            Why Families Love Devamrut
          </span>
          <h2 className="font-serif text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.12] tracking-[-0.01em] text-[#3D3220] mb-6 font-medium">
            The Devamrut <span className="italic font-light">Difference</span>
          </h2>
          <div className="w-16 h-[2px] bg-[#C4A05B]/30 mx-auto rounded-full" />
          <p className="text-[#8A7A64] text-base md:text-lg leading-relaxed max-w-xl mx-auto mt-6">
            What makes our jaggery the trusted choice for families everywhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          {DIFFERENCE_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: 0.08 * idx,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative h-full flex flex-col bg-[#FDF8F0] rounded-[24px] border border-[#E6D5B8]/60 px-6 py-8 md:px-8 shadow-[0_4px_24px_-8px_rgba(196,160,91,0.06)] transition-all duration-[0.35s] ease-out hover:-translate-y-[6px] hover:shadow-[0_20px_60px_-16px_rgba(122,154,90,0.18)] hover:border-[#C4A05B]/30 cursor-default"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-white/30 pointer-events-none rounded-[24px]" />
              <div className="relative z-10 flex justify-center mb-7">
                <div className="relative">
                  <div className="w-[120px] h-[120px] rounded-full flex items-center justify-center bg-gradient-to-br from-[#E8E0D4]/50 to-[#D4CEB0]/25 border border-[#D4CEB0]/35 text-[#7A9A5A] transition-all duration-[0.35s] ease-out group-hover:scale-[1.04]">
                    <div className="absolute inset-[3px] rounded-full border border-white/40 pointer-events-none" />
                    {card.icon}
                  </div>
                </div>
              </div>
              <div className="relative z-10 text-center flex flex-col items-center flex-grow">
                <h3 className="font-serif text-xl md:text-[23px] font-medium text-[#3D3220] leading-tight">
                  {card.title}
                </h3>
                <div className="w-10 h-[2px] bg-[#C4A05B]/30 rounded-full mx-auto mt-4 mb-5" />
                <p className="text-[#8A7A64] text-sm md:text-[15px] leading-relaxed max-w-[260px] mx-auto">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
