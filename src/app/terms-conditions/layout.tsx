import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | AnswerOne",
  description: "Read the terms and conditions for AnswerOne's professional telephone answering and virtual receptionist services.",
  alternates: {
    canonical: "https://answerone.net/terms-conditions",
  },
  openGraph: {
    url: "https://answerone.net/terms-conditions",
    title: "Terms & Conditions | AnswerOne",
    description: "Read the terms and conditions for AnswerOne's professional telephone answering and virtual receptionist services.",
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
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: "https://answerone.net/terms-conditions" },
  ],
};

export default function TermsConditionsLayout({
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
