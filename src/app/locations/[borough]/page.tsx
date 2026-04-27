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
    title: locationContent.title,
    description: locationContent.description,
    alternates: {
      canonical: `https://answerone.net/locations/${borough}`,
    },
    openGraph: {
      title: locationContent.title,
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
      title: locationContent.title,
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
