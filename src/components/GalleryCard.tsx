import Image from "next/image";
import type { GalleryItem } from "@/data/business";
import { assetPath } from "@/lib/paths";

export function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <article className="overflow-hidden rounded-lg border border-brand-line bg-white shadow-soft">
      <div className="relative aspect-[4/3] bg-brand-mist">
        <Image
          src={assetPath(item.imageSrc)}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          <span className="rounded bg-brand-forestDark/90 px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-white">
            {item.label}
          </span>
          {item.placeholder ? (
            <span className="rounded bg-brand-cream px-3 py-1 text-xs font-black uppercase tracking-[0.12em] text-brand-soil">
              Replace photo
            </span>
          ) : null}
        </div>
      </div>
      <div className="px-4 py-4">
        <p className="text-xs font-black uppercase tracking-[0.12em] text-brand-forest">
          {item.category}
        </p>
        <h3 className="mt-2 text-lg font-black text-brand-forestDark">{item.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{item.caption}</p>
        {item.area ? (
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
            Area: {item.area}
          </p>
        ) : null}
      </div>
    </article>
  );
}
