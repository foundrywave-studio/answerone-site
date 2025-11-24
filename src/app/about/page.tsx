import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen font-sans">
      <PageHeader />

      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            About AnswerOne
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Serving New York businesses with professional telephone answering services since 1967
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold mb-8 text-brand-red">Our Story</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                For over 55 years, AnswerOne has been the trusted voice behind countless New York businesses.
                Founded in 1967, we pioneered professional telephone answering services at a time when personal
                service was everything.
              </p>
              <p>
                While technology has changed dramatically, our commitment to the human touch remains unwavering.
                We believe that every call represents an opportunity—to help a customer, close a sale, or simply
                make someone's day a little better.
              </p>
              <p>
                Today, we serve businesses across every industry, from healthcare and legal services to
                property management and professional services. Our team of experienced receptionists handle
                thousands of calls every day, each with the same professionalism and care as if it were their own business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12 text-brand-red">
            Our Values
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-brand-red mb-4">Professionalism</div>
              <p className="text-gray-700">
                Every interaction reflects the highest standards of professional service.
                We treat your customers as if they were our own.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-brand-red mb-4">Reliability</div>
              <p className="text-gray-700">
                With 24/7 coverage and 55+ years in business, you can count on us to be
                there when your customers need you.
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <div className="text-4xl font-bold text-brand-red mb-4">Excellence</div>
              <p className="text-gray-700">
                We don't just answer phones—we create exceptional experiences that help
                your business grow and succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <Image
                src="https://ext.same-assets.com/2157481122/2044326820.webp"
                alt="New York City"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-5xl font-bold mb-6 text-brand-red">
                Why Choose AnswerOne?
              </h2>
              <ul className="space-y-4 text-lg">
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>55+ years of experience serving New York businesses</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>Based in Brooklyn, we understand the New York market</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>Highly trained, professional receptionists</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>State-of-the-art technology with a personal touch</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>Customized solutions for every business</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-brand-red font-bold mt-1">✓</span>
                  <span>Transparent pricing with no hidden fees</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-brand-red text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Become Part of Our Story
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join the hundreds of businesses that trust AnswerOne for their communication needs.
          </p>
          <a
            href="tel:17187488888"
            className="inline-block bg-brand-black text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
          >
            Call Us Today: (718) 748-8888
          </a>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
