import Image from "next/image";
import type { CSSProperties } from "react";

type HomeHeroProps = {
  imageSrc?: string;
  /** Set this to the next section's id once that section is added. */
  nextSectionHref?: string;
};

const palette = {
  "--hero-ink": "#15110D",
  "--hero-gold": "#B79150",
  "--hero-cream": "#EAE3CB",
  "--hero-red": "#A32320",
} as CSSProperties;

export default function HomeHero({
  imageSrc = "/hero.jpg",
  nextSectionHref = "#home-next",
}: HomeHeroProps) {
  return (
    <section
      aria-labelledby="home-hero-heading"
      className="relative isolate flex min-h-[780px] w-full overflow-hidden bg-[var(--hero-ink)] text-[var(--hero-cream)] lg:min-h-[100svh]"
      style={palette}
    >
      {/* Right-aligned photograph, with a separate fade into the ink background. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-30 h-[65%] lg:inset-y-0 lg:left-[38%] lg:right-0 lg:h-full">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[64%_center] lg:object-center"
        />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 hidden lg:block"
        style={{ background: "linear-gradient(90deg, #15110D 0%, #15110D 36%, rgba(21,17,13,0.97) 43%, rgba(21,17,13,0.78) 50%, rgba(21,17,13,0.27) 62%, rgba(21,17,13,0.04) 78%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 lg:hidden"
        style={{ background: "linear-gradient(180deg, #15110D 0%, #15110D 29%, rgba(21,17,13,0.94) 41%, rgba(21,17,13,0.35) 64%, rgba(21,17,13,0.12) 79%, rgba(21,17,13,0.85) 100%)" }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10  border-[var(--hero-cream)]/15" />

      <div className="relative flex w-full flex-col items-start px-6 pb-8 pt-14 sm:px-10 lg:px-[6.65vw] lg:pb-8 lg:pt-[clamp(64px,11.5vh,120px)]">
        <p className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.27em] text-[var(--hero-gold)] sm:text-xs lg:text-[13px]">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[var(--hero-red)] lg:size-[10px]" />
          The Premier Experience
        </p>

        {/* Always visible in the initial HTML. Uses the site's heading family. */}
        <h1 id="home-hero-heading"
className="mt-7 text-[clamp(69px,calc(16vw_-_5px),127px)] font-normal leading-[0.93] tracking-[-0.065em] lg:mt-8 lg:text-[clamp(105px,calc(11.5vw_-_5px),235px)]"          style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
        >
          <span className="block whitespace-nowrap">The day</span>
          <span className="mt-2 block whitespace-nowrap lg:mt-4">is <em className="font-normal text-[var(--hero-gold)]">yours.</em></span>
        </h1>

        <p className="mt-8 text-[clamp(21px,calc(5.8vw_-_5px),35px)] font-normal leading-[1.18] tracking-[-0.025em] lg:mt-[clamp(42px,8vh,90px)] lg:text-[clamp(27px,calc(2.7vw_-_5px),51px)]"
          style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
        >
          Every arrival<br />is an occasion.
        </p>

        <a href={nextSectionHref}
          className="group mt-auto inline-flex min-h-14 items-center gap-5 pt-12 text-xs text-[var(--hero-cream)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[var(--hero-gold)] sm:text-sm lg:gap-8 lg:pt-[clamp(40px,7vh,80px)]"
        >
          <span>Step into a different standard</span>
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[var(--hero-cream)] text-[var(--hero-red)] transition-colors duration-200 group-hover:bg-[var(--hero-gold)] motion-reduce:transition-none lg:size-14">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v15m-6-6 6 6 6-6" /></svg>
          </span>
        </a>
      </div>

      <p aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 text-[10px] uppercase tracking-[0.32em] text-[var(--hero-gold)] [writing-mode:vertical-rl] xl:block">
        Your arrival speaks first
      </p>
    </section>
  );
}
