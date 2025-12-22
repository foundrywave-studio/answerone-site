import { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { getArticlesByIndustry, getAllIndustrySlugs, getIndustryName, getIndustryIndex } from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { FileText, Video, Download, ArrowLeft } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industryName = getIndustryName(slug);
  const indexArticle = getIndustryIndex(slug);
  
  if (indexArticle) {
    return {
      title: `${indexArticle.title} | AnswerOne`,
      description: indexArticle.description,
      openGraph: {
        title: `${indexArticle.title} | AnswerOne`,
        description: indexArticle.description,
      },
    };
  }
  
  return {
    title: `${industryName} Resources | AnswerOne`,
    description: `Expert articles, guides, and resources for ${industryName.toLowerCase()} professionals. Learn best practices for phone answering and customer communication.`,
    openGraph: {
      title: `${industryName} Resources | AnswerOne`,
      description: `Expert articles, guides, and resources for ${industryName.toLowerCase()} professionals.`,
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
  video: 'Video',
  download: 'Download',
};

export default async function IndustryResourcesPage({ params }: Props) {
  const { slug } = await params;
  const industryName = getIndustryName(slug);
  const articles = getArticlesByIndustry(slug);
  const indexArticle = getIndustryIndex(slug);

  if (indexArticle) {
    return (
      <div className="min-h-screen font-sans">
        <PageHeader />
        <main id="main-content">
          <section className="bg-brand-red text-white py-16 lg:py-24">
            <div className="container mx-auto px-4">
              <Link 
                href={`/industry`}
                className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft size={18} />
                Back to Industries
              </Link>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
                {indexArticle.title}
              </h1>
              <p className="text-xl max-w-3xl leading-relaxed">
                {indexArticle.description}
              </p>
            </div>
          </section>

          <article className="py-16 lg:py-24 bg-white">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto prose prose-lg prose-headings:text-gray-900 prose-headings:font-bold prose-p:text-gray-700 prose-a:text-brand-red prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900">
                <MDXRemote 
                  source={indexArticle.content} 
                  components={mdxComponents}
                />
              </div>
            </div>
          </article>

          <section className="py-16 lg:py-24 bg-brand-red text-white">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl lg:text-5xl font-bold mb-6">
                Ready to Improve Your {industryName} Call Handling?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto">
                Our professional receptionists are trained to handle {industryName.toLowerCase()} inquiries 
                with care and expertise.
              </p>
              <ContactButton variant="cta" />
            </div>
          </section>
        </main>
        <PageFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <section className="bg-brand-red text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <Link 
              href={`/industry`}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft size={18} />
              Back to Industries
            </Link>
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              {industryName} Resources
            </h1>
            <p className="text-xl max-w-3xl leading-relaxed">
              Expert guides, articles, and resources to help {industryName.toLowerCase()} professionals 
              improve their customer communication and phone answering practices.
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            {articles.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {articles.map((article) => {
                  const Icon = typeIcons[article.type];
                  return (
                    <Link
                      key={article.slug}
                      href={`/industry/${slug}/resources/${article.slug}`}
                      className="group bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                    >
                      {article.thumbnail && (
                        <div className="aspect-video bg-gray-200 overflow-hidden">
                          <img
                            src={article.thumbnail}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-brand-red mb-3">
                          <Icon size={16} />
                          <span>{typeLabels[article.type]}</span>
                          {article.readTime && (
                            <>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-600">{article.readTime}</span>
                            </>
                          )}
                        </div>
                        <h2 className="text-xl font-bold mb-2 group-hover:text-brand-red transition-colors">
                          {article.title}
                        </h2>
                        <p className="text-gray-600 line-clamp-2">{article.description}</p>
                        <p className="text-sm text-gray-400 mt-4">
                          {new Date(article.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <FileText className="mx-auto text-gray-300 mb-4" size={64} />
                <h2 className="text-2xl font-bold text-gray-600 mb-2">Coming Soon</h2>
                <p className="text-gray-500 mb-8">
                  We're working on expert resources for {industryName.toLowerCase()} professionals.
                  Check back soon!
                </p>
                <ContactButton />
              </div>
            )}
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-brand-red text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Need Help With Your {industryName} Calls?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our professional receptionists are trained to handle {industryName.toLowerCase()} inquiries 
              with care and expertise.
            </p>
            <ContactButton variant="cta" />
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
