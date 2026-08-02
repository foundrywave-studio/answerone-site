import type { FaqItem } from '@/lib/mdx';

interface ClusterFaqProps {
  faqs: FaqItem[];
}

/**
 * Renders the visible FAQ for a content-cluster page. The same frontmatter
 * array feeds the FAQPage JSON-LD on the route, so the markup and the schema
 * can never drift apart.
 */
export default function ClusterFaq({ faqs }: ClusterFaqProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="py-12 lg:py-16 bg-brand-offwhite">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="text-2xl lg:text-3xl font-bold mb-8 text-gray-900">
          Frequently Asked Questions
        </h2>
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-white p-6 rounded-lg border border-gray-200">
              <dt className="font-bold text-lg text-gray-900 mb-2">{faq.q}</dt>
              <dd className="text-gray-700 leading-relaxed">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
