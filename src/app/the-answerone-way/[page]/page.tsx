import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getTheAnswerOneWayPage, getAllTheAnswerOneWayPages } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ page: string }>;
}

export async function generateStaticParams() {
  const pages = getAllTheAnswerOneWayPages();
  return pages.map((page) => ({ page }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  const content = getTheAnswerOneWayPage(page);
  
  if (!content) {
    return { title: 'Page Not Found | AnswerOne' };
  }

  return {
    title: content.title,
    description: content.description,
    alternates: {
      canonical: `https://answerone.net/the-answerone-way/${page}`,
    },
    openGraph: {
      title: content.title,
      description: content.description,
      type: 'article',
    },
  };
}

export default async function TheAnswerOneWaySubPage({ params }: Props) {
  const { page } = await params;
  const content = getTheAnswerOneWayPage(page);

  if (!content) {
    notFound();
  }

  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: content.title,
    url: `https://answerone.net/the-answerone-way/${page}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.prose h1', '.prose > p:first-of-type'],
    },
  };

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
        />
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <MDXRemote
                source={content.content}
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
