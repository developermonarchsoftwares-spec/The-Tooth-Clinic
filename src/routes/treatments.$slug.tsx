import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CLINIC, TREATMENT_PAGES } from "@/lib/clinic";

import { PageHero } from "@/components/site/PageHero";
import { BookButton, SectionTitle } from "@/components/site/Layout";

export const Route = createFileRoute("/treatments/$slug")({
  loader: ({ params }) => {
    const index = TREATMENT_PAGES.findIndex((t) => t.slug === params.slug);
    if (index < 0) throw notFound();
    return { index };
  },
  head: ({ loaderData }) => {
    const t = loaderData ? TREATMENT_PAGES[loaderData.index] : undefined;
    return {
      meta: t
        ? [
            { title: `${t.name} in ${CLINIC.location} | ${CLINIC.name}` },
            {
              name: "description",
              content: t.name + " guide for " + CLINIC.location + ". " + t.question,
            },
            { property: "og:title", content: t.name + " | " + CLINIC.name },
            { property: "og:description", content: t.desc },
          ]
        : [],
    };
  },
  component: Treatment,
});

function Treatment() {
  const { index } = Route.useLoaderData();
  const t = TREATMENT_PAGES[index]!;
  const others = TREATMENT_PAGES.filter((o) => t.related.includes(o.slug));
  const sourceName = new URL(t.source).hostname.replace(/^www\./, "");

  return (
    <>
      <PageHero
        script="Care"
        eyebrow={t.enquiry ? "Treatment guide" : CLINIC.location}
        title={t.name}
      >
        {t.desc}
      </PageHero>

      <article className="container-x grid items-start gap-12 py-16 lg:grid-cols-[1.45fr_1fr] lg:py-24">
        <div>
          <h2 className="text-3xl font-normal leading-tight">{t.heading}</h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">{t.detail}</p>
          <h2 className="mt-10 text-3xl font-normal leading-tight">{t.question}</h2>
          <p className="mt-5 text-lg leading-8 text-ink-soft">{t.answer}</p>
          <a
            href={t.source}
            target="_blank"
            rel="noreferrer"
            className="link-u mt-7 inline-flex items-center gap-2 text-sm text-primary"
          >
            Patient information from {sourceName}
            <ArrowRight className="size-4" />
          </a>
        </div>
        <aside className="border-t-2 border-[var(--script)] bg-surface-alt p-7 md:p-10">
          <h2 className="text-2xl font-normal">
            {t.enquiry ? "Check availability" : "Plan your visit"}
          </h2>
          <p className="mt-4 leading-7 text-ink-soft">
            {t.enquiry
              ? "Call to confirm whether this service is available before visiting."
              : "For a consultation in " +
                CLINIC.location +
                ", call to arrange a time and ask about fees."}
          </p>
          <p className="mt-6 font-normal">{CLINIC.name}</p>
          <p className="mt-1 text-ink-soft">{CLINIC.address}</p>
          <div className="mt-7 flex flex-wrap items-center gap-5">
            {!t.enquiry && <BookButton />}
            <a href={CLINIC.tel} className="link-u font-medium text-primary">
              {CLINIC.phone}
            </a>
          </div>
        </aside>
      </article>

      <section className="bg-surface-alt section-y">
        <div className="container-x">
          <SectionTitle script="Explore" title="Related treatments" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <Link
                key={o.slug}
                to="/treatments/$slug"
                params={{ slug: o.slug }}
                className="group bg-white p-8 transition-colors duration-300 hover:bg-mauve hover:text-white"
              >
                <h3 className="caps text-[19px]">{o.name}</h3>
                <p className="mt-3">{o.topic}</p>
                <ArrowRight className="mt-6 size-5 transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
