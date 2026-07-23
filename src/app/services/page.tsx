import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Lawn and Landscaping Services | Jacksonville, NC",
  description:
    "Lawn care and landscaping services in Jacksonville, NC and Piney Green, NC, including mowing, planting, mulch, pine straw, decorative rock, trimming, weed removal, debris removal, and seasonal cleanup.",
  alternates: {
    canonical: `${siteRoot}/services/`
  }
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">Services</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Lawn care, landscaping, cleanup, and property maintenance services.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Services include, but are not limited to, lawn care, landscaping, planting, mulching,
            trimming, cleanup, and property maintenance. For anything outside the list, call or text
            and ask.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Service categories" title="What We Can Help With">
            <p>
              Every property is different, so pricing is handled through free on-site estimates
              instead of generic packages.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {business.serviceCategories.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group rounded-lg border border-brand-line bg-brand-mist p-5 transition hover:-translate-y-1 hover:shadow-rugged focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-forestDark text-brand-leaf">
                  <ServiceIcon icon={category.icon} className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-black text-brand-forestDark">{category.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{category.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-brand-forest">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Verified services" title="Detailed Service List">
            <p>
              Each service below includes a practical description, what may be discussed during the
              estimate, and whether it is generally suited for one-time or recurring work.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {business.services.map((service) => (
              <article key={service.slug} className="rounded-lg border border-brand-line bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-forestDark text-brand-leaf">
                    <ServiceIcon icon={service.icon} className="h-7 w-7" />
                  </div>
                  <span className="rounded bg-brand-cream px-3 py-1 text-sm font-black text-brand-soil">
                    Request an estimate
                  </span>
                </div>
                <h2 className="mt-5 text-2xl font-black text-brand-forestDark">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.description}</p>
                <h3 className="mt-5 text-sm font-black uppercase tracking-[0.14em] text-brand-forest">
                  Typically discussed
                </h3>
                <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                  {service.typicallyIncluded.slice(0, 4).map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-forest" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 rounded-md bg-brand-mist px-4 py-3 text-sm leading-6 text-slate-700">
                  {service.suitability}
                </p>
                <Link
                  href={service.pageHref}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-black text-brand-forest hover:text-brand-moss focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
                >
                  View related page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
