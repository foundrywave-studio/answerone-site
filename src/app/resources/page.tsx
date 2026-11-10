import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { LinkCard } from '@/components/mdx/LinkCard';
import { getGeneralResources } from '@/lib/mdx';

export const metadata: Metadata = {
  title: 'Resources | AnswerOne',
  description: 'Guides and articles on choosing, evaluating, and getting the most out of a live telephone answering service for your business.',
  alternates: {
    canonical: 'https://answerone.net/resources',
  },
  openGraph: {
    url: 'https://answerone.net/resources',
    title: 'Resources | AnswerOne',
    description: 'Guides and articles on choosing, evaluating, and getting the most out of a live telephone answering service for your business.',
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
    title: 'Resources | AnswerOne',
    description: 'Guides and articles on choosing, evaluating, and getting the most out of a live telephone answering service for your business.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://answerone.net' },
    { '@type': 'ListItem', position: 2, name: 'Resources', item: 'https://answerone.net/resources' },
  ],
};

export default function ResourcesPage() {
  const resources = getGeneralResources();

  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader />
      <main id="main-content">
        <section className="bg-brand-red text-white py-16 lg:py-24 text-center">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              Resources
            </h1>
            <p className="text-lg text-white/90 max-w-2xl mx-auto">
              Guides and articles on choosing, evaluating, and getting the most out of a live answering service.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {resources.map((resource) => (
                <LinkCard
                  key={resource.slug}
                  title={resource.title}
                  description={resource.description}
                  href={`/resources/${resource.slug}`}
                  icon="📄"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
