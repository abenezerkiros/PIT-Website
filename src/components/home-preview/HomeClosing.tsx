import Link from "next/link";

type HomeClosingProps = {
  journeyHref?: string;
};

export default function HomeClosing({
  journeyHref = "https://book.mylimobiz.com/v4/pittransportation",
}: HomeClosingProps) {
  const external = /^https?:\/\//.test(journeyHref);

  return (
    <section
      aria-labelledby="home-closing-heading"
      className="w-full bg-[#15110D] px-6 py-20 text-[#EAE3CB] md:px-12 md:py-24 lg:px-[6.3vw] lg:py-32"
    >
      <div className="mx-auto max-w-[1680px]">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B79150] md:mb-9 md:text-xs">
          <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]" />
          Your arrival speaks first
        </p>

        <div className="flex flex-col items-start justify-between gap-10 xl:flex-row xl:items-center xl:gap-12">
          <h2
            id="home-closing-heading"
            className="text-[clamp(3.5rem,7.3vw,9rem)] font-normal leading-[1.05] tracking-[-0.05em]"
            style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            The day is <em className="font-normal text-[#B79150]">yours.</em>
          </h2>

          <div className="flex w-full flex-col items-start gap-6 sm:w-auto sm:flex-row sm:items-center sm:gap-8 xl:shrink-0">
            <a
              href="tel:+18884129150"
              className="group inline-flex min-h-12 items-center gap-3 whitespace-nowrap text-base font-medium transition-colors hover:text-[#B79150] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#EAE3CB] text-[#9E1A17]">
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.79a2 2 0 0 1-.45 2.11L8.09 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.33 1.83.56 2.79.69A2 2 0 0 1 22 16.92Z" />
                </svg>
              </span>
              +1 888 412 9150
            </a>

            <Link
              href={journeyHref}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="inline-flex min-h-[68px] w-full items-center justify-between gap-10 bg-[#EAE3CB] px-7 py-5 text-base font-semibold text-[#9E1A17] transition-colors hover:bg-[#B79150] hover:text-[#15110D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none sm:w-auto sm:min-w-[280px]"
            >
              <span>Begin your journey</span>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 18 12-12M7 6h11v11" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
