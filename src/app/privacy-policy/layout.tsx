import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | AnswerOne",
  description: "Read AnswerOne's privacy policy covering how we collect, use, and protect your information when you use our website and services.",
  alternates: {
    canonical: "https://answerone.net/privacy-policy",
  },
  openGraph: {
    url: "https://answerone.net/privacy-policy",
    title: "Privacy Policy | AnswerOne",
    description: "Read AnswerOne's privacy policy covering how we collect, use, and protect your information when you use our website and services.",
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
    title: "Privacy Policy | AnswerOne",
    description: "Read AnswerOne's privacy policy covering how we collect, use, and protect your information when you use our website and services.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://answerone.net/privacy-policy" },
  ],
};

export default function PrivacyPolicyLayout({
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
