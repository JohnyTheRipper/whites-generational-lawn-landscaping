import type { Metadata } from "next";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceAreaGraphic } from "@/components/ServiceAreaGraphic";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Service Area",
  description:
    "White's Generational Lawn & Landscaping serves Jacksonville, NC, Piney Green, NC, and may be available in nearby communities depending on location, scheduling, and project size.",
  alternates: {
    canonical: `${siteRoot}/service-area/`
  }
};

export default function ServiceAreaPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Service Area
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Lawn care and landscaping in Jacksonville and Piney Green, NC.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            White&apos;s Generational Lawn & Landscaping serves customers in Jacksonville, Piney Green,
            and nearby areas. Call or text with your address to confirm service availability.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="Verified primary areas" title="Jacksonville and Piney Green">
              <p>
                Jacksonville, NC and Piney Green, NC are the only explicitly verified service areas.
                Service may be available in nearby communities depending on location, scheduling,
                and project size.
              </p>
            </SectionHeading>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {business.serviceAreas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}`}
                  className="flex items-center gap-3 rounded-md border border-brand-line bg-brand-mist px-4 py-3 text-sm font-black text-brand-forestDark transition hover:border-brand-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
                >
                  <MapPin className="h-4 w-4 text-brand-forest" aria-hidden="true" />
                  {area.name}, NC
                </Link>
              ))}
            </div>
          </div>
          <ServiceAreaGraphic />
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div className="overflow-hidden rounded-lg border border-brand-line bg-white shadow-sm">
            <iframe
              title="Jacksonville North Carolina general service area map"
              src="https://www.google.com/maps?q=Jacksonville%20NC%2028546&output=embed"
              className="h-[360px] w-full border-0 sm:h-[430px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div>
            <SectionHeading eyebrow="Availability" title="Call or Text With Your Address">
              <p>
                Free on-site estimates help confirm the location, access, materials, property size,
                labor, and scope of work before service is scheduled.
              </p>
              <p className="mt-3">{business.nearbyServiceCopy}</p>
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${business.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-sm font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Check Service Availability
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-forest px-5 py-3 text-sm font-black text-brand-forest transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                Request a Free Estimate
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
