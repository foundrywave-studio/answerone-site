import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { getHumanVsAiArticle, getHumanVsAiArticles, getArticlesBySlugs } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { Calendar, User, Clock } from 'lucide-react';

interface Props {
  params: Promise<{ article: string }>;
}

export async function generateStaticParams() {
  const articles = getHumanVsAiArticles();
  return articles.map((article) => ({ article: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article: articleSlug } = await params;
  const article = getHumanVsAiArticle(articleSlug);
  
  if (!article) {
    return { title: 'Article Not Found | AnswerOne' };
  }
  
  return {
    title: `${article.seoTitle ?? article.title} | AnswerOne`,
    description: article.description,
    alternates: {
      // content/human-vs-ai/index.mdx backs the /human-vs-ai hub; this duplicate route points at it.
      canonical: articleSlug === 'index' ? 'https://answerone.net/human-vs-ai' : `https://answerone.net/human-vs-ai/${articleSlug}`,
    },
    openGraph: {
      url: `https://answerone.net/human-vs-ai/${articleSlug}`,
      title: article.seoTitle ?? article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.date,
      authors: article.author ? [article.author] : undefined,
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

export default async function HumanVsAiArticlePage({ params }: Props) {
  const { article: articleSlug } = await params;
  const article = getHumanVsAiArticle(articleSlug);
  
  if (!article) {
    notFound();
  }

  const allArticles = getHumanVsAiArticles();
  let relatedArticles = article.relatedArticles && article.relatedArticles.length > 0
    ? getArticlesBySlugs(article.relatedArticles)
    : [];
  
  if (relatedArticles.length === 0) {
    relatedArticles = allArticles
      .filter(a => a.slug !== articleSlug && a.slug !== 'index')
      .slice(0, 3);
  }

  const ctaKeyword = article.ctaKeyword || 'answering service';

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
      {
        '@type': 'ListItem',
        position: 3,
        name: article.title,
        item: `https://answerone.net/human-vs-ai/${articleSlug}`,
      },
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
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['.speakable-headline', '.speakable-summary'],
    },
  };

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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />

        <section className="bg-brand-red text-white py-12 lg:py-16 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <nav className="flex items-center gap-2 text-sm mb-6 text-white/80">
                  <Link href="/" className="hover:text-white">Home</Link>
                  <span>/</span>
                  <Link href="/human-vs-ai" className="hover:text-white">Human vs AI</Link>
                  <span>/</span>
                  <span className="text-white">{article.title}</span>
                </nav>

                <h1 className="speakable-headline text-3xl lg:text-5xl font-bold mb-6 leading-tight">
                  {article.title}
                </h1>
                <p className="speakable-summary text-lg text-white/90 mb-8 leading-relaxed">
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

        {relatedArticles.length > 0 && (
          <section className="py-12 lg:py-16 bg-gray-100">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-center">
                Related Articles
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.slug}
                    href={related.industrySlug === 'human-vs-ai' 
                      ? `/human-vs-ai/${related.slug}`
                      : `/industry/${related.industrySlug}/resources/${related.slug}`
                    }
                    className="bg-white p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
                  >
                    <h3 className="font-bold text-lg mb-2 hover:text-brand-red transition-colors">
                      {related.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">{related.description}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <PageFooter />
    </div>
  );
}
