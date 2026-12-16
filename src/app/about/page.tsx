import type { Metadata } from "next";
import AboutContent from "@/components/pages/About";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zorzex.com";

export const metadata: Metadata = {
  title: "About Us | Engineering, AI & Product Execution",
  description:
    "Learn how Zorzex builds high-performance Next.js web apps, Flutter mobile apps, custom software, AI automation, and brand systems with direct engineer collaboration and 100% IP handover.",
  keywords: [
    "About Zorzex",
    "Zorzex Engineering Studio",
    "Next.js and Flutter Agency",
    "Custom AI and Software Execution",
    "100% IP Ownership Agency",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/about`,
    siteName: "Zorzex",
    title: "About Zorzex | Built by Engineers, Driven by Execution",
    description:
      "Direct engineer communication, bi-weekly staging builds, 99+ Lighthouse performance, and 100% IP ownership across web, mobile, AI, and design.",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "About Zorzex Engineering Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Zorzex | Engineering & Digital Studio",
    description:
      "Direct engineer access, fast sprint delivery, and 100% intellectual property handover.",
    images: ["/og-home.png"],
  },
};

const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Zorzex",
  url: `${siteUrl}/about`,
  description:
    "Zorzex delivers custom AI workflows, scalable software, Next.js web apps, Flutter mobile apps, UI/UX design, and brand identity with 100% IP handover.",
  mainEntity: {
    "@type": "Organization",
    name: "Zorzex",
    url: siteUrl,
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <AboutContent />
    </>
  );
}