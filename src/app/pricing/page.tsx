import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ClusterFaq from '@/components/ClusterFaq';
import ClusterCta from '@/components/ClusterCta';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getPricingPage } from '@/lib/mdx';
import { buildServiceSchema, buildFaqSchema } from '@/lib/cluster-schema';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

const page = getPricingPage();

export const metadata: Metadata = {
  title: page?.title ?? 'Answering Service Pricing | AnswerOne',
  description: page?.description ?? '',
  alternates: {
    canonical: 'https://answerone.net/pricing',
  },
  openGraph: {
    title: page?.title ?? 'Answering Service Pricing | AnswerOne',
    description: page?.description ?? '',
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
    title: page?.title ?? 'Answering Service Pricing | AnswerOne',
    description: page?.description ?? '',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

export default function PricingPage() {
  if (!page) {
    notFound();
  }

  const serviceSchema = buildServiceSchema(page, '/pricing');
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
          heading="See what your plan would actually cost."
          body="Give us your call volume and how you want messages delivered, and we will price it against the plan that fits — no obligation."
          href="/free-trial"
          label="Start Your Free Trial"
        />
      </main>
      <PageFooter />
    </div>
  );
}
