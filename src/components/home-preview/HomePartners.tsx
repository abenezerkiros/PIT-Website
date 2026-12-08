"use client";

import { useId } from "react";
import Image from "next/image";

const partners = [
  { src: "/Partnerlogo1.jpeg", name: "The Jefferson, Washington DC logo" },
  { src: "/Partnerlogo2.png", name: "Motion Picture Association of America logo" },
  { src: "/Partnerlogo3.png", name: "Bio logo" },
  { src: "/Partnerlogo4.png", name: "Thurgood Marshall College Fund logo" },
  { src: "/Partnerlogo5.png", name: "NAACP logo" },
  { src: "/Partnerlogo6.png", name: "QC monogram logo" },
  { src: "/Partnerlogo7.png", name: "Caterpillar logo" },
  { src: "/Partnerlogo8.png", name: "Hartbeat logo" },
];

export default function HomePartners() {
  const uid = useId();

  return (
    <section
      id="partners"
      aria-labelledby={`${uid}-heading`}
      className="w-full overflow-hidden bg-[#15110D] py-20 text-[#EAE3CB] md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1920px] px-6 md:px-12 lg:px-[6.65vw]">
        <div className="mx-auto max-w-[1360px] text-center">
          <p className="mb-8 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B79150] md:mb-10 md:text-xs">
            <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]" />
            Partners
          </p>
          <h2
            id={`${uid}-heading`}
            className="text-[clamp(2.25rem,4vw,5rem)] font-normal leading-[1.13] tracking-[-0.035em] [text-wrap:balance]"
            style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            The institutions that trust us with the world&apos;s most important{" "}
            <em className="font-normal text-[#B79150]">journeys.</em>
          </h2>
        </div>

        <div
          className="partners-window relative mt-12 overflow-hidden md:mt-16 lg:mt-24"
          role="region"
          aria-label="Our partners — hover or focus to pause scrolling"
          tabIndex={0}
        >
          <div className="partners-track flex w-max">
            {[0, 1].map(copy => (
              <div
                key={copy}
                className="partners-group flex shrink-0 items-center"
                aria-hidden={copy === 1 ? true : undefined}
              >
                {partners.map(partner => (
                  <div key={partner.src} className="partner-card relative shrink-0 overflow-hidden bg-[#F6F1E7]">
                    <Image
                      src={partner.src}
                      alt={copy === 0 ? partner.name : ""}
                      fill
                      sizes="(min-width: 1920px) 400px, (min-width: 1024px) 22vw, (min-width: 640px) 44vw, 72vw"
                      className="object-contain p-6 mix-blend-multiply md:p-8"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .partners-window {
          --card-width: min(72vw, 300px);
          --card-gap: 16px;
        }
        .partners-window:focus-visible {
          outline: 2px solid #b79150;
          outline-offset: 6px;
        }
        .partners-track {
          animation: home-partners-scroll 36s linear infinite;
        }
        .partners-group {
          gap: var(--card-gap);
          padding-right: var(--card-gap);
        }
        .partner-card {
          width: var(--card-width);
          aspect-ratio: 1.76;
        }
        .partners-window:hover .partners-track,
        .partners-window:focus-within .partners-track {
          animation-play-state: paused;
        }
        @keyframes home-partners-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (min-width: 640px) {
          .partners-window {
            --card-width: calc((100vw - 120px) / 2);
            --card-gap: 24px;
          }
        }
        @media (min-width: 1024px) {
          .partners-window {
            --card-width: calc((min(100vw, 1920px) - 13.3vw - 72px) / 4);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .partners-track { width: 100%; animation: none; }
          .partners-group {
            display: grid;
            width: 100%;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 16px;
            padding-right: 0;
          }
          .partner-card { width: 100%; }
          .partners-group[aria-hidden="true"] { display: none; }
        }
        @media (min-width: 1024px) and (prefers-reduced-motion: reduce) {
          .partners-group { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }
      `}</style>
    </section>
  );
}
