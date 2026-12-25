import { GoogleReviews } from "@/components/site/GoogleReviews";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, MessageCircle, ArrowRight } from "lucide-react";
import interior from "@/assets/clinic-interior.jpg";
import smile from "@/assets/smile-patient.jpg";
import { CLINIC, FAQS, TREATMENTS } from "@/lib/clinic";
import { Reveal } from "@/components/site/Reveal";
import { BookButton, Script, SectionTitle } from "@/components/site/Layout";
import {
  Carousel,
  FAQ,
  Marquee,
  Parallax,
  VisitSlider,
  RotatingWord,
  SpecialityTile,
  StatCard,
  TreatmentTabs,
} from "@/components/site/Home";

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: CLINIC.name + " | " + CLINIC.location },
      {
        name: "description",
        content:
          TREATMENTS.map((t) => t.name).join(", ") + " at " + CLINIC.name + ", " + CLINIC.location,
      },
      { property: "og:title", content: CLINIC.name + ", " + CLINIC.location },
      { property: "og:description", content: CLINIC.address },
    ],
  }),
  component: Home,
});

const IMGS = [interior, smile];

const WHY = TREATMENTS.map((t) => t.name);
const VISIT = [
  {
    name: "Before you come",
    source: "Appointments",
    text: "Call to arrange a time and ask about consultation fees.",
  },
  {
    name: "At your visit",
    source: "Your options",
    text: "Tell your dentist what brought you in and what you hope to change.",
  },
  {
    name: "Before you decide",
    source: "Planning",
    text: "Ask how many visits you may need and what the estimate includes.",
  },
];

function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />

      {/* B — Hero */}
      <section className="relative flex h-[100svh] min-h-[620px] items-end overflow-hidden text-white">
        <img
          src={interior}
          alt=""
          fetchPriority="high"
          className="hero-media absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/45" />
        <div className="container-x relative pb-[14vh] text-center">
          <span
            className="hero-in font-script block text-[var(--script-light)] text-[length:var(--fs-hero-script)]"
            aria-hidden="true"
          >
            Smiles
          </span>
          <p className="hero-in caps mt-2 text-[length:var(--fs-hero-strap)] [animation-delay:150ms]">
            Dental care, without the rush
          </p>
          <h1 className="hero-in mx-auto mt-5 max-w-xl text-[15px] font-light tracking-wide text-white/85 [animation-delay:300ms]">
            {CLINIC.name} in {CLINIC.location}
          </h1>
          <div className="hero-in mt-10 flex flex-wrap items-center justify-center gap-4 [animation-delay:450ms]">
            <BookButton className="!bg-white !text-ink hover:!bg-mauve-strong hover:!text-white" />
            <a href={CLINIC.tel} className="btn-ghost">
              <Phone className="size-4" /> {CLINIC.phone}
            </a>
            <a href={CLINIC.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost">
              <MessageCircle className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* C — Trust stats */}
      <section aria-label="At a glance" className="container-x pt-[var(--section-y)]">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              value: CLINIC.rating,
              decimals: 1,
              stars: CLINIC.rating,
              label: "Google rating",
              hint: "View listing",
              href: "#reviews",
            },
            {
              value: CLINIC.ratings,
              label: "Google reviews",
              hint: "Read patient reviews",
              href: "#reviews",
            },
            {
              value: TREATMENTS.length,
              label: "Featured treatments",
              hint: "Explore your options",
              href: "/treatments",
            },
            { value: 1, label: "Clinic", hint: CLINIC.location, href: CLINIC.maps },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className="h-full">
              <StatCard {...s} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* E — Intro */}
      <section className="container-x section-y grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          <Script>Welcome</Script>
          <h2 className="caps -mt-[0.4em] relative text-[clamp(30px,4vw,52px)] leading-[1.15] text-ink">
            Your smile.
            <br />
            Our care.
          </h2>
          <div className="my-8 flex items-center gap-4">
            <span className="h-px w-16 bg-[#c59a43]" />
            <p className="sub-head">Dental care in {CLINIC.location}</p>
          </div>
          <p className="leading-7 text-ink-soft">
            Thinking about straightening your teeth? At {CLINIC.name}, you can discuss braces and
            Invisalign and compare how each would fit into your day.
          </p>
          <p className="mt-5 leading-7 text-ink-soft">
            We also offer dental implants and root canal treatment. Call to arrange a visit and
            bring your questions about the options, timing and costs.
          </p>
          <Link
            to="/about"
            className="link-u mt-8 inline-flex items-center gap-2 font-normal text-mauve-strong"
          >
            About our clinic <ArrowRight className="size-4" />
          </Link>
        </Reveal>
        <div className="grid grid-cols-3 gap-4">
          <Parallax src={interior} alt="" className="mt-16 aspect-[9/16]" position="20% center" />
          <Parallax src={smile} alt="" className="aspect-[9/16]" strength={60} />
          <Parallax
            src={interior}
            alt=""
            className="mt-28 aspect-[9/16]"
            position="85% center"
            strength={30}
          />
        </div>
      </section>

      {/* F — Our clinic */}
      <section className="bg-surface-alt section-y">
        <div className="container-x">
          <Reveal>
            <SectionTitle script="Meet" title="Your orthodontist" />
          </Reveal>
          <Reveal className="mt-14">
            <div className="group relative grid overflow-hidden md:grid-cols-2">
              <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto">
                <img
                  src={interior}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-end bg-white/30 p-8 opacity-0 backdrop-blur-md transition-opacity duration-500 group-hover:opacity-100">
                  <a href={CLINIC.whatsapp} target="_blank" rel="noreferrer" className="btn">
                    Book an Appointment
                  </a>
                </div>
              </div>
              <div className="bg-white p-10 md:p-16">
                <p className="text-[13px] uppercase tracking-[0.25em] text-mauve-strong">
                  {CLINIC.name}
                </p>
                <h3 className="caps mt-4 text-[clamp(26px,3vw,38px)] leading-tight text-ink">
                  {CLINIC.doctor.name}
                </h3>
                <p className="mt-3 font-normal text-ink-soft">{CLINIC.location}</p>
                <p className="mt-8 leading-7 text-ink-soft">
                  {CLINIC.doctor.name} specialises in {CLINIC.doctor.specialty}. Learn about his
                  training and how to prepare for your first visit.
                </p>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a href={CLINIC.whatsapp} target="_blank" rel="noreferrer" className="btn">
                    Book an Appointment
                  </a>
                  <Link
                    to="/about"
                    hash="doctor"
                    className="link-u inline-flex items-center px-2 font-normal text-ink"
                  >
                    Meet the doctor
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* G — Treatments carousel */}
      <section className="section-y overflow-hidden">
        <div className="container-x flex flex-wrap items-end justify-between gap-8">
          <Reveal>
            <SectionTitle script="Discover" title="What We Treat" />
          </Reveal>
          <Reveal>
            <Link to="/treatments" className="btn">
              Explore All Treatments
            </Link>
          </Reveal>
        </div>
        <Reveal className="mt-14">
          <Carousel label="Treatments">
            {TREATMENTS.map((t, i) => (
              <SpecialityTile
                key={t.slug}
                slug={t.slug}
                name={t.name}
                topic={t.topic}
                img={IMGS[i % 2]!}
                index={i}
              />
            ))}
          </Carousel>
        </Reveal>
      </section>

      {/* H — Treatment details (tabbed) */}
      <section className="container-x pb-[var(--section-y)]">
        <div className="bg-surface-alt px-5 py-16 md:px-12 md:py-20">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="h2-sora">Planning your treatment</h2>
            <p className="mt-4 text-ink-soft">
              See how each treatment works and what to ask your dentist at your first visit.
            </p>
          </Reveal>
          <Reveal>
            <TreatmentTabs
              items={TREATMENTS.map((t, i) => ({
                ...t,

                img: IMGS[i % 2]!,
              }))}
            />
          </Reveal>
        </div>
      </section>

      <GoogleReviews />
      {/* I — Visit guide */}
      <section className="bg-white py-[var(--section-y)]">
        <div className="container-x">
          <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
            <SectionTitle script="Welcome" title="Your first visit" />
          </Reveal>
          <Reveal>
            <VisitSlider reviews={VISIT} />
          </Reveal>
        </div>
      </section>

      {/* J — Care approach (rotating word) */}
      <section className="bg-surface-alt section-y">
        <div className="container-x">
          <Reveal>
            <h2 className="h2-sora max-w-3xl">
              Treated <RotatingWord words={["Carefully", "Personally", "Patiently", "Honestly"]} />
            </h2>
          </Reveal>
          <div className="mt-14 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {TREATMENTS.map((t, i) => {
              return (
                <Reveal key={t.name} delay={i * 80}>
                  <div className="grid items-center gap-6 py-10 md:grid-cols-[120px_1fr_auto] md:gap-12">
                    <img
                      src={IMGS[(i + 1) % 2]}
                      alt=""
                      loading="lazy"
                      className="aspect-square w-24 object-cover md:w-[120px]"
                    />
                    <div>
                      <h3 className="caps text-[19px] text-ink">{t.name}</h3>
                      <p className="mt-3 max-w-2xl leading-7 text-ink-soft">{t.question}</p>
                    </div>
                    <Link
                      to="/treatments/$slug"
                      params={{ slug: t.slug }}
                      className="btn self-start md:self-center"
                    >
                      Explore
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* K — Why us marquee + photo strip */}
      <section aria-label="Why choose us">
        <h2 className="sr-only">Why Us?</h2>
        <Marquee items={WHY} />
        <div className="relative h-[46vh] min-h-[320px]">
          <img
            src={interior}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 grid place-items-center bg-black/35 text-center text-white">
            <div>
              <p className="caps text-[clamp(28px,4vw,48px)]">{CLINIC.name}</p>
              <p className="mt-1 text-[12px] uppercase tracking-[0.3em]">{CLINIC.location}</p>
            </div>
          </div>
        </div>
      </section>

      {/* L — Final CTA */}
      <section className="container-x section-y text-center">
        <Reveal>
          <SectionTitle script="Ready" title="when you are" align="center" />
          <p className="mx-auto mt-8 max-w-md leading-7 text-ink-soft">
            Not sure which treatment you need? Call or message us to arrange a consultation.
          </p>
          <BookButton label="Book Your Consultation" className="mt-10" />
        </Reveal>
      </section>

      {/* M — FAQ */}
      <section className="bg-white pb-[var(--section-y)]">
        <div className="container-x">
          <Reveal className="mb-14">
            <SectionTitle script="Answered" title="Your Questions" align="center" />
          </Reveal>
          <Reveal>
            <FAQ items={FAQS} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
