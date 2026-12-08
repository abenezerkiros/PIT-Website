"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";

type Category = "All" | "Individual Travel" | "Group Travel";

type Vehicle = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bestFor: string;
  category: Exclude<Category, "All">;
  image: string;
  passengers: string;
  suitcases: number;
  carryOns?: number;
};

// Update these paths to match your vehicle images in /public.
const vehicles: Vehicle[] = [
  {
    id: "s-class",
    name: "Mercedes-Benz S-Class",
    tagline: "The Pinnacle of Private Travel",
    description:
      "The most elite sedan in our fleet. Absolute privacy, silence, and executive-grade comfort.",
    bestFor: "High-security transfers, CEO travel, diplomatic missions.",
    category: "Individual Travel",
    image: "/mercedes-s-class.png",
    passengers: "1–2",
    suitcases: 2,
    carryOns: 2,
  },
  {
    id: "escalade",
    name: "Cadillac Escalade",
    tagline: "The Commanding SUV",
    description:
      "Presence and protection, with the space and elevation of a full-size vehicle.",
    bestFor: "Executive mobility, entertainment, family travel.",
    category: "Individual Travel",
    image: "/cadillac-escalade.png",
    passengers: "1–5",
    suitcases: 5,
    carryOns: 3,
  },
  {
    id: "suburban",
    name: "Chevy Suburban",
    tagline: "The Discreet Protector",
    description:
      "Favored by security teams for its capability and low profile. Spacious, secure, unshakeable.",
    bestFor: "Security details, support vehicles, long-distance transfers.",
    category: "Individual Travel",
    image: "/chevy-suburban.png",
    passengers: "1–5",
    suitcases: 5,
    carryOns: 3,
  },
  {
    id: "e-class",
    name: "Mercedes E-Class",
    tagline: "The Quiet Professional",
    description:
      "A classic European sedan. Clean, comfortable, and understated.",
    bestFor: "Business travel, point-to-point transfers, concierge service.",
    category: "Individual Travel",
    image: "/mercedes-e-class.png",
    passengers: "1–2",
    suitcases: 2,
    carryOns: 2,
  },
  {
    id: "sprinter",
    name: "Mercedes Sprinter Van",
    tagline: "The Mobile Boardroom",
    description:
      "Configured for group productivity or group comfort. Ample luggage, flexible seating.",
    bestFor: "Corporate roadshows, delegations, production teams.",
    category: "Group Travel",
    image: "/sprinter-van.png",
    passengers: "13",
    suitcases: 10,
  },
  {
    id: "mini-bus-24",
    name: "24-Passenger Mini Bus",
    tagline: "The Coordinated Movement",
    description:
      "When an entire group must arrive together, on time, and in order.",
    bestFor: "Corporate events, conferences, group airport transfers.",
    category: "Group Travel",
    image: "/mini-bus.png",
    passengers: "24",
    suitcases: 28,
  },
  {
    id: "mini-bus",
    name: "28-Passenger Mini Bus",
    tagline: "The Coordinated Movement",
    description:
      "When an entire group must arrive together, on time, and in order.",
    bestFor: "Corporate events, conferences, group airport transfers.",
    category: "Group Travel",
    image: "/mini-bus.png",
    passengers: "28",
    suitcases: 30,
  },
  {
    id: "bus",
    name: "40-Passenger Bus",
    tagline: "The Command Carrier",
    description:
      "Built for scale, and for the kind of logistics that make a large event feel effortless.",
    bestFor: "Corporate events, conferences, wedding parties.",
    category: "Group Travel",
    image: "/mini-bus.png",
    passengers: "40",
    suitcases: 45,
  },
  {
    id: "coach",
    name: "55-Passenger Coach Bus",
    tagline: "The Full Assembly",
    description:
      "For multi-day programs and full delegations that move together from arrival to departure.",
    bestFor: "Full delegations, conference shuttles, multi-day programs.",
    category: "Group Travel",
    image: "/charter-bus.png",
    passengers: "55",
    suitcases: 60,
  },
];

const categories: Category[] = [
  "All",
  "Individual Travel",
  "Group Travel",
];

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`size-5 ${className}`}
    >
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

function CapacityIcon({ kind }: { kind: "passengers" | "suitcases" | "carryOns" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      {kind === "passengers" ? (
        <>
          <circle cx="9" cy="7" r="3" />
          <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 13a5 5 0 0 1 3 5v3" />
        </>
      ) : kind === "suitcases" ? (
        <>
          <rect x="5" y="7" width="14" height="14" rx="2" />
          <path d="M9 7V3h6v4M9 11v6M15 11v6M8 21v1M16 21v1" />
        </>
      ) : (
        <>
          <rect x="6" y="10" width="12" height="11" rx="2" />
          <path d="M10 10V3h4v7M6 14h12M9 21v1M15 21v1" />
        </>
      )}
    </svg>
  );
}

function VehicleCapacity({ vehicle }: { vehicle: Vehicle }) {
  const capacities = [
    { kind: "passengers" as const, value: vehicle.passengers, label: "Passengers" },
    { kind: "suitcases" as const, value: vehicle.suitcases, label: "Suitcases" },
    ...(vehicle.carryOns === undefined
      ? []
      : [{ kind: "carryOns" as const, value: vehicle.carryOns, label: "Carry-ons" }]),
  ];

  return (
    <ul aria-label="Vehicle capacity" className="mt-3 flex flex-wrap items-center gap-1.5">
      {capacities.map(({ kind, value, label }) => (
        <li
          key={kind}
          aria-label={`${value} ${label.toLowerCase()}`}
          title={`${value} ${label.toLowerCase()}`}
          className="inline-flex items-center bg-[#A3823D] px-2 py-1 text-white"
        >
          <span className="flex items-center justify-center gap-1.5">
            <CapacityIcon kind={kind} />
            <span className="text-xs font-normal leading-4 tabular-nums">{value}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const [hovered, setHovered] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const detailsId = useId();
  const open = hovered || expanded;

  return (
    <article
      className={`relative isolate flex min-w-0 snap-start snap-always flex-col overflow-hidden border bg-[#EEEDE9] transition-colors duration-500 motion-reduce:transition-none ${open ? "border-[#B79150]/20 text-[#EAE3CB]" : "border-transparent text-[#15110D]"}`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
    >
      {/* The dark panel rises over the image, instead of swapping backgrounds. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[#211B15] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{ transform: open ? "translateY(0)" : "translateY(101%)" }}
      />
      <div className="relative z-20 px-6 pt-7 sm:px-8 sm:pt-8">
        <p className="mb-3 text-[10px] uppercase tracking-[0.2em] opacity-75">{vehicle.category}</p>
        <h3 className="text-[clamp(1.65rem,2.4vw,2.6rem)] font-normal leading-[1.15] tracking-[-0.025em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>{vehicle.name}</h3>
        <VehicleCapacity vehicle={vehicle} />
      </div>

      {/* Image and details share a grid cell. Their natural heights reserve enough
          room for either state, avoiding cropped vehicles or overflowing copy. */}
      <div className="grid flex-1 px-5 pt-7 sm:px-8">
        <div aria-hidden={open} className="relative col-start-1 row-start-1 min-h-[240px] w-full self-stretch sm:min-h-[300px]">
          <Image src={vehicle.image} alt={vehicle.name} fill sizes="(min-width: 1720px) 700px, (min-width: 1024px) 43vw, calc(100vw - 96px)" className="object-contain object-center p-2" />
        </div>
        <div
          id={detailsId}
          aria-hidden={!open}
          className={`relative z-20 col-start-1 row-start-1 self-end py-6 transition-[opacity,transform,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none motion-reduce:delay-0 motion-reduce:transform-none ${open ? "visible translate-y-0 opacity-100 delay-[180ms]" : "invisible translate-y-6 opacity-0 delay-0"}`}
          style={{ pointerEvents: open ? "auto" : "none" }}
        >
          <p className="text-2xl italic leading-snug text-[#B79150] md:text-3xl" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>{vehicle.tagline}</p>
          <div aria-hidden="true" className="my-5 h-px w-12 bg-[#B79150]" />
          <p className="text-sm leading-7 text-[#EAE3CB] md:text-base">{vehicle.description}</p>
          <p className="mb-3 mt-6 text-[10px] uppercase tracking-[0.2em] text-[#B79150]">Best for</p>
          <p className="text-sm leading-6 text-[#EAE3CB]/85">{vehicle.bestFor}</p>
        </div>
      </div>
      <div className="relative z-20 flex justify-end px-6 pb-6 pt-3 sm:px-8">
        <button type="button" aria-expanded={open} aria-controls={detailsId} aria-label={`${open ? "Hide" : "View"} details for ${vehicle.name}`}
          onClick={() => { if (open) { setExpanded(false); setHovered(false); } else setExpanded(true); }}
          className="min-h-11 border border-[#B79150] px-4 py-2 text-xs tracking-wide transition-colors hover:bg-[#B79150] hover:text-[#15110D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none">
          {open ? "Hide details" : "View details"}
        </button>
      </div>
    </article>
  );
}

function FleetBrowser() {
  const [category, setCategory] = useState<Category>("All");
  const [position, setPosition] = useState({ index: 0, end: false });
  const trackRef = useRef<HTMLDivElement>(null);
  const uid = useId();
  const items = category === "All" ? vehicles : vehicles.filter(vehicle => vehicle.category === category);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () => {
      const first = track.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
      const index = Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / step)));
      setPosition({ index, end: track.scrollLeft >= track.scrollWidth - track.clientWidth - 2 });
    };
    const reset = () => { track.scrollTo({ left: 0, behavior: "instant" }); update(); };
    reset();
    track.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(reset);
    observer.observe(track);
    return () => { observer.disconnect(); track.removeEventListener("scroll", update); };
  }, [category]);

  const move = (direction: number) => {
    const track = trackRef.current;
    const first = track?.firstElementChild as HTMLElement | null;
    if (!track || !first) return;
    const step = first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    const maxIndex = Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step));
    const target = Math.max(0, Math.min(maxIndex, Math.round(track.scrollLeft / step) + direction));
    track.scrollTo({ left: target * step, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };

  return <>
    <div className="mb-7 mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between md:mt-16">
      <div role="group" aria-label="Filter vehicles by travel type" className="flex flex-wrap gap-2">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={`min-h-11 border px-4 py-3 text-[10px] font-medium uppercase tracking-[0.07em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] md:px-5 md:text-xs ${category === item ? "border-[#EAE3CB] bg-[#EAE3CB] text-[#15110D]" : "border-[#EAE3CB]/15 text-[#EAE3CB] hover:border-[#B79150]"}`}>{item}</button>)}
      </div>
      <div className="flex shrink-0 items-center gap-3">
        <span aria-live="polite" aria-atomic="true" className="mr-2 text-xs tracking-[0.16em] text-[#B79150]"><span className="sr-only">First visible vehicle </span>{String(position.index + 1).padStart(2,"0")} / {String(items.length).padStart(2,"0")}</span>
        {([-1,1] as const).map(direction => <button key={direction} type="button" aria-controls={`${uid}-track`} aria-label={direction < 0 ? "Previous vehicle" : "Next vehicle"} onClick={() => move(direction)} disabled={direction < 0 ? position.index === 0 : position.end} className="flex size-11 items-center justify-center rounded-full bg-[#EAE3CB] text-[#9E1A17] transition-colors hover:bg-[#B79150] disabled:cursor-default disabled:opacity-35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none"><Arrow className={direction < 0 ? "rotate-180" : ""} /></button>)}
      </div>
    </div>
    <div role="region" aria-roledescription="carousel" aria-label="Premier fleet">
      <div id={`${uid}-track`} ref={trackRef} tabIndex={0} aria-label="Vehicles; use left and right arrows to browse"
        onKeyDown={event => { if (event.target === event.currentTarget && (event.key === "ArrowLeft" || event.key === "ArrowRight")) { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}
        className="grid auto-cols-[100%] grid-flow-col items-stretch gap-6 overflow-x-auto overscroll-x-contain snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] lg:auto-cols-[calc((100%-24px)/2)]">
        {items.map(vehicle => <VehicleCard key={`${category}-${vehicle.id}`} vehicle={vehicle} />)}
      </div>
    </div>
  </>;
}

export default function HomeFleet() {
  const uid = useId();
  return (
    <section id="fleet" aria-labelledby={`${uid}-heading`} className="w-full bg-[#15110D] pt-20 text-[#EAE3CB] md:pt-24 lg:pt-28">
      <div className="mx-auto max-w-[1720px] px-6 md:px-12 lg:px-[6.1vw]">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="mb-6 flex items-center justify-center gap-3 text-[10px] font-medium uppercase tracking-[0.25em] text-[#B79150]"><span aria-hidden="true" className="size-[6px] rounded-full bg-[#9E1A17]" />Our vehicles</p>
          <h2 id={`${uid}-heading`} className="text-[clamp(2.5rem,5vw,6rem)] font-normal leading-[1.08] tracking-[-0.04em]" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>Our world class <em className="font-normal text-[#B79150]">fleet.</em></h2>
          <p className="mt-6 text-base leading-7 text-[#EAE3CB]/85 md:text-lg">Chosen for the journey. Prepared before you arrive.</p>
        </div>
        <FleetBrowser />
      </div>
      <div className="mt-12 border-t border-[#EAE3CB]/15 md:mt-16">
        <div className="mx-auto flex max-w-[1720px] flex-col items-start justify-between gap-8 px-6 py-14 md:px-12 md:py-20 lg:flex-row lg:items-center lg:gap-12 lg:px-[6.1vw]">
          <p className="max-w-[750px] text-2xl leading-[1.35] tracking-[-0.02em] md:text-3xl" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>Not sure which vehicle is right for your journey? A Client Experience Lead will help you choose.</p>
          <a href="tel:+18884129150" className="inline-flex min-h-14 max-w-full shrink-0 items-center justify-between gap-5 border border-[#B79150] px-5 py-3 text-sm leading-6 transition-colors hover:bg-[#211B15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none">
            <span>Ask us which vehicle is right · <span className="whitespace-nowrap">+1 888 412 9150</span></span>
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#EAE3CB] text-[#9E1A17]"><Arrow /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
