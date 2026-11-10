import { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, User, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { mdxComponents } from '@/components/mdx';
import { getArticle, getArticlesByIndustry, getAllIndustrySlugs, getIndustryName } from '@/lib/mdx';

interface Props {
  params: Promise<{ slug: string; article: string }>;
}

export async function generateStaticParams() {
  const industrySlugs = getAllIndustrySlugs();
  return industrySlugs.flatMap((slug) =>
    getArticlesByIndustry(slug).map((article) => ({ slug, article: article.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, article: articleSlug } = await params;
  const article = getArticle(slug, articleSlug);

  if (!article) {
    return { title: 'Article Not Found | AnswerOne' };
  }

  return {
    title: article.seoTitle ?? article.title,
    description: article.description,
    alternates: {
      canonical: `https://answerone.net/industry/${slug}/resources/${articleSlug}`,
    },
    openGraph: {
      url: `https://answerone.net/industry/${slug}/resources/${articleSlug}`,
      title: article.seoTitle ?? article.title,
      description: article.description,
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
      title: article.seoTitle ?? article.title,
      description: article.description,
      images: ['https://answerone.net/images/og-image-v2.jpg'],
    },
  };
}

export default async function IndustryArticlePage({ params }: Props) {
  const { slug, article: articleSlug } = await params;
  const article = getArticle(slug, articleSlug);

  if (!article) {
    notFound();
  }

  const industryName = getIndustryName(slug);
  const ctaKeyword = article.ctaKeyword || 'answering service';

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://answerone.net' },
      { '@type': 'ListItem', position: 2, name: 'Industries', item: 'https://answerone.net/industry' },
      { '@type': 'ListItem', position: 3, name: industryName, item: `https://answerone.net/industry/${slug}` },
      { '@type': 'ListItem', position: 4, name: article.title, item: `https://answerone.net/industry/${slug}/resources/${articleSlug}` },
    ],
  };

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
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

  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <PageHeader />
      <main id="main-content">
        <section className="bg-brand-red text-white py-12 lg:py-16 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <nav className="flex items-center gap-2 text-sm mb-6 text-white/80 flex-wrap">
                  <Link href="/" className="hover:text-white">Home</Link>
                  <span>/</span>
                  <Link href="/industry" className="hover:text-white">Industries</Link>
                  <span>/</span>
                  <Link href={`/industry/${slug}`} className="hover:text-white">{industryName}</Link>
                  <span>/</span>
                  <span className="text-white">{article.title}</span>
                </nav>

                <h1 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight">
                  {article.title}
                </h1>
                <p className="text-lg text-white/90 mb-8 leading-relaxed">
                  {article.description}
                </p>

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
                  src={article.thumbnail || '/images/receptionists-photo.webp'}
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
            <div className="max-w-3xl mx-auto prose prose-lg">
              <MDXRemote source={article.content} components={mdxComponents} />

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
