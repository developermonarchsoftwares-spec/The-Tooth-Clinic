import { Link } from "@tanstack/react-router";
import { TREATMENT_PAGES } from "@/lib/clinic";

export function TreatmentGrid({ page = false }: { page?: boolean }) {
  const Heading = page ? "h1" : "h2";
  return (
    <section className="bg-treatment-bg px-4 py-16 text-center text-treatment-ink md:px-8 md:py-20">
      <span className="inline-block rounded-full bg-sky-100 px-5 py-2 font-treatment text-sm font-semibold uppercase tracking-[.12em] text-sky-800">
        Treatments
      </span>
      <Heading className="mx-auto mt-5 font-treatment text-[clamp(30px,4vw,50px)] font-semibold leading-[1.14] tracking-[-.035em]">
        Dental treatments we
        <br /> offer in Coimbatore
      </Heading>
      <p className="mx-auto mt-6 max-w-[850px] text-base leading-[1.65] text-slate-600 md:text-xl">
        Explore braces, Invisalign, dental implants and root canal treatment. For other services,
        select a treatment below and call to check availability.
      </p>
      <div className="mx-auto mt-10 grid max-w-[1400px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 md:mt-14 lg:grid-cols-4 xl:grid-cols-6 xl:gap-[25px]">
        {TREATMENT_PAGES.map((t, i) => (
          <Link
            key={t.slug}
            to="/treatments/$slug"
            params={{ slug: t.slug }}
            className="flex min-h-[195px] flex-col items-center rounded-[22px] border border-gray-200 bg-white px-2 py-5 transition hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus-visible:ring-2 md:min-h-[220px] md:px-4 md:pt-7"
          >
            <span aria-hidden="true" className={`treatment-art art-${i}`} />
            <span className="mt-4 font-treatment text-[14px] font-semibold leading-[1.28] tracking-[-.015em] text-black md:mt-[18px] md:text-[17px]">
              {t.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
