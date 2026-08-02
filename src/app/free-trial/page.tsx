import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import LeadCaptureForm from '@/components/LeadCaptureForm';

// Wave 1 conversion stub. X1 in docs/pages.manifest.json builds this out against
// phrase 18 ("free trial no contract") in Wave 2.
export const metadata: Metadata = {
  title: 'Free Trial | AnswerOne Live Answering Service',
  description:
    'Try AnswerOne free. Live, US-based receptionists answer your calls 24/7 with no contract and no automated phone trees. Start your free trial today.',
  alternates: {
    canonical: 'https://answerone.net/free-trial',
  },
  openGraph: {
    title: 'Free Trial | AnswerOne Live Answering Service',
    description:
      'Try AnswerOne free. Live, US-based receptionists answer your calls 24/7 with no contract.',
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
    title: 'Free Trial | AnswerOne Live Answering Service',
    description:
      'Try AnswerOne free. Live, US-based receptionists answer your calls 24/7 with no contract.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

export default function FreeTrialPage() {
  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h1 className="text-3xl lg:text-4xl font-bold mb-6 text-gray-900">
                  Try AnswerOne Free
                </h1>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Hear what your callers hear before you commit to anything. During your free
                  trial, live AnswerOne receptionists answer in your company&apos;s name, follow
                  your script, and deliver every message the way you ask for it. There is no
                  contract and no credit card required.
                </p>
                <ul className="list-disc list-inside space-y-2 mb-6 text-gray-700">
                  <li>No contract, no credit card, cancel any time</li>
                  <li>Your own script and escalation rules from day one</li>
                  <li>Messages by text, email, or live call transfer</li>
                  <li>US-based operators answering from Brooklyn since 1967</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  Questions first?{' '}
                  <a href="tel:17187488888" className="text-brand-red font-bold hover:underline">
                    Call (718) 748-8888
                  </a>
                  .
                </p>
              </div>
              <LeadCaptureForm idPrefix="free-trial" />
            </div>
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
