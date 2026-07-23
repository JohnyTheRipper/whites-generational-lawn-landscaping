import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy information for White's Generational Lawn & Landscaping website visitors.",
  alternates: {
    canonical: `${business.seo.siteUrl.replace(/\/$/, "")}/privacy/`
  }
};

export default function PrivacyPage() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-forest">
          Privacy
        </p>
        <h1 className="mt-3 text-4xl font-black tracking-normal text-brand-forestDark">
          Privacy Information
        </h1>
        <div className="mt-8 space-y-6 text-base leading-7 text-slate-700">
          <p>
            This website is a static site. When form delivery is configured, the contact form sends
            the information you enter to a third-party form provider so the business can receive an
            email notification. When form delivery is not configured, it validates the fields in
            your browser but cannot send the request.
          </p>
          <p>
            Calls, texts, quote requests, and Facebook messages are handled by the visitor, the
            business, and the relevant phone, email, form, or social platform provider.
          </p>
          <p>
            Visitors should include only the details needed for the business to respond to a quote
            request, such as contact information, property location, requested service, preferred
            estimate date, and notes about the work needed.
          </p>
        </div>
        <Link
          href="/"
          className="mt-10 inline-flex rounded-md bg-brand-forest px-5 py-3 text-sm font-black text-white transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}
