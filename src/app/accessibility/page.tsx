import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Accessibility information for the White's Generational Lawn & Landscaping website.",
  alternates: {
    canonical: `${business.seo.siteUrl.replace(/\/$/, "")}/accessibility/`
  }
};

export default function AccessibilityPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-forest">
          Accessibility
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-normal text-brand-forestDark">
          Accessibility Information
        </h1>
        <div className="mt-8 space-y-6 text-base leading-7 text-slate-700">
          <p>
            This site was built with practical accessibility in mind, including semantic headings,
            visible focus styles, labeled form fields, keyboard-friendly navigation, and
            high-contrast text.
          </p>
          <p>
            The estimate form uses labeled fields and visible validation messages. Motion is
            limited and respects reduced-motion preferences where supported.
          </p>
          <p>
            Visitors can contact {business.businessName} by phone at {business.phoneDisplay} or by
            email at {business.emailDisplay}.
          </p>
        </div>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-md bg-brand-red px-5 py-3 text-sm font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
