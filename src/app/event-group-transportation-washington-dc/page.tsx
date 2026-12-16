import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventInquiry from "@/components/inquiries/EventInquiry";

const url = "https://www.pitdrives.com/event-group-transportation-washington-dc";
const title = "Event & Group Transportation in Washington, DC | Premier";
const description = "Corporate event and group transportation in Washington, DC: chauffeured sedans, SUVs, Sprinters and coaches, planned as one movement around your budget.";
const bookingUrl = "https://book.mylimobiz.com/v4/pittransportation";
const images = { hero: "/professional-male-bus-driver-standing-in-front-of-a-bus.jpg", fleet: "/fleet.webp", washington: "/capital-hill.jpg" };

export const metadata: Metadata = {
  title, description,
  alternates: { canonical: url },
  openGraph: {
    type: "website", url, title, description,
    siteName: "Premier International Transportation", locale: "en_US",
    images: [{ url: `https://www.pitdrives.com${images.hero}`, alt: "Premier International Transportation" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`https://www.pitdrives.com${images.hero}`] },
};

const faqs = [
  { question: "What kinds of events do you arrange transportation for?", answer: "Corporate events and galas, conferences, offsites, board dinners, Hill days, delegations and group visits. Our event transportation services reach across DC, Maryland and Northern Virginia." },
  { question: "Can you handle executive cars and group vehicles for the same event?", answer: "Yes. Our group transportation services put sedans and SUVs for executives and larger vehicles for the group into one plan, on one quote." },
  { question: "How far ahead should we book?", answer: "As early as you can, especially for the big DC weeks. Call us to hear what’s still open." },
  { question: "Do you book cars for someone else, like a speaker or an executive?", answer: "Yes, and assistants and planners often do. Send the traveler’s name, flight and where they’re headed, or share this page so guests can book their own cars." },
];
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: title, description,
      isPartOf: { "@id": "https://www.pitdrives.com/#website" },
      about: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Service", "@id": `${url}#service`, name: "Event and Group Transportation in Washington, DC", url, description,
      serviceType: "Chauffeured event and group transportation",
      provider: { "@id": "https://www.pitdrives.com/#organization" },
      areaServed: ["Washington, DC", "Northern Virginia", "Maryland"],
      audience: { "@type": "Audience", audienceType: "Event planners, executive assistants, associations, embassies, international organizations and sponsors" } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.pitdrives.com/" },
      { "@type": "ListItem", position: 2, name: "Event & Group Transportation", item: url },
    ] },
  ],
};

const shell = "mx-auto w-full max-w-[1440px] px-6 md:px-12 xl:px-[72px]";
const heading = "text-[clamp(2.2rem,4vw,4rem)] font-normal leading-[1.08] tracking-[-0.035em] [text-wrap:balance]";
const body = "text-base leading-8 md:text-lg md:leading-8";
const textLink = "underline decoration-[#B79150]/50 underline-offset-4 transition-colors hover:text-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
const goldButton = "inline-flex min-h-12 items-center justify-center gap-5 border border-[#B79150] bg-[#B79150] px-6 py-3 text-center text-sm font-medium text-black transition-colors hover:bg-[#A3823D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150]";
function Arrow() { return <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>; }
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-[#A3823D]">{children}</p>;
}
function InquiryButton({ children }: { children: ReactNode }) {
  return <a href="#contact" className={goldButton}>{children}<Arrow /></a>;
}
function ReserveLink() {
  return <p className="mt-6 text-sm leading-7 text-white/65">Only need one car? Book it online. <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="ml-1 inline-block text-[#B79150] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B79150]">Reserve a car <span aria-hidden="true">↗</span></a></p>;
}

export default function EventGroupTransportationPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="bg-[#EDE2CD] text-[#191b19]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />

        {/* An editorial hero: the message leads; photography has its own generous space. */}
        <section aria-labelledby="event-group-heading" className="relative isolate overflow-hidden bg-[#15110D] text-white">
          <div className="absolute inset-0 -z-10 lg:left-[43%]">
            <Image src={images.hero} alt="professional male bus driver standing in front of a bus.jpg" fill priority sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover object-center" />
            <div className="absolute inset-0 bg-[#15110D]/65 lg:bg-[#15110D]/25" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-[#15110D] via-[#15110D]/20 to-transparent lg:block" />
          </div>
          <div className={`${shell} relative pb-14 pt-8 md:pb-20`}>
            <nav aria-label="Breadcrumb" className="mb-14 flex flex-wrap gap-2 text-xs leading-6 text-white/65 md:mb-20">
              <a href="/" className="hover:text-white">Home</a><span aria-hidden="true">/</span><span aria-current="page">Event &amp; Group Transportation</span>
            </nav>
            <div className="max-w-[730px] lg:max-w-[650px]">
              <p className="mb-6 text-xs uppercase tracking-[0.24em] text-[#B79150]">Washington, DC · Maryland · Northern Virginia</p>
              <h1 id="event-group-heading" className="text-[clamp(2.6rem,5.5vw,5.1rem)] font-normal leading-[1.02] tracking-[-0.04em] [text-wrap:balance]">Event and Group Transportation in Washington, DC</h1>
              <p className="mt-7 max-w-[560px] text-xl leading-8 text-[#EAE3CB] md:text-2xl md:leading-9">Chauffeured cars for one speaker or the whole room, planned around the budget you&apos;ve set.</p>
              <p className={`mt-5 max-w-[530px] text-white/75 ${body}`}>At Premier International Transportation, a Washington chauffeur company, we arrange the cars for conferences, galas, offsites and delegations.</p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <InquiryButton>Tell us about your event</InquiryButton>
                <a href="tel:+18884129150" className="inline-flex min-h-12 items-center px-2 text-sm text-white underline decoration-white/40 underline-offset-4 hover:text-[#B79150]">Call +1-888-412-9150</a>
              </div>
              <ReserveLink />
            </div>
            <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-6 text-xs uppercase tracking-[0.15em] text-white/70 md:mt-20">
              <span>One considered plan</span><span>One all-inclusive quote</span><span>One Client Experience Lead</span>
            </div>
          </div>
        </section>

        <section className={`${shell} grid gap-8 py-16 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <div><Eyebrow>The whole day, considered</Eyebrow><h2 className={heading}>Every car for your event, arranged as one plan</h2></div>
          <div className={`space-y-5 text-black/70 ${body}`}>
            <p>A DC event is rarely one ride. Your CEO lands the night before, speakers cross from three hotels to the Convention Center for the keynote, and the board dinner in Georgetown runs late.</p>
            <p>We line it all up together, from flights into <a href="/airport-car-service" className={textLink}>Reagan National, Dulles and BWI</a> to cars for principals, Sprinters for the team, and Mini Buses or coaches when everyone moves at once.</p>
          </div>
        </section>

        <section className="border-y border-[#CEC4AF] bg-[#F6F1E7] py-16 md:py-24">
          <div className={shell}>
            <Eyebrow>From the first conversation</Eyebrow>
            <h2 className={`${heading} max-w-[780px]`}>How we plan corporate event transportation</h2>
            <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-10">
              <article className="border-t border-[#B79150]/40 pt-7">
                <h3 className="text-3xl leading-tight">Planned around your budget</h3>
                <p className={`mt-5 text-black/70 ${body}`}>Give us the figure you have in mind and we&apos;ll do the math. One all-inclusive quote shows the whole plan before you approve anything, with one invoice and nothing added later.</p>
              </article>
              <article className="border-t border-[#B79150]/40 pt-7">
                <h3 className="text-3xl leading-tight">Sized to the real day</h3>
                <p className={`mt-5 text-black/70 ${body}`}>Registrations are rarely the final count. One conference we worked with booked buses for around 200 people, far fewer rode, and nothing was left for the SUVs its executives needed.</p>
                <p className={`mt-4 text-black/70 ${body}`}>So we also check hotels, the schedule and arrival flights, and size the plan to the day you&apos;ll really have.</p>
              </article>
              <article className="border-t border-[#B79150]/40 pt-7">
                <h3 className="text-3xl leading-tight">One person who knows your event</h3>
                <p className={`mt-5 text-black/70 ${body}`}>A single Client Experience Lead stays with your event from the first call to the last drop-off, and a coordinator is on site on the day itself. When the schedule shifts, and in DC it usually does, the cars shift too.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="bg-[#15110D] py-16 text-white md:py-24">
          <div className={shell}>
            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-[780px]"><Eyebrow>A vehicle for every movement</Eyebrow><h2 className={heading}>Group transportation vehicles, from sedans to coaches</h2></div>
              <a href="/#fleet" className="inline-flex min-h-12 w-fit shrink-0 items-center gap-6 border-b border-[#B79150] py-3 text-sm text-[#B79150] hover:text-white">See our vehicles<Arrow /></a>
            </div>
            <div className="relative mt-10 aspect-[3/2] overflow-hidden md:aspect-[2.2/1]">
              <Image src={images.fleet} alt="A line of black vehicles, including Mercedes Sprinters, Cadillac Escalades, a Mercedes S-Class and a coach" fill sizes="(min-width: 1440px) 1296px, 100vw" className="object-cover" />
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              <article><h3 className="text-3xl"><a href="/executives" className="decoration-[#B79150]/50 underline-offset-4 hover:underline">Executive sedans and SUVs</a></h3><p className={`mt-4 text-white/70 ${body}`}>For principals, speakers, board members and VIP guests, by the trip or by the hour, from a Mercedes-Benz S-Class to a Cadillac Escalade.</p></article>
              <article><h3 className="text-3xl">Sprinters and Mini Buses</h3><p className={`mt-4 text-white/70 ${body}`}>For teams and small groups going between hotels, sessions and dinners.</p></article>
              <article><h3 className="text-3xl">Coaches</h3><p className={`mt-4 text-white/70 ${body}`}>For large group transportation, when the whole group needs to be in one place at one time.</p></article>
            </div>
          </div>
        </section>

        <section className={`${shell} grid gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-20`}>
          <div><Eyebrow>For the person behind the plan</Eyebrow><h2 className={heading}>Group transportation in Washington, DC, for the people who book it</h2><p className={`mt-7 text-black/70 ${body}`}>The person booking the cars is rarely the one riding in them, so we plan with the booker in mind.</p></div>
          <ul className={`divide-y divide-[#CEC4AF] border-y border-[#CEC4AF] ${body}`}>
            <li className="py-5"><strong className="font-medium">Event planners</strong> who want every movement handled within the client&apos;s budget.</li>
            <li className="py-5"><strong className="font-medium">Executive assistants</strong> booking the executive&apos;s car, the team&apos;s Sprinter and the dinner pickup in one call.</li>
            <li className="py-5"><strong className="font-medium">Associations</strong> planning annual meetings, Hill days and member receptions.</li>
            <li className="py-5"><a href="/diplomatic" className={textLink}>Embassies and international organizations</a> hosting delegations and official visits.</li>
            <li className="py-5"><strong className="font-medium">Sponsors</strong> at someone else&apos;s DC conference, looking after their own people all week.</li>
          </ul>
        </section>

        {/* Fixed desktop background; no extra scroll controller. Overlay covers the section itself. */}
        <section className="relative isolate overflow-hidden bg-[#15110D] text-white" style={{ clipPath: "inset(0)" }}>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 lg:fixed">
            <Image src={images.washington} alt="The US Capitol in Washington DC, seen from the west front" fill sizes="100vw" className="object-cover object-center" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#15110D]/75" />
          <div className={`${shell} grid gap-8 py-20 md:py-28 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24`}>
            <div><p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#B79150]">Our home. Your advantage.</p><h2 className={heading}>We know how DC moves</h2></div>
            <div className={`space-y-5 text-white/85 ${body}`}>
              <p>Washington has motorcades, security zones around the White House and the Capitol, state visits, and nights like the Tree Lighting on the Ellipse.</p>
              <p>Street closures are often announced only days ahead. We watch for them, route around what&apos;s announced, and move the meeting points if something changes.</p>
              <p>We also settle in advance where your group loads, whether at the Convention Center, the Reagan Building or Gaylord National Harbor.</p>
              <p>For the biggest weeks, like TRB at the Convention Center in January, we keep a page with dates, entrances and airport drive times.</p>
            </div>
          </div>
        </section>

        <section className={`${shell} grid gap-8 py-16 md:py-24 lg:grid-cols-2 lg:gap-20`}>
          <div><Eyebrow>The impression matters</Eyebrow><h2 className={heading}><a href="/corporate" className="decoration-[#B79150]/40 underline-offset-8 hover:underline">Corporate event transportation, start to finish</a></h2></div>
          <div className={body}><p className="text-black/70">At a corporate event, the cars are part of the impression. Every plan has spare time built in, so executives arrive composed at a two-day offsite in Arlington, a client dinner at the Wharf or a full conference week.</p><p className="mt-6">Planning a wedding or a private celebration instead? See <a href="/events" className={textLink}>Events &amp; Celebrations</a>.</p></div>
        </section>

        <section className="border-t border-[#CEC4AF] py-16 md:py-24">
          <div className={`${shell} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
            <div><Eyebrow>Before we begin</Eyebrow><h2 className={heading}>What planners ask us about event and group transportation</h2></div>
            <div className="divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">
              {faqs.map(({ question, answer }) => <details key={question} className="group py-5"><summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B79150] [&::-webkit-details-marker]:hidden">{question}<span aria-hidden="true" className="shrink-0 text-2xl font-light text-[#A3823D] group-open:rotate-45">+</span></summary><p className={`mt-4 pr-6 text-black/70 ${body}`}>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bg-[#15110D] py-14 text-white md:py-20">
          <div className={`${shell} flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between`}>
            <div className="max-w-[650px]"><h2 className={heading}>Tell us about your event</h2><p className={`mt-5 text-white/75 ${body}`}>Send your dates, venues, hotels and a rough headcount, and someone from our team will reply with a few questions and a first plan.</p></div>
            <div className="lg:max-w-[360px]"><InquiryButton>Start your event inquiry</InquiryButton><a href="tel:+18884129150" className="mt-4 block w-fit py-2 text-sm text-[#B79150] underline underline-offset-4">Call +1-888-412-9150</a><ReserveLink /></div>
          </div>
        </section>

        {/* Reuses the existing Firebase + Resend form and its date selectors. */}
        <div className="[&>section]:scroll-mt-28 [&>section]:bg-[#F6F1E7] [&>section>div>div:last-child]:bg-[#15110D] [&_option]:bg-[#15110D]">
          <EventInquiry id="event-inquiry" />
        </div>
        <p className={`${shell} pb-10 text-sm leading-6 text-black/55`}>Premier International Transportation is an independent chauffeur company based in Washington, DC.</p>
      </main>
      <Footer />
    </>
  );
}
