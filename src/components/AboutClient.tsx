"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Factory,
  FlaskConical,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Target,
} from "lucide-react";
import { CertifiedBySection } from "@/components/sections/CertifiedBySection";
import { getWhatsAppEnquiryUrl } from "@/data/site";

const CAPACITY_CARDS = [
  { value: "2019", label: "Year Established" },
  { value: "250 TCD", label: "Jaggery Production" },
  { value: "250 TCD", label: "Sulphur-Free Sugar" },
  { value: "500 TCD", label: "Combined Capacity" },
];

const PORTFOLIO_ITEMS = [
  "Jaggery Powder",
  "Jaggery Nuggets",
  "Immunity Booster Jaggery Powder",
  "Jaggery Syrup",
  "Sulphur-Free Sugar Sachets",
  "Tea Premixes",
  "Coffee Premixes",
  "Patented Food Products",
];

const FACTORY_HIGHLIGHTS = [
  {
    icon: Factory,
    title: "304 Stainless Steel Plant",
    detail:
      "Every vessel and contact surface at our Patas, Pune plant is engineered in food-grade SS 304 for hygienic, chemical-free processing.",
  },
  {
    icon: FlaskConical,
    title: "Patented Formulations & Lab Testing",
    detail:
      "Home to patented jaggery innovations including JVITAL and Dicoccum (Khapli) Wheat instant mixes, tested for batch purity and consistency.",
  },
  {
    icon: ShieldCheck,
    title: "ISO 9001:2015 & U.S. FDA Registered",
    detail:
      "Strict quality control and moisture-barrier sealing keep aroma, natural minerals, and shelf freshness intact across every jar, tub, pouch, and sachet.",
  },
];

export function AboutClient() {
  return (
    <div className="min-h-screen pt-16 md:pt-[72px]">
      {/* 1. About Cybas Agro Nutraceuticals Hero & Core Story */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-gradient-to-b from-surface-secondary/70 via-surface to-surface border-b border-border/40">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="flex items-center gap-3">
                <span className="block w-8 h-px bg-accent/60" />
                <span className="text-label">
                  About Cybas Agro Nutraceuticals
                </span>
              </div>

              <h1 className="heading-xl text-content">
                Advancing India&apos;s{" "}
                <span className="italic gradient-text">
                  Jaggery Manufacturing
                </span>
              </h1>

              <p className="text-content-secondary text-sm md:text-base leading-relaxed text-justify">
                Established in 2019 by{" "}
                <strong className="text-content font-semibold">
                  Mr. Chetan Sasane
                </strong>
                , Cybas Agro Nutraceuticals was founded with a vision to take
                India&apos;s traditional jaggery industry to new heights through
                advanced manufacturing, innovation and quality-driven
                production. Today, we are proud to be among India&apos;s largest
                jaggery manufacturers, operating our own state-of-the-art
                manufacturing facility in{" "}
                <strong className="text-content font-semibold">
                  Patas, Pune, Maharashtra
                </strong>
                .
              </p>

              <p className="text-content-secondary text-sm md:text-base leading-relaxed text-justify">
                Our manufacturing facility is specially designed with{" "}
                <strong className="text-content font-semibold">
                  SS304 stainless steel infrastructure
                </strong>
                , supporting hygienic and efficient production processes. With a
                capacity of 250 TCD for jaggery production and 250 TCD for
                sulphur-free sugar production, we have a combined manufacturing
                capacity of 500 TCD.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <a href="#factory-video" className="btn-primary">
                  <PlayCircle className="w-4 h-4" />
                  <span>Watch Factory Process</span>
                </a>
                <Link href="/products" className="btn-secondary">
                  <span>Explore Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>

            {/* Capacity & Plant Stats */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 grid grid-cols-2 gap-4"
            >
              {CAPACITY_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="rounded-3xl bg-surface-elevated border border-border/70 p-6 md:p-7 text-center shadow-xs hover:border-accent/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="font-serif text-2xl md:text-3xl font-bold gradient-text">
                    {card.value}
                  </div>
                  <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-wider text-content-tertiary">
                    {card.label}
                  </div>
                </div>
              ))}

              <div className="col-span-2 rounded-3xl bg-surface-elevated border border-border/70 p-6 shadow-xs">
                <p className="text-[11px] font-bold uppercase tracking-widest text-accent-dark mb-1.5">
                  Infrastructure &amp; Location
                </p>
                <p className="text-sm font-semibold text-content">
                  SS304 Stainless Steel Facility • Patas, Pune, Maharashtra
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Factory & Making Process (Kept as-is with 9:16 video) */}
      <section
        id="factory-video"
        className="py-16 md:py-24 bg-gradient-to-b from-[#FDF6E9] via-surface to-surface border-b border-border/40"
      >
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 flex flex-col items-center"
            >
              <div className="w-full max-w-[330px] sm:max-w-[360px]">
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[28px] border-2 border-[rgb(var(--saffron))]/45 bg-black shadow-[0_24px_60px_-15px_rgba(51,35,9,0.28)]">
                  <video
                    src="/video/Video-64386.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  >
                    Your browser does not support the factory process video.
                  </video>
                </div>
                <p className="mt-3 text-center text-xs font-semibold uppercase tracking-widest text-content-tertiary">
                  Inside Our Patas, Pune Manufacturing Plant
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div>
                <span className="text-label block mb-2">
                  Factory &amp; Making Process
                </span>
                <h2 className="heading-lg mb-4">
                  See How Devamrut Jaggery Is Crafted Safely at Scale
                </h2>
                <p className="text-content-secondary text-sm md:text-base leading-relaxed">
                  Watch our real production workflow from raw sugarcane juice
                  clarification to hygienic granulation and sealed packaging
                  inside our 304 Stainless Steel facility in Patas, Pune — built
                  for purity, zero synthetic chemicals, and consistent everyday
                  taste.
                </p>
              </div>

              <div className="space-y-4">
                {FACTORY_HIGHLIGHTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl border border-border/70 bg-surface-elevated p-5 shadow-2xs"
                    >
                      <div className="w-11 h-11 shrink-0 rounded-xl bg-surface-secondary flex items-center justify-center text-accent-dark">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-content">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-content-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Product Portfolio Beyond Conventional Jaggery */}
      <section className="py-16 md:py-20">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl border border-border/80 bg-surface-elevated p-8 md:p-12 shadow-xs"
          >
            <span className="text-label block mb-2">
              Value-Added Food Solutions
            </span>
            <h2 className="heading-lg mb-4">Our Product Portfolio</h2>
            <p className="text-content-secondary text-sm md:text-base leading-relaxed max-w-3xl mb-8">
              Our product portfolio extends beyond conventional jaggery. We
              manufacture a diverse range of value-added products, including
              Jaggery Powder, Jaggery Nuggets, Immunity Booster Jaggery Powder,
              Jaggery Syrup, Sulphur-Free Sugar Sachets, Tea Premixes, Coffee
              Premixes and other innovative food products.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PORTFOLIO_ITEMS.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-border/70 bg-surface-secondary/50 px-4 py-3.5 text-sm font-semibold text-content text-center"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Our Vision & Our Mission */}
      <section className="py-12 md:py-20 bg-surface-secondary/45 border-y border-border/40">
        <div className="section-container">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-border/80 bg-surface-elevated p-8 md:p-10 shadow-xs"
            >
              <div className="w-12 h-12 rounded-2xl bg-surface-secondary flex items-center justify-center text-accent-dark mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-content mb-3">
                Our Vision
              </h2>
              <p className="text-content-secondary text-sm md:text-base leading-relaxed">
                To make jaggery and its natural derivatives an essential part of
                modern food choices, bringing traditional goodness to the world
                through innovative powders, nuggets, syrups, premixes and sugar
                alternatives.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl border border-border/80 bg-surface-elevated p-8 md:p-10 shadow-xs"
            >
              <div className="w-12 h-12 rounded-2xl bg-surface-secondary flex items-center justify-center text-accent-dark mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-content mb-3">
                Our Mission
              </h2>
              <p className="text-content-secondary text-sm md:text-base leading-relaxed">
                To create premium-quality jaggery-based and sugar-free food
                products through advanced manufacturing, certified quality
                standards and continuous innovation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. Certified By */}
      <CertifiedBySection />

      {/* 6. Bottom Enquiry CTA */}
      <section className="py-16 md:py-24">
        <div className="section-container">
          <div className="rounded-3xl bg-surface-secondary border border-border/50 p-10 md:p-14 text-center max-w-4xl mx-auto">
            <span className="text-label block mb-3">Connect With Us</span>
            <h2 className="heading-lg mb-4">
              Retail, Corporate &amp; Bulk Enquiries Welcome
            </h2>
            <p className="text-content-secondary text-sm md:text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Browse our complete range of jaggery powders, patented mixes, and
              instant premixes or message our team directly on WhatsApp.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/products" className="btn-primary">
                <span>Explore All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-95"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link href="/contact" className="btn-secondary">
                Contact Details
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
