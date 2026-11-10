import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getLocationBorough, getAllLocationBoroughs } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ borough: string }>;
}

export async function generateStaticParams() {
  const boroughs = getAllLocationBoroughs();
  return boroughs.map((borough) => ({ borough }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { borough } = await params;
  const locationContent = getLocationBorough(borough);
  
  if (!locationContent) {
    return { title: 'Location Not Found | AnswerOne' };
  }

  return {
    title: locationContent.seoTitle ?? locationContent.title,
    description: locationContent.description,
    alternates: {
      canonical: `https://answerone.net/locations/${borough}`,
    },
    openGraph: {
      url: `https://answerone.net/locations/${borough}`,
      title: locationContent.seoTitle ?? locationContent.title,
      description: locationContent.description,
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
      title: locationContent.seoTitle ?? locationContent.title,
      description: locationContent.description,
      images: ['https://answerone.net/images/og-image-v2.jpg'],
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { borough } = await params;
  const locationContent = getLocationBorough(borough);

  if (!locationContent) {
    notFound();
  }

  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: locationContent.title,
    url: `https://answerone.net/locations/${borough}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.prose h1', '.prose > p:first-of-type'],
    },
  };

  const boroughName = borough
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://answerone.net' },
      { '@type': 'ListItem', position: 2, name: 'Locations', item: 'https://answerone.net/locations' },
      { '@type': 'ListItem', position: 3, name: boroughName, item: `https://answerone.net/locations/${borough}` },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: locationContent.title,
    description: locationContent.description,
    datePublished: locationContent.date,
    author: {
      '@type': 'Organization',
      name: locationContent.author || 'AnswerOne Team',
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
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <MDXRemote
                source={locationContent.content}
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
