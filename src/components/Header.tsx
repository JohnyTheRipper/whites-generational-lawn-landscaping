"use client";

import { Menu, MessageSquare, Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { business } from "@/data/business";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Service Area", href: "/service-area" },
  { label: "Contact", href: "/contact" }
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const smsHref = `sms:${business.phoneE164}`;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-brand-forestDark text-white shadow-lg shadow-black/20 backdrop-blur">
        <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo compact />
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-white/80 transition hover:text-white focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={`tel:${business.phoneE164}`}
              className="hidden items-center gap-2 rounded-md border border-white/20 px-4 py-3 text-sm font-black text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf sm:inline-flex"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-md bg-brand-forest px-4 py-3 text-sm font-black text-white shadow-sm transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf md:inline-flex"
            >
              {business.primaryCta}
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/20 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf lg:hidden"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsOpen((current) => !current)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isOpen ? (
          <div
            id="mobile-navigation"
            className="border-t border-white/10 bg-brand-forestDark px-4 pb-5 pt-2 lg:hidden"
          >
            <nav className="mx-auto grid max-w-7xl gap-1" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-md px-3 py-3 text-base font-semibold text-white/90 transition hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${business.phoneE164}`}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-forest px-4 py-3 text-sm font-black text-white transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf"
                  onClick={() => setIsOpen(false)}
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
                <a
                  href={smsHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-4 py-3 text-sm font-black text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf"
                  onClick={() => setIsOpen(false)}
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  Text
                </a>
              </div>
            </nav>
          </div>
        ) : null}
      </header>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-brand-forestDark px-3 py-3 shadow-[0_-10px_30px_rgba(5,46,22,0.24)] sm:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a
            href={`tel:${business.phoneE164}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-brand-forest px-4 py-3 text-sm font-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call
          </a>
          <a
            href={smsHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/20 px-4 py-3 text-sm font-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf"
          >
            <MessageSquare className="h-4 w-4" aria-hidden="true" />
            Text
          </a>
        </div>
      </div>
    </>
  );
}
