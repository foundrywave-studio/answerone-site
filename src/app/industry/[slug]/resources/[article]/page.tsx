import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { getArticle, getArticlesByIndustry, getAllIndustrySlugs, getIndustryName, getArticlesBySlugs } from '@/lib/mdx';
import { ArrowLeft, Calendar, User, Clock, FileText, Video, Download, Phone } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string; article: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  const paths: { slug: string; article: string }[] = [];
  
  for (const slug of slugs) {
    const articles = getArticlesByIndustry(slug);
    for (const article of articles) {
      paths.push({ slug, article: article.slug });
    }
  }
  
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, article: articleSlug } = await params;
  const article = getArticle(slug, articleSlug);
  
  if (!article) {
    return { title: 'Article Not Found | AnswerOne' };
  }
  
  const industryName = getIndustryName(slug);
  
  return {
    title: `${article.title} | ${industryName} | AnswerOne`,
    description: article.description,
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      publishedTime: article.date,
      authors: article.author ? [article.author] : undefined,
      images: article.thumbnail ? [article.thumbnail] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: article.thumbnail ? [article.thumbnail] : undefined,
    },
  };
}

const typeIcons = {
  article: FileText,
  video: Video,
  download: Download,
};

const typeLabels = {
  article: 'Article',
  video: 'Video Guide',
  download: 'Downloadable Resource',
};

const mdxComponents = {
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl lg:text-4xl font-bold mt-8 mb-4 text-gray-900" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl lg:text-3xl font-bold mt-8 mb-4 text-gray-900" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl lg:text-2xl font-bold mt-6 mb-3 text-gray-900" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-gray-700 leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700 ml-4" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700 ml-4" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-brand-red pl-4 italic text-gray-600 my-6" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-brand-red hover:underline" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-gray-900" {...props} />
  ),
  CallToAction: ({ title = "Ready to Get Started?", description = "Contact us today to learn how we can help your business." }: { title?: string; description?: string }) => (
    <div className="my-8 bg-brand-red text-white rounded-lg p-8 text-center">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="mb-6 opacity-90">{description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a
          href="/contact"
          className="inline-flex items-center justify-center gap-2 bg-white text-brand-red px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Contact Us
        </a>
        <a
          href="tel:+17187488888"
          className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
        >
          <Phone size={18} />
          (718) 748-8888
        </a>
      </div>
    </div>
  ),
  VideoEmbed: ({ url, title = "Video" }: { url: string; title?: string }) => (
    <div className="my-8">
      <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg bg-gray-200">
        <iframe
          src={url.includes('youtube.com/watch') 
            ? `https://www.youtube.com/embed/${new URL(url).searchParams.get('v')}`
            : url.includes('youtu.be/') 
              ? `https://www.youtube.com/embed/${url.split('youtu.be/')[1]?.split('?')[0]}`
              : url
          }
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    </div>
  ),
  DownloadButton: ({ file, label = "Download Resource" }: { file: string; label?: string }) => (
    <div className="my-8 bg-gray-50 border border-gray-200 rounded-lg p-6">
      <a
        href={file}
        download
        className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
      >
        <Download size={18} />
        {label}
      </a>
    </div>
  ),
};

export default async function ArticlePage({ params }: Props) {
  const { slug, article: articleSlug } = await params;
  const article = getArticle(slug, articleSlug);
  
  if (!article) {
    notFound();
  }
  
  const industryName = getIndustryName(slug);
  const Icon = typeIcons[article.type];
  
  const relatedArticles = article.relatedArticles && article.relatedArticles.length > 0
    ? getArticlesBySlugs(article.relatedArticles).slice(0, 3)
    : getArticlesByIndustry(slug)
        .filter((a) => a.slug !== articleSlug)
        .slice(0, 3);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': article.type === 'video' ? 'VideoObject' : 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    author: article.author ? {
      '@type': 'Person',
      name: article.author,
    } : {
      '@type': 'Organization',
      name: 'AnswerOne',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AnswerOne',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.answerone.net/images/logo.webp',
      },
    },
    image: article.thumbnail,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.answerone.net/industry/${slug}/resources/${articleSlug}`,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.answerone.net/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Industries',
        item: 'https://www.answerone.net/industry/',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: industryName,
        item: `https://www.answerone.net/industry/${slug}/resources/`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: article.title,
        item: `https://www.answerone.net/industry/${slug}/resources/${articleSlug}/`,
      },
    ],
  };

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <main id="main-content">
        <article className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <nav className="mb-8">
                <ol className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
                  <li><Link href="/" className="hover:text-brand-red">Home</Link></li>
                  <li>/</li>
                  <li><Link href="/industry" className="hover:text-brand-red">Industries</Link></li>
                  <li>/</li>
                  <li><Link href={`/industry/${slug}/resources`} className="hover:text-brand-red">{industryName}</Link></li>
                  <li>/</li>
                  <li className="text-gray-900 font-medium truncate max-w-[200px]">{article.title}</li>
                </ol>
              </nav>

              <Link 
                href={`/industry/${slug}/resources`}
                className="inline-flex items-center gap-2 text-brand-red hover:underline mb-6"
              >
                <ArrowLeft size={18} />
                Back to {industryName} Resources
              </Link>

              <header className="mb-8">
                <div className="flex items-center gap-3 text-sm text-brand-red mb-4">
                  <Icon size={18} />
                  <span className="font-medium">{typeLabels[article.type]}</span>
                </div>
                
                <h1 className="text-3xl lg:text-5xl font-bold mb-6 text-gray-900">
                  {article.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-6">
                  {article.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 pb-6 border-b border-gray-200">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} />
                    {new Date(article.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                  {article.author && (
                    <span className="flex items-center gap-2">
                      <User size={16} />
                      {article.author}
                    </span>
                  )}
                  {article.readTime && (
                    <span className="flex items-center gap-2">
                      <Clock size={16} />
                      {article.readTime}
                    </span>
                  )}
                </div>
              </header>

              {article.thumbnail && (
                <div className="mb-8 rounded-lg overflow-hidden">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    className="w-full h-auto"
                  />
                </div>
              )}

              <div className="prose prose-lg max-w-none">
                <MDXRemote source={article.content} components={mdxComponents} />
              </div>

              <div className="mt-12 bg-brand-red text-white rounded-lg p-8 text-center">
                <h3 className="text-2xl font-bold mb-3">
                  Need {article.ctaKeyword || industryName} Answering Services?
                </h3>
                <p className="mb-6 opacity-90">
                  Let our trained receptionists handle your {(article.ctaKeyword || industryName).toLowerCase()} calls with expertise and care.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-white text-brand-red px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Get a Free Quote
                  </a>
                  <a
                    href="tel:+17187488888"
                    className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                  >
                    <Phone size={18} />
                    (718) 748-8888
                  </a>
                </div>
              </div>
            </div>
          </div>
        </article>

        {relatedArticles.length > 0 && (
          <section className="py-12 lg:py-16 bg-gray-50">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold mb-8">More {industryName} Resources</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedArticles.map((related) => {
                    const RelatedIcon = typeIcons[related.type];
                    return (
                      <Link
                        key={related.slug}
                        href={`/industry/${slug}/resources/${related.slug}`}
                        className="group bg-white p-6 rounded-lg hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-center gap-2 text-sm text-brand-red mb-2">
                          <RelatedIcon size={14} />
                          <span>{typeLabels[related.type]}</span>
                        </div>
                        <h3 className="font-bold group-hover:text-brand-red transition-colors">
                          {related.title}
                        </h3>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>
        )}

      </main>
      <PageFooter />
    </div>
  );
}
