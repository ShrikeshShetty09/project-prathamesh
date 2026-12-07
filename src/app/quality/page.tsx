import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { PACKAGING_FORMATS, QUALITY_STANDARDS, SITE, getWhatsAppEnquiryUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Quality & Packaging",
  description:
    "Devamrut quality benchmarks, lab-tested purity, and food-grade jars, tubs, pouches, and single-serve sachet packaging.",
};

const PROCESS_STEPS = [
  {
    title: "Farm Selection",
    img: "/images/process/home.png",
    text: QUALITY_STANDARDS[0].description,
  },
  {
    title: "Traditional Blend",
    img: "/images/process/spices.png",
    text: QUALITY_STANDARDS[1].description,
  },
  {
    title: "Lab Verification",
    img: "/images/process/microscope.png",
    text: QUALITY_STANDARDS[2].description,
  },
  {
    title: "Hygienic Packing",
    img: "/images/process/parcel.png",
    text: QUALITY_STANDARDS[3].description,
  },
];

export default function QualityPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="section-container">
        <div className="max-w-3xl mb-14">
          <span className="text-label mb-2 block">Quality &amp; Packaging</span>
          <h1 className="heading-xl text-[rgb(var(--saffron-dark))]">
            Strict Hygiene, Tested Purity &amp; Sealed Freshness
          </h1>
          <p className="mt-4 text-sm md:text-base text-content-secondary leading-relaxed">
            Every batch follows disciplined Maharashtra manufacturing and
            packaging standards so natural aroma, mineral profile, and shelf
            stability stay intact.
          </p>
        </div>

        {/* 4-Step Process Cards with devamrut.shop process illustrations */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.title}
              className="rounded-[24px] border border-border/70 bg-surface-elevated p-6 text-center shadow-xs"
            >
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-surface-secondary border border-border flex items-center justify-center p-3.5">
                <img
                  src={step.img}
                  alt={step.title}
                  className="h-full w-full object-contain"
                />
              </div>
              <h2 className="font-serif text-lg font-semibold text-content">
                {step.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-content-secondary">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        {/* Packaging Formats */}
        <div className="rounded-[28px] border border-border/70 bg-surface-secondary/50 p-7 md:p-10 mb-14">
          <span className="text-label block mb-2">Supply Formats</span>
          <h2 className="heading-lg mb-6">
            Packaging Tailored for Homes &amp; Bulk Buyers
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {PACKAGING_FORMATS.map((pkg) => (
              <div
                key={pkg.format}
                className="rounded-2xl border border-border bg-surface-elevated p-6"
              >
                <span className="inline-block rounded-full bg-surface-secondary px-3 py-1 text-xs font-semibold text-accent-dark">
                  {pkg.sizes}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-content">
                  {pkg.format}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-content-secondary">
                  {pkg.idealFor}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Patented Highlight */}
        <div className="rounded-[28px] border border-border/70 bg-surface-elevated p-7 md:p-10 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-label block">Patented Innovation</span>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-content">
              JVITAL &amp; No-Added-Sugar Instant Nutrition
            </h2>
            <p className="text-sm md:text-base text-content-secondary leading-relaxed">
              Our patented line demonstrates how unrefined jaggery can power
              modern convenience—spanning JVITAL Energy Drink, Instant Suji Halwa
              Mix, Instant Daliya, and Instant Jaggery Kheer Mix.
            </p>
            <ul className="space-y-2 text-sm text-content">
              {[
                "Lab-tested quality consistency across batches",
                "Zero synthetic preservatives or refined sugar",
                "Quick preparation for homes, travel, and institutions",
              ].map((line) => (
                <li key={line} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-accent-dark shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/products?category=patented-products"
                className="btn-primary"
              >
                <span>View Patented Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppEnquiryUrl("Quality & Bulk Supply Enquiry")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp ({SITE.phoneDisplay})</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-surface p-6 border border-border">
              <img
                src="/images/products/j-vital-family.png"
                alt="JVITAL Patented Health Drink"
                className="mx-auto h-64 w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
