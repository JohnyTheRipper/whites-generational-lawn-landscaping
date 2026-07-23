import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { QuoteForm } from "@/components/QuoteForm";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceAreaGraphic } from "@/components/ServiceAreaGraphic";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Request a Free Lawn Care Estimate | White's Generational",
  description:
    "Request a free on-site estimate from White's Generational Lawn & Landscaping for lawn care, landscaping, cleanup, mulching, pine straw, trimming, and property maintenance in Jacksonville and Piney Green, NC.",
  alternates: {
    canonical: `${siteRoot}/contact/`
  }
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
            Contact
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            Request a free on-site estimate.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Call, text, email, or send the form with your property location, service needed, and a
            short description of the work. Service and estimate times are not confirmed until you
            receive a response.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <SectionHeading eyebrow={business.businessName} title="Estimate Request" />
            <div className="mt-8">
              <QuoteForm />
            </div>
          </div>
          <div className="grid content-start gap-4">
            <ContactCard
              icon={<Phone className="h-5 w-5" aria-hidden="true" />}
              label="Call"
              value={business.phoneDisplay}
              href={`tel:${business.phoneE164}`}
            />
            <ContactCard
              icon={<MessageSquare className="h-5 w-5" aria-hidden="true" />}
              label="Text"
              value={business.phoneDisplay}
              href={`sms:${business.phoneE164}`}
            />
            <ContactCard
              icon={<Mail className="h-5 w-5" aria-hidden="true" />}
              label="Email"
              value={business.emailDisplay}
              href={`mailto:${business.emailAddress}`}
            />
            <ContactCard
              icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
              label="Primary Service Area"
              value="Jacksonville, NC, Piney Green, NC, and nearby communities by availability"
            />
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <SectionHeading eyebrow="Before the estimate" title="Helpful Details to Send">
              <p>
                Share the property address or general location, service requested, whether the work
                is one-time or recurring, approximate property size, and a short description of what
                needs to be done. Photos can be sent by text or email if available.
              </p>
            </SectionHeading>
            <div className="mt-8 overflow-hidden rounded-lg border border-brand-line bg-white shadow-sm">
              <iframe
                title="Jacksonville North Carolina general service area map"
                src="https://www.google.com/maps?q=Jacksonville%20NC%2028546&output=embed"
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
          <ServiceAreaGraphic />
        </div>
      </section>
    </>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-forestDark text-brand-leaf">
        {icon}
      </div>
      <div>
        <p className="text-xs font-black uppercase tracking-[0.14em] text-brand-forest">{label}</p>
        <p className="mt-1 text-base font-black text-brand-forestDark">{value}</p>
      </div>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className="flex items-center gap-4 rounded-lg border border-brand-line bg-brand-mist p-5 transition hover:border-brand-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
      >
        {content}
      </a>
    );
  }

  return <div className="flex items-center gap-4 rounded-lg border border-brand-line bg-brand-mist p-5">{content}</div>;
}
