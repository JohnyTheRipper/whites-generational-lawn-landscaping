import type { Metadata } from "next";
import { CheckCircle2, Phone, Sprout } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";
import { assetPath } from "@/lib/paths";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "About",
  description:
    "About White's Generational Lawn & Landscaping, Inc., a local Jacksonville-area lawn care, landscaping, and outdoor property maintenance company.",
  alternates: {
    canonical: `${siteRoot}/about/`
  }
};

const values = [
  "Local service",
  "Hands-on communication",
  "Free on-site estimates",
  "Practical outdoor property care",
  "Pride in completed work",
  "Residential and small-property service"
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">About</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            A local Jacksonville-area company focused on dependable lawn care and outdoor property
            maintenance.
          </h1>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="The approach" title="Show Up, Understand the Property, Do Clean Work">
              <div className="space-y-5">
                <p>
                  White&apos;s Generational Lawn & Landscaping, Inc. is a local Jacksonville-area company
                  focused on dependable lawn care, landscaping, and outdoor property maintenance.
                  The goal is straightforward: show up, understand what the property needs, and
                  deliver clean, professional work.
                </p>
                <p>
                  Services include mowing, landscaping, planting, mulching, decorative rock, pine
                  straw, weed removal, pruning, trimming, debris removal, spring cleanup, and fall
                  cleanup.
                </p>
                <p>
                  The business currently relies heavily on Facebook, direct messages, phone calls,
                  referrals, and photos of completed work. This website organizes that information
                  so customers can understand the services and request a free on-site estimate.
                </p>
              </div>
            </SectionHeading>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${business.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-sm font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call or Text
              </a>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-forest px-5 py-3 text-sm font-black text-brand-forest transition hover:bg-brand-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <Sprout className="h-4 w-4" aria-hidden="true" />
                View Services
              </Link>
            </div>
          </div>
          <figure className="relative min-h-[420px] overflow-hidden rounded-lg bg-brand-forestDark shadow-rugged">
            <Image
              src={assetPath("/images/Bushes_1.jpg")}
              alt="Trimmed shrubs beside a maintained lawn and landscape bed edge"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
          </figure>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What matters" title="Established, Hardworking, and Straightforward" align="center">
            <p>
              Customers can expect practical communication, careful attention to the property, and
              work that is handled with pride from estimate through cleanup.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value) => (
              <div key={value} className="rounded-lg border border-brand-line bg-white p-5 shadow-sm">
                <CheckCircle2 className="h-6 w-6 text-brand-forest" aria-hidden="true" />
                <p className="mt-4 text-base font-black text-brand-forestDark">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
