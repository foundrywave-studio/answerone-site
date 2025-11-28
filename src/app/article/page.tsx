import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import { Calendar, ArrowRight } from "lucide-react";

export default function ArticlePage() {
  const articles = [
    {
      title: "10 Reasons Your Business Needs a Professional Answering Service",
      excerpt: "Discover how a professional answering service can transform your business operations, improve customer satisfaction, and boost your bottom line.",
      date: "March 15, 2024",
      category: "Business Tips"
    },
    {
      title: "The True Cost of Missed Calls for Small Businesses",
      excerpt: "Every missed call could be a lost opportunity. Learn how much money your business might be leaving on the table and what you can do about it.",
      date: "March 10, 2024",
      category: "Industry Insights"
    },
    {
      title: "How to Choose the Right Answering Service for Your Business",
      excerpt: "Not all answering services are created equal. Here's what to look for when selecting a partner for your business communications.",
      date: "March 5, 2024",
      category: "Guides"
    },
    {
      title: "HIPAA Compliance: What Healthcare Providers Need to Know",
      excerpt: "Understanding HIPAA requirements for phone communications and how to ensure your answering service meets all regulatory standards.",
      date: "February 28, 2024",
      category: "Healthcare"
    },
    {
      title: "24/7 Availability: Meeting Modern Customer Expectations",
      excerpt: "Today's customers expect instant access. Learn why round-the-clock availability is no longer optional for growing businesses.",
      date: "February 20, 2024",
      category: "Customer Service"
    },
    {
      title: "Property Management After Hours: Best Practices",
      excerpt: "Managing emergency maintenance calls and tenant issues outside business hours doesn't have to be stressful. Here's how to do it right.",
      date: "February 15, 2024",
      category: "Property Management"
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Articles & Resources
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Expert insights, tips, and best practices for better business communication
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block bg-brand-red text-white px-4 py-2 font-bold mb-4">
              FEATURED ARTICLE
            </span>
            <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-brand-red">
              Why Human Touch Still Matters in Customer Service
            </h2>
            <div className="flex items-center gap-4 text-gray-600 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={18} />
                March 20, 2024
              </span>
              <span>•</span>
              <span>5 min read</span>
            </div>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              In an age of automation and AI, the value of human interaction has never been higher.
              Customers crave authentic connections, and businesses that provide them stand out from
              the competition. Learn why investing in real people to answer your phones is one of the
              best decisions you can make for your business.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-brand-red text-white px-6 py-3 font-bold hover:bg-opacity-90 transition"
            >
              Read Full Article
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-brand-red">Latest Articles</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <article
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <span className="inline-block bg-gray-100 text-brand-red px-3 py-1 text-sm font-bold mb-3">
                    {article.category}
                  </span>
                  <h3 className="text-xl font-bold mb-3 hover:text-brand-red transition-colors">
                    <a href="#">{article.title}</a>
                  </h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500 flex items-center gap-2">
                      <Calendar size={16} />
                      {article.date}
                    </span>
                    <a
                      href="#"
                      className="text-brand-red font-bold hover:underline inline-flex items-center gap-1"
                    >
                      Read More
                      <ArrowRight size={16} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-brand-red text-center">Browse by Category</h2>

          <div className="flex flex-wrap justify-center gap-4">
            {['All Articles', 'Business Tips', 'Industry Insights', 'Guides', 'Healthcare', 'Customer Service', 'Property Management', 'Technology'].map((category) => (
              <button
                key={category}
                className="px-6 py-3 bg-gray-100 hover:bg-brand-red hover:text-white transition-colors font-bold rounded"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 lg:py-24 bg-brand-red text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Stay Informed
            </h2>
            <p className="text-xl mb-8">
              Subscribe to our newsletter for the latest tips, insights, and industry news delivered
              to your inbox monthly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 text-gray-900 rounded focus:outline-none"
              />
              <button className="bg-brand-black text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-brand-red">
            Have Questions?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-700">
            Our team is here to help you find the right solution for your business.
          </p>
          <a
            href="tel:17187488888"
            className="inline-block bg-brand-red text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
          >
            Call Us: (718) 748-8888
          </a>
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
