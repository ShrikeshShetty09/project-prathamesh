"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Gift, MessageCircle, Package, Search, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORIES,
  type CategorySlug,
  PRODUCTS,
  getProductsByCategory,
} from "@/data/products";
import { SITE, getWhatsAppEnquiryUrl } from "@/data/site";

const VALID_CATEGORIES = new Set<CategorySlug>(CATEGORIES.map((c) => c.slug));

export function ProductsCatalog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawParam = (searchParams.get("category") ?? "all") as CategorySlug;
  const activeCategory: CategorySlug = VALID_CATEGORIES.has(rawParam)
    ? rawParam
    : "all";

  const [query, setQuery] = useState("");

  const handleCategoryChange = (slug: CategorySlug) => {
    const nextUrl = slug === "all" ? "/products" : `/products?category=${slug}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const byCat = getProductsByCategory(activeCategory);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return byCat;
    return byCat.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.summary.toLowerCase().includes(trimmed) ||
        p.categoryLabel.toLowerCase().includes(trimmed) ||
        p.netWeight.toLowerCase().includes(trimmed)
    );
  }, [activeCategory, query]);

  const activeCatInfo = CATEGORIES.find((c) => c.slug === activeCategory);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-border bg-surface-elevated p-4 shadow-xs sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat.slug === "all"
                  ? PRODUCTS.length
                  : getProductsByCategory(cat.slug).length;
              const isSelected = activeCategory === cat.slug;
              const isComingSoon =
                cat.slug === "festive-gifting" || cat.slug === "combo-pack";
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleCategoryChange(cat.slug)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isSelected
                      ? "bg-[rgb(var(--accent-dark))] text-white shadow-sm"
                      : "bg-surface-secondary text-content-secondary hover:bg-surface-tertiary"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-surface-elevated text-content-tertiary"
                    }`}
                  >
                    {isComingSoon ? "Soon" : count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-content-tertiary" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              aria-label="Search products"
              className="w-full rounded-full border border-border bg-surface py-2.5 pl-10 pr-9 text-sm text-content placeholder:text-content-tertiary focus:border-accent-dark focus:bg-white focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-content-tertiary hover:text-content"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {activeCatInfo && (
          <p className="mt-3 border-t border-border/50 pt-3 text-xs text-content-secondary">
            <span className="font-semibold text-content">
              {activeCatInfo.name}:
            </span>{" "}
            {activeCatInfo.shortDesc}
            {activeCategory !== "festive-gifting" &&
              activeCategory !== "combo-pack" && (
                <>
                  {" "}
                  Showing {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "product" : "products"}.
                </>
              )}
          </p>
        )}
      </div>

      {/* Coming Soon View for Festive Gifting & Combo Pack */}
      {activeCategory === "festive-gifting" ||
      activeCategory === "combo-pack" ? (
        <div className="mt-10 rounded-3xl border-2 border-[rgb(var(--saffron))]/40 bg-gradient-to-br from-surface-elevated via-surface-secondary/50 to-surface-elevated p-10 md:p-16 text-center shadow-sm">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-surface-secondary border border-border flex items-center justify-center text-accent-dark">
            {activeCategory === "combo-pack" ? (
              <Package className="w-8 h-8" />
            ) : (
              <Gift className="w-8 h-8" />
            )}
          </div>
          <span className="inline-block rounded-full bg-[rgb(var(--saffron))]/15 px-4 py-1 text-xs font-bold uppercase tracking-widest text-accent-dark mb-3">
            {activeCategory === "combo-pack" ? "Combo Pack" : "Festive Gifting"}
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-content">
            Coming Soon
          </h2>
          <p className="mt-3 max-w-lg mx-auto text-sm md:text-base text-content-secondary leading-relaxed">
            {activeCategory === "combo-pack"
              ? "Our value Combo Packs bundling Devamrut jaggery powders, patented mixes, and instant tea & coffee premixes are arriving soon. Want to order a custom multi-pack bundle now?"
              : "Our curated Devamrut Festive Gifting hampers featuring natural jaggery, flavoured granules, and instant premix gift boxes are arriving soon. Need custom corporate or festive gift hampers now?"}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <a
              href={getWhatsAppEnquiryUrl(
                activeCategory === "combo-pack"
                  ? "Combo Pack Enquiry"
                  : "Festive Gifting Hampers Enquiry"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-white shadow-sm"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enquire on WhatsApp ({SITE.phoneDisplay})</span>
            </a>
            <button
              type="button"
              onClick={() => handleCategoryChange("all")}
              className="btn-secondary"
            >
              Browse All Products
            </button>
          </div>
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard key={product.slug} product={product} index={idx} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-border bg-surface-elevated p-12 text-center">
          <p className="font-serif text-xl font-bold text-content">
            No matching products found
          </p>
          <p className="mt-2 text-sm text-content-secondary">
            Try clearing your search keyword or switching to All Products.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              handleCategoryChange("all");
            }}
            className="mt-5 btn-primary"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
}
