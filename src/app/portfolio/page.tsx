import type { Metadata } from "next";
import PortfolioContent from "@/components/pages/Portfolio";
import { portfolioItems } from "@/data/portfolioData";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zorzex.com";

export const metadata: Metadata = {
  title: "Portfolio | Web, App, AI & Brand Work",
  description:
    "Explore Zorzex case studies across web engineering, custom software, mobile apps, AI solutions, and brand identity—built with Next.js, React, Flutter, and modern cloud stacks.",
  keywords: [
    "Zorzex Portfolio",
    "Web Development Case Studies",
    "Next.js and React Projects",
    "Custom Software and SaaS Portfolio",
    "Flutter Mobile App Case Studies",
    "Brand and Graphic Design Work",
  ],
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/portfolio`,
    siteName: "Zorzex",
    title: "Our Work & Case Studies | Zorzex",
    description:
      "Production web platforms, custom software, mobile apps, and brand systems engineered by Zorzex.",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "Zorzex Portfolio & Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Work | Zorzex Case Studies",
    description:
      "Explore web platforms, custom software, mobile apps, and design case studies built by Zorzex.",
    images: ["/og-home.png"],
  },
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Zorzex Portfolio & Case Studies",
  url: `${siteUrl}/portfolio`,
  description:
    "Selected case studies and shipped projects by Zorzex across web development, mobile apps, software, and brand design.",
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: portfolioItems.length,
    itemListElement: portfolioItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: `${siteUrl}/portfolio/${item.slug}`,
    })),
  },
};

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <PortfolioContent />
    </>
  );
}