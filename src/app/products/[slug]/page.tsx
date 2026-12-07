import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  ShieldCheck,
  Sparkles,
  Utensils,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";
import { SITE, getWhatsAppEnquiryUrl } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getRelatedProducts(product, 4);
  const whatsappEnquiryHref = getWhatsAppEnquiryUrl(product.name);

  return (
    <div className="pt-24 pb-20">
      <section className="section-container">
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-content-tertiary">
          <Link href="/" className="hover:text-content">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-content">
            Categories
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${product.category}`}
            className="hover:text-content"
          >
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="line-clamp-1 font-semibold text-content">
            {product.name}
          </span>
        </nav>

        <Link
          href={`/products?category=${product.category}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-content-secondary hover:text-accent-dark"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to {product.categoryLabel}</span>
        </Link>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Gallery */}
          <div className="lg:col-span-5">
            <ProductGallery images={product.images} alt={product.name} />
          </div>

          {/* Product Details + Enquiry Button */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-secondary border border-border px-3.5 py-1 text-xs font-semibold text-accent-dark">
              <Sparkles className="h-3.5 w-3.5" />
              {product.categoryLabel}
            </span>

            <h1 className="mt-3 font-serif text-2xl sm:text-3xl font-semibold leading-snug text-content">
              {product.name}
            </h1>

            {product.subtitle && (
              <p className="mt-2 text-base font-medium text-content-secondary">
                {product.subtitle}
              </p>
            )}

            <p className="mt-4 text-base leading-relaxed text-content-secondary">
              {product.summary}
            </p>

            {/* Specifications */}
            <dl className="mt-6 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface-elevated p-5 sm:grid-cols-4">
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-content-tertiary">
                  <Package className="h-3.5 w-3.5 text-accent-dark" />
                  Net Weight
                </dt>
                <dd className="mt-1 text-sm font-bold text-content">
                  {product.netWeight}
                </dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-content-tertiary">
                  Pack Format
                </dt>
                <dd className="mt-1 text-sm font-bold text-content">
                  {product.packFormat}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-content-tertiary">
                  <MapPin className="h-3.5 w-3.5 text-accent-dark" />
                  Origin
                </dt>
                <dd className="mt-1 text-sm font-bold text-content">
                  {product.origin}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-content-tertiary">
                  <ShieldCheck className="h-3.5 w-3.5 text-accent-dark" />
                  Sweetener
                </dt>
                <dd className="mt-1 text-sm font-bold text-content">
                  No Refined Sugar
                </dd>
              </div>
            </dl>

            {/* Enquiry Box redirecting to WhatsApp +91 9503301177 */}
            <div className="mt-7 rounded-2xl border-2 border-[rgb(var(--saffron))]/40 bg-surface-secondary/70 p-6">
              <p className="text-sm font-bold text-content">
                Enquire Directly About This Product
              </p>
              <p className="mt-1 text-xs text-content-secondary">
                Click Enquiry below to open WhatsApp chat with{" "}
                <span className="font-semibold">{SITE.phoneDisplay}</span> for
                product availability, retail packs, or bulk pricing.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappEnquiryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:scale-[1.02]"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquiry</span>
                </a>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-border-secondary bg-surface-elevated px-6 py-3.5 text-sm font-semibold text-content transition-colors hover:bg-white"
                >
                  <Phone className="h-4 w-4 text-accent-dark" />
                  <span>Call {SITE.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Highlights */}
            <div className="mt-8">
              <h2 className="font-serif text-xl font-semibold text-content">
                Product Details &amp; Highlights
              </h2>
              <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
                {product.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-border/70 bg-surface-elevated p-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-dark" />
                      <div>
                        <h3 className="text-sm font-bold text-content">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-content-secondary">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {(product.ingredients || product.preparation) && (
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {product.ingredients && (
                  <div className="rounded-2xl border border-border/70 bg-surface-elevated p-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-accent-dark">
                      Ingredients
                    </h3>
                    <p className="mt-1.5 text-sm text-content">
                      {product.ingredients}
                    </p>
                  </div>
                )}
                {product.preparation && (
                  <div className="rounded-2xl border border-border/70 bg-surface-elevated p-4">
                    <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-dark">
                      <Utensils className="h-3.5 w-3.5" />
                      Preparation Suggestion
                    </h3>
                    <p className="mt-1.5 text-sm text-content">
                      {product.preparation}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20 pt-12 border-t border-border/50">
          <div className="flex items-center justify-between mb-8">
            <h2 className="heading-lg">More from Devamrut</h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-accent-dark hover:underline"
            >
              View All Products →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
            {related.map((item) => (
              <ProductCard key={item.slug} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
