import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ClusterFaq from '@/components/ClusterFaq';
import ClusterCta from '@/components/ClusterCta';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getComparisonPage, getAllComparisonSlugs } from '@/lib/mdx';
import { buildServiceSchema, buildFaqSchema } from '@/lib/cluster-schema';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ comparison: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllComparisonSlugs();
  return slugs.map((comparison) => ({ comparison }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { comparison } = await params;
  const page = getComparisonPage(comparison);

  if (!page) {
    return { title: 'Page Not Found | AnswerOne' };
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `https://answerone.net/compare/${comparison}`,
    },
    openGraph: {
      title: page.title,
      description: page.description,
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
      title: page.title,
      description: page.description,
      images: ['https://answerone.net/images/og-image-v2.jpg'],
    },
  };
}

export default async function ComparisonPage({ params }: Props) {
  const { comparison } = await params;
  const page = getComparisonPage(comparison);

  if (!page) {
    notFound();
  }

  const pathname = `/compare/${comparison}`;
  const serviceSchema = buildServiceSchema(page, pathname);
  const faqSchema = buildFaqSchema(page);

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        )}
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg max-w-none">
              <MDXRemote source={page.content} components={mdxComponents} />
            </div>
          </div>
        </section>
        <ClusterFaq faqs={page.faqs} />
        <ClusterCta
          heading="Switching is easier than you think."
          body="We will map your current call flow, write your script, and run both services in parallel until you are confident enough to cut over."
        />
      </main>
      <PageFooter />
    </div>
  );
}
