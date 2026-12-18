import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const url = "https://www.pitdrives.com/washington-hilton-transportation";
const title = "NACo 2027 Chauffeur | Washington Hilton Car Service";
const description = "Chauffeur service for the 2027 NACo Legislative Conference, Feb 20 to 23 at the Washington Hilton, for county officials, Hill meetings and airport runs.";
const pageHeading = "NACo Legislative Conference Chauffeur Service at the Washington Hilton";
const inquiryUrl = "/event-group-transportation-washington-dc#contact";
const bookingUrl = "https://book.mylimobiz.com/v4/pittransportation";
const officialEvent = "https://www.naco.org/event/2027-naco-legislative-conference";

// Reuse the event, Capitol and fleet photography from the existing site.
const images = { hero: "/EventCoordinator.jpg", city: "/capital-hill.jpg", fleet: "/fleet.webp" };

export const metadata: Metadata = {
  title: { absolute: title }, description, alternates: { canonical: url },
  openGraph: { type: "website", url, title, description, siteName: "Premier International Transportation", locale: "en_US",
    images: [{ url: `https://www.pitdrives.com${images.hero}`, alt: "Premier International Transportation" }] },
  twitter: { card: "summary_large_image", title, description, images: [`https://www.pitdrives.com${images.hero}`] },
};
const faqs = [
  ["When is the 2027 NACo Legislative Conference?", "February 20 to 23, 2027, with an optional pre-conference day on February 19."],
  ["Where is the NACo Legislative Conference held?", "The Washington Hilton, 1919 Connecticut Avenue NW."],
  ["Which Metro station is nearest the Washington Hilton?", "Dupont Circle, on the Red Line."],
];

const schema = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "FAQPage", "@id": `${url}#faq`, isPartOf: { "@id": `${url}#webpage` },
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text },
      })),
    },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
      isPartOf: { "@id": "https://www.pitdrives.com/#website" }, about: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Service", "@id": `${url}#service`, url, name: pageHeading, description,
      provider: { "@id": "https://www.pitdrives.com/#organization" }, serviceType: "Conference chauffeur and group transportation",
      areaServed: ["Washington, DC", "Northern Virginia", "Maryland"],
      audience: { "@type": "Audience", audienceType: "County officials, county staff, state associations, partners and sponsors" } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pitdrives.com/" },
      { "@type": "ListItem", position: 2, name: "NACo 2027 Transportation", item: url },
    ] },
  ],
};
const shell = "mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-[72px]";
const heading = "text-[clamp(2.1rem,4vw,3.8rem)] font-normal leading-[1.08] tracking-[-0.035em] [text-wrap:balance]";
const body = "text-base leading-8 md:text-lg md:leading-8";
const link = "underline decoration-[#B79150]/60 underline-offset-4 hover:text-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
const button = "inline-flex min-h-12 items-center justify-center gap-5 border border-[#B79150] bg-[#B79150] px-6 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
function Arrow() { return <svg aria-hidden="true" className="shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>; }
function Inquiry({ children }: { children: ReactNode }) { return <a href={inquiryUrl} className={button}>{children}<Arrow /></a>; }
function Eyebrow({ children }: { children: ReactNode }) { return <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#876522]">{children}</p>; }
export default function NACoTransportationPage() {
  return <>
    <Navbar />
    <main id="top" className="bg-[#EDE2CD] text-[#15110D]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

      <section aria-labelledby="naco-heading" className="relative isolate overflow-hidden bg-[#15110D] text-white">
        <div aria-hidden="true" className="absolute inset-0 -z-20"><Image src={images.hero} alt="A woman in a blue shirt with a tablet greeting travelers with bags beside a black coach bus" fill priority sizes="100vw" className="object-cover object-center" /></div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#15110D]/70" />
        <div className={`${shell} pb-16 pt-8 md:pb-24`}>
          <nav aria-label="Breadcrumb" className="mb-14 flex flex-wrap gap-2 text-xs leading-6 text-white/65"><a href="/" className="hover:text-white">Home</a><span aria-hidden="true">/</span><span aria-current="page">NACo 2027 Transportation</span></nav>
          <div className="grid items-end gap-12 lg:grid-cols-[1.6fr_0.7fr] lg:gap-16">
            <div>
              <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#B79150]">Washington, DC · February 20–23, 2027</p>
              <h1 id="naco-heading" className="max-w-[880px] text-[clamp(2.5rem,5.2vw,5rem)] font-normal leading-[1.04] tracking-[-0.04em] [text-wrap:balance]">{pageHeading}</h1>
              <p className="mt-7 max-w-[690px] text-xl leading-8 text-[#EAE3CB] md:text-2xl md:leading-9">Your county’s week, from Connecticut Avenue to Capitol Hill.</p>
              <div className={`mt-6 max-w-[660px] space-y-4 text-white/80 ${body}`}>
                <p>Premier International Transportation, a chauffeur company based in Washington, DC, looks after county delegations from touchdown at Reagan National to the last Hill meeting.</p>
                <p>Send the meeting schedule and your travel budget, and we’ll fit the week’s cars to both.</p>
              </div>
              <div className="mt-8"><Inquiry>Plan your delegation’s week</Inquiry></div>
            </div>
            <aside aria-label="Meeting dates" className="max-w-[380px] border border-white/25 bg-[#15110D]/25 p-7 backdrop-blur-sm lg:mb-2">
              <p className="text-xs uppercase tracking-[0.2em] text-[#B79150]">NACo Legislative Conference</p>
              <p className="mt-6 text-6xl tracking-[-0.05em] md:text-7xl" style={{ fontFamily: "var(--font-heading), Georgia, serif" }}>20–23</p>
              <p className="mt-3 text-sm uppercase tracking-[0.2em]">February 2027</p>
              <div className="mt-7 border-t border-white/20 pt-6 text-sm leading-7 text-white/75">Washington Hilton<br />Optional pre-conference · February 19</div>
            </aside>
          </div>
        </div>
      </section>

      <section aria-label="NACo conference information" className="border-b border-[#CEC4AF] bg-[#F6F1E7] py-10">
        <dl className={`${shell} grid gap-x-12 gap-y-7 md:grid-cols-2 lg:grid-cols-3`}>
          {[
            ["Event", "2027 NACo Legislative Conference (National Association of Counties)"],
            ["Dates", "Saturday, February 20 to Tuesday, February 23, 2027, plus an optional pre-conference day on Friday, February 19"],
            ["Venue", "Washington Hilton, 1919 Connecticut Avenue NW, Washington, DC 20009"],
            ["Metro stop", "Dupont Circle (Red Line)"],
            ["Built for", "County officials and their staff, state associations, and the partners and sponsors hosting them"],

          ].map(([label,value]) => <div key={label}><dt className="mb-2 text-xs uppercase tracking-[0.17em] text-[#967533]">{label}</dt><dd className="text-sm leading-7 md:text-base">{value}</dd></div>)}
          <div><dt className="mb-2 text-xs uppercase tracking-[0.17em] text-[#967533]">Day or night, call</dt><dd><a href="tel:+18884129150" className={`text-lg ${link}`}>+1-888-412-9150</a></dd></div>
        </dl>
      </section>

      <section className={`${shell} grid gap-8 py-16 md:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
        <div><Eyebrow>Beyond the conference</Eyebrow><h2 className={heading}>Why NACo week reaches Capitol Hill</h2></div>
        <div className={`space-y-5 text-black/70 ${body}`}>
          <p>Nearly 2,000 elected and appointed county officials come to DC each year for <a href={officialEvent} className={link}>NACo’s Legislative Conference</a>, and the Washington Hilton hosts the sessions.</p>
          <p>Many delegations also meet their own members of Congress while in town, and in past years the conference has closed with a day on Capitol Hill.</p>
          <p>The Hilton sits north of Dupont Circle, about three miles by car from the Capitol. In morning traffic that drive is slow going, so it’s the leg we plan most carefully.</p>
        </div>
      </section>

      <section className="bg-[#15110D] py-16 text-white md:py-24">
        <div className={`${shell} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#B79150]">Delegation travel</p><h2 className={heading}>Moving a county delegation</h2>
            <div className={`mt-7 space-y-5 text-white/75 ${body}`}>
              <p>County staff and association planners usually book for the whole group. Tell us who’s coming, when they land and which meetings they have. Each official can have a sedan or SUV and chauffeur of their own.</p>
              <p>When the delegation moves together, a Sprinter keeps everyone in one vehicle, and a coach does the same for a large state association.</p>
              <p>You’ll get one all-in price for the week, shaped around your figure. Your Client Experience Lead plans it with you, and a coordinator is on the ground for your Hill meetings.</p>

            </div>
            <div className="mt-8"><Inquiry>Plan your delegation’s week</Inquiry></div>
          </div>
          <div>
            <div className="relative aspect-[3/2] overflow-hidden"><Image src={images.fleet} alt="A line of black vehicles, including Mercedes Sprinters, Cadillac Escalades, a Mercedes S-Class and a coach" fill sizes="(min-width: 1440px) 608px, (min-width: 1024px) 45vw, 100vw" className="object-cover" /></div>
            <p className={`mt-8 border-l border-[#B79150] pl-6 text-white/85 md:pl-8 ${body}`}>
              Hosting officials as a sponsor? See our <a href="/corporate" className={link}>corporate chauffeur service</a>. Planning something else? Start with <a href="/event-group-transportation-washington-dc" className={link}>event and group transportation</a>.
            </p>
          </div>
        </div>
      </section>

      <section className={`${shell} py-16 md:py-24`}>
        <div><Eyebrow>Arrivals</Eyebrow><h2 className={heading}>Getting to the Washington Hilton</h2></div>
        <div className="mt-12 divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">
          {[
            { label: "Flying into Reagan National (DCA)", text: "Just across the river in Arlington, it’s the closest airport and usually the easiest arrival." },
            { label: "From Dulles (IAD) and BWI", text: <>Both are a longer drive in. If your group is split across airports, we match a chauffeur to each flight. See our <a href="/airport-car-service" className={link}>airport car service</a> for more.</> },
            { label: "Taking the Metro", text: "Dupont Circle, on the Red Line, is the nearest stop, about 0.4 miles from the hotel." },
          ].map(({ label, text }) => (
            <article key={label} className="grid gap-3 py-7 md:grid-cols-[0.75fr_1.25fr] md:gap-12">
              <h3 className="text-2xl md:text-3xl">{label}</h3>
              <p className={`text-black/70 ${body}`}>{text}</p>
            </article>
          ))}

        </div>

      </section>

      <section className="border-y border-[#CEC4AF] bg-[#F6F1E7] py-16 md:py-20">
        <div className={`${shell} grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><Eyebrow>At the venue</Eyebrow><h2 className={heading}>Hotel block and parking at the Hilton</h2></div>
          <div className={`space-y-5 text-black/70 ${body}`}>
            <p>NACo’s hotel block closes on Wednesday, January 20, 2027. Hotel details arrive with your registration confirmation.</p>
            <p>The Hilton’s self-park garage is open 24 hours, but its 6-foot-4-inch ceiling keeps Sprinters and coaches out, so we plan group drop-offs and pickups at the hotel entrance.</p>
          </div>
        </div>
      </section>

      {/* Uses the shared site scrolling. The overlay covers the section, not a fixed image wrapper. */}
      <section className="relative isolate overflow-hidden bg-[#15110D] text-white" style={{ clipPath: "inset(0)" }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 motion-safe:lg:fixed"><Image src={images.city} alt="" fill sizes="100vw" className="object-cover object-center" /></div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#15110D]/75" />
        <div className={`${shell} grid gap-8 py-20 md:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#B79150]">Capitol Hill</p><h2 className={heading}>Between meetings on the Hill</h2></div>
          <div className={`space-y-5 text-white/85 ${body}`}>
            <p>The House office buildings, Rayburn, Longworth and Cannon, sit along Independence Avenue south of the Capitol. The Senate’s, Russell, Dirksen and Hart, are on Constitution Avenue to the north.</p>
            <p>Meetings there often run long, and there may be several in a day. We time each car to where and when a meeting ends, so the next ride is arranged before your officials step out.</p>
            <p>Security screening takes time too, so the day’s first meeting gets a cushion, most of all on the busiest days of conference week.</p>

          </div>
        </div>
      </section>

      <section className={`${shell} py-16 md:py-24`}>
        <Eyebrow>A single journey. Or the entire week.</Eyebrow><h2 className={heading}>Choose how to book</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="flex flex-col items-start border border-[#CEC4AF] p-7 md:p-10"><h3 className="text-3xl font-normal md:text-4xl">One official, or a small party</h3><p className={`mb-8 mt-5 text-black/70 ${body}`}>Book online, or call us at <a href="tel:+18884129150" className={link}>+1-888-412-9150</a>.</p><a href={bookingUrl} target="_blank" rel="noopener noreferrer" className={`${button} mt-auto`}>Reserve a car<Arrow /></a></article>
          <article className="flex flex-col items-start bg-[#15110D] p-7 text-white md:p-10"><h3 className="text-3xl font-normal md:text-4xl">The full delegation</h3><p className={`mb-8 mt-5 text-white/75 ${body}`}>Share the roster and Hill schedule, and we’ll reply with a plan for the week that fits your budget.</p><div className="mt-auto"><Inquiry>Send your delegation’s schedule</Inquiry></div></article>
        </div>
        <div className="mt-10 grid gap-4 border-l-2 border-[#B79150] pl-6 md:grid-cols-[0.8fr_1.2fr] md:gap-12 md:pl-8"><h2 className="text-3xl font-normal">Arranging cars on behalf of your officials?</h2><p className={`text-black/70 ${body}`}>County staff often book for the officials they travel with. Send each person’s name, flight, hotel and meetings, and we’ll confirm it all back to you. Officials can also book <a href={bookingUrl} className={link}>directly here</a>.</p></div>
      </section>

      <section id="faq" className="border-t border-[#CEC4AF] pb-16 pt-14 md:pb-20">
        <div className={`${shell} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24`}>
          <div><Eyebrow>Before you arrive</Eyebrow><h2 className={heading}>NACo at the Washington Hilton: what county staff ask</h2></div>
          <div className="divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">{faqs.map(([question,answer]) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B79150] [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="shrink-0 text-2xl text-[#A3823D] group-open:rotate-45">+</span></summary><p className={`mt-4 pr-6 text-black/70 ${body}`}>{answer}</p></details>)}</div>
        </div>
        <p className={`${shell} mt-12 text-sm leading-7 text-black/55`}><em>Premier is an independent chauffeur company and isn’t connected to the National Association of Counties or the Washington Hilton. Event details come from public announcements, were last checked on November 24, 2026, and are checked again close to the date.</em></p>
      </section>
    </main>
    <Footer />
  </>;
}
