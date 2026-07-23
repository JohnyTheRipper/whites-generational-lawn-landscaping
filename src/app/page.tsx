import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageSquare,
  Phone,
  Sprout,
  Users
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BusinessSchema } from "@/components/BusinessSchema";
import { GalleryCard } from "@/components/GalleryCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceAreaGraphic } from "@/components/ServiceAreaGraphic";
import { ServiceIcon } from "@/components/ServiceIcon";
import { business } from "@/data/business";
import { assetPath } from "@/lib/paths";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Lawn Care & Landscaping in Jacksonville, NC | White's Generational",
  description: business.seo.description,
  alternates: {
    canonical: `${siteRoot}/`
  }
};

const trustItems = [
  {
    title: "Local Jacksonville-area service",
    description: "Serving Jacksonville, Piney Green, and nearby communities by request.",
    icon: MapPin
  },
  {
    title: "Free on-site estimates",
    description: "Call, text, or send a message to schedule a property review.",
    icon: BadgeCheck
  },
  {
    title: "Residential property care",
    description: "Practical lawn, bed, cleanup, and landscaping help for local properties.",
    icon: Home
  },
  {
    title: "Routine and one-time services",
    description: "Ask about recurring availability or one-time cleanup and refresh work.",
    icon: Sprout
  },
  {
    title: "Call or text communication",
    description: "Simple scheduling conversations by phone, text, email, or message.",
    icon: MessageSquare
  },
  {
    title: "Work shown through photos",
    description: "Supplied site photos are used now, with room to add more completed-work photos later.",
    icon: ImageIcon
  }
];

export default function HomePage() {
  const galleryPreview = business.gallery.slice(0, 3);

  return (
    <>
      <BusinessSchema />
      <section className="relative min-h-[660px] overflow-hidden bg-brand-forestDark text-white">
        <Image
          src={assetPath("/images/flat_lawn_1.jpg")}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-center opacity-[0.9]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.92)_0%,rgba(6,20,10,0.86)_48%,rgba(6,20,10,0.36)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-2 bg-brand-red" />
        <div className="relative mx-auto flex min-h-[660px] max-w-7xl items-center px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
              Jacksonville and Piney Green, NC
            </p>
            <h1 className="mt-5 max-w-4xl text-4xl font-black tracking-normal text-white sm:text-5xl lg:text-6xl">
              {business.heroHeadline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/90">
              {business.heroSubheadline}
            </p>
            <p className="mt-4 text-base font-black text-brand-leaf">{business.estimateNote}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-base font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                {business.primaryCta}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a
                href={`tel:${business.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-base font-black text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {business.secondaryCta}
              </a>
            </div>
            <div className="mt-8 flex flex-col gap-3 text-base font-black text-white sm:flex-row sm:items-center">
              <a
                href={`tel:${business.phoneE164}`}
                className="inline-flex items-center gap-2 hover:text-brand-leaf focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                {business.phoneDisplay}
              </a>
              <a
                href={`sms:${business.phoneE164}`}
                className="inline-flex items-center gap-2 hover:text-brand-leaf focus-visible:rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Text
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Services" title="Outdoor Property Care Made Straightforward" align="center">
            <p>
              From routine mowing to full seasonal cleanups, we help keep your property looking
              clean, maintained, and ready to enjoy.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {business.serviceCategories.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group rounded-lg border border-brand-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-rugged focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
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
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Why customers reach out" title="Local, Practical, and Easy to Contact" align="center">
            <p>
              The company currently relies on photos, referrals, phone calls, direct messages, and
              straightforward conversations about the work needed.
            </p>
          </SectionHeading>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {trustItems.map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.title} className="rounded-lg border border-brand-line bg-white p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-brand-forestDark text-brand-leaf">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-5 text-lg font-black text-brand-forestDark">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                </article>
              );
            })}
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-600">
            White&apos;s Generational has {business.facebookFollowersApprox} Facebook followers.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <figure className="relative min-h-[360px] overflow-hidden rounded-lg bg-brand-forestDark shadow-rugged sm:min-h-[460px]">
            <Image
              src={assetPath("/images/Bushes_1.jpg")}
              alt="Trimmed shrubs beside a clean lawn and landscape bed edge"
              fill
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="object-cover object-center"
            />
          </figure>
          <div>
            <SectionHeading eyebrow="Property care" title="Keep Your Property Looking Its Best">
              <p>
                Whether you need routine mowing, fresh mulch, trimmed shrubs, weed control,
                planting, or a full seasonal cleanup, White&apos;s Generational Lawn & Landscaping can
                help maintain and improve your outdoor space.
              </p>
            </SectionHeading>
            <div className="mt-8 grid gap-3">
              {[
                "Services include, but are not limited to, lawn care, landscaping, planting, mulching, trimming, cleanup, and property maintenance.",
                "Free on-site estimates help confirm scope, materials, access, and scheduling.",
                "Ask about recurring service availability for mowing, trimming, weed management, bed maintenance, and seasonal property care.",
                "For anything outside the verified service list, call or text and ask."
              ].map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-md border border-brand-line bg-brand-mist px-4 py-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-forest" aria-hidden="true" />
                  <p className="text-sm font-semibold leading-6 text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
              Service area
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-normal sm:text-4xl">
              Jacksonville and Piney Green
            </h2>
            <p className="mt-4 text-base leading-7 text-white/75">
              White&apos;s Generational Lawn & Landscaping serves customers in Jacksonville, Piney
              Green, and nearby areas. Call or text with your address to confirm service
              availability.
            </p>
            <Link
              href="/service-area"
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-black text-brand-forestDark transition hover:bg-brand-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              Check Service Availability
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ServiceAreaGraphic />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading eyebrow="Gallery" title="Supplied Lawn and Landscaping Photos">
              <p>
                The gallery now uses the supplied site images. More completed-work photos can be
                added as they are approved.
              </p>
            </SectionHeading>
            <Link
              href="/gallery"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-brand-forest px-5 py-3 text-sm font-black text-brand-forest transition hover:bg-brand-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              See Recent Work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {galleryPreview.map((item) => (
              <GalleryCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <Users className="h-7 w-7 text-brand-leaf" aria-hidden="true" />
              <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
                Need Work Done Around Your Property?
              </p>
            </div>
            <h2 className="mt-4 max-w-3xl text-3xl font-black tracking-normal sm:text-4xl">
              Call, text, or send a message to discuss the work you need and schedule a free
              on-site estimate.
            </h2>
            <p className="mt-4 flex items-center gap-2 text-2xl font-black">
              <Phone className="h-6 w-6 text-brand-leaf" aria-hidden="true" />
              {business.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-red px-5 py-3 text-base font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              Request a Free Estimate
            </Link>
            <a
              href={`tel:${business.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-base font-black text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call or Text
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
