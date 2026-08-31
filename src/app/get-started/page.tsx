import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import LeadCaptureForm from '@/components/LeadCaptureForm';

// Wave 1 conversion stub. X2 in docs/pages.manifest.json builds this out against
// phrases 22 ("sign up today") and 38 ("live receptionist this week") in Wave 2.
export const metadata: Metadata = {
  title: 'Get Started With AnswerOne | Live Answering Service',
  description:
    'Start with AnswerOne and have live, US-based receptionists answering your calls. Tell us how you want calls handled and we build your script before you go live.',
  alternates: {
    canonical: 'https://answerone.net/get-started',
  },
  openGraph: {
    title: 'Get Started With AnswerOne | Live Answering Service',
    description:
      'Start with AnswerOne and have live, US-based receptionists answering your calls. No bots, no contracts.',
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
    title: 'Get Started With AnswerOne | Live Answering Service',
    description:
      'Start with AnswerOne and have live, US-based receptionists answering your calls. No bots, no contracts.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

export default function GetStartedPage() {
  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                  Get Started With AnswerOne
                </h1>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Getting started takes one conversation. Tell us your call volume, how you
                  want calls handled, and where messages should go — text, email, or live
                  transfer. We write your script, set your escalation rules, and have live
                  receptionists answering in your company&apos;s name.
                </p>
                <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
                  <li>US-based operators in Brooklyn, answering since 1967</li>
                  <li>24/7/365 coverage, including nights, weekends, and holidays</li>
                  <li>Messages delivered by text, email, or live call transfer</li>
                  <li>No contracts and no automated phone trees</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Prefer to talk it through?{' '}
                  <a href="tel:17187488888" className="text-brand-red font-bold hover:underline">
                    Call (718) 748-8888
                  </a>
                  .
                </p>
              </div>
              <LeadCaptureForm idPrefix="get-started" />
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
