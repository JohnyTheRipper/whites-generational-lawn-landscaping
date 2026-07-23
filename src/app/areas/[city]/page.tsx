import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceIcon } from "@/components/ServiceIcon";
import { business, getAreaBySlug } from "@/data/business";

type Params = Promise<{ city: string }>;

export function generateStaticParams() {
  return business.serviceAreas.map((area) => ({ city: area.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { city } = await params;
  const area = getAreaBySlug(city);

  if (!area) {
    return {};
  }

  const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

  return {
    title: `Lawn Care and Landscaping ${area.name}, NC`,
    description: `Lawn care, landscaping, mowing, mulch, pine straw, trimming, weed removal, debris removal, and cleanup services in ${area.name}, NC from White's Generational Lawn & Landscaping.`,
    alternates: {
      canonical: `${siteRoot}/areas/${area.slug}/`
    }
  };
}

export default async function AreaLandingPage({ params }: { params: Params }) {
  const { city } = await params;
  const area = getAreaBySlug(city);

  if (!area) {
    notFound();
  }

  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Service Area
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Lawn Care and Landscaping in {area.name}, NC
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            White&apos;s Generational Lawn & Landscaping provides lawn care, landscaping, planting,
            mulching, trimming, weed removal, debris removal, and seasonal cleanup services in{" "}
            {area.name}. Call or text to schedule a free on-site estimate.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={area.name} title="Services Available by Estimate">
            <p>
              Pricing depends on property size, condition, materials, labor, service frequency, and
              scope of work. Free on-site estimates are available.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {business.serviceCategories.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-lg border border-brand-line bg-brand-mist p-5 transition hover:-translate-y-1 hover:shadow-rugged focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-forestDark text-brand-leaf">
                  <ServiceIcon icon={service.icon} className="h-6 w-6" />
                </div>
                <h2 className="mt-5 text-xl font-black text-brand-forestDark">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{service.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-brand-forest">
                  View service
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          {[
            "Call, text, or send a message to schedule a free on-site estimate.",
            "Recurring availability depends on location, property needs, and scheduling.",
            business.nearbyServiceCopy
          ].map((item) => (
            <div key={item} className="rounded-lg border border-brand-line bg-white p-5 shadow-sm">
              <CheckCircle2 className="h-6 w-6 text-brand-forest" aria-hidden="true" />
              <p className="mt-4 text-lg font-black leading-7 text-brand-forestDark">{item}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
