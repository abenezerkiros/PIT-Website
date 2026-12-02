import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventMobility from "@/components/events/EventMobility";
import { ServiceStructuredData } from "@/components/StructuredData";

const title =
  "Wedding & Event Transportation in DC | Premier";

const description =
  "Wedding and event transportation in Washington DC: chauffeured sedans, SUVs, Sprinters and coaches, with a coordinator on site.";

const url = "https://www.pitdrives.com/events";
const image = "https://www.pitdrives.com/hero.png";

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical: url,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Premier International Transportation",
    url,
    title,
    description,
    images: [
      {
        url: image,
        alt: "Premier International Transportation — Weddings & Events",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function EventsPage() {
  return (
    <>
      <ServiceStructuredData service="events" />
      <Navbar />
      <EventMobility />
      <Footer />
    </>
  );
}