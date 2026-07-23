import { MapPin } from "lucide-react";
import { business } from "@/data/business";

export function ServiceAreaGraphic() {
  return (
    <div className="relative overflow-hidden rounded-lg bg-brand-forestDark p-6 text-white shadow-rugged">
      <div className="absolute inset-0 opacity-22" aria-hidden="true">
        <svg viewBox="0 0 700 420" className="h-full w-full">
          <path
            d="M44 310c110-72 206-70 318 2 92 58 202 48 292-36"
            fill="none"
            stroke="#84cc16"
            strokeLinecap="round"
            strokeWidth="12"
          />
          <path
            d="M70 120c86-38 178-34 274 12 104 50 208 38 312-36"
            fill="none"
            stroke="#fefce8"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <path
            d="M120 235h98l50-64 74 96 76-76 158 22"
            fill="none"
            stroke="#d6c2a1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="5"
          />
        </svg>
      </div>
      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-md bg-brand-forest text-white">
            <MapPin className="h-6 w-6" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-leaf">
              Service Area
            </p>
            <h3 className="mt-1 text-2xl font-black">
              Jacksonville and Piney Green, {business.stateAbbreviation}
            </h3>
          </div>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {business.serviceAreas.map((area) => (
            <div
              key={area.name}
              className="rounded-md border border-white/20 bg-white/10 px-4 py-3 text-sm font-semibold"
            >
              {area.name}, NC
              <span className="mt-1 block text-xs font-medium text-white/60">
                Verified primary area
              </span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm leading-6 text-white/70">{business.nearbyServiceCopy}</p>
      </div>
    </div>
  );
}
