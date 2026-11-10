import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getLocationsHub } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';

export const metadata: Metadata = {
  title: 'NYC Answering Services by Borough | AnswerOne',
  description: 'Local NYC answering service with borough-specific expertise. Manhattan to Staten Island—24/7 human-powered support for your neighborhood.',
  alternates: {
    canonical: "https://answerone.net/locations",
  },
  openGraph: {
    url: "https://answerone.net/locations",
    title: 'NYC Answering Services by Borough | AnswerOne',
    description: 'Local NYC answering service with borough-specific expertise. Manhattan to Staten Island—24/7 human-powered support for your neighborhood.',
    type: 'website',
    images: [
      {
        url: 'https://answerone.net/images/og-image-v2.jpg',
        width: 1200,
        height: 630,
        alt: 'AnswerOne - Professional Answering Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NYC Answering Services by Borough | AnswerOne',
    description: 'Local NYC answering service with borough-specific expertise. Manhattan to Staten Island—24/7 human-powered support for your neighborhood.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Locations", item: "https://answerone.net/locations" },
  ],
};

export default function LocationsPage() {
  const locationsHub = getLocationsHub();

  if (!locationsHub) {
    return (
      <div className="min-h-screen font-sans">
        <PageHeader />
        <main id="main-content">
          <section className="py-12 text-center">
            <p className="text-gray-600">Locations page content not found.</p>
          </section>
        </main>
        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader />
      <main id="main-content">
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <MDXRemote
                source={locationsHub.content}
                components={mdxComponents}
              />
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
