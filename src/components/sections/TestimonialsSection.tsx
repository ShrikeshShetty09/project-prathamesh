"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { BadgeCheck, Quote, Star } from "lucide-react";

const TESTIMONIAL_ITEMS = [
  {
    headline: "Authentic homemade richness",
    name: "Priya M.",
    initials: "PM",
    role: "Home Chef, Mumbai",
    product: "Natural Jaggery Powder 1kg",
    text: "Feels just like homemade jaggery. The aroma and golden colour take me back to my grandmother's kitchen — pure, rich, and dissolves cleanly in daily chai.",
    rating: 5,
  },
  {
    headline: "Complete switch from white sugar",
    name: "Rajesh K.",
    initials: "RK",
    role: "Fitness Enthusiast, Pune",
    product: "JVITAL Health Drink 425g",
    text: "The taste is genuinely natural without any artificial aftertaste. My kids and parents both enjoy JVITAL in warm milk every morning.",
    rating: 5,
  },
  {
    headline: "So convenient for busy mornings",
    name: "Sneha P.",
    initials: "SP",
    role: "Working Mom, Bengaluru",
    product: "Instant Daliya & Suji Halwa Mix",
    text: "Preparing wholesome breakfast daliya and suji halwa sweetened only with jaggery takes just minutes now. Clean ingredients and great family taste.",
    rating: 5,
  },
  {
    headline: "Cafe-style taste without refined sugar",
    name: "Amit D.",
    initials: "AD",
    role: "Food Lover, Delhi",
    product: "Instant Jaggery Basundi Tea",
    text: "Loved the authentic Maharashtrian flavour of the Basundi tea premix and the Cold Coffee blend. Sealed jars stay super fresh till the last spoon.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  const count = TESTIMONIAL_ITEMS.length;
  const items = [...TESTIMONIAL_ITEMS, ...TESTIMONIAL_ITEMS, ...TESTIMONIAL_ITEMS];
  const [index, setIndex] = useState(count);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updatePerView = () => {
      const w = window.innerWidth;
      setPerView(w < 640 ? 1 : w < 1024 ? 2 : 3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1 >= count * 2 ? count : prev + 1));
    }, 3800);
    return () => clearInterval(timer);
  }, [paused, count]);

  const cardWidth = containerWidth
    ? (containerWidth - 24 * (perView - 1)) / perView
    : 0;
  const activeDot = ((index - count) % count + count) % count;

  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-surface-secondary/35 via-surface to-surface-secondary/25 border-y border-border/30">
      <div className="section-container">
        {/* Summary Header inspired by natural food & jaggery customer review sections */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="block w-8 h-px bg-accent/50" />
              <span className="text-label">Customer Reviews</span>
            </div>
            <h2 className="font-serif text-[clamp(2rem,4.5vw,3.1rem)] leading-[1.12] tracking-[-0.01em] text-content font-medium">
              Trusted by{" "}
              <span className="italic font-light gradient-text">
                50,000+ Families
              </span>
            </h2>
            <p className="text-content-secondary text-sm md:text-base mt-2.5 max-w-lg">
              Honest reviews from households using Devamrut jaggery, patented
              nutrition mixes, and instant premixes every day.
            </p>
          </div>

          {/* Aggregate Trust Rating Pill */}
          <div className="inline-flex items-center gap-4 rounded-2xl border border-border bg-surface-elevated px-5 py-3.5 shadow-xs self-start md:self-auto">
            <div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[rgb(var(--accent))] text-[rgb(var(--accent))]"
                  />
                ))}
              </div>
              <p className="text-[11px] font-semibold text-content-tertiary mt-1 uppercase tracking-wider">
                Verified Household Reviews
              </p>
            </div>
            <div className="h-9 w-px bg-border/60" />
            <div className="text-right">
              <span className="font-serif text-2xl font-bold text-content">
                4.9
              </span>
              <span className="text-xs text-content-tertiary font-medium">
                /5
              </span>
            </div>
          </div>
        </div>

        {/* Review Cards Carousel */}
        <div
          ref={containerRef}
          className="relative overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <motion.div
            className="flex"
            animate={{ x: cardWidth > 0 ? -(index * (cardWidth + 24)) : 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            style={{ gap: "24px" }}
          >
            {items.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="flex-shrink-0"
                style={{ width: cardWidth > 0 ? cardWidth : "100%" }}
              >
                <article className="relative bg-surface-elevated border border-border/80 rounded-3xl p-6 md:p-7 h-full flex flex-col justify-between shadow-[0_6px_24px_-8px_rgba(196,160,91,0.12)] hover:border-accent/50 hover:shadow-lg transition-all duration-300">
                  <div>
                    {/* Top Row: Stars + Verified Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx < item.rating
                                ? "fill-[rgb(var(--accent))] text-[rgb(var(--accent))]"
                                : "fill-[rgb(var(--border))] text-[rgb(var(--border))]"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                        <BadgeCheck className="w-3.5 h-3.5 text-emerald-600" />
                        Verified Buyer
                      </span>
                    </div>

                    {/* Review Headline */}
                    <div className="flex items-start gap-2 mb-2.5">
                      <Quote className="w-4 h-4 shrink-0 mt-1 text-accent-dark/60" />
                      <h3 className="font-serif text-lg font-semibold text-content leading-snug">
                        {item.headline}
                      </h3>
                    </div>

                    <p className="text-sm leading-relaxed text-content-secondary">
                      &ldquo;{item.text}&rdquo;
                    </p>
                  </div>

                  {/* Reviewer + Product Tag */}
                  <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 shrink-0 rounded-full bg-surface-secondary border border-border flex items-center justify-center font-serif text-sm font-bold text-accent-dark">
                        {item.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-content truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-content-tertiary truncate">
                          {item.role}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full bg-surface-secondary/80 border border-border/60 px-2.5 py-1 text-[10px] font-semibold text-content-secondary max-w-[140px] truncate">
                      {item.product}
                    </span>
                  </div>
                </article>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            type="button"
            onClick={() => setIndex((prev) => Math.max(prev - 1, count))}
            className="w-10 h-10 rounded-full border border-border bg-surface-elevated flex items-center justify-center hover:border-accent hover:text-accent-dark transition-all"
            aria-label="Previous testimonial"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <div className="flex items-center gap-2">
            {TESTIMONIAL_ITEMS.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(count + i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === activeDot
                    ? "bg-accent-dark w-6"
                    : "bg-border w-2 hover:bg-accent-light"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setIndex((prev) => (prev + 1 >= count * 2 ? count : prev + 1))
            }
            className="w-10 h-10 rounded-full border border-border bg-surface-elevated flex items-center justify-center hover:border-accent hover:text-accent-dark transition-all"
            aria-label="Next testimonial"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
