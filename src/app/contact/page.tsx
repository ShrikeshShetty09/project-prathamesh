import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, getWhatsAppEnquiryUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Devamrut directly — Phone (+91 95033 01177), WhatsApp Chat, Email (customercare@devamrut.in & sales@devamrut.in), location, and business hours.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 overflow-x-hidden">
      <section className="section-container">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-label mb-3 block">Get In Touch</span>
          <h1 className="heading-xl mb-4 text-[rgb(var(--saffron-dark))]">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-content-secondary text-base md:text-lg leading-relaxed">
            Questions about our jaggery range, retail packs, or bulk enquiries —
            reach our team directly through the details below.
          </p>
        </div>

        {/* Non-duplicated Contact Details Layout (No Form) */}
        <div className="grid gap-6 lg:gap-8 lg:grid-cols-12 items-stretch max-w-5xl mx-auto">
          {/* Left Saffron Card: Brand, Location & Support Hours */}
          <aside
            className="lg:col-span-5 min-w-0 relative overflow-hidden rounded-[24px] sm:rounded-[28px] p-6 sm:p-8 md:p-10 text-white flex flex-col justify-between"
            style={{
              background:
                "linear-gradient(155deg, rgb(var(--accent-dark)) 0%, rgb(var(--saffron-dark)) 100%)",
            }}
          >
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em]">
                Let&apos;s Talk
              </span>
              <h2 className="mt-6 font-serif text-2xl sm:text-3xl md:text-[36px] leading-[1.15] font-medium">
                Let&apos;s start a
                <br />
                conversation
              </h2>
              <p className="mt-4 text-sm md:text-[15px] leading-relaxed text-white/85">
                We usually reply within 24 hours. Connect with us directly for
                product details, dealership, or bulk supply enquiries.
              </p>
            </div>

            <div className="relative z-10 mt-8 space-y-4 border-t border-white/20 pt-6">
              <div className="flex items-start gap-3.5 min-w-0">
                <MapPin className="w-5 h-5 shrink-0 mt-0.5 text-white/90" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/70">
                    Origin &amp; Brand
                  </p>
                  <p className="text-sm font-semibold text-white break-words">
                    {SITE.manufacturerName}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-white/90 leading-relaxed break-words">
                    {SITE.address}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.14em] text-white/75 font-semibold">
                    Marketing Unit :
                  </p>
                  <p className="mt-0.5 text-xs sm:text-sm font-medium text-white/90 leading-relaxed break-words">
                    {SITE.marketingUnitAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 min-w-0">
                <Clock className="w-5 h-5 shrink-0 mt-0.5 text-white/90" />
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-white/70">
                    Support Hours
                  </p>
                  <p className="text-sm font-medium text-white break-words">
                    {SITE.hours}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Panel: Unique Direct Channels (Each displayed once) */}
          <div className="lg:col-span-7 min-w-0 flex flex-col justify-between gap-4">
            <a
              href={SITE.phoneHref}
              className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[22px] sm:rounded-[24px] border border-border/80 bg-surface-elevated p-5 sm:p-6 md:p-7 shadow-xs transition-all duration-300 hover:border-accent hover:shadow-md"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-secondary text-accent-dark transition-transform duration-300 group-hover:scale-105">
                  <Phone className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-content-tertiary">
                    Call Us
                  </p>
                  <p className="mt-0.5 text-base sm:text-lg font-bold text-content break-words">
                    {SITE.phoneDisplay}
                  </p>
                </div>
              </div>
              <span className="self-start sm:self-auto shrink-0 rounded-full border border-border-secondary px-4 py-2 text-xs font-semibold text-content group-hover:bg-surface-secondary">
                Call Now →
              </span>
            </a>

            <div className="rounded-[22px] sm:rounded-[24px] border border-border/80 bg-surface-elevated p-5 sm:p-6 md:p-7 shadow-xs transition-all duration-300 hover:border-accent hover:shadow-md">
              <div className="flex items-center gap-3.5 sm:gap-4 mb-4">
                <span className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-surface-secondary text-accent-dark">
                  <Mail className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-content-tertiary">
                    Email Us
                  </p>
                  <p className="text-xs text-content-secondary">
                    Reach our customer care or sales team directly
                  </p>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-border/50 pt-4">
                {SITE.emails.map((item) => (
                  <div key={item.address} className="space-y-1.5">
                    {item.address === "sales@devamrut.in" && (
                      <p className="pt-1 text-xs font-semibold text-accent-dark">
                        For White Labelling and Bulk order, Contact :
                      </p>
                    )}
                    <a
                      href={item.href}
                      className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl border border-border/60 bg-surface px-4 py-3 transition-all hover:border-accent hover:bg-surface-secondary/50"
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-content-tertiary">
                          {item.label}
                        </span>
                        <span className="block text-sm sm:text-base font-bold text-content break-all sm:break-normal group-hover:text-accent-dark transition-colors">
                          {item.address}
                        </span>
                      </div>
                      <span className="self-start sm:self-auto shrink-0 rounded-full border border-border-secondary bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-content group-hover:bg-surface-secondary">
                        Send Email →
                      </span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={getWhatsAppEnquiryUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[22px] sm:rounded-[24px] border-2 border-[#25D366]/35 bg-[#25D366]/5 p-5 sm:p-6 md:p-7 shadow-xs transition-all duration-300 hover:border-[#25D366] hover:shadow-md"
            >
              <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                <span
                  className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl text-white transition-transform duration-300 group-hover:scale-105"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-content-tertiary">
                    WhatsApp
                  </p>
                  <p className="mt-0.5 text-base sm:text-lg font-bold text-content break-words">
                    Chat directly with our team
                  </p>
                </div>
              </div>
              <span
                className="self-start sm:self-auto shrink-0 rounded-full px-4 py-2 text-xs font-semibold text-white"
                style={{ background: "#25D366" }}
              >
                Open Chat →
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Full-Width Map View Above Footer */}
      <section className="mt-16 md:mt-20 w-full border-t border-border/50 bg-surface-secondary/40">
        <iframe
          src={SITE.mapEmbedUrl}
          title="Devamrut Office Location — Hadapsar, Pune"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="w-full h-[360px] sm:h-[420px] md:h-[480px] block border-0"
        />
      </section>
    </div>
  );
}
