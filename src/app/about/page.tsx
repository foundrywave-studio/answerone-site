import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import ContactButton from "@/components/ContactButton";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About AnswerOne | 24/7 Live Answering Service Since 1967",
  description: "Learn about AnswerOne's 50+ year history, award-winning team, and mission to bring the human touch back to customer service.",
  alternates: {
    canonical: "https://answerone.net/about",
  },
  openGraph: {
    url: "https://answerone.net/about",
    title: "About AnswerOne | 24/7 Live Answering Service Since 1967",
    description: "Learn about AnswerOne's 50+ year history, award-winning team, and mission to bring the human touch back to customer service.",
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
    title: "About AnswerOne | 24/7 Live Answering Service Since 1967",
    description: "Learn about AnswerOne's 50+ year history, award-winning team, and mission to bring the human touch back to customer service.",
    images: ["https://answerone.net/images/og-image-v2.jpg"],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "About", item: "https://answerone.net/about" },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <PageHeader />
      <main id="main-content">
      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            About AnswerOne
          </h1>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-brand-red uppercase">Our Mission</h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  At <a href="https://answerone.net" className="text-brand-red hover:underline">AnswerOne.net</a>, our mission is to empower businesses by providing exceptional answering and virtual receptionist services that enhance customer engagement, improve communication efficiency, and foster growth.
                </p>
                <p>
                  We are dedicated to delivering personalized and reliable support, ensuring every interaction reflects the professionalism and values of our clients. Our commitment to innovation, integrity, and excellence drives us to be the trusted partner businesses need to succeed in a dynamic marketplace.
                </p>
              </div>
              <div className="mt-8">
                <ContactButton variant="cta" />
              </div>
            </div>

            {/* Map and Customer Testimonials */}
            <div>
              <div className="mb-6">
                <Image
                  src="/images/about-map.webp"
                  alt="7014 13th Ave, Brooklyn, NY 11228"
                  width={500}
                  height={400}
                  className="rounded-lg w-full"
                  loading="lazy"
                />
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-2">Customer Testimonials</h3>
                <p className="text-sm text-gray-600 mb-3">7014 13th Avenue, Brooklyn, NY, 11228</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-4xl font-bold">4.50</span>
                  <div>
                    <div className="flex gap-1 text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600">based on 19 reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Award Winning Service */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-6">Award Winning Service</h2>
          <p className="text-center text-gray-700 mb-4 max-w-4xl mx-auto">
            AnswerOne participates in 2 national award programs to measure the quality and consistency of our services. This adds to our internal quality improvement program to monitor our team and provide coaching in near real time.
          </p>
          <p className="text-center text-gray-700 mb-12 max-w-4xl mx-auto">
            AnswerOne has proudly received these awards for over a decade. With our impeccable recruitment and training processes, we're confident we'll continue to earn this honor in the years to come.
          </p>

          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* ATSI Award */}
            <div className="bg-white p-8 rounded-lg">
              <div className="text-center mb-6">
                <Image
                  src="/images/atsi-2026-nineteen-years.webp"
                  alt="ATSI 2026 Award of Excellence - Nineteen Years"
                  width={200}
                  height={200}
                  className="mx-auto"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">ATSI: Award of Excellence</h3>
              <p className="text-center font-bold mb-4 text-gray-700">NINETEEN YEARS</p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Every year, the Association of TeleServices International (ATSI) honors top providers of telecommunications, call center services, and telephone answering services in North America with the prestigious Award of Excellence.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Companies are evaluated on stringent criteria including caller experience, courtesy, response time, accuracy, and overall service quality. Independent judges and "mystery callers" assess performance through numerous calls, ensuring only the best are recognized.
              </p>
            </div>

            {/* CAM-X Award */}
            <div className="bg-white p-8 rounded-lg">
              <div className="text-center mb-6">
                <Image
                  src="/images/camx-award.webp"
                  alt="CAM-X 2025 Award of Excellence - Top Ten"
                  width={200}
                  height={200}
                  className="mx-auto"
                  loading="lazy"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">CAM-X: Award of Excellence</h3>
              <p className="text-center font-bold mb-4 text-gray-700">TOP TEN - SIXTEEN YEARS</p>
              <p className="text-gray-700 leading-relaxed mb-4">
                The Award of Excellence program is all about celebrating the best in the telephone answering service industry by ensuring the agents consider the caller first in each interaction. This makes the caller believe they are the most important person, and that their call will be handled successfully.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Each year, this program shines a spotlight on companies that deliver top-notch service, ensuring customers get the best experience possible. It's a way to recognize those who go above and beyond in quality and customer care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white relative overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8">
            Are You Ready To Give Your Clients the AnswerOne Experience?
          </h2>
          <ContactButton variant="cta" />
        </div>
      </section>

      {/* Meet Our Team */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-16">Meet Our Team</h2>

          {/* Bill Smith, CEO */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
            <div className="flex justify-center">
              <Image
                src="/images/bill-smith.webp"
                alt="Bill Smith, CEO"
                width={400}
                height={400}
                className="rounded-full w-full max-w-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-brand-red">Bill Smith, CEO</h3>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Long before voicemail, pagers, and cell phones, businesses relied on humans to answer their phones. Fast forward 50 years, and this basic need has evolved into a revolutionary idea.
                </p>
                <p>
                  In the digital age, where everyone is virtually connected, there's a growing craving for human contact. Smart businesses know that having a warm, friendly, and professional receptionist available 24/7 keeps customers happy and businesses thriving. It's a pioneering movement of the future that's here now.
                </p>
                <p>
                  I invite you to experience the positive impact our receptionists can have on your business. The 24/7 human touch is driving the next wave of business growth, and your business shouldn't be left behind.
                </p>
                <p>
                  Think of us as your office extension, your 24-hour call center, your after-hours dispatch, or your emergency hotline.
                </p>
              </div>
            </div>
          </div>

          {/* Our Receptionists */}
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2 lg:order-1">
              <h3 className="text-3xl lg:text-4xl font-bold mb-6 text-brand-red">Our Receptionists</h3>
              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  At AnswerOne, our receptionists do more than just answer telephone calls—they care for your callers and make your company shine. As the link between you and your clients, we take customer service seriously.
                </p>
                <p>
                  Before joining our team, candidates must pass an extensive skills test. Once hired, they complete rigorous receptionist training before taking their first call.
                </p>
                <p>
                  AnswerOne's receptionists are an extraordinary team of friendly, professional men and women. Their can-do attitude and ability to make each caller feel special set them apart.
                </p>
                <p>
                  Our exceptional management systems are led by an outstanding group of managers who monitor performance daily to ensure we maintain our high standards. There is always a supervisor on duty for added quality control, and we voice record all calls on your line to protect you from misunderstandings.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 flex justify-center">
              <Image
                src="/images/receptionist-team.webp"
                alt="Our Receptionist Team"
                width={500}
                height={500}
                className="rounded-full w-full max-w-md"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
