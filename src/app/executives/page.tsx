import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExecutiveMobility from "@/components/executive/ExecutiveMobility";
import { ServiceStructuredData } from "@/components/StructuredData";

const title =
  "Executive Car Service in Washington DC | Premier";

const description =
  "Executive car service in Washington DC with fully vetted chauffeurs and every movement planned ahead with your team or protection detail.";

const url = "https://www.pitdrives.com/executives";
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
        alt: "Premier International Transportation — Executive Mobility",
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

export default function ExecutivesPage() {
  return (
    <>
      <ServiceStructuredData service="executives" />
      <Navbar />
      <ExecutiveMobility />
      <Footer />
    </>
  );
}