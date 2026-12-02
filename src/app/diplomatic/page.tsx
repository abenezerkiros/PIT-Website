import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DiplomaticMobility from "@/components/diplomatic/DiplomaticMobility";
import { ServiceStructuredData } from "@/components/StructuredData";

const title =
  "Embassy & Diplomatic Car Service in DC | Premier";

const description =
  "Embassy and diplomatic car service in Washington DC, with chauffeurs briefed on your protocol and one plan for the whole delegation.";

const url = "https://www.pitdrives.com/diplomatic";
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
        alt: "Premier International Transportation — Diplomatic Mobility",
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

export default function DiplomaticPage() {
  return (
    <>
      <ServiceStructuredData service="diplomatic" />
      <Navbar />
      <DiplomaticMobility />
      <Footer />
    </>
  );
}