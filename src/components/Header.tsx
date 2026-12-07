"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, MessageCircle, X } from "lucide-react";
import { CATEGORIES } from "@/data/products";
import { SITE, getWhatsAppEnquiryUrl } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const dropdownCategories = CATEGORIES.filter((c) => c.slug !== "all");

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[rgb(var(--surface-elevated))]/95 backdrop-blur-xl shadow-sm border-b border-border/30 transition-all duration-300">
      <div className="section-container">
        <div className="flex items-center justify-between h-16 md:h-[72px]">
          <Link
            href="/"
            className="flex items-center group"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src={SITE.logo}
              alt={SITE.name}
              className="h-10 md:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav: Home, Categories (hover dropdown), About, Quality, Contact */}
          <nav className="hidden md:flex items-center gap-0.5">
            <Link
              href="/"
              className={`relative px-4 py-2 text-[13px] font-medium transition-colors duration-300 rounded-lg ${
                isActive("/")
                  ? "text-[rgb(var(--gold))]"
                  : "text-content-secondary hover:text-content hover:bg-surface-secondary/50"
              }`}
            >
              Home
              {isActive("/") && (
                <span
                  className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full"
                  style={{ background: "rgb(var(--gold))" }}
                />
              )}
            </Link>

            {/* Categories Dropdown on Hover */}
            <div className="relative group">
              <Link
                href="/products"
                className={`relative flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium transition-colors duration-300 rounded-lg ${
                  isActive("/products")
                    ? "text-[rgb(var(--gold))]"
                    : "text-content-secondary hover:text-content hover:bg-surface-secondary/50"
                }`}
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:rotate-180" />
                {isActive("/products") && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full"
                    style={{ background: "rgb(var(--gold))" }}
                  />
                )}
              </Link>

              <div className="absolute left-0 top-full pt-2 w-60 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="rounded-xl overflow-hidden shadow-xl bg-surface-elevated border border-border/40">
                  {dropdownCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      className="block px-4 py-2.5 text-sm text-content-secondary hover:text-content hover:bg-surface-secondary/60 transition-all"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <div className="border-t border-border/30">
                    <Link
                      href="/products"
                      className="block px-4 py-2.5 text-xs font-semibold tracking-wider uppercase text-accent-dark hover:bg-surface-secondary/60 transition-all"
                    >
                      View All Categories →
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {[
              { href: "/about", label: "About" },
              { href: "/quality", label: "Quality" },
              { href: "/contact", label: "Contact" },
            ].map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-[13px] font-medium transition-colors duration-300 rounded-lg ${
                    active
                      ? "text-[rgb(var(--gold))]"
                      : "text-content-secondary hover:text-content hover:bg-surface-secondary/50"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-1 h-1 rounded-full"
                      style={{ background: "rgb(var(--gold))" }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Direct WhatsApp Enquiry CTA */}
          <div className="flex items-center gap-2">
            <a
              href={getWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
              style={{ background: "rgb(var(--accent-dark))" }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Enquiry</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center rounded-lg p-2 text-content hover:bg-surface-secondary/60 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface-elevated border-t border-border/40 shadow-lg">
          <div className="section-container py-4 space-y-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-content hover:bg-surface-secondary/50"
            >
              Home
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileCatsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium text-content hover:bg-surface-secondary/50"
              >
                <span>Categories</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileCatsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileCatsOpen && (
                <div className="pl-4 mt-1 space-y-1 border-l border-border/60 ml-3">
                  {dropdownCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/products?category=${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 rounded-lg text-sm text-content-secondary hover:text-content hover:bg-surface-secondary/40"
                    >
                      {cat.name}
                    </Link>
                  ))}
                  <Link
                    href="/products"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-accent-dark"
                  >
                    View All Categories →
                  </Link>
                </div>
              )}
            </div>

            {[
              { href: "/about", label: "About" },
              { href: "/quality", label: "Quality" },
              { href: "/contact", label: "Contact" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-medium text-content hover:bg-surface-secondary/50"
              >
                {item.label}
              </Link>
            ))}

            <a
              href={getWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-white"
              style={{ background: "rgb(var(--accent-dark))" }}
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry ({SITE.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
