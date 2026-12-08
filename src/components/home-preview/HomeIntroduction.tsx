"use client";

import { useId, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function HomeIntroduction() {
  const introRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const reduceMotion = useReducedMotion();

  // Matches the original landing-page zoom. Scrolling back reverses it.
  // Track the stationary text section, never the transformed child or booking bar.
  const { scrollYProgress } = useScroll({
    target: introRef,
    offset: ["start start", "center start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 0.4]);

  return (
    <section
      id="home-next"
      aria-labelledby={`${uid}-heading`}
      className="relative isolate w-full scroll-mt-6 bg-[#EDE2CD] text-[#15110D]"
    >
      {/* A short ink band joins this section to the hero without covering its CTA. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-12 bg-[#15110D]" />

      <div className="relative z-10 mx-auto w-[calc(100%-48px)] max-w-[1840px] bg-[#F6F1E7] shadow-[0_22px_50px_rgba(58,43,20,0.10)] md:w-[calc(100%-96px)] lg:w-[90%]">
        {/* Visual preview only: editable inputs, no validation, submission or API calls. */}
        <div role="group" aria-label="Journey planner preview" className="grid lg:grid-cols-[1.05fr_2.95fr]">
          <div className="border-b border-[#B79150]/35 px-6 py-7 md:px-8 lg:flex lg:flex-col lg:justify-center lg:border-b-0 lg:border-r lg:px-9 lg:py-9">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A18143] md:text-xs">Let&apos;s begin</p>
            <p className="mt-3 text-[clamp(25px,2vw,40px)] leading-[1.15] tracking-[-0.02em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>Your next destination?</p>
          </div>
          <div className="grid min-w-0 items-center gap-7 px-6 py-7 md:grid-cols-2 md:px-8 lg:grid-cols-[1.3fr_1fr_0.95fr] lg:gap-7 lg:px-9 lg:py-9 xl:gap-10">
            <label className="block min-w-0">
              <span className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#584A39] xl:text-xs">
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#B79150" strokeWidth="1.5" className="shrink-0"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                Pick-up location
              </span>
              <input type="text" autoComplete="off" placeholder="Airport, hotel, or address" className="mt-3 block min-h-11 w-full min-w-0 rounded-none border-0 border-b border-[#BEB8A9] bg-transparent px-0 py-2 text-base text-[#15110D] outline-none placeholder:text-[#999183] focus:border-[#B79150] focus:ring-0 xl:text-lg" />
            </label>
            <label className="block min-w-0">
              <span className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.18em] text-[#584A39] xl:text-xs">
                <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#B79150" strokeWidth="1.5" strokeLinecap="round" className="shrink-0"><rect x="3" y="5" width="18" height="16" rx="1" /><path d="M7 3v4m10-4v4M3 10h18" /></svg>
                Date of your journey
              </span>
              <input type="date" className="mt-3 block min-h-11 w-full min-w-0 max-w-full rounded-none border-0 border-b border-[#BEB8A9] bg-transparent px-0 py-2 text-base text-[#15110D] outline-none [color-scheme:light] focus:border-[#B79150] focus:ring-0 xl:text-lg" />
            </label>
            <button type="button" disabled className="flex min-h-[64px] w-full items-center justify-between gap-4 bg-[#9E1A17] px-6 py-5 text-left text-sm font-semibold text-[#F6F1E7] disabled:cursor-default md:col-span-2 lg:col-span-1 lg:min-h-[80px] xl:min-h-[96px] xl:px-8 xl:text-base">
              <span>Plan my journey</span>
              <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>

      <div ref={introRef} className="relative flex min-h-[75svh] items-center justify-center overflow-hidden px-8 py-24 md:min-h-[90svh] md:px-[90px] md:py-36">
        <motion.div className="mx-auto w-full max-w-[1560px] text-center" style={{ scale: reduceMotion ? 1 : scale, transformOrigin: "50% 50%" }}>
          <p className="mb-8 flex items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.24em] text-[#A18143] md:mb-9 md:text-[11px]">
            <span aria-hidden="true" className="size-[6px] shrink-0 rounded-full bg-[#9E1A17]" />
            Where luxury is personal
          </p>
          <h2 id={`${uid}-heading`} className="text-[clamp(2.15rem,4.65vw,6rem)] font-normal leading-[1.08] tracking-[-0.045em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>
            <span className="block">We arrange every movement,</span>{" "}
            <span className="mt-1 block text-[#A99C87]">so you can simply <em className="font-normal text-[#B79150]">be.</em></span>
          </h2>
          <p className="mx-auto mt-8 max-w-[800px] text-sm leading-7 text-[#584332] md:mt-11 md:text-lg md:leading-8">
            <span className="block">The hearing. The boardroom. The wedding. The gala.</span>{" "}
            <span className="block">Between each one, a moment that&apos;s entirely yours.</span>
          </p>
          <div aria-hidden="true" className="mx-auto mt-10 h-20 w-px bg-[#B79150] md:mt-11 md:h-24" />
        </motion.div>
      </div>
    </section>
  );
}
