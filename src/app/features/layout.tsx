import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://answerone.net/features",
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
