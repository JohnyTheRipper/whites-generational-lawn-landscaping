import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Lawn Maintenance",
  description:
    "Lawn mowing and lawn maintenance in Jacksonville, NC and Piney Green, NC. Ask about recurring availability and free on-site estimates.",
  alternates: {
    canonical: `${siteRoot}/lawn-maintenance/`
  }
};

export default function LawnMaintenancePage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Lawn Maintenance
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Lawn mowing and practical property upkeep.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Routine mowing helps keep your property looking maintained, prevents overgrowth, and
            gives the lawn a cleaner appearance.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeading eyebrow="Lawn mowing" title="Keep the Lawn Under Control">
            <p>
              Mowing needs vary by property, season, access, and schedule. Specific mowing
              inclusions can be confirmed during the estimate.
            </p>
          </SectionHeading>
          <div className="rounded-lg border border-brand-line bg-brand-mist p-5">
            <h2 className="text-xl font-black text-brand-forestDark">Possible mowing discussion</h2>
            <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700">
              {[
                "Lawn mowing",
                "Basic edging, if confirmed during the estimate",
                "Trimming around accessible obstacles, if confirmed during the estimate",
                "Cleanup of loose grass clippings from hard surfaces, if confirmed during the estimate"
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-forest" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 rounded-md bg-white px-4 py-3 text-sm leading-6 text-slate-700">
              Ask about recurring lawn-maintenance availability for your property.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {business.recurringMaintenance.inquiryLabels.map((label) => (
            <article key={label} className="rounded-lg border border-brand-line bg-white p-5 shadow-sm">
              <h2 className="text-xl font-black text-brand-forestDark">{label}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Custom estimate. Availability depends on location, property needs, and scheduling.
              </p>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl text-base leading-7 text-slate-700">
            {business.recurringMaintenance.description}
          </p>
        </div>
      </section>

      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-normal sm:text-4xl">
              Need a mowing estimate?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">
              Call, text, or send a message to schedule a free on-site estimate.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-sm font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              Request a Free Estimate
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${business.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-sm font-black text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
