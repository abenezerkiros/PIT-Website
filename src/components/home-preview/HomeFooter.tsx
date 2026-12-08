import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  { name: "Twitter", href: "https://twitter.com/pitdrives", icon: "twitter" },
  { name: "Facebook", href: "https://www.facebook.com/PitDrives/", icon: "facebook" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/premier-international-transportation/", icon: "linkedin" },
  { name: "Instagram", href: "https://www.instagram.com/pitdrives/", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCHs70M4yAQCRipDzzSQNq_g", icon: "youtube" },
  { name: "Yelp", href: "https://www.yelp.com/biz/premier-international-transportation-washington-dc", icon: "yelp" },
] as const;

type SocialIconName = (typeof socialLinks)[number]["icon"];

function SocialIcon({ name }: { name: SocialIconName }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {name === "twitter" && <path d="M23.95 4.57a10 10 0 0 1-2.82.78 4.93 4.93 0 0 0 2.16-2.72 9.99 9.99 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.38 4.48A13.98 13.98 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.93 4.93 0 0 1-2.22.08 4.94 4.94 0 0 0 4.6 3.42A9.88 9.88 0 0 1 0 19.54a13.94 13.94 0 0 0 7.55 2.21c9.06 0 14.01-7.5 14.01-14.01l-.02-.64a10 10 0 0 0 2.46-2.55Z" />}
      {name === "facebook" && <path d="M13.5 22v-9h3l.5-3.5h-3.5V7.25c0-1 .3-1.75 1.75-1.75H17V2.3c-.3-.04-1.35-.13-2.6-.13-2.58 0-4.4 1.58-4.4 4.48V9.5H7V13h3v9h3.5Z" />}
      {name === "linkedin" && <><path d="M3 8h4v13H3zM9.5 8h3.8v1.8h.05C13.88 8.79 15.17 7.7 17.05 7.7c3.96 0 4.7 2.6 4.7 5.98V21h-4v-6.49c0-1.55-.03-3.54-2.16-3.54-2.16 0-2.49 1.69-2.49 3.43V21H9.5V8Z" /><circle cx="5" cy="4" r="2.2" /></>}
      {name === "instagram" && <><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" /><circle cx="17.5" cy="6.5" r="1" /></>}
      {name === "youtube" && <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.9 31.9 0 0 0 0 12a31.9 31.9 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.9 31.9 0 0 0 24 12a31.9 31.9 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />}
      {name === "yelp" && <g transform="translate(1 1) scale(.88)"><path d="m12.1 10.8-3-8.1c-.2-.6.1-1.2.7-1.4L13.3.2c.7-.2 1.3.3 1.3 1l-.4 9.2c0 1.1-1.7 1.4-2.1.4Zm-2.2 3.4-7-2.3c-.6-.2-.9-.9-.6-1.5l1.5-3c.3-.6 1.1-.8 1.6-.3l5.6 4.9c.8.8 0 2.6-1.1 2.2Zm.8 3.1-4.4 5.9c-.4.5-1.2.6-1.6.1l-2.3-2.5c-.5-.5-.3-1.3.3-1.6l6.5-3.7c1-.5 2.2.9 1.5 1.8Zm4.2-.6 4.5 5.9c.4.5.1 1.3-.5 1.5l-3.3 1c-.7.2-1.3-.3-1.3-.9l-.9-7.4c-.1-1.1 1-1.1 1.5-.1Zm1.1-4.9 6.5-3.6c.6-.3 1.3 0 1.5.6l.9 3.3c.2.7-.3 1.3-1 1.3l-7.4.4c-1.1.1-1.5-1.5-.5-2Z" /></g>}
    </svg>
  );
}

const occasions = [
  { label: "Executive Mobility", href: "/executives" },
  { label: "Hotel Partnerships", href: "/hotels" },
  { label: "Corporate Mobility", href: "/corporate" },
  { label: "Events & Celebrations", href: "/events" },
  { label: "Diplomatic Mobility", href: "/diplomatic" },
];

const season = [
  { label: "TRB Annual Meeting 2027", href: "/walter-e-washington-convention-center-transportation" },
  { label: "Kennedy Center Honors", href: "/dc-events/kennedy-center-honors" },
  { label: "Event & group transportation", href: "/event-group-transportation-washington-dc" },
];

const linkClass = "transition-colors duration-200 hover:text-[#B79150] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B79150] motion-reduce:transition-none";

function FooterLinks({ title, links }: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={title}>
      <h2 className="mb-4 text-[11px] font-medium uppercase leading-6 tracking-[0.24em] text-[#B79150] md:mb-5 md:text-xs">
        {title}
      </h2>
      <ul className="flex flex-col gap-1">
        {links.map(link => (
          <li key={link.href}>
            <Link href={link.href} className={`inline-flex min-h-11 items-center py-2 text-base leading-7 text-[#EAE3CB]/85 ${linkClass}`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

type HomeFooterProps = {
  /** Keep /home while previewing; change to / when the new homepage launches. */
  homeHref?: string;
  journeyHref?: string;
};

export default function HomeFooter({
  homeHref = "/home",
  journeyHref = "https://book.mylimobiz.com/v4/pittransportation",
}: HomeFooterProps) {
  const homePath = homeHref.replace(/#.*$/, "");
  const house = [
    { label: "The Experience", href: `${homePath}#home-next` },
    { label: "The Collection", href: `${homePath}#fleet` },
    { label: "Begin your journey", href: journeyHref },
  ];

  return (
    <footer className="w-full border-t border-[#EAE3CB]/20 bg-[#15110D] text-[#EAE3CB]" style={{ fontFamily: "var(--font-body), Arial, sans-serif" }}>
      <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 px-6 pb-16 pt-16 sm:grid-cols-2 md:gap-12 md:px-12 md:pb-24 lg:min-h-[500px] lg:grid-cols-[1.3fr_1fr_1fr_0.9fr] lg:gap-12 lg:px-[6.2vw] lg:pb-36 lg:pt-20">
        <div>
          <Link href={homeHref} aria-label="Premier International Transportation homepage" className={`relative mb-5 block h-[76px] w-[310px] max-w-full ${linkClass}`}>
            <Image src="/logo.png" alt="Premier International Transportation" fill sizes="(max-width: 360px) 85vw, 310px" className="object-contain object-left" />
          </Link>
          <address className="text-base not-italic leading-8 text-[#EAE3CB]/85">
            <a href="https://maps.app.goo.gl/RPR8BWbtPZzaEvzL8" target="_blank" rel="noopener noreferrer" className={`inline-block ${linkClass}`}>
              1250 Connecticut Ave NW, Suite 700<br />
              Washington, DC 20036
            </a>
            <div className="flex flex-wrap items-center gap-x-1.5">
              <a href="tel:+12029990346" className={`inline-flex min-h-11 items-center ${linkClass}`}>(202) 999-0346</a>
              <span aria-hidden="true">·</span>
              <a href="mailto:info@pitdrives.com" className={`inline-flex min-h-11 items-center ${linkClass}`}>Info@pitdrives.com</a>
            </div>
          </address>
          <nav aria-label="Premier social media" className="-ml-3 mt-4 flex flex-wrap items-center gap-1">
            {socialLinks.map(social => (
              <a
                key={social.icon}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.name} (opens in a new tab)`}
                title={social.name}
                className="inline-flex size-11 items-center justify-center rounded text-[#B79150] transition-colors duration-200 hover:bg-white/5 hover:text-[#EAE3CB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B79150] motion-reduce:transition-none"
              >
                <SocialIcon name={social.icon} />
              </a>
            ))}
          </nav>
        </div>

        <FooterLinks title="The occasions" links={occasions} />
        <FooterLinks title="The season ahead" links={season} />
        <FooterLinks title="The house" links={house} />
      </div>

      <div className="border-t border-[#EAE3CB]/20">
        <div className="mx-auto flex max-w-[1920px] flex-col gap-3 px-6 py-7 pr-20 text-xs leading-6 text-[#EAE3CB]/65 sm:flex-row sm:items-center sm:justify-between md:px-12 md:pr-24 md:text-sm lg:px-[6.2vw]">
          <p>© {new Date().getFullYear()} Premier International Transportation</p>
          <p>Washington, D.C.</p>
        </div>
      </div>
    </footer>
  );
}
