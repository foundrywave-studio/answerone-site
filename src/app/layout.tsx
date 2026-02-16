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
  description: "Boost efficiency, save money, and add protection with AnswerOne's 24/7 telephone answering service. Trusted by businesses for over 40 years. Call us today!",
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
        url: "https://answerone.net/images/og-image.jpg",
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
    images: ["https://answerone.net/images/og-image.jpg"],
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
        <link rel="preconnect" href="https://backend.leadconnectorhq.com" />
        <link rel="dns-prefetch" href="https://cdn.consentmanager.net" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://static.cloudflareinsights.com" />
        <link rel="dns-prefetch" href="https://app.smallbiz.com" />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
        <ScrollToTop />
        <Script
          src="https://cdn.consentmanager.net/delivery/autoblocking/0154a9cad2c72.js"
          data-cmp-ab="1"
          data-cmp-host="a.delivery.consentmanager.net"
          data-cmp-cdn="cdn.consentmanager.net"
          data-cmp-codesrc="16"
          strategy="lazyOnload"
        />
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
      </body>
    </html>
  );
}
