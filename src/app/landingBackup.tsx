import type { Metadata } from "next";

import HeroSection from "@/components/HeroSection";
import ItSolutions from "@/components/ItSolutions";
import Fleet from "@/components/Fleet";
import GetAQuote from "@/components/GetAQuote";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Booking from "@/components/Booking copy";
import GlobalStandard from "@/components/GlobalStandard";
import ConversationSection from "@/components/ConversationSection";
import PartnersSection from "@/components/PartnersSection";
import { WebsiteStructuredData } from "@/components/StructuredData";

const title = "Luxury Chauffeur Services | District of Columbia";
const description =
  "World class chauffeured transportation for the world's most important journeys.";

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical: "https://www.pitdrives.com/",
  },

  openGraph: {
    type: "website",
    url: "https://www.pitdrives.com/",
    siteName: "Premier International Transportation",
    title,
    description,
    locale: "en_US",
    images: [
      {
        url: "https://www.pitdrives.com/hero.jpg",
        alt: "Premier International Transportation chauffeur service",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["https://www.pitdrives.com/hero.jpg"],
  },
};

export default function Home() {
  return (
    <main>
      <WebsiteStructuredData />

      <Navbar />
      <HeroSection />
      <ItSolutions />

      <GlobalStandard imageSrc="/globe-image.png" />

      <ConversationSection
        imageSrc="/capital-hill.jpg"
        contactHref="/#contact"
      />

      <Fleet />
      <PartnersSection />
      <Booking />
      <GetAQuote />
      <Footer />
    </main>
  );
}