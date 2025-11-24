import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="min-h-screen font-sans">
      <PageHeader />

      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Contact Us
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Get in touch with our team today. We're here to answer your questions and
            help you find the perfect solution for your business.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-brand-red">Get In Touch</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-red rounded-lg p-3">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Phone</h3>
                    <a href="tel:17187488888" className="text-brand-red text-lg hover:underline">
                      (718) 748-8888
                    </a>
                    <p className="text-gray-600 mt-1">Call us anytime, 24/7</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-red rounded-lg p-3">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Address</h3>
                    <p className="text-gray-700">
                      7014 13th Avenue<br />
                      Brooklyn, NY 11228
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-red rounded-lg p-3">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Email</h3>
                    <a href="mailto:info@answerone.net" className="text-brand-red hover:underline">
                      info@answerone.net
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-brand-red rounded-lg p-3">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1">Hours</h3>
                    <p className="text-gray-700">
                      24/7 Service Available<br />
                      Office Hours: Mon-Fri 9am-5pm EST
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-gray-50 p-6 rounded-lg">
                <h3 className="font-bold text-xl mb-3">Emergency Support</h3>
                <p className="text-gray-700 mb-4">
                  Need immediate assistance? Our team is available 24/7 to help with any urgent matters.
                </p>
                <a
                  href="tel:17187488888"
                  className="inline-block bg-brand-red text-white px-6 py-3 font-bold hover:bg-opacity-90 transition uppercase"
                >
                  Call Now
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-6 text-brand-red">Send Us a Message</h2>

              <form className="space-y-6">
                <div>
                  <label htmlFor="name" className="block font-bold mb-2">Name *</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-brand-red"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="company" className="block font-bold mb-2">Company</label>
                  <input
                    type="text"
                    id="company"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-brand-red"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block font-bold mb-2">Email *</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-brand-red"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block font-bold mb-2">Phone *</label>
                  <input
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-brand-red"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block font-bold mb-2">Message *</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-brand-red resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-red text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
                >
                  Send Message
                </button>

                <p className="text-sm text-gray-600 text-center">
                  * Required fields. We'll respond within 24 hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-brand-red">
            Visit Our Brooklyn Office
          </h2>
          <div className="max-w-4xl mx-auto bg-gray-300 rounded-lg overflow-hidden" style={{height: '400px'}}>
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4" />
                <p className="font-bold">7014 13th Avenue, Brooklyn, NY 11228</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
