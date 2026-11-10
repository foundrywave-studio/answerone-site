import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { getHumanVsAiArticle } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { Calendar, User, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Human vs AI Answering Services | AnswerOne',
  description: "Human Voice vs. AI: Discover why 67% of callers hang up on machines and how AnswerOne's live agents capture the leads that automated systems lose.",
  alternates: {
    canonical: "https://answerone.net/human-vs-ai",
  },
  openGraph: {
    url: "https://answerone.net/human-vs-ai",
    title: 'Human vs AI Answering Services | AnswerOne',
    description: "Human Voice vs. AI: Discover why 67% of callers hang up on machines and how AnswerOne's live agents capture the leads that automated systems lose.",
    type: 'article',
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
    title: 'Human vs AI Answering Services | AnswerOne',
    description: "Human Voice vs. AI: Discover why 67% of callers hang up on machines and how AnswerOne's live agents capture the leads that automated systems lose.",
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

export default function HumanVsAiPage() {
  const article = getHumanVsAiArticle('index');

  if (!article) {
    return (
      <div className="min-h-screen font-sans">
        <PageHeader />
        <main id="main-content" className="py-24 text-center">
          <h1 className="text-4xl font-bold">Content Coming Soon</h1>
        </main>
        <PageFooter />
      </div>
    );
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://answerone.net',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Human vs AI',
        item: 'https://answerone.net/human-vs-ai',
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Why is a live answering service better than AI for medical practices?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Unlike AI, live agents can detect emotional nuance and triage urgent medical calls with human judgment, ensuring patient safety and HIPAA-compliant care that algorithms cannot replicate.',
        },
      },
      {
        '@type': 'Question',
        name: 'Does using voicemail or AI cause businesses to lose leads?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Studies show that 67% of callers hang up when they reach a machine. A live human voice captures leads that automated systems often lose to competitors.',
        },
      },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    mainEntityOfPage: 'https://answerone.net/human-vs-ai',
    author: {
      '@type': 'Organization',
      name: article.author || 'AnswerOne Team',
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

  const ctaKeyword = article.ctaKeyword || 'answering service';

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />

        <section className="bg-brand-red text-white py-12 lg:py-16 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <nav className="flex items-center gap-2 text-sm mb-6 text-white/80">
                  <Link href="/" className="hover:text-white">Home</Link>
                  <span>/</span>
                  <span className="text-white">Human vs AI</span>
                </nav>

                <h1 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
                  {article.title}
                </h1>

                <div className="flex flex-wrap items-center gap-6 text-white/90">
                  {article.author && (
                    <div className="flex items-center gap-2">
                      <User size={18} />
                      <span>{article.author}</span>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <Calendar size={18} />
                    <span>
                      {new Date(article.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  {article.readTime && (
                    <div className="flex items-center gap-2">
                      <Clock size={18} />
                      <span>{article.readTime}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex justify-center lg:justify-end">
                <Image
                  src={article.thumbnail || '/images/human-vs-ai-hero.webp'}
                  alt={article.title}
                  width={600}
                  height={500}
                  className="w-full max-w-lg h-auto rounded-lg"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        <article className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto prose prose-lg">
              <MDXRemote source={article.content} components={mdxComponents} />

              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {faqSchema.mainEntity.map((qa) => (
                    <div key={qa.name}>
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{qa.name}</h3>
                      <p className="text-gray-700">{qa.acceptedAnswer.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 p-8 bg-gray-50 rounded-lg border-l-4 border-brand-red">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">
                  Ready to Try a {ctaKeyword}?
                </h3>
                <p className="text-gray-700 mb-6">
                  Experience the difference a live answering service can make for your business. 
                  Contact us today for a free consultation.
                </p>
                <ContactButton />
              </div>
            </div>
          </div>
        </article>
      </main>
      <PageFooter />
    </div>
  );
}
