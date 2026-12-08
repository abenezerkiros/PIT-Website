"use client";

import { useId, useRef } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";

type HomeWhyPremierProps = {
  imageSrc?: string;
  contactHref?: string;
};

const ease = [0.22, 1, 0.36, 1] as const;
const headingFont = { fontFamily: "var(--font-heading), Georgia, serif" };

export default function HomeWhyPremier({
  imageSrc = "/capital-hill.jpg",
  contactHref = "/#contact",
}: HomeWhyPremierProps) {
  const introRef = useRef<HTMLDivElement>(null);
  const boxSectionRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLElement>(null);
  const uid = useId();
  const reduceMotion = useReducedMotion();

  // Observe the stationary box, not its moving text, so the entrance
  // does not repeatedly trigger itself at the viewport boundary.
  const boxInView = useInView(boxRef, { once: false, amount: 0.15 });
  const visible = reduceMotion || boxInView;

  const { scrollYProgress: introProgress } = useScroll({
    target: introRef,
    offset: ["start start", "center start"],
  });
  const scale = useTransform(introProgress, [0, 1], [1.12, 0.4]);

  const { scrollYProgress: colorProgress } = useScroll({
    target: boxSectionRef,
    offset: ["start 85%", "start 30%"],
  });
  const backgroundColor = useTransform(colorProgress, [0, 1], ["#15110D", "#EDE2CD"]);
  const color = useTransform(colorProgress, [0, 1], ["#EAE3CB", "#15110D"]);

  return (
    <motion.section
      aria-labelledby={`${uid}-heading`}
      className="relative isolate w-full bg-[#15110D] text-[#EAE3CB]"
      style={{
        backgroundColor: reduceMotion ? "#EDE2CD" : backgroundColor,
        color: reduceMotion ? "#15110D" : color,
      }}
    >
      <div
        ref={introRef}
        className="relative flex min-h-[85svh] items-center justify-center overflow-hidden px-6 py-24 md:min-h-[90svh] md:px-12 md:py-28 lg:px-[6.65vw] lg:py-36"
        style={reduceMotion ? { backgroundColor: "#15110D", color: "#EAE3CB" } : undefined}
      >
        <motion.div
          className="mx-auto w-full max-w-[1720px] text-center"
          style={{ scale: reduceMotion ? 1 : scale, transformOrigin: "50% 50%" }}
        >
          <p className="mb-9 flex items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B79150] md:mb-12 md:text-xs">
            <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]" />
            Why Premier
          </p>
          <h2
            id={`${uid}-heading`}
            className="text-[clamp(2.5rem,5.6vw,7rem)] font-normal leading-[1.1] tracking-[-0.04em] [text-wrap:balance]"
            style={headingFont}
          >
            <span className="block">When the stakes are highest, only</span>{" "}
            <span className="block">Premier <em className="font-normal text-[#B79150]">can be trusted.</em></span>
          </h2>
          <p className="mx-auto mt-8 max-w-[1100px] text-base leading-7 opacity-80 [text-wrap:balance] md:mt-12 md:text-xl md:leading-8 lg:mt-14 lg:text-2xl lg:leading-9">
            The chosen mobility partner for institutions that cannot afford mistakes.
          </p>
          <div aria-hidden="true" className="mx-auto mt-12 h-px w-20 bg-[#B79150] md:mt-16 md:w-24" />
        </motion.div>
      </div>

      <div ref={boxSectionRef} className="px-6 pb-16 pt-10 md:px-12 md:pb-24 md:pt-16 lg:px-[6.65vw]">
        <section
          ref={boxRef}
          aria-labelledby={`${uid}-dc-heading`}
          className="relative isolate mx-auto w-full max-w-[1600px] bg-[#15110D] text-[#EAE3CB]"
          style={{ clipPath: "inset(0)" }}
        >
          {/* Keep the image and both overlays in the same stationary layer.
              Never transform this layer or the section containing it. */}
          <div className={`pointer-events-none inset-0 -z-10 ${reduceMotion ? "absolute" : "fixed"}`}>
            <Image
              src={imageSrc}
              alt="The US Capitol in Washington DC, seen from the west front"
              fill
              sizes="100vw"
              className="object-cover object-center"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-black/60" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/15" />
          </div>

          <div className="relative flex min-h-[400px] items-center px-7 py-14 md:min-h-[440px] md:px-14 md:py-16 lg:px-20">
            <motion.div
              className="mx-auto w-full max-w-[1150px]"
              initial={false}
              animate={{ y: visible ? 0 : 40, opacity: visible ? 1 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.9, ease }}
            >
              <h3
                id={`${uid}-dc-heading`}
                className="max-w-[1000px] text-[clamp(2rem,3.4vw,3.5rem)] font-normal leading-[1.12] tracking-[-0.035em] [text-wrap:balance]"
                style={headingFont}
              >
                Washington, D.C. Our home. Where it all began.
              </h3>
              <p className="mt-6 max-w-[1100px] text-base leading-7 text-[#EAE3CB]/90 md:text-xl md:leading-8">
                One Suburban. One founder. A city he learned street by street; first on a delivery bike, then opening doors at one of Washington&apos;s most storied hotels.
              </p>
              <div className="mt-12 flex w-full justify-center md:mt-14">
                <a
                  href={contactHref}
                  className="inline-flex min-h-14 max-w-full items-center justify-center border border-[#B79150] bg-[#B79150] px-6 py-4 text-center text-sm font-medium leading-6 text-[#15110D] transition-colors hover:border-[#F6F1E7] hover:bg-[#F6F1E7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EAE3CB] motion-reduce:transition-none md:text-base"
                >
                  Washington taught us to serve. Everything we promise elsewhere, we proved here first.
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
    </motion.section>
  );
}
