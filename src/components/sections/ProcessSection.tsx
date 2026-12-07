"use client";

import { motion } from "framer-motion";

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Carefully sourced sugarcane",
    desc: "Fresh, high-quality sugarcane selected from trusted farms for the richest natural taste.",
    image: "/images/process/home.png",
  },
  {
    num: "02",
    title: "Traditional preparation methods",
    desc: "Time-honoured preparation methods that preserve the natural nutrients and authentic flavour.",
    image: "/images/process/spices.png",
  },
  {
    num: "03",
    title: "Maintaining natural goodness",
    desc: "No chemicals or additives at any stage — just pure, natural jaggery as nature intended.",
    image: "/images/process/microscope.png",
  },
  {
    num: "04",
    title: "Fresh and hygienic packaging",
    desc: "Carefully packed in hygienic conditions and delivered fresh to maintain quality and taste.",
    image: "/images/process/parcel.png",
  },
];

export function ProcessSection() {
  return (
    <section className="relative overflow-hidden py-[100px] md:py-[120px]">
      <div className="absolute inset-0 bg-gradient-to-b from-surface-secondary/60 via-surface-secondary/30 to-surface/80" />
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <span className="block w-8 h-px bg-accent/40" />
            <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
              Our Process
            </span>
            <span className="block w-8 h-px bg-accent/40" />
          </div>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.12] text-content mb-4 font-medium">
            From Farm to{" "}
            <span className="italic font-light gradient-text">
              Your Kitchen
            </span>
          </h2>
          <p className="text-content-secondary text-base max-w-xl mx-auto">
            Every step follows strict cleanliness and quality benchmarks to keep
            authenticity intact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative rounded-[24px] bg-surface-elevated border border-border/70 p-7 shadow-[0_4px_20px_-6px_rgba(196,160,91,0.1)] hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-xs font-bold tracking-widest text-accent-dark">
                {step.num}
              </span>
              <div className="w-24 h-24 mx-auto my-5 rounded-full bg-surface-secondary/70 border border-border/60 flex items-center justify-center p-4 group-hover:scale-105 transition-transform">
                <img
                  src={step.image}
                  alt={step.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <h3 className="font-serif text-lg font-medium text-content text-center mb-2">
                {step.title}
              </h3>
              <p className="text-content-secondary text-sm leading-relaxed text-center">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
