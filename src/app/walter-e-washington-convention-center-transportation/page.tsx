import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const url = "https://www.pitdrives.com/walter-e-washington-convention-center-transportation";
const title = "TRB Annual Meeting 2027 Chauffeur | Convention Center DC";
const description = "Chauffeured transportation for the TRB Annual Meeting, January 10 to 14, 2027, at the Walter E. Washington Convention Center, planned around your budget.";
// Publish the Event & Group page first. Use /#contact here until it is live.
const inquiryUrl = "/event-group-transportation-washington-dc#contact";
const bookingUrl = "https://book.mylimobiz.com/v4/pittransportation";
const officialEvent = "https://www.nationalacademies.org/events/887";
const officialTravel = "https://www.nationalacademies.org/events/887/hotels-and-travel-2";
// Existing site assets. Replace with licensed convention-center photography if desired.
const images = { hero: "/EventCoordinator.jpg", city: "/capital-hill.jpg", fleet: "/fleet.webp" };

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, siteName: "Premier International Transportation", locale: "en_US",
    images: [{ url: `https://www.pitdrives.com${images.hero}`, alt: "Premier International Transportation" }] },
  twitter: { card: "summary_large_image", title, description, images: [`https://www.pitdrives.com${images.hero}`] },
};
const schema = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
      isPartOf: { "@id": "https://www.pitdrives.com/#website" }, about: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Service", "@id": `${url}#service`, url, name: "TRB 2027 Chauffeur Service at the Walter E. Washington Convention Center", description,
      provider: { "@id": "https://www.pitdrives.com/#organization" }, serviceType: "Conference chauffeur and group transportation",
      areaServed: ["Washington, DC", "Northern Virginia", "Maryland"],
      audience: { "@type": "Audience", audienceType: "TRB attendees, firms, agencies, exhibitors and corporate travel managers" } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pitdrives.com/" },
      { "@type": "ListItem", position: 2, name: "TRB 2027 Transportation", item: url },
    ] },
  ],
};
const shell = "mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-[72px]";
const heading = "text-[clamp(2.1rem,4vw,3.8rem)] font-normal leading-[1.08] tracking-[-0.035em] [text-wrap:balance]";
const body = "text-base leading-8 md:text-lg md:leading-8";
const link = "underline decoration-[#B79150]/60 underline-offset-4 hover:text-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
const button = "inline-flex min-h-12 items-center justify-center gap-5 border border-[#B79150] bg-[#B79150] px-6 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
function Arrow() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>; }
function Inquiry({ children }: { children: ReactNode }) { return <a href={inquiryUrl} className={button}>{children}<Arrow /></a>; }
function Eyebrow({ children }: { children: ReactNode }) { return <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#A3823D]">{children}</p>; }
const faqs = [
  ["When is the 2027 TRB Annual Meeting?", "Sunday, January 10 to Thursday, January 14, 2027."],
  ["Where is the TRB Annual Meeting held?", "At the Walter E. Washington Convention Center and the connected Marriott Marquis, in downtown DC."],
  ["Which airport is closest to the Washington Convention Center?", "Reagan National (DCA), about 5 miles away. Dulles and BWI are each roughly 30 miles out."],
];

export default function TRBTransportationPage() {
  return <>
    <Navbar />
    <main id="top" className="bg-[#EDE2CD] text-[#191c19]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="trb-heading" className="relative isolate overflow-hidden bg-[#15110D] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-20"><Image src={images.hero} alt="A woman in a blue shirt with a tablet greeting travelers with bags beside a black coach bus" fill priority sizes="100vw" className="object-cover object-center" /></div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#15110D]/70" />
        <div className={`${shell} pb-16 pt-8 md:pb-24`}>
          <nav aria-label="Breadcrumb" className="mb-14 flex flex-wrap gap-2 text-xs leading-6 text-white/65"><a href="/" className="hover:text-white">Home</a><span aria-hidden="true">/</span><span aria-current="page">TRB 2027 Transportation</span></nav>
          <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_0.7fr] lg:gap-16">
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#B79150]">Washington, DC · January 10–14, 2027</p>
              <h1 id="trb-heading" className="max-w-[880px] text-[clamp(2.5rem,5.2vw,5rem)] font-normal leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">TRB 2027 Chauffeur Service at the Walter E. Washington Convention Center</h1>
              <p className="mt-7 max-w-[690px] text-xl leading-8 text-[#EAE3CB] md:text-2xl md:leading-9">Your firm&apos;s TRB week, from the first landing to the last flight out, driven by our chauffeurs.</p>
              <div className={`mt-6 max-w-[660px] space-y-4 text-white/80 ${body}`}>
                <p>Our chauffeurs look after the people TRB brings to Washington each January: agency leaders, consulting and sponsor teams, exhibitors, and the travel managers who arrange their trips.</p>
                <p>Tell us how the week runs and what you&apos;d like to spend, and we&apos;ll match a car to each part of it.</p>
              </div>
              <div className="mt-8"><Inquiry>Plan your team&apos;s week</Inquiry></div>
            </div>
            <aside aria-label="Meeting dates" className="max-w-[380px] border border-white/25 bg-[#15110D]/25 p-7 backdrop-blur-sm lg:mb-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B79150]">The 106th Annual Meeting</p>
              <p className="mt-6 text-6xl tracking-[-0.05em] md:text-7xl" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>10—14</p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em]">January 2027</p>
              <div className="mt-7 border-t border-white/20 pt-6 text-sm leading-7 text-white/75">Five days in Washington.<br />One plan for your whole team.</div>
            </aside>
          </div>
        </div>
      </section>

      <section aria-label="TRB meeting information" className="border-b border-[#CEC4AF] bg-[#F6F1E7] py-10">
        <dl className={`${shell} grid gap-x-12 gap-y-7 md:grid-cols-2 lg:grid-cols-3`}>
          {[
            ["Event", "The 106th TRB Annual Meeting (Transportation Research Board)"],
            ["Dates", "Sunday, January 10 to Thursday, January 14, 2027"],
            ["Venues", "Walter E. Washington Convention Center, 801 Allen Y. Lew Place NW, and the Marriott Marquis, 901 Massachusetts Avenue NW"],
            ["Nearest Metro", "Mt Vernon Sq/7th St-Convention Center (Green and Yellow lines)"],
            ["We plan for", "Firms, agencies and exhibitors, and the people who book for them"],
          ].map(([label,value]) => <div key={label}><dt className="mb-2 text-xs uppercase tracking-[0.17em] text-[#967533]">{label}</dt><dd className="text-sm leading-7 md:text-base">{value}</dd></div>)}
          <div><dt className="mb-2 text-xs uppercase tracking-[0.17em] text-[#967533]">Phone, any hour</dt><dd><a href="tel:+18884129150" className={`text-lg ${link}`}>+1-888-412-9150</a></dd></div>
        </dl>
      </section>

      <section className={`${shell} grid gap-8 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
        <div><Eyebrow>The week behind the meeting</Eyebrow><h2 className={heading}>What TRB week looks like for a firm</h2></div>
        <div className={`space-y-5 text-black/70 ${body}`}>
          <p>Every January, TRB brings <a href={officialEvent} className={link}>thousands of transportation leaders</a> from around the world to DC.</p>
          <p>Sessions, committee meetings and receptions fill the Convention Center and the Marriott Marquis next door, from early morning well into the evening.</p>
          <p>For a firm, that can mean a principal presenting on Monday morning, a partner heading to the Hill between sessions, and departures over three days, all in the first weeks of a new Congress.</p>
        </div>
      </section>

      <section className="bg-[#15110D] py-16 text-white md:py-24">
        <div className={`${shell} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <Eyebrow>From the roster to the road</Eyebrow><h2 className={heading}>Moving a team through TRB week</h2>
            <div className={`mt-7 space-y-5 text-white/75 ${body}`}>
              <p><a href="/corporate" className={link}>Corporate travel managers</a> carry the hard part: people landing at three airports, and leaders due in two places on one afternoon.</p>
              <p>Hand us the roster, flights, hotels and schedule, and we take on the <a href="/event-group-transportation-washington-dc" className={link}>event and group transportation</a> from there.</p>
              <p>Your leaders and clients get their own sedan or SUV with a chauffeur. A Sprinter runs the team between hotel and hall, and a coach takes the whole firm to a shared reception.</p>
              <p>We price the whole week on one all-inclusive quote, built around the budget you give us.</p>
              <p>Your Client Experience Lead builds the week with you, while a coordinator works on site at the Convention Center. If a session overruns or a meeting moves, the cars follow.</p>
            </div>
            <div className="mt-8"><Inquiry>Plan your team&apos;s week</Inquiry></div>
          </div>
          <div>
            <div className="relative aspect-[3/2] overflow-hidden"><Image src={images.fleet} alt="A line of black vehicles, including Mercedes Sprinters, Cadillac Escalades, a Mercedes S-Class and a coach" fill sizes="(min-width: 1440px) 608px, (min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
            <article className="mt-8 border-l border-[#B79150] pl-6 md:pl-8"><h3 className="text-3xl font-normal">Exhibiting at TRB</h3><p className={`mt-4 text-white/75 ${body}`}>Booth teams come in before the doors open and stay long after the hall empties. Share your move-in and move-out times, and we&apos;ll plan the early and late runs around them.</p></article>
          </div>
        </div>
      </section>

      <section className={`${shell} py-16 md:py-24`}>
        <div className="max-w-[830px]"><Eyebrow>Arrivals, considered together</Eyebrow><h2 className={heading}>Getting to the Walter E. Washington Convention Center</h2></div>
        <div className="mt-12 divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">
          <article className="grid gap-3 py-7 md:grid-cols-[0.75fr_1.25fr] md:gap-12"><h3 className="text-2xl md:text-3xl"><a href="/airport-car-service" className={link}>Arriving at Reagan National (DCA)</a></h3><p className={`text-black/70 ${body}`}><a href={officialTravel} className={link}>TRB puts Reagan National</a> about 5 miles and 20 minutes from the meeting, so it&apos;s the easiest arrival for most of your team.</p></article>
          {[
            ["From Dulles (IAD)", "It’s about 29 miles and 50 minutes by TRB’s estimate. You’ll want more time on a January weekday afternoon."],
            ["From BWI", "About 32 miles and an hour. When people arrive at several airports and hours, we line up every pickup together."],
            ["From Union Station", "About 1.2 miles and 10 minutes, handy for anyone arriving by train."],
            ["On Metro", "Mt Vernon Sq/7th St-Convention Center (Green and Yellow lines) is the nearest stop. Red Line riders can walk over from Gallery Place/Chinatown."],
          ].map(([label,text]) => <article key={label} className="grid gap-3 py-7 md:grid-cols-[0.75fr_1.25fr] md:gap-12"><h3 className="text-2xl md:text-3xl">{label}</h3><p className={`text-black/70 ${body}`}>{text}</p></article>)}
        </div>
        <p className="mt-5 text-sm leading-6 text-black/55">Distances and travel times are TRB&apos;s estimates. Allow extra time for traffic and winter conditions.</p>
      </section>

      <section className="border-y border-[#CEC4AF] bg-[#F6F1E7] py-16 md:py-20">
        <div className={`${shell} grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><Eyebrow>Between the sessions</Eyebrow><h2 className={heading}>Hotels near the Convention Center</h2></div>
          <div className={`space-y-5 text-black/70 ${body}`}><p>The Marriott Marquis links to the Convention Center by an underground concourse, so its guests can reach sessions without stepping outside in January.</p><p>TRB&apos;s room block, booked through its housing bureau, stays open until December 21, 2026, or until it sells out.</p><a href={officialTravel} className={`inline-block text-sm ${link}`}>Check TRB&apos;s latest hotel and housing information <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      {/* Uses the shared site scrolling. The overlay covers the section, not a fixed image wrapper. */}
      <section className="relative isolate overflow-hidden bg-[#15110D] text-white" style={{ clipPath: "inset(0)" }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 lg:fixed"><Image src={images.city} alt="" fill sizes="100vw" className="object-cover object-center" /></div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#15110D]/75" />
        <div className={`${shell} grid gap-8 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#B79150]">From the first session to the last reception</p><h2 className={heading}>Drop-off, parking and evenings during TRB</h2></div>
          <div className={`space-y-5 text-white/85 ${body}`}>
            <p>The street outside was renamed Allen Y. Lew Place in 2023. TRB lists the entrance as Allen Y. Lew Place NW/Mt. Vernon Place NW, so give guests both names.</p>
            <p>There&apos;s no public parking in the building, and TRB points drivers to the garages nearby.</p>
            <p>Before each day starts, we&apos;ll agree with you where every car will wait, so your people walk out of a session knowing where to go.</p>
            <p>Evenings take the most planning, with a reception at the Marquis, dinner in Penn Quarter or Georgetown, and hotels scattered across downtown, so we map them first.</p>
          </div>
        </div>
      </section>

      <section className={`${shell} py-16 md:py-24`}>
        <Eyebrow>A single journey. Or the entire week.</Eyebrow><h2 className={heading}>Book your TRB transportation</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col items-start border border-[#CEC4AF] p-7 md:p-10"><h3 className="text-3xl font-normal md:text-4xl">A car for one or two people</h3><p className={`mb-8 mt-5 text-black/70 ${body}`}>Use our online booking, or call <a href="tel:+18884129150" className={link}>+1-888-412-9150</a> at any hour.</p><a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={`${button} mt-auto`}>Reserve a car<Arrow /></a></article>
          <article className="flex flex-col items-start bg-[#15110D] p-7 text-white md:p-10"><h3 className="text-3xl font-normal md:text-4xl">A full team, or a week of hosting</h3><p className={`mb-8 mt-5 text-white/75 ${body}`}>Send the team list and your session schedule. We&apos;ll come back with the whole week mapped out and costed.</p><div className="mt-auto"><Inquiry>Send us your TRB schedule</Inquiry></div></article>
        </div>
        <div className="mt-10 grid gap-4 border-l-2 border-[#B79150] pl-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:pl-8"><h2 className="text-3xl font-normal">Arranging cars for your executives?</h2><p className={`text-black/70 ${body}`}>Give us each person&apos;s name, flight and hotel, and the confirmation lands in your inbox. Or pass this page around, so each person books their own car.</p></div>
      </section>

      <section className="border-t border-[#CEC4AF] pb-16 pt-14 md:pb-20">
        <div className={`${shell} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><Eyebrow>Before you arrive</Eyebrow><h2 className={heading}>TRB 2027 at the Convention Center: quick answers</h2></div>
          <div className="divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">{faqs.map(([question,answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B79150] [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="shrink-0 text-2xl text-[#A3823D] group-open:rotate-45">+</span></summary><p className={`mt-4 pr-6 text-black/70 ${body}`}>{answer}</p></details>)}</div>
        </div>
        <p className={`${shell} mt-12 text-sm leading-7 text-black/55`}>Premier is an independent chauffeur company and isn&apos;t connected to the Transportation Research Board, the National Academies, Events DC or the Marriott Marquis. Event details come from public announcements. Dates and published travel estimates were checked on December 4, 2026; please check the <a href={officialEvent} className={link}>official meeting information</a> again close to the date.</p>
      </section>
    </main>
    <Footer />
  </>;
}
