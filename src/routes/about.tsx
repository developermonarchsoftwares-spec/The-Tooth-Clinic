import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { CLINIC } from "@/lib/clinic";
import { SectionTitle, BookButton } from "@/components/site/Layout";
import interior from "@/assets/clinic-interior.jpg";

const { doctor } = CLINIC;
const title = "About " + CLINIC.name + " | " + doctor.name;
const description =
  "Meet " +
  doctor.name +
  ", orthodontist at " +
  CLINIC.name +
  " in " +
  CLINIC.location +
  ". Explore the clinic, his training and what to bring to your first visit.";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <section className="bg-surface-alt pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle script="About" title={CLINIC.name} as="h1" />
            <p className="mt-7 flex items-center gap-2 text-sm font-medium text-primary">
              <MapPin className="size-4" />
              {CLINIC.location}
            </p>
            <p className="mt-6 leading-7 text-ink-soft">
              At {CLINIC.name}, our focus is orthodontic care. If you’re considering braces or
              Invisalign, you can talk with {doctor.name} about your bite, how each option fits your
              routine and the visits involved.
            </p>
            <p className="mt-4 leading-7 text-ink-soft">
              We also offer root canal treatment and dental implants. If a tooth hurts or you’re
              looking to replace a missing tooth, you can start by describing what’s bothering you.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link to="/about" hash="doctor" className="btn !px-6">
                Meet the doctor
              </Link>
              <Link to="/treatments" className="link-u font-normal text-primary">
                Explore treatments
              </Link>
            </div>
          </div>
          <img
            src={interior}
            alt="Dental chair and treatment equipment"
            className="aspect-[5/4] w-full object-cover"
          />
        </div>
      </section>
      <section id="doctor" className="container-x scroll-mt-20 py-20 md:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <SectionTitle script="Meet" title={doctor.name} />
            <p className="mt-6 font-medium text-primary">{doctor.specialty}</p>
            <p className="mt-5 leading-7 text-ink-soft">
              Dr. Krishna’s work focuses on how teeth line up and how the jaws meet. His
              postgraduate training covered orthodontics and jaw development, and he has also worked
              on designing clear aligners.
            </p>
            <p className="mt-4 leading-7 text-ink-soft">
              If you’re concerned about crowding, spacing or the way your teeth meet when you bite,
              bring those questions to your appointment. You can compare fixed braces and removable
              trays and discuss what follow-up care would involve.
            </p>
            <a
              href={doctor.profile}
              target="_blank"
              rel="noreferrer"
              className="link-u mt-6 inline-flex items-center gap-2 text-sm font-normal text-primary"
            >
              View professional profile on DocIndia <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="border-t-2 border-[var(--script)] bg-surface-alt p-7 md:p-10">
            <h3 className="caps text-xl">Education</h3>
            <ul className="divide-y">
              {doctor.education.map((e) => (
                <li key={e.degree} className="py-6 last:pb-0">
                  <p className="font-medium text-primary">
                    {e.degree} · {e.year}
                  </p>
                  <p className="mt-2 font-normal">{e.school}</p>
                  <p className="mt-2 text-sm text-ink-soft">
                    {e.degree === "MDS" ? doctor.specialty : "Bachelor of Dental Surgery"}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="bg-surface-alt py-16">
        <div className="container-x grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl">Your first visit</h2>
            <p className="mt-5 leading-7 text-ink-soft">
              Call ahead to confirm timings and consultation fees. If you have recent dental X-rays
              or a previous treatment plan, ask whether to bring them along.
            </p>
            <p className="mt-5 leading-7">{CLINIC.address}</p>
          </div>
          <div className="flex flex-col items-start justify-center gap-5 md:justify-self-center">
            <a href={CLINIC.tel} className="inline-flex items-center gap-2 font-medium">
              <Phone className="size-4" />
              {CLINIC.phone}
            </a>
            <BookButton />
            <a href={CLINIC.maps} className="link-u text-primary">
              Get directions
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
