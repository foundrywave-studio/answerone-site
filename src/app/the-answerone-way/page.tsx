import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getTheAnswerOneWayHub } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';

export const metadata: Metadata = {
  title: 'The AnswerOne Way: Human Standards & Quality Excellence',
  description: 'Discover our rigorous training, quality assurance, and disaster recovery systems that ensure operational trust.',
  alternates: {
    canonical: "https://answerone.net/the-answerone-way",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "The AnswerOne Way", item: "https://answerone.net/the-answerone-way" },
  ],
};

export default function TheAnswerOneWayPage() {
  const hub = getTheAnswerOneWayHub();

  if (!hub) {
    return (
      <div className="min-h-screen font-sans">
        <PageHeader />
        <main id="main-content">
          <section className="py-12 text-center">
            <p className="text-gray-600">Page content not found.</p>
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
                source={hub.content}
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
