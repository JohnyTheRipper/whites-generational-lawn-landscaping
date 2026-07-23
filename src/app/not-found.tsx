import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-brand-forest">404</p>
        <h1 className="mt-3 text-4xl font-black tracking-normal text-brand-forestDark">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-7 text-slate-600">
          The page you requested is not available. Use the links below to get back to services,
          service area information, or the estimate request page.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex justify-center rounded-md bg-brand-red px-5 py-3 text-sm font-black text-white transition hover:bg-brand-redDark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex justify-center rounded-md border border-brand-forest px-5 py-3 text-sm font-black text-brand-forest transition hover:bg-brand-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf"
          >
            Request Estimate
          </Link>
        </div>
      </div>
    </section>
  );
}
