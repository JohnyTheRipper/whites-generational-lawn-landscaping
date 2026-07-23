import Link from "next/link";
import { business } from "@/data/business";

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
      <svg
        aria-hidden="true"
        className={compact ? "h-10 w-10 shrink-0" : "h-12 w-12 shrink-0"}
        viewBox="0 0 64 64"
        role="img"
      >
        <rect width="64" height="64" rx="8" fill="#14532d" />
        <path d="M14 42c8-13 23-23 40-24-5 16-18 27-34 28l-6-4Z" fill="#84cc16" />
        <path
          d="M18 44c12-9 22-14 34-22"
          stroke="#fefce8"
          strokeLinecap="round"
          strokeWidth="4"
        />
        <path d="M12 49h40" stroke="#a16207" strokeLinecap="round" strokeWidth="5" />
      </svg>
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
