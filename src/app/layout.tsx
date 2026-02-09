import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import ClientBody from "./ClientBody";
import ScrollToTop from "@/components/ScrollToTop";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "AnswerOne: 24/7 Live Answering Service & Virtual Receptionists",
  description: "Boost efficiency, save money, and add protection with AnswerOne's 24/7 telephone answering service. Trusted by businesses for over 40 years. Call us today!",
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
        url: "https://answerone.net/images/og-image.webp",
        width: 1200,
        height: 630,
        alt: "AnswerOne - Professional Answering Service",
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AnswerOne: Calls Answered By People, Not Machines",
    description: "Professional 24/7 answering service & virtual receptionists. Award-winning since 1967.",
    images: ["https://answerone.net/images/og-image.webp"],
  },
  metadataBase: new URL("https://answerone.net"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={workSans.variable}>
      <head suppressHydrationWarning>
        {/* Preconnect to critical origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://static.cloudflareinsights.com" />
        <link rel="preload" href="/globals.css" as="style" />
        <link rel="stylesheet" href="/globals.css" />
        
        {/* Google Tag Manager */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-5SJ1YK0EEV"
          strategy="afterInteractive"
          async
        />
        <Script
          id="gtag-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-5SJ1YK0EEV');
            `,
          }}
        />
        
        {/* SmallBiz Tracking */}
        <Script
          src="https://app.smallbiz.com/js/external-tracking.js"
          data-tracking-id="tk_7be47e69d9f14285816a3c70c5926f80"
          strategy="afterInteractive"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
        <ScrollToTop />
        <Script
          src="//unpkg.com/same-runtime/dist/index.global.js"
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
      </body>
    </html>
  );
}
