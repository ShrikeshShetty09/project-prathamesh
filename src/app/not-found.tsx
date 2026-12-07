import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section-container flex flex-col items-center justify-center py-36 text-center">
      <span className="text-label mb-3">Page Not Found</span>
      <h1 className="heading-lg mb-3">We couldn&apos;t find that page</h1>
      <p className="text-sm text-content-secondary max-w-md mb-7">
        Explore our pure jaggery categories or return to the homepage.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          <ArrowLeft className="w-4 h-4" />
          <span>Back Home</span>
        </Link>
        <Link
          href="/products"
          className="inline-flex items-center rounded-full border border-border-secondary bg-surface-elevated px-6 py-3 text-sm font-semibold text-content hover:bg-surface-secondary"
        >
          Browse Categories
        </Link>
      </div>
    </section>
  );
}
