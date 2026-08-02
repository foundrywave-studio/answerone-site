import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ClusterFaq from '@/components/ClusterFaq';
import ClusterCta from '@/components/ClusterCta';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getVerticalPage, getAllVerticalSlugs } from '@/lib/mdx';
import { buildServiceSchema, buildFaqSchema } from '@/lib/cluster-schema';
import { getOfferForVertical } from '@/lib/offers';
import { mdxComponents } from '@/components/mdx';
import { notFound } from 'next/navigation';

interface Props {
  params: Promise<{ vertical: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllVerticalSlugs();
  return slugs.map((vertical) => ({ vertical }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { vertical } = await params;
  const page = getVerticalPage(vertical);

  if (!page) {
    return { title: 'Page Not Found | AnswerOne' };
  }

  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `https://answerone.net/answering-service/${vertical}`,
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

export default async function VerticalPage({ params }: Props) {
  const { vertical } = await params;
  const page = getVerticalPage(vertical);

  if (!page) {
    notFound();
  }

  const pathname = `/answering-service/${vertical}`;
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
          heading="Ready for a real person on every call?"
          body="Tell us how you want calls handled and we will build your script, your escalation rules, and your delivery preferences before you go live."
          offer={getOfferForVertical(vertical)}
        />
      </main>
      <PageFooter />
    </div>
  );
}
