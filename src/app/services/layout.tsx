import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plans & Pricing | AnswerOne 24/7 Live Answering Service",
  description: "Compare AnswerOne's 24/7 live answering service plans, from Basic to Growth, with transparent per-minute pricing.",
  alternates: {
    canonical: "https://answerone.net/services",
  },
  openGraph: {
    url: "https://answerone.net/services",
    title: "Plans & Pricing | AnswerOne 24/7 Live Answering Service",
    description: "Compare AnswerOne's 24/7 live answering service plans, from Basic to Growth, with transparent per-minute pricing.",
    type: "website",
    images: [
      {
        url: "https://answerone.net/images/og-image-v2.jpg",
        width: 1200,
        height: 630,
        alt: "AnswerOne - Professional Answering Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plans & Pricing | AnswerOne 24/7 Live Answering Service",
    description: "Compare AnswerOne's 24/7 live answering service plans, from Basic to Growth, with transparent per-minute pricing.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://answerone.net/services" },
  ],
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {children}
    </>
  );
}
