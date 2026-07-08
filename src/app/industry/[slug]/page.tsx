import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getIndustryIndex, getIndustryName, getAllIndustrySlugs } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industryIndex = getIndustryIndex(slug);
  
  if (!industryIndex) {
    return { title: 'Industry Not Found | AnswerOne' };
  }

  return {
    title: industryIndex.title,
    description: industryIndex.description,
    alternates: {
      canonical: `https://answerone.net/industry/${slug}`,
    },
    openGraph: {
      title: industryIndex.title,
      description: industryIndex.description,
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
      title: industryIndex.title,
      description: industryIndex.description,
      images: ['https://answerone.net/images/og-image-v2.jpg'],
    },
  };
}

export default async function IndustryLandingPage({ params }: Props) {
  const { slug } = await params;
  const industryIndex = getIndustryIndex(slug);

  if (!industryIndex) {
    notFound();
  }

  const speakableSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: industryIndex.title,
    url: `https://answerone.net/industry/${slug}`,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.prose h1', '.prose > p:first-of-type'],
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://answerone.net' },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://answerone.net/industry' },
      { '@type': 'ListItem', position: 3, name: getIndustryName(slug), item: `https://answerone.net/industry/${slug}` },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: industryIndex.title,
    description: industryIndex.description,
    datePublished: industryIndex.date,
    author: {
      '@type': 'Organization',
      name: industryIndex.author || 'AnswerOne Team',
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
                source={industryIndex.content}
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
