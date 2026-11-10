import { Metadata } from 'next';
import Image from 'next/image';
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
    title: content.seoTitle ?? content.title,
    description: content.description,
    alternates: {
      canonical: `https://answerone.net/the-answerone-way/${page}`,
    },
    openGraph: {
      url: `https://answerone.net/the-answerone-way/${page}`,
      title: content.seoTitle ?? content.title,
      description: content.description,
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
      title: content.seoTitle ?? content.title,
      description: content.description,
      images: ['https://answerone.net/images/og-image-v2.jpg'],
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

  const pageName = page
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://answerone.net' },
      { '@type': 'ListItem', position: 2, name: 'The AnswerOne Way', item: 'https://answerone.net/the-answerone-way' },
      { '@type': 'ListItem', position: 3, name: pageName, item: `https://answerone.net/the-answerone-way/${page}` },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: content.title,
    description: content.description,
    datePublished: content.date,
    author: {
      '@type': 'Organization',
      name: content.author || 'AnswerOne Team',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AnswerOne',
      logo: {
        '@type': 'ImageObject',
        url: 'https://answerone.net/images/logo.webp',
      },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
        {page === 'quality-assurance' && (
          <section className="relative w-full h-64 md:h-80 lg:h-96 overflow-hidden">
            <Image
              src="/images/qa-awards-wall.webp"
              alt="AnswerOne's wall of ATSI and CAM-X Award of Excellence plaques earned over decades of outstanding service"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </section>
        )}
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
