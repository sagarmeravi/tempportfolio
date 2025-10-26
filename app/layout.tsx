import type React from "react";
import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/language-context";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
  preload: true,
  fallback: ["system-ui", "arial"],
});

export const metadata: Metadata = {
  title: "Rutuja Kalaskar - Data Analytics Portfolio",
  description:
    "Data Analytics Portfolio of Rutuja Kalaskar. Aspiring data analyst specializing in Power BI, SQL, Python, and Excel. Showcasing data-driven insights and analytics projects.",
  keywords: [
    "Rutuja Kalaskar",
    "Data Analyst",
    "Power BI",
    "SQL",
    "Python",
    "Excel",
    "Data Analytics",
    "Business Intelligence",
    "Data Visualization",
    "Analytics Projects",
  ],
  authors: [{ name: "Rutuja Kalaskar" }],
  creator: "Rutuja Kalaskar",
  publisher: "Rutuja Kalaskar",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://rutuja-analytics.com",
    siteName: "Rutuja Kalaskar - Data Analytics Portfolio",
    title: "Data Analytics Portfolio",
    description:
      "Explore data analytics projects by Rutuja Kalaskar. Specializing in Power BI, SQL, Python, and Excel for data-driven insights.",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 630,
        alt: "Rutuja Kalaskar - Data Analyst Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Data Analytics Portfolio",
    description: "Explore data analytics projects by Rutuja Kalaskar",
    creator: "@rutujakalaskar",
    images: ["/images/profile.jpg"],
  },
  alternates: {
    canonical: "https://rutuja-analytics.com",
  },
  generator: "v0.app",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`}>
      <head>
        <link
          rel="preload"
          href="/images/profile.jpg"
          as="image"
          type="image/jpeg"
        />
        <link
          rel="preload"
          href="/images/background.jpg"
          as="image"
          type="image/jpeg"
        />
        <link rel="dns-prefetch" href="https://github.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <meta httpEquiv="x-ua-compatible" content="ie=edge" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Rutuja Kalaskar",
              description:
                "Aspiring Data Analyst specializing in Power BI, SQL, Python, and Excel",
              jobTitle: "Data Analyst",
              url: "https://rutuja-analytics.com",
              image: "https://rutuja-analytics.com/images/profile.jpg",
              sameAs: [
                "https://www.linkedin.com/in/rutujakalaskar/",
                "https://github.com/rutujakalaskar",
              ],
              knowsAbout: [
                "Data Analytics",
                "Power BI",
                "SQL",
                "Python",
                "Excel",
                "Data Visualization",
                "Business Intelligence",
              ],
            }),
          }}
        />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <meta
          name="robots"
          content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        />
      </head>
      <body className={spaceGrotesk.className}>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
