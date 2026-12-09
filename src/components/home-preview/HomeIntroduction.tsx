"use client";

import { useId, useRef } from "react";
import HomeQuoteCalculator from "./HomeQuoteCalculator";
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

      <HomeQuoteCalculator />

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
