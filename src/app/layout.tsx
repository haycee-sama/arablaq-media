import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = "https://arablaq.media";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arablaq Media — Brands impossible to ignore.",
    template: "%s · Arablaq Media",
  },
  description:
    "Arablaq Media is a creative & marketing agency blending strategy, creativity & culture to build brands people remember. Brand strategy. Creative. Social.",
  keywords: [
    "Arablaq Media",
    "creative agency",
    "marketing agency Nigeria",
    "brand strategy",
    "social media",
    "creative studio",
    "branding Lagos",
  ],
  authors: [{ name: "Arablaq Media" }],
  creator: "Arablaq Media",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Arablaq Media — Brands impossible to ignore.",
    description:
      "We blend strategy, creativity & culture to build brands & projects people remember.",
    siteName: "Arablaq Media",
    type: "website",
    locale: "en_US",
    url: siteUrl,
    images: [
      {
        url: "/instagram/post-origin-story.jpg",
        width: 1440,
        height: 1582,
        alt: "Arablaq Media — Creative & Marketing Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arablaq Media — Brands impossible to ignore.",
    description:
      "We blend strategy, creativity & culture to build brands & projects people remember.",
    images: ["/instagram/post-origin-story.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/arablaq-logo.svg",
    apple: "/arablaq-logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#F2EDE0",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Arablaq Media",
  description:
    "Creative & marketing agency blending strategy, creativity & culture to build brands people remember.",
  slogan: "Brands impossible to ignore.",
  url: siteUrl,
  logo: `${siteUrl}/arablaq-logo.svg`,
  image: `${siteUrl}/instagram/post-origin-story.jpg`,
  sameAs: [
    "https://www.instagram.com/arablaq_media/",
    "https://www.youtube.com/@ArablaqMedia",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: "+234-707-059-3703",
    availableLanguage: ["English"],
  },
  areaServed: "Worldwide",
  knowsAbout: ["Brand Strategy", "Creative Design", "Social Media Marketing"],
  makesOffer: [
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Brand Strategy" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Creative" },
    },
    {
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: "Social" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${bricolage.variable} ${inter.variable} ${spaceMono.variable} antialiased grain`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
