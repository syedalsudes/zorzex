import type { Metadata } from "next";
import ContactContent from "@/components/pages/Contact";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zorzex.com";

export const metadata: Metadata = {
  title: "Contact Us | Start Your Project with Zorzex",
  description:
    "Get in touch with Zorzex for AI automation, custom software, Next.js web apps, Flutter mobile apps, UI/UX design, and brand identity. Direct engineer response within 2 hours.",
  keywords: [
    "Contact Zorzex",
    "Hire Next.js and Flutter Developers",
    "AI Automation Consultation",
    "Custom Software Inquiry",
    "Zorzex Studio Contact",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/contact`,
    siteName: "Zorzex",
    title: "Contact Zorzex | Start Your Web, Mobile, AI or Design Project",
    description:
      "Connect directly with Zorzex engineers to scope your web app, mobile app, AI workflow, custom software, or brand identity.",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "Contact Zorzex Engineering & Design Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Zorzex | Start Your Project",
    description:
      "Direct engineer response within 2 hours for web, mobile, AI, software, and design projects.",
    images: ["/og-home.png"],
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Zorzex",
  url: `${siteUrl}/contact`,
  description:
    "Reach out to Zorzex for AI automation, custom software, Next.js & TypeScript web development, Flutter mobile apps, UI/UX design, and brand identity.",
  mainEntity: {
    "@type": "Organization",
    name: "Zorzex",
    url: siteUrl,
    email: "hello@zorzex.com",
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@zorzex.com",
      contactType: "customer support",
      availableLanguage: ["English"],
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <ContactContent />
    </>
  );
}