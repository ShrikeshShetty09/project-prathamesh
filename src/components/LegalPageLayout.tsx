"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface LegalPageLayoutProps {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}

export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="section-container relative z-10 py-12 md:py-16 mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-[rgb(var(--saffron-dark))] mb-4">
          {title}
        </h1>
        <p className="text-gray-800">{lastUpdated}</p>
      </div>

      <div className="section-container max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="space-y-6 text-gray-800 leading-relaxed"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
