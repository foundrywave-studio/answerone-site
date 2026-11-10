import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import LeadCaptureForm from "@/components/LeadCaptureForm";

export const metadata: Metadata = {
  title: "Spring Offer: 1 Free Week of Live Answering | AnswerOne",
  description: "Get 1 week of 24/7 live answering service free. Since 1967, AnswerOne has given NYC businesses US-based human receptionists. No bots, no contracts.",
  alternates: {
    canonical: "https://answerone.net/lp/brooklyn-answering-service-spring-offer",
  },
  openGraph: {
    title: "Spring Into Growth: Get 1 Week of Live Answering—Free",
    description: "Don't let your busiest season die on voicemail. Since 1967, AnswerOne has provided NYC businesses with 24/7, US-based human receptionists.",
    url: "https://answerone.net/lp/brooklyn-answering-service-spring-offer",
    type: "website",
    images: [
      {
        url: "https://answerone.net/images/og-image-v2.jpg",
        width: 1200,
        height: 630,
        alt: "AnswerOne - Professional Answering Service",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Spring Into Growth: Get 1 Week of Live Answering—Free",
    description: "Don't let your busiest season die on voicemail. 24/7, US-based human receptionists since 1967.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const landingPageSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "AnswerOne, Inc.",
  "url": "https://answerone.net",
  "logo": "https://answerone.net/images/logo.webp",
  "description": "Professional 24/7 live answering service in Brooklyn, NY. Award-winning human receptionists serving NYC businesses since 1967.",
  "foundingDate": "1967",
  "telephone": "+1-718-748-8888",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "7014 13th Avenue",
    "addressLocality": "Brooklyn",
    "addressRegion": "NY",
    "postalCode": "11228",
    "addressCountry": "US",
  },
  "areaServed": [
    "Brooklyn",
    "Manhattan",
    "Queens",
    "Bronx",
    "Staten Island",
    "New York City",
  ],
  "priceRange": "$$",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Spring 2026 Offer",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "1 Free Week of Live Answering Service",
        "description": "Try AnswerOne's 24/7 live answering service free for one week. No credit card required.",
        "price": "0",
        "priceCurrency": "USD",
      },
    ],
  },
};

export default function SpringOfferLandingPage() {
  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(landingPageSchema) }}
      />

      <header className="bg-brand-red py-4">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <Link href="/">
            <Image
              src="/images/logo.svg"
              alt="AnswerOne"
              width={404}
              height={50}
              className="h-10 w-auto"
              priority
            />
          </Link>
          <a
            href="tel:17187488888"
            className="text-white font-bold hover:text-white/90 transition text-sm lg:text-base"
          >
            (718) 748-8888
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="bg-gradient-to-br from-brand-black to-slate-800 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block bg-brand-red text-white text-sm font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wide">
                  Limited Spring Offer
                </span>
                <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight mb-6">
                  Spring Into Growth: Get 1 Week of Live Answering—<span className="text-brand-red">Free.</span>
                </h1>
                <p className="text-lg lg:text-xl text-gray-300 mb-8 leading-relaxed">
                  Don&apos;t let your busiest season die on voicemail. Since 1967, AnswerOne has provided NYC businesses with 24/7, US-based human receptionists. No bots. Just real people representing your brand.
                </p>
                <div className="hidden lg:flex items-center gap-6 text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    No contracts
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    No credit card
                  </div>
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    Cancel anytime
                  </div>
                </div>
              </div>
              <div>
                <LeadCaptureForm />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-center mb-4">
              Because AI Can&apos;t Replace a New Yorker.
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
              Our Brooklyn-based receptionists bring something AI never will—local knowledge, genuine empathy, and the ability to actually help your callers.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Empathy & Nuance</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our receptionists understand NYC neighborhoods and local accents—things AI still struggles to process accurately.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Sub-18-Second Answer Times</h3>
                <p className="text-gray-600 leading-relaxed">
                  We answer faster than most in-house teams, ensuring your leads don&apos;t hang up and call a competitor.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-8 h-8 text-brand-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/></svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Bilingual Support</h3>
                <p className="text-gray-600 leading-relaxed">
                  Reach every corner of the Five Boroughs with fluent English and Spanish support.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-center mb-4">
              Tailored for Your Industry
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12">
              We don&apos;t do one-size-fits-all. Our receptionists are trained for the specific demands of your business.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/></svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Medical</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  HIPAA-compliant triage and secure messaging for NYC clinics.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-amber-50 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"/></svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Legal</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Professional case intake and conflict screening for law firms.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Home Services</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  24/7 emergency dispatch for HVAC, plumbing, and restoration.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z"/></svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Property Management</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Real-time handling of tenant emergencies and maintenance requests.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-extrabold mb-6">
                  Trusted by NYC Businesses for Over 50 Years
                </h2>
                <blockquote className="border-l-4 border-brand-red pl-6 mb-8">
                  <p className="text-lg text-gray-700 italic leading-relaxed mb-4">
                    &ldquo;AnswerOne has been our secret weapon for over a decade. They know our clients, they know our city, and they never miss a beat.&rdquo;
                  </p>
                  <footer className="text-gray-500 font-medium">— NYC Law Partner</footer>
                </blockquote>
                <div className="flex flex-wrap gap-6 items-center">
                  <div className="text-center">
                    <Image
                      src="/images/atsi-2026-nineteen-years.webp"
                      alt="ATSI Award of Excellence - 19 Consecutive Years"
                      width={100}
                      height={100}
                      className="mx-auto mb-2 h-auto w-auto"
                      loading="lazy"
                    />
                    <p className="text-xs text-gray-500 font-medium">19 Years</p>
                  </div>
                  <div className="text-center">
                    <Image
                      src="/images/award-camx.webp"
                      alt="CAM-X Platinum Award - 16 Consecutive Years"
                      width={100}
                      height={100}
                      className="mx-auto mb-2 h-auto w-auto"
                      loading="lazy"
                    />
                    <p className="text-xs text-gray-500 font-medium">16 Years</p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gray-100 rounded-xl overflow-hidden">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3028.0326982876586!2d-73.99688032346314!3d40.624881041593394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c244f133f6527b%3A0x497cc04c331f7e23!2s7014%2013th%20Ave%2C%20Brooklyn%2C%20NY%2011228!5e0!3m2!1sen!2sus!4v1732484956432!5m2!1sen!2sus"
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="AnswerOne Brooklyn Office Location"
                    className="rounded-xl"
                  ></iframe>
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <svg className="w-5 h-5 text-brand-red mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/></svg>
                  <div>
                    <p className="font-bold text-gray-900">7014 13th Ave, Brooklyn, NY 11228</p>
                    <p className="text-sm text-gray-500">Real people. Real office. Right here in Brooklyn.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-brand-red text-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl lg:text-4xl font-extrabold mb-4">
                Ready to Stop Missing Calls?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Your competitors are answering their phones right now. Make sure you&apos;re answering yours—with a real, trained professional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#claim-offer"
                  className="inline-block bg-white text-brand-red px-8 py-4 font-bold rounded-lg hover:bg-gray-100 transition uppercase tracking-wide text-center"
                >
                  Claim My Free Week
                </a>
                <a
                  href="tel:17187488888"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 font-bold rounded-lg hover:bg-white/10 transition uppercase tracking-wide text-center"
                >
                  Call (718) 748-8888
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="claim-offer" className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto">
              <LeadCaptureForm idPrefix="lp-bottom" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-brand-black text-white py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <div className="flex items-center gap-6">
              <p>7014 13th Ave, Brooklyn, NY 11228</p>
              <a href="tel:17187488888" className="hover:text-white transition font-medium">(718) 748-8888</a>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/AnswerOne.NY" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Facebook">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="https://www.linkedin.com/company/answerone" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=AnswerOne+Inc%2C+7014+13th+Avenue%2C+Brooklyn%2C+NY+11228" target="_blank" rel="noopener noreferrer" className="hover:text-white transition" aria-label="Google Business Profile">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C7.31 0 3.07 3.22 1.66 7.62l4.08 3.17C6.79 7.76 9.15 5.55 12 5.55c1.77 0 3.25.59 4.47 1.56l3.34-3.34C17.73 1.72 15.09 0 12 0zm0 24c3.09 0 5.73-1.08 7.63-2.93l-3.63-2.82c-1.05.7-2.42 1.2-4 1.2-3.07 0-5.67-2.07-6.6-4.87l-4.08 3.15C3.07 20.78 7.31 24 12 24z"/></svg>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/terms-conditions" className="hover:text-white transition">Terms</Link>
              <Link href="/privacy-policy" className="hover:text-white transition">Privacy</Link>
            </div>
          </div>
          <div className="text-center text-xs text-gray-500 mt-6">
            AnswerOne® is a registered trademark of AnswerOne, Inc. © Copyright {new Date().getFullYear()}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
