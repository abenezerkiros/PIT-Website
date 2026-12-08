"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

const pillars = [
  {
    label: "Client communications",
    title: "Our Client Experience Team, always at your service",
    src: "/conversation.jpg",
    alt: "A man in a dark suit on a phone call, stepping out of the back of a black sedan",
  },
  {
    label: "Curated journeys",
    title: "Your journey, curated with intelligence",
    src: "/interior.webp",
    alt: "The rear cabin of a sedan set up with roses, chocolates and a card for the passenger",
  },
  {
    label: "Chauffeur service",
    title: "Your chauffeur, assigned with intention",
    src: "/blackGlove.png",
    alt: "A man in a dark overcoat holding the rear door of a black Cadillac Escalade, a black Mercedes Sprinter parked beside it",
  },
  {
    label: "Our fleet",
    title: "Vehicles that ensure you arrive like no other",
    src: "/fleet.webp",
    alt: "A line of black vehicles, including Mercedes Sprinters, Cadillac Escalades, a Mercedes S-Class and a coach",
  },
] as const;

export default function HomePillars() {
  const uid = useId();
  const trackRef = useRef<HTMLDivElement>(null);
  const requestedIndex = useRef(0);
  const [position, setPosition] = useState({ index: 0, end: false });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
      const index = Math.max(0, Math.min(pillars.length - 1, Math.round(track.scrollLeft / step)));
      setPosition({ index, end: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2 });
    };
    const resize = () => {
      // Re-align to a complete card after a breakpoint or orientation change.
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
      const maxIndex = Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step));
      requestedIndex.current = Math.min(requestedIndex.current, maxIndex);
      track.scrollTo({ left: requestedIndex.current * step, behavior: "instant" });
      update();
    };
    const syncIntent = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
      requestedIndex.current = Math.round(track.scrollLeft / step);
    };
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("scrollend", syncIntent);
    const observer = new ResizeObserver(resize);
    observer.observe(track);
    update();
    return () => {
      track.removeEventListener("scroll", update);
      track.removeEventListener("scrollend", syncIntent);
      observer.disconnect();
    };
  }, []);

  const move = (direction: number) => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    const maxIndex = Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step));
    // Read the actual position so swipes and arrow navigation work together.
    const current = Math.round(track.scrollLeft / step);
    const target = Math.max(0, Math.min(maxIndex, current + direction));
    requestedIndex.current = target;
    track.scrollTo({ left: target * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return (
    <section aria-labelledby={`${uid}-heading`} className="w-full bg-[#EDE2CD] px-6 py-16 text-[#15110D] md:px-12 md:py-24 lg:px-[6.1vw] lg:py-28">
      <div className="mx-auto max-w-[1720px]">
        <div className="mb-10 grid items-start gap-8 md:mb-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-[#967533] md:text-[11px]">
              <span aria-hidden="true" className="size-[6px] shrink-0 rounded-full bg-[#9E1A17]" />
              The four pillars of Premier service
            </p>
            <h2 id={`${uid}-heading`} className="text-[clamp(2.4rem,4.3vw,5.5rem)] font-normal leading-[1.08] tracking-[-0.035em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>
              <span className="block">At Premier, personal</span>{" "}
              <em className="block font-normal text-[#A3823D]">is the standard.</em>
            </h2>
          </div>
          <div className="lg:pt-1">
            <p className="max-w-[600px] text-base leading-7 text-[#584332] md:text-lg md:leading-8">
              Premier learns who you are, how you move, what you need, and who you trust, tailoring every journey with exceptional precision and exacting detail.
            </p>
            <div className="mt-7 flex items-center gap-3 md:mt-8">
              {([-1, 1] as const).map((direction) => (
                <button key={direction} type="button" onClick={() => move(direction)} aria-label={direction < 0 ? "Previous pillar" : "Next pillar"} aria-controls={`${uid}-track`} disabled={direction < 0 ? position.index === 0 : position.end}
                  className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#CEC4AF] bg-[#F6F1E7] text-[#9E1A17] transition-colors hover:border-[#B79150] hover:bg-[#E6D8BD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17] disabled:cursor-default disabled:opacity-40 motion-reduce:transition-none md:size-14">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={direction < 0 ? "M20 12H4m6-6-6 6 6 6" : "M4 12h16m-6-6 6 6-6 6"} /></svg>
                </button>
              ))}
              <span className="ml-3 text-xs tracking-[0.22em] text-[#967533]" aria-live="polite" aria-atomic="true">
                <span className="sr-only">First visible pillar </span>{String(position.index + 1).padStart(2, "0")} / 04
              </span>
            </div>
          </div>
        </div>

        <div role="region" aria-roledescription="carousel" aria-label="The four pillars of Premier service">
          <div ref={trackRef} id={`${uid}-track`} tabIndex={0} aria-label="Pillars; use left and right arrow keys to browse"
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                event.preventDefault();
                move(event.key === "ArrowLeft" ? -1 : 1);
              }
            }}
            className="grid auto-cols-[100%] grid-flow-col items-stretch gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] md:auto-cols-[calc((100%-24px)/2)] lg:gap-8 lg:auto-cols-[calc((100%-32px)/2)]">
            {pillars.map((pillar, index) => (
              <article key={pillar.src} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${pillars.length}: ${pillar.label}`} className="flex min-w-0 snap-start snap-always flex-col bg-[#F6F1E7]">
                <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-[#B79150]">
                  <Image src={pillar.src} alt={pillar.alt} fill sizes="(min-width: 1960px) 844px, (min-width: 1024px) 43vw, (min-width: 768px) calc((100vw - 120px) / 2), calc(100vw - 48px)" className="object-cover object-center" />
                </div>
                <div className="flex-1 px-6 py-7 md:px-7 lg:px-8 lg:py-8">
                  <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.2em] text-[#9E1A17] lg:text-[11px]">{String(index + 1).padStart(2, "0")} · {pillar.label}</p>
                  <h3 className="text-[clamp(1.5rem,2vw,2.5rem)] font-normal leading-[1.2] tracking-[-0.02em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>{pillar.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
