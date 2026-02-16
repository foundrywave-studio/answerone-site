import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import ContactButton from "@/components/ContactButton";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://answerone.net",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness"],
  "name": "AnswerOne, Inc.",
  "url": "https://answerone.net",
  "logo": "https://answerone.net/images/logo.webp",
  "description": "AnswerOne brings the human touch back to customer service with friendly, professional receptionists available 24/7 from our New York call center. Serving businesses for over 40 years.",
  "foundingDate": "1967",
  "telephone": "+1-718-748-8888",
  "email": "info@answerone.net",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "7014 13th Avenue",
    "addressLocality": "Brooklyn",
    "addressRegion": "NY",
    "postalCode": "11228",
    "addressCountry": "US"
  },
  "areaServed": [
    "Brooklyn", "Manhattan", "Queens", "Bronx", "Staten Island", "New York City", "New York State"
  ],
  "priceRange": "$$",
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-718-748-8888",
    "contactType": "customer service",
    "availableLanguage": ["English", "Spanish"],
    "hoursAvailable": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  },
  "sameAs": [
    "https://www.facebook.com/AnswerOne.NY",
    "https://www.linkedin.com/company/answerone"
  ]
};

const speakableSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "AnswerOne: 24/7 Live Answering Service & Virtual Receptionists",
  "url": "https://answerone.net",
  "speakable": {
    "@type": "SpeakableSpecification",
    "cssSelector": [".speakable-headline", ".speakable-summary"]
  }
};

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Script
        id="organization-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <Script
        id="speakable-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakableSchema) }}
      />
      <PageHeader />
      <main id="main-content">

      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="speakable-headline text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                AnswerOne:<br />
                Calls Answered By People,<br />
                Not Machines
              </h1>
              <p className="speakable-summary text-lg mb-8 leading-relaxed">
                AnswerOne brings the human touch back to customer service with friendly, professional
                receptionists available 24/7 from our New York call center. Serving businesses for over
                40 years, we're here to help your business thrive—call us today!
              </p>
              <Link 
                href="/human-vs-ai" 
                className="inline-block bg-brand-black text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
              >
                WHY HUMAN BEATS AI
              </Link>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/images/hero-illustration.webp"
                alt="Professional receptionist answering calls"
                width={600}
                height={500}
                className="w-full max-w-lg h-auto"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-4 text-brand-red">
            What We Do
          </h2>
          <p className="text-center text-gray-700 mb-16 max-w-4xl mx-auto text-lg">
            At AnswerOne, we offer services that make your business run smoother and smarter.
            From handling those time-consuming tasks to providing support you never knew you
            needed, see how AnswerOne can help you thrive!
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <Image
                src="/images/icon-revenue.svg"
                alt="Increase Revenue"
                width={80}
                height={80}
                className="mb-6"
                loading="lazy"
              />
              <h3 className="text-2xl font-bold mb-4">
                INCREASE<br />REVENUE
              </h3>
              <p className="text-gray-700 mb-6">
                Boost your business revenue with a professional telephone answering service!
                Discover how AnswerOne can turn every call into an opportunity:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Capture Every Lead</strong> Never miss a potential customer with our 24/7 availability.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Improve Customer Satisfaction</strong> Provide prompt, friendly service that keeps clients coming back.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Enhance Productivity</strong> Focus on core tasks while we handle your calls and messages.
                  </div>
                </li>
              </ul>
            </div>

            {/* Card 2 */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <Image
                src="/images/icon-money.svg"
                alt="Save Money"
                width={80}
                height={80}
                className="mb-6"
                loading="lazy"
              />
              <h3 className="text-2xl font-bold mb-4">
                SAVE<br />MONEY
              </h3>
              <p className="text-gray-700 mb-6">
                Cut business expenses with a reliable telephone answering service! Discover how
                AnswerOne can help you save money and increase profit:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Reduce Staffing Costs:</strong> No need to hire additional full-time receptionists.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Lower Overhead:</strong> Save on office space and equipment by outsourcing your call handling.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Minimize Missed Appointments:</strong> Ensure every call is answered, reducing no-shows and maximizing efficiency.
                  </div>
                </li>
              </ul>
            </div>

            {/* Card 3 */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <Image
                src="/images/icon-efficiency.svg"
                alt="Enhance Efficiency"
                width={80}
                height={80}
                className="mb-6"
                loading="lazy"
              />
              <h3 className="text-2xl font-bold mb-4">
                ENHANCE<br />EFFICIENCY
              </h3>
              <p className="text-gray-700 mb-6">
                Streamline your operations with a professional telephone answering service! Find out
                how AnswerOne can boost your business efficiency:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Quick Response Times:</strong> Ensure every call is answered promptly, reducing wait times.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Organized Communication:</strong> Keep track of all messages and appointments.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Focus on Core Tasks:</strong> Let us handle the calls so you can concentrate on growing your business.
                  </div>
                </li>
              </ul>
            </div>

            {/* Card 4 */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <Image
                src="/images/icon-protection.svg"
                alt="Extra Protection"
                width={80}
                height={80}
                className="mb-6"
                loading="lazy"
              />
              <h3 className="text-2xl font-bold mb-4">
                EXTRA<br />PROTECTION
              </h3>
              <p className="text-gray-700 mb-6">
                Protect your business with a dependable telephone answering service! See how
                AnswerOne adds an extra layer of security:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Disaster Recovery:</strong> Maintain communication during emergencies with our reliable service.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Emergency Handling:</strong> With 40 years of experience you can feel confident your calls will be handled promptly.
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <svg className="w-5 h-5 text-brand-red mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <strong>Message and Call Archives:</strong> Calls and messages are recorded and stored securely in the cloud.
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Use AnswerOne Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <Image
                src="/images/team-collaboration.webp"
                alt="Team collaboration"
                width={500}
                height={500}
                className="w-full max-w-md"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-4 text-brand-red">
                Why Should You Use AnswerOne?
              </h2>
              <h3 className="text-2xl font-bold mb-6">
                Voicemail may be easy, but it's not always best for your business image.
              </h3>
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                To build strong customer relationships, you need top-quality service. AnswerOne's live
                receptionists provide exceptional customer care, share info about your products, and
                gather crucial details. We deliver messages immediately or at your specified time, via
                phone, text, email, or fax.
              </p>
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                Show your customers you care with AnswerOne. Unlike machines, our receptionists listen
                and respond to client needs, ensuring professional and respectful treatment every day.
              </p>
              <ContactButton variant="cta" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 lg:py-24 bg-brand-red text-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/images/nyc-skyline.webp"
                alt="New York City skyline"
                width={500}
                height={400}
                className="rounded-lg w-full"
                loading="lazy"
              />
            </div>
            <div>
              <div className="mb-8">
                <svg className="w-16 h-16 mb-4 opacity-50" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
                <p className="text-xl mb-6 leading-relaxed">
                  "AnswerOne has been our answering service for well over 15 years and they have always
                  been courteous, professional and competent. We have very specific detailed instructions
                  and AnswerOne executes them both efficiently and promptly.!"
                </p>
                <div className="flex items-center gap-4">
                  <Image
                    src="/images/testimonial-photo.webp"
                    alt="Debra Gillen"
                    width={60}
                    height={60}
                    className="rounded-full"
                    loading="lazy"
                  />
                  <div>
                    <p className="font-bold text-lg">Debra Gillen</p>
                    <p className="opacity-90">Rudin Management Co.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>
      <PageFooter />
    </div>
  );
}
