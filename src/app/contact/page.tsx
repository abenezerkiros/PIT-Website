import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Booking from "@/components/Booking copy";

const SITE = "https://www.pitdrives.com";
const PAGE_URL = `${SITE}/contact`;
const MAP_URL = "https://maps.app.goo.gl/RPR8BWbtPZzaEvzL8";
const BOOKING_URL = "https://book.mylimobiz.com/v4/pittransportation";
const title = "Contact Premier | Washington DC Chauffeur Service";
const description =
  "Call Premier's Washington DC chauffeur service 24 hours a day at +1-888-412-9150, or email info@pitdrives.com.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    url: PAGE_URL,
    title,
    description,
    siteName: "Premier International Transportation",
    images: [{ url: `${SITE}/hero.jpg`, alt: "Premier International Transportation" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE}/hero.jpg`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: title,
      description,
      isPartOf: { "@id": `${SITE}/#website` },
      about: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Contact Premier", item: PAGE_URL },
      ],
    },
  ],
};

const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bba77d]";

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h16m-6-6 6 6-6 6"} />
    </svg>
  );
}

function ContactLink({ label, href, children }: {
  label: string; href: string; children: ReactNode;
}) {
  return (
    <div className="border-t border-white/15 py-6">
      <dt className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#c8b28c]">{label}</dt>
      <dd>
        <a href={href} className={`inline-flex max-w-full items-center gap-4 text-xl leading-relaxed text-white transition-colors hover:text-[#dfbf84] motion-reduce:transition-none sm:text-2xl ${focus}`}>
          <span className="break-words">{children}</span><Arrow diagonal />
        </a>
      </dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="bg-[#eee7d8] text-[#20201d]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

        <section aria-labelledby="contact-page-heading" className="relative bg-[#111310] px-6 pb-14 pt-8 text-white md:px-[72px] md:pb-20">
          <div className="mx-auto max-w-[1280px]">
            <nav aria-label="Breadcrumb" className="mb-12 flex items-center gap-3 text-xs text-white/55 md:mb-16">
              <a href="/" className={`hover:text-white ${focus}`}>Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contact</span>
            </nav>

            <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
              <div>
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-[#c8b28c]">Here, whenever you need us</p>
                <h1 id="contact-page-heading" className="text-[clamp(3.5rem,7vw,6.5rem)] font-normal leading-[1.02] tracking-[-0.045em]">Contact Premier</h1>
                <p className="mt-7 max-w-[580px] text-lg leading-[1.85] text-white/75 md:text-xl">
                  Whether it&apos;s one car for a single guest or every movement for a group, we&apos;re here day and night. Call us any time, write to us, or send your request below and we&apos;ll handle the rest.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
                  <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-14 items-center justify-between gap-8 border border-[#957e5e] bg-[#957e5e] px-7 py-4 text-sm font-medium uppercase tracking-[0.08em] text-white transition-colors hover:border-[#ad9061] hover:bg-[#ad9061] motion-reduce:transition-none ${focus}`}>
                    Reserve now <Arrow />
                  </a>
                  <a href="#contact" className={`inline-flex min-h-11 items-center gap-3 text-sm text-[#d4bf9a] underline decoration-[#957e5e]/60 underline-offset-8 hover:text-white ${focus}`}>
                    Send your request <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </div>

              <dl className="min-w-0 lg:pt-2">
                <ContactLink label="Call us, 24 hours a day" href="tel:+18884129150">+1-888-412-9150</ContactLink>
                <div className="grid gap-x-7 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <ContactLink label="Office" href="tel:+12029990346">(202) 999-0346</ContactLink>
                  <ContactLink label="Email" href="mailto:info@pitdrives.com">info@pitdrives.com</ContactLink>
                </div>
                <div className="border-t border-white/15 pt-6">
                  <dt className="mb-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#c8b28c]">Address</dt>
                  <dd>
                    <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex items-start gap-5 text-base leading-7 text-white/75 transition-colors hover:text-white motion-reduce:transition-none ${focus}`}>
                      <span>1250 Connecticut Ave NW Ste 700<br />Washington, DC 20036</span><Arrow diagonal />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section aria-labelledby="contact-map-heading" className="px-6 py-10 md:px-[72px] md:py-14">
          <div className="mx-auto max-w-[1280px]">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="contact-map-heading" className="text-2xl font-normal tracking-[-0.02em] md:text-3xl">At home in Washington.</h2>
              <a href={MAP_URL} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-3 text-sm text-[#715c39] underline underline-offset-4 hover:text-black ${focus}`}>
                Open in Google Maps <Arrow diagonal />
              </a>
            </div>
            <div className="overflow-hidden border border-[#bba77d]/45 bg-[#ded8cb]">
              <iframe
                title="Map showing Premier's office at 1250 Connecticut Avenue NW, Washington, DC"
                src="https://maps.google.com/maps?q=1250%20Connecticut%20Ave%20NW%20Ste%20700%2C%20Washington%2C%20DC%2020036&z=16&output=embed"
                width="100%"
                height="340"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block h-[280px] w-full border-0 md:h-[340px]"
              />
            </div>
          </div>
        </section>

        {/* Reuses the homepage form, its own #contact anchor, and submission logic. */}
        <Booking />
      </main>
      <Footer />
    </>
  );
}
