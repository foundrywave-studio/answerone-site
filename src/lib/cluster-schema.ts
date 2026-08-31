import { CANONICAL_DOMAIN } from './canonical';
import type { ClusterPage } from './mdx';

const PROVIDER = {
  '@type': 'LocalBusiness',
  name: 'AnswerOne, Inc.',
  url: CANONICAL_DOMAIN,
  telephone: '+1-718-748-8888',
  foundingDate: '1967',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '7014 13th Avenue',
    addressLocality: 'Brooklyn',
    addressRegion: 'NY',
    postalCode: '11228',
    addressCountry: 'US',
  },
};

export function buildServiceSchema(page: ClusterPage, pathname: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.h1,
    description: page.description,
    serviceType: page.serviceType,
    url: `${CANONICAL_DOMAIN}${pathname}`,
    provider: PROVIDER,
    areaServed: page.areaServed.map((name) => ({ '@type': 'Place', name })),
  };
}

export function buildFaqSchema(page: ClusterPage) {
  if (page.faqs.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: page.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a,
      },
    })),
  };
}
