import type { Metadata } from "next";
import { Space_Grotesk, Inter_Tight } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/next";
import ZorZexPreloader from "@/components/Loader";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://zorzex.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Zorzex | AI Automation, Custom Software & Digital Product Studio",
    template: "%s | Zorzex",
  },
  description:
    "Zorzex is a full-stack tech agency delivering AI automation, custom software, Next.js & TypeScript web apps, Flutter mobile apps, UI/UX design, and brand identity systems.",
  keywords: [
    "Zorzex",
    "Zorzex Tech Agency",
    "AI Automation and Solutions",
    "Custom AI Agents and LLM Workflows",
    "Custom Software and SaaS Development",
    "Next.js and TypeScript Web Development",
    "Flutter Mobile App Development",
    "UI/UX Design and Design Systems",
    "Graphic and Brand Identity Agency",
  ],
  authors: [{ name: "Zorzex Team", url: siteUrl }],
  creator: "Zorzex",
  publisher: "Zorzex",
  alternates: {
    canonical: "./",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Zorzex",
    title: "Zorzex | AI, Custom Software, Web, Mobile & Brand Studio",
    description:
      "We build custom AI agents, scalable SaaS & software, fast Next.js web apps, cross-platform Flutter apps, UI/UX systems, and distinctive brand identities.",
    images: [
      {
        url: "/og-home.png",
        width: 1200,
        height: 630,
        alt: "Zorzex — AI Automation, Software, Web, Mobile & Design Agency",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zorzex | AI Automation, Software & Digital Studio",
    description:
      "Custom AI workflows, scalable software, Next.js web & Flutter mobile apps, UI/UX design, and brand identity.",
    images: ["/og-home.png"],
  },

  icons: {
    icon: [
      { url: "/favicon.png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Zorzex",
  url: siteUrl,
  logo: `${siteUrl}/favicon.png`,
  image: `${siteUrl}/og-home.png`,
  description:
    "Full-stack tech agency delivering AI automation, custom software, Next.js & TypeScript web apps, Flutter mobile apps, UI/UX design, and brand identity systems.",
  priceRange: "$$",
  areaServed: ["US", "AE", "GB", "EU", "CA"],
  knowsAbout: [
    "AI Automation & LLM Workflows",
    "Custom Software & SaaS Development",
    "Next.js & TypeScript Web Development",
    "Flutter Mobile App Development",
    "UI/UX Design & Design Systems",
    "Graphic & Brand Identity",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Zorzex Tech & Design Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Automation & Solutions",
          description: "Custom AI agents, LLM workflows & API integrations.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software",
          description:
            "Scalable SaaS platforms & tailored enterprise systems.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development",
          description:
            "Fast, SEO-ready web apps built with Next.js & TypeScript.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          description: "Smooth cross-platform iOS & Android apps in Flutter.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Graphic & Brand Identity",
          description:
            "Distinctive logos, visual systems & brand guidelines.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Design",
          description:
            "Intuitive product interfaces, wireframes & design systems.",
        },
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${interTight.variable}`}>
      <body
        className="relative min-h-screen font-body text-neutral-900 antialiased overflow-x-hidden selection:bg-[#ff4d00] selection:text-white"
        style={{
          backgroundColor: "#fff5ed",
          backgroundImage: `
            radial-gradient(ellipse 90% 60% at 50% -10%, rgba(255, 77, 0, 0.22) 0%, rgba(254, 215, 170, 0.15) 45%, transparent 80%),
            linear-gradient(180deg, #ffffff 0%, #fff1e6 30%, #fed7aa 75%, #fdba74 100%)
          `,
          backgroundAttachment: "fixed",
          backgroundSize: "100vw 100vh",
          backgroundRepeat: "no-repeat",
        }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <div className="relative flex min-h-screen flex-col justify-between">
          <ZorZexPreloader minDuration={1600} />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Analytics />
          <Footer />
        </div>
      </body>
    </html>
  );
}