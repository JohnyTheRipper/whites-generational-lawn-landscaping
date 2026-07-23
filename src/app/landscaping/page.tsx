import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Landscaping",
  description:
    "Landscaping in Jacksonville, NC and Piney Green, NC, including planting, bed cleanup, mulching, decorative rock, pine straw, weed removal, pruning, and trimming.",
  alternates: {
    canonical: `${siteRoot}/landscaping/`
  }
};

export default function LandscapingPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Landscaping
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Planting, beds, mulch, rock, pine straw, pruning, trimming, and weed cleanup.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Refresh existing beds, improve curb appeal, and keep landscaped areas looking organized
            with verified outdoor property services.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeading eyebrow="Landscape refresh" title="Practical Outdoor Improvements">
            <p>
              Landscaping work can include planting, bed cleanup, mulching, decorative rock, pine
              straw, weed removal, weed prevention, pruning, and trimming. The right scope is
              reviewed during the free on-site estimate.
            </p>
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Planting",
              "Bed cleanup",
              "Mulching",
              "Decorative rock",
              "Pine straw",
              "Weed removal",
              "Weed prevention",
              "Pruning and trimming"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-md border border-brand-line bg-brand-mist px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" aria-hidden="true" />
                <p className="text-sm font-semibold leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="planting" className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Planting" title="Add New Plants or Refresh Existing Beds">
            <p>
              Add new plants or refresh existing beds with planting services based on the property,
              season, available space, and customer goals. Plant selection and material costs can
              be discussed during the estimate.
            </p>
          </SectionHeading>
          <p className="mt-8 max-w-3xl rounded-lg border border-brand-line bg-white p-5 text-sm leading-6 text-slate-700">
            Plant performance depends on property conditions, season, care, and selected materials.
          </p>
        </div>
      </section>

      <section id="materials" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Materials" title="Mulch, Decorative Rock, and Pine Straw">
            <p>
              Material quantity, bed preparation, and installation cost depend on the property and
              are confirmed during the estimate.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Mulching",
                copy:
                  "Fresh mulch can improve the appearance of landscape beds, help retain moisture, and reduce visible weed growth when properly installed. Mulch does not completely prevent weeds."
              },
              {
                title: "Decorative Rock",
                copy:
                  "Decorative rock can provide a clean, low-maintenance appearance for selected landscape areas. It is not maintenance-free."
              },
              {
                title: "Pine Straw",
                copy:
                  "Pine straw provides a natural finished appearance commonly used in landscape beds throughout Eastern North Carolina."
              }
            ].map((item) => (
              <article key={item.title} className="rounded-lg border border-brand-line bg-brand-mist p-5">
                <h2 className="text-xl font-black text-brand-forestDark">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="weed-control" className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeading eyebrow="Weed removal and prevention" title="Clean Up Landscape Beds">
            <p>
              Weed removal and prevention services help clean up landscape beds and reduce unwanted
              growth. Weed-prevention results depend on the property, weather, season, existing
              growth, and treatment method.
            </p>
          </SectionHeading>
          <div className="rounded-lg border border-brand-line bg-white p-5 text-sm leading-6 text-slate-700">
            The exact weed-prevention method should be confirmed during the estimate. Permanent
            weed elimination is not promised.
          </div>
        </div>
      </section>

      <section id="pruning" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeading eyebrow="Pruning and trimming" title="Shrubs, Bushes, and Manageable Landscape Plants">
            <p>
              Pruning and trimming can improve the shape and appearance of shrubs, bushes, and
              other accessible landscape plants.
            </p>
          </SectionHeading>
          <div className="rounded-lg border border-brand-line bg-brand-mist p-5 text-sm leading-6 text-slate-700">
            Large trees, hazardous limbs, and specialty tree work may require a separate qualified
            provider.
          </div>
        </div>
      </section>

      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-normal sm:text-4xl">
              Ready to review your landscaping project?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">
              Call, text, or send a message to schedule a free on-site estimate.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-forest px-5 py-3 text-sm font-black text-white transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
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
