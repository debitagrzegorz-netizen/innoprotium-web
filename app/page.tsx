import type { Metadata } from "next";
import { AboutCompanySection } from "@/components/about-company-section";
import { ContactSection } from "@/components/contact-section";
import { HeroSection } from "@/components/hero-section";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Green Hydrogen Technology",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "InnoProtium P.S.A.",
  url: "https://www.innoprotium.com",
  logo: "https://www.innoprotium.com/logo_innoprotium.jpg",
  areaServed: "PL",
  industry: "Green Hydrogen Technology",
};

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "High-Pressure Electrolyzer Design",
  brand: "InnoProtium P.S.A.",
  description:
    "Innovative high-pressure electrolyzer architecture for efficient green hydrogen production.",
  category: "Hydrogen Systems",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "InnoProtium P.S.A.",
  url: "https://www.innoprotium.com",
  location: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rawicz",
      addressCountry: "PL",
    },
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutCompanySection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
