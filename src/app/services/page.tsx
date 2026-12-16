import type { Metadata } from "next";
import ServicesContent from "@/components/pages/Service";
import { SERVICES_DATA } from "@/data/servicesData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zorzex.com";

export const metadata: Metadata = {
  title: "Our Services | Web, Mobile, Custom Software, AI & Design",
  description:
    "Explore Zorzex engineering and design services: Next.js web development, Flutter mobile apps, custom software, AI automation, UI/UX design, and graphic brand identity.",
  keywords: [
    "Zorzex Services",
    "Web Development Agency",
    "Mobile App Development Flutter",
    "Custom Software Development",
    "AI Automation and Workflows",
    "UI UX Design and Brand Identity",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/services`,
    siteName: "Zorzex",
    title: "Our Services | Web, Mobile, AI, Custom Software & Design — Zorzex",
    description:
      "Full-stack web and mobile engineering, custom software, AI automation, UI/UX design, and brand identity with 100% IP ownership.",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "Zorzex Digital Engineering & Design Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | Zorzex",
    description:
      "Web development, Flutter apps, custom software, AI automation, UI/UX, and brand identity.",
    images: ["/og-home.png"],
  },
};

const serviceEntries = Object.entries(SERVICES_DATA);

const servicesPageSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Zorzex Services",
  url: `${siteUrl}/services`,
  description:
    "Engineering and design services offered by Zorzex across web, mobile, custom software, AI automation, UI/UX, and brand identity.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: serviceEntries.length,
    itemListElement: serviceEntries.map(([slug, service], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteUrl}/services/${slug}`,
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesPageSchema) }}
      />
      <ServicesContent />
    </>
  );
}