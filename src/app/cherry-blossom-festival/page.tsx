import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const url = "https://www.pitdrives.com/dc-events/cherry-blossom-festival";
const title = "Cherry Blossom Festival 2027 Chauffeur | Washington, DC";
const description =
  "The 2027 Cherry Blossom Festival runs March 20 to April 11. Chauffeured cars for visiting clients, boards and groups, with drives timed around the crowds.";
const pageHeading =
  "Chauffeur Service for the 2027 Cherry Blossom Festival in Washington, DC";
const inquiryUrl = "/event-group-transportation-washington-dc#contact";
const bookingUrl = "https://book.mylimobiz.com/v4/pittransportation";
const closuresPost: string | undefined = process.env.STREET_CLOSURES_POST_URL;

// Reuse the event, Capitol and fleet photography from the existing site.
const images = {
  hero: "/EventCoordinator.jpg",
  city: "/capital-hill.jpg",
  fleet: "/fleet.webp",
};

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    url,
    title,
    description,
    siteName: "Premier International Transportation",
    locale: "en_US",
    images: [
      {
        url: `https://www.pitdrives.com${images.hero}`,
        alt: "Premier International Transportation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`https://www.pitdrives.com${images.hero}`],
  },
};
const faqs = [
  [
    "When is the 2027 National Cherry Blossom Festival?",
    "Saturday, March 20 to Sunday, April 11, 2027. The festival says all dates are subject to change.",
  ],
  [
    "When is peak bloom in 2027?",
    "It isn’t known yet. The National Park Service says it usually falls between the last week of March and the first week of April.",
  ],
  ["When is the 2027 Cherry Blossom parade?", "Saturday, April 10, 2027."],
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      isPartOf: { "@id": `${url}#webpage` },
      mainEntity: faqs.map(([name, text]) => ({
        "@type": "Question",
        name,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      isPartOf: { "@id": "https://www.pitdrives.com/#website" },
      about: { "@id": `${url}#service` },
      breadcrumb: { "@id": `${url}#breadcrumb` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      url,
      name: pageHeading,
      description,
      provider: { "@id": "https://www.pitdrives.com/#organization" },
      serviceType: "Festival chauffeur and group transportation",
      areaServed: ["Washington, DC", "Northern Virginia", "Maryland"],
      audience: {
        "@type": "Audience",
        audienceType:
          "Companies and associations hosting clients, boards and visiting groups",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.pitdrives.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cherry Blossom Festival 2027",
          item: url,
        },
      ],
    },
  ],
};
const dates = [
  ["03-20", "Mar 20", "Opening ceremony"],
  ["03-27", "Mar 27", "Blossom Kite Festival"],
  ["04-03", "Apr 03", "Petalpalooza at Navy Yard"],
  ["04-10", "Apr 10", "Cherry Blossom Parade"],
];
function Basin() {
  return (
    <svg viewBox="0 0 500 540" aria-hidden="true" className="basin">
      <defs>
        <clipPath id="spring-frame">
          <path d="M20 515V252a230 230 0 01460 0v263Z" />
        </clipPath>
        <g id="bloom">
          {[0, 72, 144, 216, 288].map((n) => (
            <path
              key={n}
              transform={`rotate(${n})`}
              d="M0 1Q-14-14-4-19L0-16 4-19Q14-14 0 1"
              fill="currentColor"
              stroke="#B79150"
              strokeWidth=".65"
            />
          ))}
          <circle r="3.4" fill="#9E1A17" />
        </g>
      </defs>
      <path
        d="M10 525V252a240 240 0 01480 0v273Z"
        fill="none"
        stroke="#B79150"
      />
      <g clipPath="url(#spring-frame)">
        <rect width="500" height="540" fill="#211c16" />
        <circle cx="204" cy="268" r="118" fill="#A32320" />
        <g fill="none" stroke="#B79150" strokeWidth="1.2">
          <path d="M20 257h120m-80 9h104m145-44h130m-160 9h70M16 380h470M16 388h470" />
          {Array.from({ length: 28 }, (_, i) => (
            <path
              key={i}
              opacity={0.35 + (i % 4) * 0.14}
              d={`M${15 + ((i * 91) % 385)} ${395 + i * 4.5}h${36 + ((i * 23) % 125)}`}
            />
          ))}
        </g>
        <g fill="#B79150">
          {[18, 44, 65, 90, 115, 347, 369, 397, 415, 447, 477].map((x, i) => (
            <circle key={x} cx={x} cy="363" r={19 + ((i * 7) % 16)} />
          ))}
        </g>
        <path d="M0 375h500v11H0" fill="#211c16" />
        <g fill="#EDE2CD" stroke="#211c16" strokeWidth="2">
          <path d="M144 300C160 234 302 234 318 300Z" />
          <path d="M134 296h194v12H134zM141 309h180v60H141z" fill="#B79150" />
          <path d="M149 311h164v57H149z" fill="#211c16" />
          {[142, 157, 175, 196, 217, 238, 259, 280, 299, 313].map((x) => (
            <rect key={x} x={x} y="310" width="9" height="58" />
          ))}
          <path d="M158 310l73-27 73 27ZM165 314h132v5H165ZM133 368h196v6H133ZM124 374h214v6H124ZM113 380h236v6H113Z" />
        </g>
        <path d="M193 304l38-14 38 14Z" fill="#B79150" />
        <path
          d="M490 40Q375 103 322 147T126 178Q274 207 343 154T499 88"
          fill="#B79150"
        />
        <path
          d="M419 98Q399 201 341 242M308 163Q237 150 196 91M396 164l56 43M266 179l-66 45M114 180l107 5"
          fill="none"
          stroke="#B79150"
          strokeWidth="3"
        />
      </g>
      {[
        [405, 82, 1.5],
        [368, 111, 1],
        [332, 141, 1.3],
        [282, 165, 0.9],
        [245, 145, 1.1],
        [219, 120, 0.72],
        [194, 95, 0.57],
        [197, 184, 1],
        [155, 181, 0.8],
        [119, 174, 0.55],
        [209, 216, 0.48],
        [410, 143, 1.1],
        [389, 183, 0.77],
        [364, 215, 1.1],
        [340, 239, 0.43],
        [446, 200, 0.68],
        [325, 108, 0.54],
        [458, 114, 0.85],
        [292, 202, 0.4],
        [83, 219, 0.36],
        [410, 268, 0.38],
        [463, 73, 1.1],
      ].map(([x, y, z], i) => (
        <use
          key={i}
          href="#bloom"
          transform={`translate(${x} ${y}) rotate(${i * 47}) scale(${z})`}
          color={i % 3 === 1 ? "#B79150" : "#F6F1E7"}
        />
      ))}
    </svg>
  );
}
const link = "spring-link";
const button = "spring-button";
const body = "spring-body";
const heading = "spring-heading";
function Arrow() {
  return (
    <svg
      aria-hidden="true"
      className="shrink-0"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}
function Inquiry({ children }: { children: ReactNode }) {
  return (
    <a href={inquiryUrl} className={button}>
      {children}
      <Arrow />
    </a>
  );
}
function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="kicker">{children}</p>;
}
export default function CherryBlossomFestivalPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="spring27">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <style>{css}</style>
        <section className="wrap mast" aria-labelledby="blossom-heading">
          <div>
            <nav aria-label="Breadcrumb">
              <a href="/">Home</a>　/　
              <span aria-current="page">Cherry Blossom Festival 2027</span>
            </nav>
            <Eyebrow>March 20 – April 11, 2027</Eyebrow>
            <h1 id="blossom-heading">
              Chauffeur Service for the 2027 <em>Cherry Blossom Festival</em> in
              Washington, DC
            </h1>
            <p className="intro">
              Your visitors come to see the blossoms, and we look after every
              drive in between.
            </p>
            <Inquiry>Plan your guests’ visit</Inquiry>
          </div>
          <Basin />
        </section>
        <section className="ink" aria-label="Festival highlights">
          <ol className="wrap calendar">
            {dates.map(([day, date, name]) => (
              <li key={day}>
                <time dateTime={`2027-${day}`}>{date}</time>
                {name}
              </li>
            ))}
          </ol>
        </section>
        <section className="wrap spread">
          <div>
            <Eyebrow>Washington in spring</Eyebrow>
            <h2>The 2027 National Cherry Blossom Festival</h2>
            <p>
              Every spring, companies and associations host clients and boards
              in Washington, and many of those guests hope to see the trees.
            </p>
            <p>
              Premier International Transportation, a DC chauffeur company,
              drives them from the airport to meetings, dinner, the Tidal Basin
              and home again.
            </p>
            <p>
              Give us the guest list and a figure for the stay, and we’ll shape
              the drives to fit.
            </p>
            <a className={link} href="tel:+18884129150">
              Reach us around the clock: +1-888-412-9150
            </a>
          </div>
          <dl>
            {[
              [
                "Dates",
                "Saturday, March 20 to Sunday, April 11, 2027 (the festival says all dates are subject to change)",
              ],
              [
                "Where",
                "The Tidal Basin and the National Mall, with events across the city",
              ],
              [
                "Good for",
                "Companies and associations hosting clients, boards and visiting groups, and the assistants who book for them",
              ],
              [
                "Peak bloom",
                "Usually between the last week of March and the first week of April, says the National Park Service",
              ],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section className="paper">
          <div className="wrap center">
            <Eyebrow>Peak bloom</Eyebrow>
            <h2>
              Three weeks when the Mall belongs to <em>the blossoms</em>
            </h2>
            <p>
              For three weeks each spring, the Tidal Basin and the Mall turn
              into one of the busiest corners of DC. Even guests who skip the
              trees will feel it, since the crowds sit beside the monuments,
              federal buildings and{" "}
              <a href="/hotels" className={link}>
                downtown hotels
              </a>
              .
            </p>
            <p>
              <a
                href="https://www.nps.gov/subjects/cherryblossom/bloom-watch.htm"
                className={link}
              >
                The Park Service says
              </a>{" "}
              peak bloom is almost impossible to forecast more than 10 days out,
              so a plan made in February may need to move.
            </p>
          </div>
        </section>
        <section className="ink">
          <div className="wrap spread">
            <div className="photo">
              <Image
                src={images.fleet}
                alt="A line of black vehicles, including Mercedes Sprinters, Cadillac Escalades, a Mercedes S-Class and a coach"
                fill
                sizes="(min-width: 1440px) 608px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <Eyebrow>Group travel</Eyebrow>
              <h2 className={heading}>
                Hosting clients or a visiting group in blossom season
              </h2>{" "}
              <p>
                Picture a board in town for two days,{" "}
                <a href="/corporate" className={link}>
                  a client dinner on the Wharf
                </a>{" "}
                and an evening drive past the Tidal Basin, all in the week
                traffic near the Mall is at its worst.
              </p>
              <p>
                A visiting executive is driven in a sedan or SUV{" "}
                <a href="/airport-car-service" className={link}>
                  from Reagan National to the hotel
                </a>{" "}
                and on to each meeting. When the board or a larger party travels
                together, we’ll bring{" "}
                <a
                  href="/event-group-transportation-washington-dc"
                  className={link}
                >
                  a Sprinter, a Mini Bus or a coach
                </a>
                .
              </p>
              <p>
                {" "}
                Everything sits on a single all-inclusive quote. Your Client
                Experience Lead watches the bloom forecast and talks you through
                any change before the busiest weekend, and on group days a
                coordinator is there in person.
              </p>
              <Inquiry>Plan your guests’ visit</Inquiry>
            </div>
          </div>
        </section>
        <section className="wrap guide">
          <div>
            <Eyebrow>Visiting the Tidal Basin</Eyebrow>
            <h2 className={heading}>Seeing the trees with guests</h2>
          </div>
          <div className="tips">
            {[
              {
                label: "Go early, or go late",
                text: "Crowds are usually thinnest on weekdays, early in the morning and in the early evening. A sunrise or evening cherry blossom tour lets guests see the trees and still keep the day’s meetings.",
              },
              {
                label: "Near the Tidal Basin",
                text: "Parking is tight, and the festival suggests reserving ahead through SpotHero. With a chauffeur, guests step out as close as the day’s closures allow and know where to meet the car again.",
              },
              {
                label: "Metro or a car?",
                text: (
                  <>
                    <a
                      href="https://nationalcherryblossomfestival.org/faqs/"
                      className={link}
                    >
                      The festival’s own FAQ
                    </a>{" "}
                    calls Metro the best way to experience the festival, and for
                    a solo visitor it often is. Clients, older guests and anyone
                    short on time usually find a car easier.
                  </>
                ),
              },
              {
                label: "A cherry blossom bus tour for a group",
                text: (
                  <>
                    The Park Service limits tour bus loading to{" "}
                    <a
                      href="https://www.nps.gov/nama/planyourvisit/gettingaround.htm"
                      className={link}
                    >
                      signed drop-off and pick-up zones
                    </a>
                    , with motorcoach parking at Hains Point and along Ohio
                    Drive SW. Our coach plans start from those zones, so the
                    group knows where to regroup.
                  </>
                ),
              },
            ].map(({ label, text }, i) => (
              <article key={label}>
                <span aria-hidden="true">0{i + 1}</span>
                <h3>{label}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section className="paper">
          <div className="wrap spread">
            <div>
              <Eyebrow>Getting around</Eyebrow>
              <h2 className={heading}>
                Road closures during the festival
              </h2>{" "}
              <p>
                The parade on Constitution Avenue, Petalpalooza at Navy Yard and
                the peak bloom weekends{" "}
                {closuresPost ? (
                  <a href={closuresPost} className={link}>
                    can all bring street closures
                  </a>
                ) : (
                  "can all bring street closures"
                )}
                .
              </p>
              <p>
                In 2026, the U.S. Park Police closed East Basin Drive between
                Ohio Drive and the Ohio Drive Bridge from 6 a.m. to 8 p.m. every
                day, March 28 through April 11.
              </p>
              <p>
                The Metropolitan Police Department posts special event traffic
                advisories in its newsroom. We follow them through your guests’
                stay and reroute as new ones go up.
              </p>
            </div>
            <div className="photo">
              <Image
                src={images.city}
                alt=""
                fill
                sizes="(min-width:1024px) 42vw, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>
        <section className="ink">
          <div className="wrap reserve">
            <Eyebrow>Reservations</Eyebrow>
            <h2 className={heading}>
              Book a single ride or plan the whole stay
            </h2>
            <article>
              {" "}
              <h3 className="text-3xl font-normal md:text-4xl">
                Just a car or two
              </h3>
              <p className={`  ${body}`}>
                Book online, or call{" "}
                <a href="tel:+18884129150" className={link}>
                  +1-888-412-9150
                </a>
                .
              </p>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} `}
              >
                Reserve a car
                <Arrow />
              </a>
            </article>
            <article>
              {" "}
              <h3 className="text-3xl font-normal md:text-4xl">
                A board, a group or several days
              </h3>
              <p className={`  ${body}`}>
                Share who’s coming and what they’d love to see. We’ll send back
                a visit that fits the figure you gave us.
              </p>
              <Inquiry>Tell us about your visit</Inquiry>
            </article>
            <aside>
              {" "}
              <h2 className="text-3xl font-normal">
                Arranging a spring visit for someone else?
              </h2>
              <p className={` ${body}`}>
                Hosts and assistants often book these trips, not the visitors
                themselves. Tell us who’s visiting, where they’re staying and
                what’s planned, and we’ll handle it from there. Guests can
                always reach us{" "}
                <a href="/contact" className={link}>
                  directly
                </a>{" "}
                as well.
              </p>
            </aside>
          </div>
        </section>
        <section id="faq" className="wrap questions">
          <Eyebrow>Before you arrive</Eyebrow>
          <h2 className={heading}>
            Planning around the 2027 Cherry Blossom Festival: your questions
          </h2>
          <div className="divide-y divide-[#CEC4AF] border-y border-[#CEC4AF]">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-lg font-medium leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B79150] [&::-webkit-details-marker]:hidden">
                  {question}
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-2xl text-[#A3823D] group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className={`mt-4 pr-6  ${body}`}>{answer}</p>
              </details>
            ))}
          </div>{" "}
          <p className={` mt-12 text-sm leading-7 text-black/55`}>
            <em>
              Premier is an independent chauffeur company and isn’t connected to
              the National Cherry Blossom Festival or the National Park Service.
              Event details come from public announcements, were last checked on
              November 24, 2026, and are checked again close to the date.
            </em>
          </p>
        </section>{" "}
      </main>
      <Footer />
    </>
  );
}
const css = `.spring27{--face:var(--font-heading,Georgia),serif;--rule:#b7915066;background:#ede2cd;color:#15110d;font-size:clamp(16px,1.22vw,19px);line-height:1.72}
.spring27 .wrap{width:88%;max-width:1380px;margin:auto;padding-block:clamp(58px,7vw,115px)}
.spring27 :is(h1,h2,h3){font:400 clamp(34px,3.6vw,60px)/1.09 var(--face);letter-spacing:-.04em;text-wrap:balance;margin:0 0 24px}
.spring27 h1{font-size:clamp(38px,5.15vw,82px);line-height:1.035;text-wrap:pretty}
.spring27 h3{font-size:clamp(25px,2vw,35px);margin:0}
.spring27 :is(h1,h2) em{color:#967533}
.spring27 p{margin:0 0 1.2em}
.spring27 .ink{background:#15110d;color:#f6f1e7}
.spring27 .paper{background:#f6f1e7}
.spring27 .kicker,.spring27 dt{font:600 12px/1.6 var(--font-body,Arial),sans-serif;letter-spacing:.19em;text-transform:uppercase;color:#795923;margin-bottom:20px}
.spring27 .kicker:before{content:"";display:inline-block;width:7px;height:7px;background:#9e1a17;border-radius:100%;margin:0 12px 2px 0}
.spring27 .ink .kicker{color:#b79150}
.spring27 .spring-link{text-decoration:underline;text-decoration-color:#b79150;text-underline-offset:5px}
.spring27 .spring-link:hover{text-decoration-color:currentColor}
.spring27 .spring-button{display:inline-flex;align-items:center;justify-content:space-between;gap:28px;padding:16px 24px;background:#9e1a17;color:#f6f1e7;font-weight:500;font-size:16px;line-height:1.5}
.spring27 .ink .spring-button{background:#ede2cd;color:#851814}
.spring27 .spring-button:hover{background:#b79150;color:#15110d}
.spring27 :focus-visible{outline:2px solid #b79150;outline-offset:4px}
.spring27 .mast,.spring27 .spread{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:7%}
.spring27 .mast{grid-template-columns:1.16fr 1fr;padding-block:4vw;gap:4%}
.spring27 nav{font-size:13px;margin-bottom:clamp(32px,4vw,70px);color:#59412e}
.spring27 .intro{max-width:44ch;font-size:clamp(18px,1.5vw,24px);line-height:1.52;margin-bottom:32px}
.spring27 .basin{width:100%;display:block}
.spring27 .calendar{display:grid;grid-template-columns:repeat(4,1fr);list-style:none;padding:48px 0;gap:0;font-size:16px}
.spring27 li{position:relative;border-top:1px solid #b7915077;padding:22px 12px 0 0}
.spring27 li:before{content:"";position:absolute;top:-5px;width:9px;height:9px;border-radius:50%;background:#b79150}
.spring27 time,.spring27 .tips span{display:block;font:italic 400 clamp(30px,3vw,50px)/1.2 var(--face);color:#b79150;margin-bottom:8px}
.spring27 dl>div{border-top:1px solid var(--rule);padding:18px 0}
.spring27 dt{margin-bottom:5px}
.spring27 dd{margin:0}
.spring27 .center,.spring27 .questions{max-width:900px;text-align:center}
.spring27 .center p:not(.kicker){max-width:66ch;margin:20px auto 0}
.spring27 .photo{position:relative;aspect-ratio:1.2;overflow:hidden}
.spring27 .photo img{object-fit:cover}
.spring27 .guide{display:grid;grid-template-columns:1fr 2fr;gap:6%;align-items:start}
.spring27 .tips{display:grid;grid-template-columns:1fr 1fr;gap:36px}
.spring27 .tips article{border-top:1px solid var(--rule);padding-top:22px}
.spring27 .tips span{color:#9e1a17;font-size:24px}
.spring27 .tips p{margin:16px 0 0}
.spring27 .reserve article{display:grid;grid-template-columns:1fr 1.3fr auto;align-items:center;gap:4%;border-top:1px solid var(--rule);padding:38px 0}
.spring27 .reserve article p{margin:0}
.spring27 .reserve aside{border-top:1px solid var(--rule);padding-top:40px}
.spring27 .reserve aside h2{font-size:28px}
.spring27 .reserve aside p{max-width:80ch}
.spring27 details{padding:22px 0;text-align:left;border-top:1px solid var(--rule)}
.spring27 summary{display:flex;justify-content:space-between;gap:20px;cursor:pointer;font-size:19px;list-style:none}
.spring27 details p{margin:14px 0 0}
.spring27 .questions>p:last-child{margin-top:42px;font-size:14px;color:#59412e}
@media(max-width:950px){
.spring27 .guide,.spring27 .spread,.spring27 .mast,.spring27 .reserve article{grid-template-columns:1fr;gap:30px}
.spring27 .mast{padding-block:32px}
.spring27 .basin{max-width:430px;margin:auto}
.spring27 .photo{aspect-ratio:1.7}
.spring27 .reserve article{justify-items:start;gap:18px}
.spring27 .calendar{grid-template-columns:1fr 1fr;row-gap:28px;padding-block:32px}
}
@media(max-width:620px){
.spring27 .tips{grid-template-columns:1fr}
.spring27 .calendar{font-size:14px}
.spring27 h1{font-size:clamp(34px,9.5vw,54px)}
.spring27 .spring-button{gap:14px;padding:15px 18px}
}
`;
