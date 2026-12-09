"use client";

import { motion } from "framer-motion";

const CERTIFICATIONS = [
  "Central FSSAI",
  "IEC",
  "ISO",
  "GST",
  "Udyam",
  "Trade Mark",
  "USFDA",
];

function CertificationStrip({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 flex-nowrap items-center gap-8 sm:gap-12 md:gap-16 pr-8 sm:pr-12 md:pr-16"
    >
      {CERTIFICATIONS.map((label) => (
        <div
          key={label}
          className="shrink-0 whitespace-nowrap min-w-[170px] sm:min-w-[195px] text-center rounded-full bg-surface-elevated border border-border/80 px-8 py-3.5 sm:py-4 font-serif text-sm sm:text-base font-semibold tracking-wide text-content shadow-[0_4px_16px_-6px_rgba(196,160,91,0.18)] hover:border-accent hover:text-accent-dark transition-colors duration-300"
        >
          {label}
        </div>
      ))}
    </div>
  );
}

export function CertifiedBySection() {
  return (
    <section className="relative overflow-hidden py-14 md:py-20 bg-gradient-to-b from-surface via-surface-secondary/35 to-surface border-y border-border/40">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-9 md:mb-11"
        >
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="block w-8 h-px bg-accent/45" />
            <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
              Accreditations &amp; Compliance
            </span>
            <span className="block w-8 h-px bg-accent/45" />
          </div>

          <h2 className="font-serif text-[clamp(1.85rem,4vw,2.75rem)] leading-[1.14] text-content font-medium">
            Certified{" "}
            <span className="italic font-light gradient-text">By</span>
          </h2>
        </motion.div>
      </div>

      {/* Single-line evenly spaced horizontal marquee */}
      <div
        className="certified-marquee-wrap relative w-full overflow-hidden py-2"
        aria-label="Certifications marquee"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[rgb(var(--surface))] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[rgb(var(--surface))] to-transparent"
        />

        <div className="certified-marquee flex w-max flex-nowrap items-center">
          <CertificationStrip />
          <CertificationStrip ariaHidden />
        </div>
      </div>
    </section>
  );
}
