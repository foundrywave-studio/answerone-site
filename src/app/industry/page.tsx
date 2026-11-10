import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getIndustriesHub } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';

export const metadata: Metadata = {
  title: 'Industry-Specific Answering Solutions | AnswerOne',
  description: 'Human-powered answering services tailored for healthcare, legal, home services, and small businesses. Discover your solution.',
  alternates: {
    canonical: "https://answerone.net/industry",
  },
  openGraph: {
    url: "https://answerone.net/industry",
    title: 'Industry-Specific Answering Solutions | AnswerOne',
    description: 'Human-powered answering services tailored for healthcare, legal, home services, and small businesses. Discover your solution.',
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
    title: 'Industry-Specific Answering Solutions | AnswerOne',
    description: 'Human-powered answering services tailored for healthcare, legal, home services, and small businesses. Discover your solution.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Industries", item: "https://answerone.net/industry" },
  ],
};

export default async function IndustryPage() {
  const industriesHub = getIndustriesHub();

  if (!industriesHub) {
    return (
      <div className="min-h-screen font-sans">
        <PageHeader />
        <main id="main-content">
          <section className="py-12 text-center">
            <p className="text-gray-600">Industries page content not found.</p>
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
                source={industriesHub.content}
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
