import type { Metadata } from "next";

import HomeHero from "@/components/home-preview/HomeHero";
import HomeIntroduction from "@/components/home-preview/HomeIntroduction";
import HomeWhyPremier from "@/components/home-preview/HomeWhyPremier";
import HomePillars from "@/components/home-preview/HomePillars";
import HomeFleet from "@/components/home-preview/HomeFleet";
import HomeOccasions from "@/components/home-preview/HomeOccasions";
import HomePartners from "@/components/home-preview/HomePartners";
import HomeSeasonAhead from "@/components/home-preview/HomeSeasonAhead";
import Navbar from "@/components/Navbar";
import HomeClosing from "@/components/home-preview/HomeClosing";
import HomeFooter from "@/components/home-preview/HomeFooter";
import Booking from "@/components/Booking copy";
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
    <main id="top" className="bg-[#15110D]">
      <WebsiteStructuredData />

    
      <Navbar/>
      <HomeHero imageSrc="/hero.png" nextSectionHref="#home-next" />
      <HomeIntroduction />
      <HomeWhyPremier
  imageSrc="/capital-hill.jpg"
  contactHref="/#contact"
/>
      <HomePillars />
      <HomeFleet />
      <HomeOccasions /> 
      <HomePartners />
      <HomeSeasonAhead />
      <Booking/>
      <HomeClosing />
      <HomeFooter />

    </main>
  );
}