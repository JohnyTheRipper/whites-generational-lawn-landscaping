import Image from "next/image";
import Link from "next/link";
import { business } from "@/data/business";
import { assetPath } from "@/lib/paths";

type LogoProps = {
  compact?: boolean;
};

export function Logo({ compact = false }: LogoProps) {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
      aria-label={`${business.businessName} home`}
    >
      <span
        className={
          compact
            ? "relative h-11 w-11 shrink-0 overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-white/20"
            : "relative h-14 w-14 shrink-0 overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-white/20"
        }
      >
        <Image
          src={assetPath("/images/Icon+Logo.jpg")}
          alt=""
          fill
          sizes={compact ? "44px" : "56px"}
          className="object-cover"
        />
      </span>
      <span className={compact ? "hidden min-[420px]:block" : "block"}>
        <span className="block text-sm font-semibold uppercase tracking-[0.16em] text-brand-leaf">
          White&apos;s Generational
        </span>
        <span className="block text-base font-black leading-tight text-white group-hover:text-brand-cream">
          Lawn & Landscaping
        </span>
      </span>
    </Link>
  );
}
