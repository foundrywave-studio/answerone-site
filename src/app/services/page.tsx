import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import { Check } from "lucide-react";

export default function ServicesPage() {
  const plans = [
    {
      name: "Basic",
      minutes: "65 MINUTES",
      price: "$95",
      perMinute: "$1.45",
      icon: "/images/plans/basic-icon.png",
      features: [
        "24 Hour Operator Availability",
        "Answering in Your Name or Company",
        "Message taking per your instructions",
        "Message delivery by phone",
        "Message delivery by SMS or email",
        "Daily summary of messages by email"
      ],
      description: "Only need afterhours service with a moderate amount of calls per month."
    },
    {
      name: "Growth",
      minutes: "120 MINUTES",
      price: "$170",
      perMinute: "$1.40",
      icon: "/images/plans/growth-icon.png",
      popular: true,
      features: [
        "24 Hour Operator Availability",
        "Answering in Your Name or Company",
        "Message taking per your instructions",
        "Message delivery by phone",
        "Message delivery by SMS or email",
        "Daily summary of messages by email",
        "Patching of Live Calls"
      ],
      description: "Add the option to have your important or emergency calls connected directly to you."
    },
    {
      name: "Pro",
      minutes: "225 MINUTES",
      price: "$295",
      perMinute: "$1.35",
      icon: "/images/plans/pro-icon.png",
      features: [
        "24 Hour Operator Availability",
        "Answering in Your Name or Company",
        "Message taking per your instructions",
        "Message delivery by phone",
        "Message delivery by SMS or email",
        "Daily summary of messages by email",
        "Patching of Live Calls"
      ],
      description: "For the busier office that needs office overflow calls handled during the day."
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6">
            Service Plans & Pricing
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Magnetically Attract Your Ideal Prospects, Convert Them Into Clients And Generate More Repeat Business And Referrals All On Auto Pilot!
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
                className={`rounded-lg p-8 flex flex-col ${
                  plan.popular
                    ? 'bg-brand-red text-white shadow-2xl scale-105'
                    : 'bg-gray-50'
                }`}
              >
                {plan.popular && (
                  <div className="bg-brand-black text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-4 self-start">
                    MOST POPULAR
                  </div>
                )}

                <div className="flex justify-center mb-6">
                  <Image
                    src={plan.icon}
                    alt={`${plan.name} plan icon`}
                    width={120}
                    height={120}
                    className="object-contain"
                  />
                </div>

                <div className={`text-sm font-bold mb-2 ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.minutes}
                </div>

                <h3 className="text-3xl font-bold mb-2">{plan.name}</h3>
                
                <div className="mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className={`text-lg ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>/month</span>
                </div>

                <p className={`text-sm mb-4 ${plan.popular ? 'text-white/80' : 'text-gray-500'}`}>
                  {plan.perMinute} Additional Minutes
                </p>

                <p className={`mb-6 ${plan.popular ? 'text-white/90' : 'text-gray-600'}`}>
                  {plan.description}
                </p>

                <ul className="space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-start gap-3">
                      <Check
                        className={`flex-shrink-0 mt-1 ${
                          plan.popular ? 'text-white' : 'text-brand-red'
                        }`}
                        size={20}
                      />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto">
                  <a
                    href="tel:17187488888"
                    className={`block w-full py-3 px-6 font-bold text-center transition ${
                      plan.popular
                        ? 'bg-brand-black text-white hover:bg-opacity-90'
                        : 'bg-brand-red text-white hover:bg-opacity-90'
                    }`}
                  >
                    GET STARTED
                  </a>
                </div>
              </div>
            ))}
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
