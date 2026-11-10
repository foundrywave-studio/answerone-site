import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features | AnswerOne 24/7 Live Answering Service",
  description: "Explore AnswerOne's full feature set: live reception, call patching, on-call scheduling, dispatch, and more, built for 24/7 coverage.",
  alternates: {
    canonical: "https://answerone.net/features",
  },
  openGraph: {
    url: "https://answerone.net/features",
    title: "Features | AnswerOne 24/7 Live Answering Service",
    description: "Explore AnswerOne's full feature set: live reception, call patching, on-call scheduling, dispatch, and more, built for 24/7 coverage.",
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
    title: "Features | AnswerOne 24/7 Live Answering Service",
    description: "Explore AnswerOne's full feature set: live reception, call patching, on-call scheduling, dispatch, and more, built for 24/7 coverage.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Features", item: "https://answerone.net/features" },
  ],
};

export default function FeaturesLayout({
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
