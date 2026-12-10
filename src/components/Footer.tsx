import Link from "next/link";
import { Mail } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { SITE } from "@/data/site";

const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/Devamrut.in",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/devamrutjaggery?jplx=ejIzazQ2MXdqcWN1",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@cybasagro?si=TO2i42BsLTE2uRSS",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/devamrut/",
    icon: (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export function Footer() {
  const categoryLinks = CATEGORIES.filter((c) => c.slug !== "all");

  return (
    <footer className="bg-surface-secondary border-t border-border/30">
      <div className="section-container pt-16 md:pt-20 pb-8 md:pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-5 lg:gap-6 xl:gap-8">
          {/* Brand & Social Links */}
          <div className="col-span-2">
            <div className="mb-4">
              <img
                src={SITE.logo}
                alt={SITE.name}
                className="h-12 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-content-secondary leading-relaxed max-w-sm mb-5">
              Devamrut specialises in premium-quality jaggery powder, tea and
              coffee premixes, along with four specialised patented products.
              Combining traditional ingredients with modern manufacturing
              technology, we focus on delivering consistent quality, authentic
              taste and innovative food solutions.
            </p>
            <div className="space-y-2 mb-6">
              {SITE.emails.map((item) => (
                <a
                  key={item.address}
                  href={item.href}
                  className="flex items-center gap-2 text-sm text-content-secondary hover:text-accent-dark transition-colors duration-300 w-fit"
                >
                  <Mail className="w-4 h-4 shrink-0 text-accent-dark" />
                  <span className="break-all sm:break-normal">
                    {item.address}
                  </span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center bg-surface-elevated border border-border/50 text-content-tertiary hover:border-accent/40 hover:text-accent-dark transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-content mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/products"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  All Products
                </Link>
              </li>
              {categoryLinks.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-content mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-content mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/refund-policy"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="text-sm text-content-tertiary hover:text-accent-dark transition-colors duration-300"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Exact Farm Scene Banner */}
      <div className="w-full">
        <img
          src="/images/footer/farm-scene.png"
          alt="Farm"
          className="w-full h-auto object-contain block"
        />
      </div>

      {/* Bottom Legal Bar matching devamrut.shop */}
      <div className="border-t border-border/30">
        <div className="section-container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
            <p className="text-xs text-content-tertiary">
              © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
            <div className="flex flex-nowrap items-center justify-center gap-3 text-xs text-content-tertiary">
              <Link
                href="/privacy-policy"
                className="whitespace-nowrap hover:text-content transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-border shrink-0">|</span>
              <Link
                href="/terms-of-service"
                className="whitespace-nowrap hover:text-content transition-colors"
              >
                Terms of Service
              </Link>
              <span className="text-border shrink-0">|</span>
              <Link
                href="/refund-policy"
                className="whitespace-nowrap hover:text-content transition-colors"
              >
                Refund Policy
              </Link>
            </div>
          </div>
          <p className="mt-4 pt-3 border-t border-border/20 text-center text-xs text-content-tertiary">
            Developed by{" "}
            <a
              href="https://www.shridevfreelance.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent-dark hover:underline transition-colors"
            >
              Shridev Freelance
            </a>{" "}
            in Collaboration with Digital Nexa.
          </p>
        </div>
      </div>
    </footer>
  );
}
