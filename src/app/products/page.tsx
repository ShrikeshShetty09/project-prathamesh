import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductsCatalog } from "@/components/ProductsCatalog";

export const metadata: Metadata = {
  title: "Categories & Products",
  description:
    "Browse all 22 Devamrut products by category — Patented Products, Plain Jaggery, Tea Premixes, Coffee Premixes, and Sachets.",
};

export default function ProductsPage() {
  return (
    <div className="pt-24 pb-20">
      <section className="section-container">
        <div className="mb-10 max-w-2xl">
          <span className="text-label mb-2 block">Explore By Category</span>
          <h1 className="heading-xl text-[rgb(var(--saffron-dark))]">
            Pure Jaggery &amp; Premix Catalogue
          </h1>
          <p className="mt-3 text-sm md:text-base text-content-secondary leading-relaxed">
            Select a category below to filter our complete product range, then
            click{" "}
            <span className="font-semibold text-content">View Details</span> on
            any product to view specifications and send a direct WhatsApp enquiry.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-surface-elevated p-8 text-center text-sm text-content-secondary">
              Loading categories &amp; products...
            </div>
          }
        >
          <ProductsCatalog />
        </Suspense>
      </section>
    </div>
  );
}
