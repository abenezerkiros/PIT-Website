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
// Test route only; leave the existing src/app/page.tsx untouched.
export const metadata: Metadata = {
  title: "Homepage design preview | Premier",
  robots: { index: false, follow: false },
};

export default function HomePreviewPage() {
  return (
    <main id="top" className="bg-[#15110D]">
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
