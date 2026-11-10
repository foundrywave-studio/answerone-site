import type { Metadata } from "next";

const title = "Contact AnswerOne | 24/7 Live Answering Service";
const description =
  "Get in touch with AnswerOne about 24/7 live answering service and virtual receptionist support. Call us or send a message through our contact form.";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: "https://answerone.net/contact",
  },
  openGraph: {
    title,
    description,
    url: "https://answerone.net/contact",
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
    title,
    description,
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Contact", item: "https://answerone.net/contact" },
  ],
};

export default function ContactLayout({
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
