import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import { Check } from "lucide-react";

export default function ServicesPage() {
  const plans = [
    {
      name: "Basic",
      description: "Perfect for small businesses and startups",
      features: [
        "50 minutes per month",
        "24/7 live answering",
        "Message taking",
        "Email/SMS notifications",
        "Basic call screening",
        "Professional greetings"
      ]
    },
    {
      name: "Professional",
      description: "Ideal for growing businesses",
      popular: true,
      features: [
        "150 minutes per month",
        "24/7 live answering",
        "Message taking & forwarding",
        "Email/SMS/Fax notifications",
        "Advanced call screening",
        "Custom scripts",
        "Appointment scheduling",
        "Bilingual services"
      ]
    },
    {
      name: "Enterprise",
      description: "For established businesses with high call volume",
      features: [
        "Unlimited minutes",
        "24/7 live answering",
        "Dedicated account manager",
        "All Professional features",
        "Priority support",
        "Custom integrations",
        "Detailed analytics",
        "Multi-location support"
      ]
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
            Our Plans
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your business. All plans include professional
            receptionists and 24/7 coverage.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-lg p-8 ${
                  plan.popular
                    ? 'bg-brand-red text-white shadow-2xl scale-105'
                    : 'bg-gray-50'
                }`}
              >
                {plan.popular && (
                  <div className="bg-brand-black text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
                    MOST POPULAR
                  </div>
                )}

                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                <p className={`mb-6 ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                <div className="mb-8">
                  <a
                    href="tel:17187488888"
                    className={`block w-full py-3 px-6 font-bold text-center transition ${
                      plan.popular
                        ? 'bg-brand-black text-white hover:bg-opacity-90'
                        : 'bg-brand-red text-white hover:bg-opacity-90'
                    }`}
                  >
                    CALL FOR PRICING
                  </a>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <Check
                        className={`flex-shrink-0 mt-1 ${
                          plan.popular ? 'text-white' : 'text-brand-red'
                        }`}
                        size={20}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12 text-brand-red">
            Add-On Services
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Order Taking</h3>
              <p className="text-gray-700">
                We can process orders on your behalf, ensuring accuracy and customer satisfaction.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Lead Qualification</h3>
              <p className="text-gray-700">
                Pre-screen potential customers to ensure your sales team focuses on qualified leads.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Virtual Receptionist</h3>
              <p className="text-gray-700">
                A dedicated receptionist who becomes an extension of your team.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Call Recording</h3>
              <p className="text-gray-700">
                Record calls for quality assurance, training, and compliance purposes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Web Chat Support</h3>
              <p className="text-gray-700">
                Extend our services to your website with live chat functionality.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-3">Custom Reporting</h3>
              <p className="text-gray-700">
                Get detailed insights into your call patterns and customer interactions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 bg-brand-red text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Let's Find the Right Plan for You
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Call us today to discuss your specific needs and get a custom quote.
          </p>
          <a
            href="tel:17187488888"
            className="inline-block bg-brand-black text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
          >
            (718) 748-8888
          </a>
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
