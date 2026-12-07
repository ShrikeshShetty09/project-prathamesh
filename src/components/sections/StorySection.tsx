"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const STATS = [
  {
    value: "500 TCD",
    label: "Plant Capacity",
    icon: (
      <svg className="w-[30px] h-[30px] md:w-[34px] md:h-[34px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V7l8-4v18" />
        <path d="M19 21V11l-6-4" />
        <path d="M9 9h.01M9 13h.01M9 17h.01M15 13h.01M15 17h.01" />
        <rect x="13" y="7" width="6" height="3" />
      </svg>
    ),
  },
  {
    value: "SS 304",
    label: "Hygienic Steel Plant",
    icon: (
      <svg className="w-[30px] h-[30px] md:w-[34px] md:h-[34px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    value: "100%",
    label: "Pure & Natural",
    icon: (
      <svg className="w-[30px] h-[30px] md:w-[34px] md:h-[34px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    ),
  },
];

export function StorySection() {
  return (
    <section className="relative overflow-hidden py-[100px] md:py-[140px]">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-secondary/60 via-surface-secondary/30 to-surface/80" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0E6D6] opacity-60 blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[#E8DCC8] opacity-50 blur-[100px]" />

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 w-full h-[180px] pointer-events-none">
        <svg viewBox="0 0 1440 180" fill="none" className="w-full h-full text-accent" preserveAspectRatio="none">
          <path d="M0 140 Q180 60 360 120 Q540 50 720 110 Q900 40 1080 100 Q1260 30 1440 80 L1440 180 L0 180Z" fill="currentColor" opacity="0.06" />
          <path d="M0 160 Q240 100 480 140 Q720 80 960 130 Q1200 60 1440 110 L1440 180 L0 180Z" fill="currentColor" opacity="0.04" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-center">
          {/* Left Visual Collage */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            {/* Left column of collage */}
            <div className="flex flex-col gap-4 flex-1 min-w-0">
              <div className="relative rounded-[24px] overflow-hidden aspect-[4/3] shadow-[0_8px_32px_-8px_rgba(61,50,32,0.12)] group cursor-pointer">
                <img
                  src="/images/story/farmer.jpeg"
                  alt="Our Farmers — Devamrut Partner Farms"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-[24px]" />
                <span className="absolute bottom-3 left-3 text-[10px] font-semibold tracking-widest uppercase text-white/80 z-10">
                  Our Farmers
                </span>
              </div>

              <div className="relative rounded-[24px] p-7 md:p-8 flex flex-col items-center text-center bg-surface-elevated border border-border/60 shadow-[0_4px_18px_-6px_rgba(122,154,90,0.06)] group transition-all duration-[0.35s] ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="w-[72px] h-[72px] rounded-full bg-surface-secondary flex items-center justify-center text-[#5A7A4A] mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21h18" />
                    <path d="M5 21V7l8-4v18" />
                    <path d="M19 21V11l-6-4" />
                    <path d="M9 9h.01M9 13h.01M9 17h.01" />
                    <rect x="13" y="7" width="6" height="3" />
                  </svg>
                </div>
                <h4 className="font-serif text-[17px] md:text-[19px] font-medium text-content leading-tight">
                  Farm to You
                </h4>
                <div className="w-[32px] h-[2px] bg-accent/50 rounded-full mx-auto my-3" />
                <p className="text-content-secondary text-[12px] md:text-[13px] leading-[1.6] max-w-[200px]">
                  Direct from 500+ farms.
                </p>
              </div>

              <div className="relative rounded-[24px] p-7 md:p-8 flex flex-col items-center text-center bg-surface-elevated border border-border/60 shadow-[0_4px_18px_-6px_rgba(122,154,90,0.06)] group transition-all duration-[0.35s] ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="w-[72px] h-[72px] rounded-full bg-surface-secondary flex items-center justify-center text-[#5A7A4A] mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                </div>
                <h4 className="font-serif text-[17px] md:text-[19px] font-medium text-content leading-tight">
                  Honest Goodness
                </h4>
                <div className="w-[32px] h-[2px] bg-accent/50 rounded-full mx-auto my-3" />
                <p className="text-content-secondary text-[12px] md:text-[13px] leading-[1.6] max-w-[200px]">
                  No shortcuts. Just real ingredients and timeless care.
                </p>
              </div>
            </div>

            {/* Right column of collage */}
            <div className="flex flex-col gap-4 flex-1 min-w-0">
              <div className="relative rounded-[24px] p-7 md:p-8 flex-1 flex flex-col items-center justify-center text-center bg-surface-elevated border border-border/60 shadow-[0_4px_18px_-6px_rgba(122,154,90,0.06)] group transition-all duration-[0.35s] ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="w-[72px] h-[72px] rounded-full bg-surface-secondary flex items-center justify-center text-[#5A7A4A] mx-auto mb-5 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.9C15.5 4.9 17 3.5 19 2c1 2 2 4.5 2 8 0 5.5-4.78 10-10 10Z" />
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
                  </svg>
                </div>
                <h4 className="font-serif text-[17px] md:text-[19px] font-medium text-content leading-tight">
                  Pure &amp; Natural
                </h4>
                <div className="w-[32px] h-[2px] bg-accent/50 rounded-full mx-auto my-3" />
                <p className="text-content-secondary text-[12px] md:text-[13px] leading-[1.6] max-w-[200px]">
                  No additives. No chemicals. Just nature.
                </p>
              </div>

              <div className="relative">
                <div className="relative rounded-[24px] overflow-hidden aspect-[3/4] md:aspect-[2/3] shadow-[0_8px_32px_-8px_rgba(61,50,32,0.12)] group cursor-pointer">
                  <img
                    src="/images/story/jarimage.png"
                    alt="Pure Jaggery — our premium product"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent rounded-[24px]" />
                  <span className="absolute bottom-3 left-3 text-[10px] font-semibold tracking-widest uppercase text-white/80 z-10">
                    Pure Jaggery
                  </span>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute -bottom-3 -right-3 z-20"
                >
                  <div className="bg-surface-elevated/95 backdrop-blur-sm border border-border/70 rounded-2xl px-5 py-4 shadow-[0_8px_32px_-8px_rgba(61,50,32,0.12)]">
                    <div className="font-serif text-[22px] md:text-[26px] font-medium text-content leading-tight">
                      Est. 2019
                    </div>
                    <div className="text-content-tertiary text-[11px] tracking-wide mt-0.5">
                      Patas, Pune
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Story Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-[520px]"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="block w-6 h-px bg-accent/60" />
              <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
                Our Story
              </span>
            </div>

            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.12] tracking-[-0.01em] text-content mb-6 font-medium">
              Tradition in{" "}
              <span className="italic font-light gradient-text">
                Every Bite
              </span>
            </h2>

            <p className="text-content-secondary text-[15px] md:text-[16px] leading-[1.75] tracking-[0.01em] mb-8">
              Devamrut was started with a simple idea — to bring pure, naturally
              prepared jaggery products to every family that values authentic
              taste and healthier choices. We work with trusted Maharashtra
              farmers who share our commitment to quality, hygiene, and
              tradition.
            </p>

            <div className="grid grid-cols-3 gap-4 md:gap-6 py-6 border-y border-border/60 mb-8">
              {STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className="text-center md:text-left relative"
                >
                  <div className="w-[52px] h-[52px] md:w-[60px] md:h-[60px] rounded-full bg-accent/10 flex items-center justify-center text-accent-dark mx-auto md:mx-0 mb-3">
                    {stat.icon}
                  </div>
                  <div className="font-serif text-[22px] md:text-[26px] font-medium text-content leading-tight">
                    {stat.value}
                  </div>
                  <div className="text-content-tertiary text-[11px] md:text-[12px] tracking-wide mt-0.5">
                    {stat.label}
                  </div>
                  {idx < STATS.length - 1 && (
                    <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-12 bg-border/40" />
                  )}
                </div>
              ))}
            </div>

            <Link
              href="/products"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-accent-dark text-white text-[13px] font-semibold tracking-wide transition-all duration-[0.35s] ease-out hover:bg-accent hover:-translate-y-0.5 hover:shadow-[0_12px_28px_-8px_rgba(238,129,0,0.5)]"
            >
              <span>Explore Our Products</span>
              <svg
                className="w-4 h-4 transition-transform duration-[0.35s] ease-out group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
