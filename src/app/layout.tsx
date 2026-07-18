import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClientBody from "./ClientBody";
import ScrollToTop from "@/components/ScrollToTop";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ['400', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "AnswerOne: 24/7 Live Answering Service & Virtual Receptionists",
  description: "Boost efficiency, save money, and add protection with AnswerOne's 24/7 telephone answering service. Trusted by businesses for over 50 years. Call us today!",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  alternates: {
    canonical: "https://answerone.net",
  },
  openGraph: {
    title: "AnswerOne: Calls Answered By People, Not Machines",
    description: "Professional 24/7 answering service & virtual receptionists. Award-winning since 1967. HIPAA-compliant solutions for healthcare, legal, contractors & small business.",
    url: "https://answerone.net",
    type: "website",
    images: [
      {
        url: "https://answerone.net/images/og-image-v2.jpg",
        width: 1200,
        height: 630,
        alt: "AnswerOne - Calls Answered By People, Not Machines",
      },
      {
        url: "https://answerone.net/images/og-image-square-v2.jpg",
        width: 1200,
        height: 1200,
        alt: "AnswerOne - Professional Answering Service",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnswerOne: Calls Answered By People, Not Machines",
    description: "Professional 24/7 answering service & virtual receptionists. Award-winning since 1967.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
  metadataBase: new URL("https://answerone.net"),
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "name": "AnswerOne, Inc.",
  "url": "https://answerone.net",
  "logo": "https://answerone.net/images/logo.webp",
  "description": "AnswerOne brings the human touch back to customer service with friendly, professional receptionists available 24/7 from our New York call center. Serving businesses for over 50 years.",
  "foundingDate": "1967",
  "telephone": "+1-718-748-8888",
  "email": "info@answerone.net",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "7014 13th Avenue",
    "addressLocality": "Brooklyn",
    "addressRegion": "NY",
    "postalCode": "11228",
    "addressCountry": "US"
  },
  "areaServed": [
    "Brooklyn", "Manhattan", "Queens", "Bronx", "Staten Island", "New York City", "New York State"
  ],
  "priceRange": "$$",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-718-748-8888",
    "contactType": "customer service",
    "availableLanguage": ["English", "Spanish"],
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  },
  "sameAs": [
    "https://www.facebook.com/AnswerOne.NY",
    "https://www.linkedin.com/company/answerone"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={workSans.variable}>
      <head suppressHydrationWarning>
        <link rel="preconnect" href="https://backend.leadconnectorhq.com" />

        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://static.cloudflareinsights.com" />
        <link rel="dns-prefetch" href="https://app.smallbiz.com" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ClientBody>{children}</ClientBody>
        <ScrollToTop />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5SJ1YK0EEV"
          strategy="lazyOnload"
        />
        <Script
          id="gtag-init"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-5SJ1YK0EEV');
            `,
          }}
        />
        <Script
          src="https://app.smallbiz.com/js/external-tracking.js"
          data-tracking-id="tk_7be47e69d9f14285816a3c70c5926f80"
          strategy="lazyOnload"
        />
        <Script
          src="//unpkg.com/same-runtime/dist/index.global.js"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="bKIXrOxyIn9C+5ST35SilA"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
