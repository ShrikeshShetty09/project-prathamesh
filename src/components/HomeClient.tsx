"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cookie, Gift, MessageCircle } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { CertifiedBySection } from "@/components/sections/CertifiedBySection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StorySection } from "@/components/sections/StorySection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import { getWhatsAppEnquiryUrl } from "@/data/site";

const PATENTED_SHOWCASE_SLUGS = [
  "j-vital-health-drink-425g",
  "instant-suji",
  "instant-daliya",
  "instant-kheer-500g",
];

const VIDEO_FEATURED_ITEMS = [
  { label: "JVITAL Patented Health Drink", href: "/products/j-vital-health-drink-425g/" },
  { label: "Dicoccum Wheat Suji Halwa Mix", href: "/products/instant-suji/" },
  { label: "Dicoccum Wheat Daliya / Lapsi Mix", href: "/products/instant-daliya/" },
  { label: "Dicoccum Wheat Kheer Mix", href: "/products/instant-kheer-500g/" },
  { label: "Natural Jaggery Powder", href: "/products/jaggery-powder-jar-500/" },
  { label: "Basundi, Lemongrass, Lemon & Chocolate Tea", href: "/products?category=tea-premixes" },
  { label: "Hot & Cold Jaggery Coffee", href: "/products?category=coffee-premixes" },
  { label: "5g & 10g Travel Sachets", href: "/products?category=sachet" },
];

/* Each category in "Our Range" displays a real product image from that category */
const RANGE_ITEMS = [
  {
    title: "Patented Products",
    slug: "patented-products",
    image: "/images/products/j-vital-main.jpg",
    description: "JVITAL nutrition drink & 500g / 250g instant meal mixes",
  },
  {
    title: "Plain Jaggery",
    slug: "plain-jaggery",
    image: "/images/products/jaggery-powder-jar-500.jpg",
    description: "Pure jaggery powder, tubs & chocolate granules",
  },
  {
    title: "Tea Premixes",
    slug: "tea-premixes",
    image: "/images/products/basundi-tea-450g.jpg",
    description: "Instant basundi, lemongrass, lemon & chocolate jaggery tea",
  },
  {
    title: "Coffee Premixes",
    slug: "coffee-premixes",
    image: "/images/products/250g products/cold_coffee_250g_thumb.jpg",
    description: "Hot & cold jaggery coffee blends",
  },
  {
    title: "Sachet",
    slug: "sachet",
    image: "/images/products/sugar-free-sachet-5.png",
    description: "Single-serve 5g & 10g travel sachets",
  },
  {
    title: "Combo Pack",
    slug: "combo-pack",
    image: "/images/products/combo-coffee-250g.jpg",
    description: "Cold & Hot Coffee + Lemon & Basundi Tea 250g dual combos",
  },
  {
    title: "Cookies",
    slug: "cookies",
    image: null as string | null,
    description: "Wholesome jaggery-sweetened cookies — Coming Soon",
  },
  {
    title: "Festive Gifting",
    slug: "festive-gifting",
    image: null as string | null,
    description: "Curated jaggery gift hampers — Coming Soon",
  },
];

const HEALTH_BENEFITS = [
  { text: "Naturally sweet and rich in taste", color: "#C4A05B" },
  { text: "A better alternative to refined sugar", color: "#7A9A5A" },
  { text: "Perfect for tea, coffee and sweets", color: "#8B6914" },
  { text: "Made using traditional methods", color: "#D4A574" },
  { text: "Loved in Indian kitchens for generations", color: "#5C6E4E" },
];

const EVERYDAY_MOMENTS = [
  { label: "Tea & Coffee", color: "#C4A05B" },
  { label: "Milk & Health Drinks", color: "#7A9A5A" },
  { label: "Traditional Sweets", color: "#8B6914" },
  { label: "Desserts & Halwa", color: "#D4A574" },
  { label: "Daily Cooking", color: "#5C6E4E" },
];

export function HomeClient() {
  const patentedShowcase = PATENTED_SHOWCASE_SLUGS.map((slug) =>
    getProductBySlug(slug)
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  const favouriteProducts = PRODUCTS.filter(
    (p) => !PATENTED_SHOWCASE_SLUGS.includes(p.slug)
  ).slice(0, 8);

  return (
    <div>
      {/* 1. Hero Section: Only Devamrut Jaggery Product Showcase image, no text */}
      <section className="pt-16 md:pt-[72px] w-full bg-[#E8D5BA] overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.04, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1920px]"
        >
          <img
            src="/images/banners/Devamrut Jaggery Product Showcase.png"
            alt="Devamrut Jaggery Product Showcase"
            className="w-full h-auto block object-contain md:object-cover object-center"
          />
        </motion.div>
      </section>

      {/* 2. About Our Products Video Showcase (below Hero) */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#FDF6E9] via-surface to-surface border-b border-border/40">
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
                    src="/video/Video-64179.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  >
                    Your browser does not support the product showcase video.
                  </video>
                </div>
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
                  Product Walkthrough
                </span>
                <h2 className="heading-lg mb-4">About Our Products</h2>
                <p className="text-content-secondary text-sm md:text-base leading-relaxed">
                  Devamrut specialises in premium-quality jaggery powder, tea and
                  coffee premixes, along with four specialised patented
                  products. Combining traditional ingredients with modern
                  manufacturing technology, we deliver consistent quality,
                  authentic taste, and innovative food solutions.
                </p>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-content-tertiary mb-3">
                  Featured in Video
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {VIDEO_FEATURED_ITEMS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-surface-elevated px-4 py-2.5 text-sm font-medium text-content hover:border-accent hover:text-accent-dark transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-accent-dark" />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link href="/products" className="btn-primary">
                  <span>Explore Full Catalogue</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={getWhatsAppEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-all hover:opacity-95"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquiry on WhatsApp</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. 4 Patented Products (3 x 500g + JVITAL) with View More button */}
      <section className="py-16 md:py-20 bg-surface-elevated/60 border-b border-border/40">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          >
            <div>
              <span className="text-label mb-3 block">
                India&apos;s Patented Innovations
              </span>
              <h2 className="heading-lg">Our Patented Products</h2>
              <p className="text-content-tertiary text-sm mt-3 max-w-lg">
                Explore JVITAL and our 500g patented jaggery-based instant meal
                mixes — zero refined sugar and zero preservatives.
              </p>
            </div>
            <Link
              href="/products?category=patented-products"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 self-start md:self-auto"
              style={{ background: "rgb(var(--accent-dark))" }}
            >
              <span>View More</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {patentedShowcase.map((product, idx) => (
              <ProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/products?category=patented-products"
              className="btn-primary"
            >
              <span>View More Patented Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Our Range: Each category displays a product image + category name */}
      <section className="py-20 md:py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center mb-12"
          >
            <span className="text-label mb-3 block">Our Range</span>
            <h2 className="heading-lg">Explore Jaggery Products</h2>
            <p className="text-content-secondary mt-3 max-w-lg mx-auto">
              Discover our range of naturally prepared jaggery and instant
              premixes
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
            {RANGE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: 0.06 * idx }}
                className="w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.85rem)] lg:w-[calc(25%-0.95rem)]"
              >
                <Link
                  href={`/products?category=${item.slug}`}
                  className="group flex flex-col items-center text-center p-4 h-full rounded-2xl bg-surface-elevated border border-border-secondary hover:border-accent/50 hover:shadow-lg hover:shadow-accent/10 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-full aspect-square rounded-xl overflow-hidden bg-white border border-border/50 p-3 mb-4 flex items-center justify-center">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-accent-dark gap-2">
                        {item.slug === "cookies" ? (
                          <Cookie className="w-10 h-10" />
                        ) : (
                          <Gift className="w-10 h-10" />
                        )}
                        <span className="rounded-full bg-surface-secondary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                          Coming Soon
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-content mb-1.5 group-hover:text-accent-dark transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-content-tertiary leading-relaxed hidden sm:block">
                    {item.description}
                  </p>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Favourite Products */}
      <section className="py-16 md:py-24 bg-surface-elevated/40 border-y border-border/30">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          >
            <div>
              <span className="text-label mb-3 block">
                Jaggery &amp; Natural Sweeteners
              </span>
              <h2 className="heading-lg">Our Favourite Products</h2>
              <p className="text-content-tertiary text-sm mt-3 max-w-md">
                Hand-picked jaggery products our customers love the most
              </p>
            </div>
            <Link
              href="/products"
              className="hidden md:inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase text-accent-dark hover:text-accent transition-colors duration-300 group"
            >
              <span>View All</span>
              <svg
                className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {favouriteProducts.map((product, idx) => (
              <ProductCard key={product.slug} product={product} index={idx} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Health Benefits */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="block w-8 h-px bg-accent/40" />
              <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
                Health Benefits
              </span>
              <span className="block w-8 h-px bg-accent/40" />
            </div>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.12] tracking-[-0.01em] text-content mb-4 font-medium">
              Why More Families Are{" "}
              <span className="italic font-light gradient-text">
                Choosing Jaggery
              </span>
            </h2>
            <p className="text-content-secondary text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              A natural, healthier way to add sweetness to your life
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {HEALTH_BENEFITS.map((item, idx) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * idx, duration: 0.5 }}
                className="group flex items-center gap-5 p-5 md:p-6 rounded-2xl bg-surface-elevated/80 backdrop-blur-sm border border-border/60 hover:border-accent/25 hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={item.color}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="text-content text-base md:text-lg font-medium leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Everyday Uses */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="block w-8 h-px bg-accent/40" />
              <span className="block text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-accent-dark">
                Everyday Uses
              </span>
              <span className="block w-8 h-px bg-accent/40" />
            </div>
            <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.12] tracking-[-0.01em] text-content mb-4 font-medium">
              Made for{" "}
              <span className="italic font-light gradient-text">
                Everyday Moments
              </span>
            </h2>
            <p className="text-content-secondary text-base md:text-lg leading-relaxed max-w-xl mx-auto">
              Enjoy Devamrut products in your morning tea, evening coffee,
              homemade sweets, desserts and everyday cooking.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {EVERYDAY_MOMENTS.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * idx, duration: 0.4 }}
                className="px-6 py-3 rounded-full text-sm md:text-base font-semibold tracking-wide border-2 transition-all duration-300 hover:scale-105 hover:shadow-md cursor-default"
                style={{
                  borderColor: `${item.color}40`,
                  backgroundColor: `${item.color}10`,
                  color: item.color,
                }}
              >
                {item.label}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Story Collage Section */}
      <StorySection />

      {/* 9. Process Section */}
      <ProcessSection />

      {/* 10. Certified By */}
      <CertifiedBySection />

      {/* 11. Customer Reviews */}
      <TestimonialsSection />

      {/* 11. CTA Banner (cta-background.png) */}
      <section className="py-20 md:py-28">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-[32px] p-8 sm:p-14 md:p-[70px_80px] shadow-[0_25px_60px_rgba(0,0,0,0.08)]"
            style={{
              minHeight: "420px",
              backgroundImage: "url('/images/banners/cta-background.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 shadow-sm mb-6">
                <span className="w-5 h-5 rounded-full bg-amber-400 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </span>
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-amber-800">
                  Natural Sweetness
                </span>
              </div>

              <h2
                className="mb-5 font-serif"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3rem)",
                  fontWeight: 600,
                  lineHeight: 1.15,
                  color: "#3d3a2e",
                }}
              >
                Bring Home the{" "}
                <span className="font-bold">Goodness of Natural Sweetness</span>
              </h2>

              <p
                className="text-sm md:text-base leading-relaxed mb-8 max-w-md"
                style={{ color: "#6b6856" }}
              >
                Experience the rich, authentic taste of traditional jaggery —
                naturally sweet, pure, and made with care for your family.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[13px] font-semibold tracking-wide text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  style={{ background: "rgb(var(--accent-dark))" }}
                >
                  <span>Explore Products</span>
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
                    />
                  </svg>
                </Link>
                <a
                  href={getWhatsAppEnquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[13px] font-semibold tracking-wide text-content border border-content/30 hover:border-content/60 hover:bg-white/50 transition-all duration-300"
                >
                  Enquiry Now
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full text-[13px] font-semibold tracking-wide text-content border border-content/30 hover:border-content/60 hover:bg-white/50 transition-all duration-300"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 12. Final Ready Banner */}
      <section className="py-16 md:py-24">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden p-12 md:p-20 text-center bg-surface-secondary border border-border/40"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#FAF0DC]/40 via-surface-secondary/60 to-[#F5E6CA]/40" />
            <div className="relative z-10">
              <h2 className="font-serif text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.15] text-content mb-4 font-medium">
                Ready to Experience{" "}
                <span className="italic font-light gradient-text">
                  Natural Sweetness
                </span>
                ?
              </h2>
              <p className="text-content-secondary mb-8 max-w-md mx-auto text-base md:text-lg leading-relaxed">
                Bring home the goodness of authentic jaggery — nature&apos;s own
                sweetener, made with traditional care.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-white bg-accent-dark hover:bg-accent transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 text-sm tracking-wide"
              >
                <span>Explore Range</span>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
