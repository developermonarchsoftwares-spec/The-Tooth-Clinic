import { createFileRoute, Link } from "@tanstack/react-router";
import { CLINIC, TREATMENTS } from "@/lib/clinic";
import { TreatmentGrid } from "@/components/site/TreatmentGrid";
import { SectionTitle } from "@/components/site/Layout";
export const Route = createFileRoute("/treatments/")({
  head: () => ({
    meta: [
      { title: "Dental treatments in " + CLINIC.location + " | " + CLINIC.name },
      {
        name: "description",
        content:
          "Compare braces and Invisalign, explore dental implants and learn what happens during root canal treatment at " +
          CLINIC.name +
          " in " +
          CLINIC.location +
          ".",
      },
    ],
  }),
  component: () => (
    <div className="pt-[80px]">
      <TreatmentGrid page />
      <section className="container-x py-20">
        <SectionTitle script="Learn" title="Which treatment fits your needs?" />
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {TREATMENTS.map((t) => (
            <article key={t.slug} className="border-t pt-6">
              <h3 className="text-2xl font-normal">{t.topic}</h3>
              <p className="mt-4 leading-7 text-ink-soft">{t.desc}</p>
              <Link
                className="link-u mt-5 inline-block font-medium text-primary"
                to="/treatments/$slug"
                params={{ slug: t.slug }}
              >
                {t.name}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  ),
});
