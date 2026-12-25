import { createFileRoute } from "@tanstack/react-router";
import interior from "@/assets/clinic-interior.jpg";
import { CLINIC } from "@/lib/clinic";
import { Reveal } from "@/components/site/Reveal";
import { PageHero } from "@/components/site/PageHero";
import { BookButton } from "@/components/site/Layout";

export const Route = createFileRoute("/doctor")({
  head: () => ({
    meta: [
      { title: "Meet the team | " + CLINIC.name },
      { name: "description", content: CLINIC.address },
      { property: "og:title", content: CLINIC.name },
      { property: "og:description", content: CLINIC.location },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Doctor,
});

function Doctor() {
  return (
    <>
      <PageHero script="Meet" eyebrow={CLINIC.location} title={CLINIC.name}>
        Your dental team
      </PageHero>
      <section className="container-x section-y grid items-start gap-14 md:grid-cols-2">
        <Reveal>
          <img
            src={interior}
            alt="Dental treatment room"
            width={1600}
            height={1008}
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <Reveal delay={100}>
          <h2 className="caps text-[clamp(22px,2.4vw,30px)] text-ink">Your first consultation</h2>
          <p className="mt-6 leading-7 text-ink-soft">
            Are you comparing braces with Invisalign, planning for an implant or wondering about
            root canal treatment? Start with the question that matters most to you.
          </p>
          <p className="mt-4 leading-7 text-ink-soft">
            Call to arrange a visit, ask about consultation fees and check whether to bring previous
            dental records.
          </p>
          <figure className="mt-10 bg-surface-alt p-8">
            <p className="leading-7 text-ink">{CLINIC.address}</p>
            <figcaption className="mt-4 text-[14px] text-ink-soft">
              <a href={CLINIC.maps} className="link-u">
                Get directions
              </a>
            </figcaption>
          </figure>
          <BookButton className="mt-10" />
        </Reveal>
      </section>
    </>
  );
}
