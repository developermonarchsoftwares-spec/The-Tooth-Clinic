import { Star, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { CLINIC } from "@/lib/clinic";
import { GOOGLE_REVIEWS } from "@/lib/google-reviews";
import { SectionTitle } from "./Layout";

export function GoogleReviews() {
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="reviews" aria-label="Google reviews" className="scroll-mt-28 bg-surface-alt py-20">
      <div className="container-x">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <SectionTitle script="Reviews" title="What patients say" />
          <a
            className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            href={CLINIC.ratingsUrl}
            target="_blank"
            rel="noreferrer"
          >
            Read full reviews on Google <ArrowUpRight className="size-4" />
          </a>
        </div>
        <p className="mt-6 text-ink-soft">
          <strong className="font-medium text-ink">{CLINIC.rating.toFixed(1)} / 5</strong> ·{" "}
          {CLINIC.ratings} Google reviews · Longer reviews are excerpted.
        </p>
        <ul id="review-list" className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {GOOGLE_REVIEWS.map(({ name, profile, stars, text }, i) => (
            <li
              key={profile}
              hidden={!expanded && i >= 3}
              className="rounded-lg bg-white p-7 shadow-sm"
            >
              <a
                className="inline-flex items-center gap-3 font-medium text-ink hover:text-primary"
                href={"https://www.google.com/maps/contrib/" + profile + "/reviews"}
                target="_blank"
                rel="noreferrer"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-sky-100 text-primary"
                >
                  {name[0]?.toUpperCase()}
                </span>
                {name}
              </a>
              <div role="img" aria-label={stars + " out of 5 stars"} className="my-5 flex gap-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    aria-hidden="true"
                    className={
                      n <= stars
                        ? "size-4 fill-current text-[var(--script)]"
                        : "size-4 text-slate-300"
                    }
                  />
                ))}
              </div>
              {text ? (
                <blockquote className="leading-7 text-ink-soft">“{text}”</blockquote>
              ) : (
                <p className="text-sm italic text-ink-soft">Rating only</p>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-9 text-center">
          <button
            type="button"
            className="btn"
            aria-expanded={expanded}
            aria-controls="review-list"
            onClick={() => {
              if (expanded) document.getElementById("reviews")?.scrollIntoView();
              setExpanded(!expanded);
            }}
          >
            {expanded ? "Show fewer reviews" : "Show all " + CLINIC.ratings + " reviews"}
          </button>
        </div>
      </div>
    </section>
  );
}
