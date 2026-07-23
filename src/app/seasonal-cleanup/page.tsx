import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Seasonal Cleanup",
  description:
    "Spring cleanup, fall cleanup, debris removal, weed removal, and general property cleanup in Jacksonville, NC and Piney Green, NC.",
  alternates: {
    canonical: `${siteRoot}/seasonal-cleanup/`
  }
};

export default function SeasonalCleanupPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Seasonal Cleanup
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Spring cleanup, fall cleanup, debris removal, and one-time property cleanup.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Clear away approved yard debris, clean up beds, and get the property looking more
            maintained heading into the next season.
          </p>
        </div>
      </section>

      <section id="debris-removal" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <SectionHeading eyebrow="Debris removal" title="Approved Outdoor Materials">
            <p>
              Clear away leaves, branches, yard debris, and other approved outdoor material to
              leave the property cleaner and easier to maintain.
            </p>
          </SectionHeading>
          <div className="rounded-lg border border-brand-line bg-brand-mist p-5 text-sm leading-6 text-slate-700">
            Accepted materials and hauling requirements will be confirmed during the estimate.
            Hazardous waste, construction debris, chemicals, large appliances, vehicles, medical
            waste, and unknown contaminated material are not implied.
          </div>
        </div>
      </section>

      <section id="spring-cleanup" className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeading eyebrow="Spring cleanup" title="Prepare for the Growing Season">
            <p>
              Spring cleanup helps remove accumulated debris, refresh landscape beds, and prepare
              the property for the growing season.
            </p>
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Leaf and debris removal may be discussed",
              "Bed cleanup may be discussed",
              "Weed removal may be discussed",
              "Pruning, trimming, fresh mulch, or pine straw may be discussed"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-md border border-brand-line bg-white px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" aria-hidden="true" />
                <p className="text-sm font-semibold leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="fall-cleanup" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <SectionHeading eyebrow="Fall cleanup" title="Clean Up Seasonal Leaves and Debris">
            <p>
              Fall cleanup helps clear seasonal debris and leaves the property looking cleaner
              heading into the colder months.
            </p>
          </SectionHeading>
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              "Leaf cleanup may be discussed",
              "Fallen branch and debris removal may be discussed",
              "Bed cleanup may be discussed",
              "Seasonal pruning and general property cleanup may be discussed"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 rounded-md border border-brand-line bg-brand-mist px-4 py-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" aria-hidden="true" />
                <p className="text-sm font-semibold leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="max-w-3xl rounded-lg border border-brand-line bg-brand-mist p-5 text-sm leading-6 text-slate-700">
            Leaf collection, bagging, hauling, or disposal is confirmed during the estimate and is
            not automatically included by this website copy.
          </p>
        </div>
      </section>

      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-normal sm:text-4xl">
              Need one-time cleanup around your property?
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
