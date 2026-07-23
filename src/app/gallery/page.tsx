import type { Metadata } from "next";
import { Image as ImageIcon, Phone } from "lucide-react";
import Link from "next/link";
import { GalleryCard } from "@/components/GalleryCard";
import { SectionHeading } from "@/components/SectionHeading";
import { business } from "@/data/business";

const siteRoot = business.seo.siteUrl.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Project gallery placeholders for lawn mowing, mulching, pine straw, decorative rock, planting, shrub trimming, weed removal, and seasonal cleanup work.",
  alternates: {
    canonical: `${siteRoot}/gallery/`
  }
};

export default function GalleryPage() {
  return (
    <>
      <section className="bg-brand-forestDark py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">Gallery</p>
          <h1 className="mt-3 max-w-4xl text-4xl font-black tracking-normal sm:text-5xl">
            A project gallery ready for real completed-work photos.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/75">
            Current images are replaceable placeholders. Do not treat them as actual White&apos;s
            Generational project photos.
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Categories" title="Work to Feature">
            <p>
              The gallery supports project images, short captions, service categories, general area
              labels, and before/after labels where real photos are available.
            </p>
          </SectionHeading>
          <div className="mt-8 flex flex-wrap gap-3">
            {business.galleryCategories.map((category) => (
              <span
                key={category}
                className="inline-flex items-center gap-2 rounded-md border border-brand-line bg-brand-mist px-4 py-2 text-sm font-black text-brand-forestDark"
              >
                <ImageIcon className="h-4 w-4 text-brand-forest" aria-hidden="true" />
                {category}
              </span>
            ))}
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {business.gallery.map((item) => (
              <GalleryCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-mist py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-black tracking-normal text-brand-forestDark sm:text-4xl">
              Want an estimate for your property?
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
              Call, text, or send a message with photos if available, the property location, and a
              description of the work needed.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${business.phoneE164}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-forest px-5 py-3 text-sm font-black text-white transition hover:bg-brand-moss focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call or Text
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-brand-forest px-5 py-3 text-sm font-black text-brand-forest transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
            >
              Request a Free Estimate
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
