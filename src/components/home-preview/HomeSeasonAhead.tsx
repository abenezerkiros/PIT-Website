"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const events = [
  {
    eyebrow: "January 10–14, 2027",
    title: "TRB Annual Meeting",
    venue: "Walter E. Washington Convention Center",
    description:
      "Your team’s whole week under one quote, with a coordinator on site when sessions run late.",
    cta: "Plan your team’s week",
    href: "/walter-e-washington-convention-center-transportation",
  },
  {
    eyebrow: "February 20–23, 2027",
    title: "NACo Legislative Conference",
    venue: "Washington Hilton",
    description:
      "From airport arrivals to meetings on Capitol Hill, we plan every ride around your delegation’s schedule.",
    cta: "Plan your delegation’s week",
    href: "/washington-hilton-transportation",
  },
  {
    eyebrow: "March 20 – April 11, 2027",
    title: "Cherry Blossom Festival",
    venue: "Tidal Basin & National Mall",
    description:
      "A morning among the blossoms, a meeting downtown, dinner on the Wharf. We time each drive around the crowds.",
    cta: "Plan your guests’ visit",
    href: "/dc-events/cherry-blossom-festival",
  },
  {
    eyebrow: "Event guide",
    title: "Kennedy Center Honors",
    venue: "Capital One Arena",
    description:
      "An evening where every arrival is watched. Yours should be worth it.",
    cta: "Plan Kennedy Honors transport",
    href: "/dc-events/kennedy-center-honors",
  },
  {
    eyebrow: "All year",
    title: "Conferences, galas & offsites",
    venue: "Washington, Maryland & Northern Virginia",
    description:
      "Every ride planned as one: one quote, one invoice, one lead from first call to last drop-off.",
    cta: "Start your event inquiry",
    href: "/event-group-transportation-washington-dc",
  },
];

export default function HomeSeasonAhead() {
  const track = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    function update() {
      if (!row) return;
      setAtStart(row.scrollLeft <= 1);
      setAtEnd(row.scrollLeft + row.clientWidth >= row.scrollWidth - 1);
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const row = track.current;
    if (!row) return;
    const [first, second] = Array.from(row.children);
    if (!first || !second) return;
    const step =
      second.getBoundingClientRect().left - first.getBoundingClientRect().left;
    row.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      aria-labelledby="season-ahead-heading"
      className="w-full bg-[#EDE2CD] py-20 text-[#15110D] md:py-28 lg:py-32"
      style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-[1920px] px-6 md:px-12 lg:px-[6.1vw]">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#A3823D] md:text-xs">
          <span
            aria-hidden="true"
            className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]"
          />
          UPCOMING
        </p>
        <div className="mb-12 grid items-end gap-6 lg:mb-16 lg:grid-cols-[1.8fr_1fr] lg:gap-16">
          <h2
            id="season-ahead-heading"
            className="text-[clamp(2.75rem,5.2vw,6rem)] font-normal leading-[1.08] tracking-[-0.04em]"
            style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            The season <em className="font-normal text-[#A3823D]">ahead.</em>
          </h2>
          <p className="max-w-[460px] text-base leading-8 text-[#59412E] md:text-lg lg:pb-1">
            Washington runs on occasions. These are the ones we’re already
            preparing for.
          </p>
        </div>

        <div
          ref={track}
          id="season-events"
          role="region"
          aria-label="Upcoming events"
          aria-roledescription="carousel"
          tabIndex={0}
          data-lenis-prevent-horizontal=""
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
          className="grid grid-flow-col auto-cols-[100%] gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:auto-cols-[calc((100%_-_1.5rem)/2)] lg:gap-8 lg:auto-cols-[calc((100%_-_4rem)/3)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17]"
        >
          {events.map((event) => (
            <article
              key={event.href}
              className="flex min-w-0 snap-start flex-col bg-[#F6F1E7] p-7 sm:p-9 lg:min-h-[460px] lg:p-[2.2vw]"
            >
              <p className="mb-6 text-[10px] font-semibold uppercase leading-5 tracking-[0.22em] text-[#9E1A17] md:text-xs">
                {event.eyebrow}
              </p>
              <h3
                className="text-[clamp(2rem,2.7vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.025em] [overflow-wrap:anywhere]"
                style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
              >
                {event.title}
              </h3>
              <p className="mt-5 text-xs leading-6 tracking-[0.055em] text-[#947132] md:text-sm">
                {event.venue}
              </p>
              <p className="mt-5 text-base leading-7 text-[#59412E]">
                {event.description}
              </p>
              <div className="mt-auto pt-12 lg:pt-16">
                <Link
                  href={event.href}
                  className="group flex min-h-16 items-center justify-between gap-4 border-t border-[#A99B7D]/45 pt-5 text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17]"
                >
                  <span className="transition-colors group-hover:text-[#9E1A17] motion-reduce:transition-none">
                    {event.cta}
                  </span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#9E1A17] text-[#F6F1E7] transition-colors group-hover:bg-[#7C1512] motion-reduce:transition-none">
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m7 17 10-10M7 7h10v10" />
                    </svg>
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex justify-center gap-3 md:mt-9">
          {([-1, 1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              aria-label={direction === -1 ? "Previous event" : "Next event"}
              aria-controls="season-events"
              disabled={direction === -1 ? atStart : atEnd}
              onClick={() => move(direction)}
              className="flex size-12 min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#CEC4AF] bg-[#F6F1E7] text-[#9E1A17] transition-colors enabled:hover:border-[#B79150] enabled:hover:bg-[#E6D8BD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17] disabled:opacity-40 motion-reduce:transition-none md:size-14"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d={
                    direction === -1
                      ? "M20 12H4m6-6-6 6 6 6"
                      : "M4 12h16m-6-6 6 6-6 6"
                  }
                />
              </svg>
            </button>
          ))}
        </div>

        <p className="mt-10 text-base leading-8 text-[#59412E] md:mt-16">
          Planning something we haven’t listed?{" "}
          <Link
            href="/event-group-transportation-washington-dc#contact"
            className="font-semibold text-[#9E1A17] underline decoration-1 underline-offset-[6px] hover:text-[#7C1512] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17]"
          >
            Tell us about your occasion
          </Link>
        </p>
      </div>
    </section>
  );
}
