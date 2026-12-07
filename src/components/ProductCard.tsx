"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

const CARD_ACCENTS = [
  {
    border: "border-[rgb(var(--saffron))]/30",
    bgColor: "from-[rgb(var(--saffron))]/5 to-transparent",
    shadow: "shadow-[0_8px_16px_rgba(255,165,0,0.15)]",
  },
  {
    border: "border-[rgb(var(--turmeric))]/30",
    bgColor: "from-[rgb(var(--turmeric))]/5 to-transparent",
    shadow: "shadow-[0_8px_16px_rgba(218,165,32,0.15)]",
  },
  {
    border: "border-[rgb(var(--india-gold))]/30",
    bgColor: "from-[rgb(var(--india-gold))]/5 to-transparent",
    shadow: "shadow-[0_8px_16px_rgba(255,193,7,0.15)]",
  },
  {
    border: "border-[rgb(var(--spice))]/30",
    bgColor: "from-[rgb(var(--spice))]/5 to-transparent",
    shadow: "shadow-[0_8px_16px_rgba(205,92,92,0.15)]",
  },
];

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.6,
        delay: 0.05 * (index % 8),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col"
    >
      <div
        className={`relative overflow-hidden bg-surface-secondary rounded-2xl hover:shadow-2xl transition-all duration-400 border-2 ${accent.border} bg-gradient-to-br ${accent.bgColor} ${accent.shadow}`}
      >
        <Link
          href={`/products/${product.slug}/`}
          className="block relative aspect-square overflow-hidden bg-white/75"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
        </Link>
      </div>

      <div className="pt-4 pb-2 flex flex-1 flex-col">
        <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-[rgb(var(--saffron-dark))] bg-[rgb(var(--saffron))]/10 px-2.5 py-1 rounded inline-block self-start">
          {product.categoryLabel}
        </span>

        <Link href={`/products/${product.slug}/`} className="mt-2 block">
          <h3 className="text-sm font-bold text-[rgb(var(--saffron-dark))] line-clamp-2 group-hover:text-[rgb(var(--turmeric))] transition-colors duration-300">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1.5 text-xs font-medium text-content-tertiary">
          {product.netWeight} • {product.packFormat}
        </p>

        <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-[rgb(var(--saffron))]/10">
          <span className="flex items-center gap-1 text-[10px] font-semibold text-[rgb(var(--saffron-dark))] bg-[rgb(var(--saffron))]/10 px-2 py-1 rounded-full">
            <span>🌿</span>Natural
          </span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-[rgb(var(--turmeric-dark))] bg-[rgb(var(--turmeric))]/10 px-2 py-1 rounded-full">
            <span>✅</span>Tested
          </span>
        </div>

        <div className="mt-4 pt-1 mt-auto">
          <Link
            href={`/products/${product.slug}/`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 px-4 text-xs font-semibold tracking-wide text-white transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
            style={{ background: "rgb(var(--accent-dark))" }}
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
