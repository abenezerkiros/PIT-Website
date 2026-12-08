import Link from "next/link";

const events = [
  {
    eyebrow: "January 10–14, 2027",
    title: "TRB Annual Meeting",
    venue: "Walter E. Washington Convention Center",
    description: "Your team’s whole week under one quote, with a coordinator on site when sessions run late.",
    cta: "Plan your team’s week",
    href: "/walter-e-washington-convention-center-transportation",
  },
  {
    eyebrow: "Event guide",
    title: "Kennedy Center Honors",
    venue: "Capital One Arena",
    description: "An evening where every arrival is watched. Yours should be worth it.",
    cta: "Plan Kennedy Honors transport",
    href: "/dc-events/kennedy-center-honors",
  },
  {
    eyebrow: "All year",
    title: "Conferences, galas & offsites",
    venue: "Washington, Maryland & Northern Virginia",
    description: "Every ride planned as one: one quote, one invoice, one lead from first call to last drop-off.",
    cta: "Start your event inquiry",
    href: "/event-group-transportation-washington-dc",
  },
];

export default function HomeSeasonAhead() {
  return (
    <section
      aria-labelledby="season-ahead-heading"
      className="w-full bg-[#EDE2CD] py-20 text-[#15110D] md:py-28 lg:py-32"
      style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-[1920px] px-6 md:px-12 lg:px-[6.1vw]">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#A3823D] md:text-xs">
          <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]" />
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
            Washington runs on occasions. These are the ones we’re already preparing for.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {events.map(event => (
            <article key={event.href} className="flex min-w-0 flex-col bg-[#F6F1E7] p-7 sm:p-9 lg:min-h-[460px] lg:p-[2.2vw]">
              <p className="mb-6 text-[10px] font-semibold uppercase leading-5 tracking-[0.22em] text-[#9E1A17] md:text-xs">
                {event.eyebrow}
              </p>
              <h3
                className="text-[clamp(2rem,2.7vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.025em]"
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
                  <span className="transition-colors group-hover:text-[#9E1A17] motion-reduce:transition-none">{event.cta}</span>
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#9E1A17] text-[#F6F1E7] transition-colors group-hover:bg-[#7C1512] motion-reduce:transition-none">
                    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="m7 17 10-10M7 7h10v10" />
                    </svg>
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 text-base leading-8 text-[#59412E] md:mt-16">
          Planning something we haven’t listed?{" "}
          <Link
            href="/event-group-transportation-washington-dc#event-inquiry"
            className="font-semibold text-[#9E1A17] underline decoration-1 underline-offset-[6px] hover:text-[#7C1512] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17]"
          >
            Tell us about your occasion
          </Link>
        </p>
      </div>
    </section>
  );
}
