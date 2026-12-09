"use client";

import { useId } from "react";
import Image from "next/image";

const partners: { src: string; name: string; href: string | null }[] = [
  { src: "/Partnerlogo1.jpeg", name: "The Jefferson, Washington DC logo", href: "https://www.jeffersondc.com/" },
  { src: "/Partnerlogo2.png", name: "Motion Picture Association of America logo", href: "https://www.motionpictures.org/" },
  { src: "/Partnerlogo3.png", name: "Bio logo", href: "https://www.bio.org/" },
  { src: "/Partnerlogo4.png", name: "Thurgood Marshall College Fund logo", href: "https://tmcf.org/" },
  { src: "/Partnerlogo5.png", name: "NAACP logo", href: "https://naacp.org/" },
  { src: "/Partnerlogo6.png", name: "Quill Creative Event Design logo", href: "https://qceventdesign.com/" },
  { src: "/Partnerlogo7.png", name: "Caterpillar logo", href: "https://www.caterpillar.com/" },
  { src: "/Partnerlogo8.png", name: "Hartbeat logo", href: "https://www.hartbeat.com/" },
];

export default function HomePartners() {
  const uid = useId();

  return (
    <section
      id="partners"
      aria-labelledby={`${uid}-heading`}
      className="w-full overflow-hidden bg-[#Fff] py-16 text-[#15110D] md:py-24"
    >
      <div className="mx-auto max-w-[1920px] px-6 md:px-12 lg:px-[6.65vw]">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="mb-8 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#B79150] md:mb-10 md:text-xs">
            <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]" />
            Partners
          </p>
          <h2
            id={`${uid}-heading`}
            className="text-[clamp(2rem,3.2vw,3.75rem)] font-normal leading-[1.13] tracking-[-0.035em] [text-wrap:balance]"
            style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            The institutions that trust us with the world&apos;s most important{" "}
            <em className="font-normal text-[#B79150]">journeys.</em>
          </h2>
        </div>

        <div
          className="partners-window relative mx-auto mt-12 max-w-[1100px] overflow-hidden md:mt-16"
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
                {partners.map(partner => {
                  const logo = (
                    <Image
                      src={partner.src}
                      alt={copy === 0 ? partner.name : ""}
                      fill
                      sizes="(min-width: 768px) 180px, 130px"
                      className="object-contain mix-blend-multiply"
                    />
                  );
                  return partner.href ? (
                    <a
                      key={partner.src}
                      href={partner.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={copy === 1 ? -1 : undefined}
                      aria-label={`${partner.name.replace(/ logo$/, "")} website (opens in a new tab)`}
                      className="partner-card relative block shrink-0 overflow-hidden rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#9E1A17]"
                    >
                      {logo}
                    </a>
                  ) : (
                    <div key={partner.src} className="partner-card relative shrink-0 overflow-hidden">
                      {logo}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .partners-window {
          --card-width: 130px;
          --card-gap: clamp(48px, 6vw, 80px);
        }
        .partners-window::before,
        .partners-window::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          width: 10%;
          z-index: 1;
          pointer-events: none;
        }
        .partners-window::before {
          left: 0;
          background: linear-gradient(to right, #fff, transparent);
        }
        .partners-window::after {
          right: 0;
          background: linear-gradient(to left, #fff, transparent);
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
          height: var(--card-width);
        }
        .partners-window:hover .partners-track,
        .partners-window:focus-within .partners-track {
          animation-play-state: paused;
        }
        @keyframes home-partners-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (min-width: 768px) {
          .partners-window { --card-width: 180px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .partners-track { width: 100%; animation: none; }
          .partners-group {
            width: 100%;
            flex-wrap: wrap;
            justify-content: center;
            gap: 32px;
            padding-right: 0;
          }
          .partners-group[aria-hidden="true"] { display: none; }
          .partners-window::before,
          .partners-window::after { display: none; }
        }
      `}</style>
    </section>
  );
}
