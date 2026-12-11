"use client";

import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";

const occasions = [
  {
    name: "Executive Mobility",
    href: "/executives",
    eyebrow: "When you lead.",
    headline:
      "A chauffeur who works as an extension of your detail, so your day moves exactly as planned.",
    details: [
      "Primary and follow vehicles, moving as one",
      "Your chauffeur’s details, 24 hours ahead",
      "Every movement watched live, delays flagged early",
    ],
  },
  {
    name: "Hotel Partnerships",
    href: "/hotels",
    eyebrow: "When you host.",
    headline:
      "For hotels: your concierge, carried all the way to the curb and back.",
    details: [
      "Chauffeurs who adopt your house standards",
      "Your concierge alerted when a guest is en route",
      "Preferred-partner rates, agreed in advance",
    ],
  },
  {
    name: "Corporate Mobility",
    href: "/corporate",
    eyebrow: "When the company moves.",
    headline:
      "Roadshows, conferences and itineraries, turned into one composed plan.",
    details: [
      "Itemized proposals before anything is booked",
      "Changes handled as they happen",
      "One clear invoice, no hidden fees",
    ],
  },
  {
    name: "Events & Celebrations",
    href: "/events",
    eyebrow: "When you celebrate.",
    headline:
      "Weddings, galas and life’s defining days, with every guest treated the same.",
    details: [
      "One Client Experience Lead, first call to last guest",
      "An on-site coordinator directing every arrival",
      "Sedans, SUVs, Sprinters and coaches",
    ],
  },
  {
    name: "Diplomatic Mobility",
    href: "/diplomatic",
    eyebrow: "When you represent.",
    headline:
      "Discreet movement, by protocol, for those who represent nations.",
    details: [
      "Movements that follow your mission’s protocol",
      "Chauffeurs briefed before the first movement",
      "Whole delegations moved under one plan",
    ],
  },
] as const;

const headingFont = {
  fontFamily: "var(--font-heading), Georgia, serif",
};

export default function HomeOccasions() {
  const [selected, setSelected] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function handleKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next = index;

    if (event.key === "ArrowDown") {
      next = (index + 1) % occasions.length;
    } else if (event.key === "ArrowUp") {
      next = (index - 1 + occasions.length) % occasions.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = occasions.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  function renderDetails(index: number) {
    const occasion = occasions[index];

    return (
      <>
        <p className="mb-6 text-[11px] font-semibold uppercase leading-6 tracking-[0.22em] text-[#9E1A17] md:text-xs">
          {occasion.eyebrow}
        </p>

        <h3
          className="text-[clamp(1.7rem,2vw,2.4rem)] font-normal leading-[1.3] tracking-[-0.015em]"
          style={headingFont}
        >
          {occasion.headline}
        </h3>

        <ul className="mt-7 border-t border-[#A3823D]/40">
          {occasion.details.map((detail) => (
            <li
              key={detail}
              className="flex items-start gap-4 border-b border-[#A99B7D]/35 py-4 text-sm leading-7 text-[#59412E] md:text-base lg:py-5 lg:text-lg"
            >
              <span aria-hidden="true" className="text-[#A3823D]">
                —
              </span>
              <span>{detail}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8 lg:pt-20">
          <Link
            href={occasion.href}
            aria-label={`Explore ${occasion.name}`}
            className="group flex min-h-12 items-center justify-between gap-4 text-sm font-medium leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17] md:text-base"
          >
            <span className="hidden sm:block">Explore</span>
            <span>{occasion.name}</span>

            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#9E1A17] text-[#F6F1E7] transition-colors group-hover:bg-[#7C1512] motion-reduce:transition-none">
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
                <path d="M7 17 17 7M7 7h10v10" />
              </svg>
            </span>
          </Link>
        </div>
      </>
    );
  }

  return (
    <section
      id="services"
      aria-labelledby={`${uid}-heading`}
      className="w-full bg-[#EDE2CD] py-20 text-[#15110D] md:py-24 lg:py-32"
      style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}
    >
      <div className="mx-auto max-w-[1920px] px-6 md:px-12 lg:px-[6.3vw]">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-[#A3823D] md:text-xs">
          <span
            aria-hidden="true"
            className="size-[7px] shrink-0 rounded-full bg-[#9E1A17]"
          />
          The occasions
        </p>

        <div className="mb-10 grid items-start gap-6 lg:mb-16 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <h2
            id={`${uid}-heading`}
            className="text-[clamp(2.6rem,4.6vw,5.5rem)] font-normal leading-[1.1] tracking-[-0.04em]"
            style={headingFont}
          >
            Every occasion,{" "}
            <em className="font-normal text-[#A3823D]">arranged.</em>
          </h2>

          <p className="max-w-[570px] text-lg leading-[1.65] text-[#59412E] md:text-xl lg:justify-self-end lg:text-2xl">
            One person or a whole delegation. Tell us what today is.
          </p>
        </div>

        {/* Mobile accordion */}
        <div className="border-t border-[#A99B7D]/40 lg:hidden">
          {occasions.map((occasion, index) => {
            const isOpen = selected === index;

            return (
              <div
                key={occasion.href}
                className="border-b border-[#A99B7D]/40"
              >
                <h3>
                  <button
                    type="button"
                    id={`${uid}-mobile-title-${index}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-mobile-panel-${index}`}
                    onClick={() => setSelected(isOpen ? -1 : index)}
                    className={`flex min-h-[72px] w-full items-center justify-between gap-4 py-5 text-left text-2xl font-normal leading-[1.2] tracking-[-0.02em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9E1A17] ${
                      isOpen ? "text-[#15110D]" : "text-[#59412E]"
                    }`}
                    style={headingFont}
                  >
                    <span>{occasion.name}</span>

                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="shrink-0 text-[#9E1A17]"
                    >
                      <path d="M5 12h14" />
                      {!isOpen && <path d="M12 5v14" />}
                    </svg>
                  </button>
                </h3>

                <div
                  id={`${uid}-mobile-panel-${index}`}
                  role="region"
                  aria-labelledby={`${uid}-mobile-title-${index}`}
                  hidden={!isOpen}
                >
                  <div className="mb-5 flex flex-col bg-[#F6F1E7] p-6 sm:p-8">
                    {renderDetails(index)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Original desktop layout */}
        <div className="hidden items-start gap-[4.4vw] lg:grid lg:grid-cols-[1.14fr_1fr]">
          <div
            role="tablist"
            aria-label="Choose your occasion"
            aria-orientation="vertical"
            className="border-t border-[#A99B7D]/40"
          >
            {occasions.map((occasion, index) => {
              const isSelected = (selected < 0 ? 0 : selected) === index;

              return (
                <button
                  key={occasion.href}
                  ref={(element) => {
                    tabs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${index}`}
                  aria-controls={`${uid}-panel-${index}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelected(index)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  className={`flex min-h-[68px] w-full items-center justify-between gap-4 border-b border-[#A99B7D]/40 py-6 text-left text-[clamp(1.5rem,2.35vw,2.8rem)] font-normal leading-[1.2] tracking-[-0.02em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E1A17] motion-reduce:transition-none ${
                    isSelected
                      ? "text-[#15110D]"
                      : "text-[#A39986] hover:text-[#59412E]"
                  }`}
                  style={headingFont}
                >
                  <span>{occasion.name}</span>
                  <span
                    aria-hidden="true"
                    className={`size-[9px] shrink-0 rounded-full bg-[#9E1A17] ${
                      isSelected ? "opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="grid bg-[#F6F1E7]">
            {occasions.map((occasion, index) => {
              const isSelected = (selected < 0 ? 0 : selected) === index;

              return (
                <div
                  key={occasion.href}
                  role="tabpanel"
                  id={`${uid}-panel-${index}`}
                  aria-labelledby={`${uid}-tab-${index}`}
                  aria-hidden={!isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  className={`col-start-1 row-start-1 flex min-h-[560px] min-w-0 flex-col p-[3vw] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#9E1A17] ${
                    isSelected
                      ? "visible"
                      : "invisible pointer-events-none"
                  }`}
                >
                  {renderDetails(index)}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}