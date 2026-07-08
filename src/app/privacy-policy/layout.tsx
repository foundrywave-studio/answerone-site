import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://answerone.net/privacy-policy",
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
