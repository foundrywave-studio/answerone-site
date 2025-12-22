import { Metadata } from 'next';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import { getHumanVsAiArticles } from '@/lib/mdx';
import { FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Human vs AI Answering Services | AnswerOne',
  description: 'Compare AI-powered phone systems with live human operators. Discover why businesses choose real people for their answering service needs.',
  openGraph: {
    title: 'Human vs AI Answering Services | AnswerOne',
    description: 'Compare AI-powered phone systems with live human operators.',
  },
};

export default function HumanVsAiPage() {
  const articles = getHumanVsAiArticles();
  const pillarArticle = articles.find(a => a.slug === 'index');
  const childArticles = articles.filter(a => a.slug !== 'index');

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <section className="bg-brand-red text-white py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              Human vs AI Answering
            </h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Why live operators still deliver better results for your business
            </p>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            {pillarArticle && (
              <div className="mb-16">
                <Link
                  href="/human-vs-ai/index"
                  className="block bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300 border-l-4 border-brand-red"
                >
                  <div className="flex items-center gap-2 text-sm text-brand-red mb-3">
                    <FileText size={16} />
                    <span>Featured Guide</span>
                    {pillarArticle.readTime && (
                      <>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-600">{pillarArticle.readTime}</span>
                      </>
                    )}
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold mb-4 group-hover:text-brand-red transition-colors">
                    {pillarArticle.title}
                  </h2>
                  <p className="text-gray-600 text-lg mb-4">{pillarArticle.description}</p>
                  <span className="inline-flex items-center gap-2 text-brand-red font-semibold">
                    Read the full guide
                    <ArrowRight size={18} />
                  </span>
                </Link>
              </div>
            )}

            {childArticles.length > 0 && (
              <>
                <h2 className="text-2xl font-bold mb-8">Explore the Topic</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {childArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/human-vs-ai/${article.slug}`}
                      className="group bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300"
                    >
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-sm text-brand-red mb-3">
                          <FileText size={16} />
                          <span>Article</span>
                          {article.readTime && (
                            <>
                              <span className="text-gray-400">•</span>
                              <span className="text-gray-600">{article.readTime}</span>
                            </>
                          )}
                        </div>
                        <h3 className="text-xl font-bold mb-2 group-hover:text-brand-red transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-gray-600 line-clamp-2">{article.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-gray-100">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Experience the Difference
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              See why businesses trust live operators over AI for their customer calls.
            </p>
            <ContactButton />
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
