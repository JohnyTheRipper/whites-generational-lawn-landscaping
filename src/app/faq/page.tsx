import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions for White's Generational Lawn & Landscaping, including free estimates, service areas, recurring mowing, cleanups, mulch, weeds, trimming, debris, pricing, and scheduling.",
  alternates: {
    canonical: `${siteRoot}/faq/`
  }
};

export default function FaqPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">FAQ</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Practical answers before you call, text, or request an estimate.
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Answers" title="Lawn Care and Landscaping FAQ" align="center" />
          <div className="mt-10 grid gap-4">
            {business.faqs.map((item) => (
              <details
                key={item.question}
                className="group rounded-lg border border-brand-line bg-brand-mist p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none text-lg font-black text-brand-forestDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf">
                  <span className="flex items-center justify-between gap-5">
                    {item.question}
                    <span className="text-brand-forest transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-4 text-sm leading-6 text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
