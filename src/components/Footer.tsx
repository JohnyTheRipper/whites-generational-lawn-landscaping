import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { business } from "@/data/business";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Lawn Maintenance", href: "/lawn-maintenance" },
  { label: "Landscaping", href: "/landscaping" },
  { label: "Seasonal Cleanup", href: "/seasonal-cleanup" },
  { label: "Gallery", href: "/gallery" },
  { label: "Service Area", href: "/service-area" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy", href: "/privacy" },
  { label: "Accessibility", href: "/accessibility" }
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t-2 border-brand-red bg-brand-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr_0.8fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-5 max-w-xl text-sm leading-6 text-white/75">
            Lawn care, landscaping, planting, mulching, pine straw, trimming, weed removal, debris
            removal, and seasonal cleanup in Jacksonville, Piney Green, and nearby communities.
          </p>
          <p className="mt-4 text-sm font-semibold leading-6 text-brand-leaf">
            {business.estimateNote}
          </p>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Contact
          </h2>
          <div className="mt-4 grid gap-3 text-sm">
            <a
              href={`tel:${business.phoneE164}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <a
              href={`sms:${business.phoneE164}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Text {business.phoneDisplay}
            </a>
            <a
              href={`mailto:${business.emailAddress}`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {business.emailDisplay}
            </a>
            <span className="inline-flex items-start gap-2 text-white/70">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              Jacksonville, NC 28546, Piney Green, and nearby communities
            </span>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <h2 className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Quick Links
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3 text-sm lg:grid-cols-1">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/80 hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
        <p>
          (c) {year} {business.businessName}. Estimate and service availability depend on property
          location, scope, scheduling, materials, and conditions.
        </p>
      </div>
    </footer>
  );
}
