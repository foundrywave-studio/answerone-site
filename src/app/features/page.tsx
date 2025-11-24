import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import { Phone, Clock, Users, Shield, MessageSquare, CheckCircle } from "lucide-react";

export default function FeaturesPage() {
  const features = [
    {
      icon: Phone,
      title: "24/7 Live Answering",
      description: "Never miss a call with our round-the-clock professional receptionist service. Your customers can reach a real person any time, day or night."
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Customize when we answer your calls. Whether you need full-time coverage or just after-hours support, we adapt to your business needs."
    },
    {
      icon: Users,
      title: "Professional Receptionists",
      description: "Our highly trained team represents your business with professionalism and courtesy, creating a positive impression for every caller."
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Your data is protected with enterprise-grade security. All calls and messages are encrypted and stored securely in the cloud."
    },
    {
      icon: MessageSquare,
      title: "Multi-Channel Messaging",
      description: "Receive messages via phone, text, email, or fax. We deliver information however you prefer, ensuring you never miss important details."
    },
    {
      icon: CheckCircle,
      title: "Custom Scripts",
      description: "We follow your specific instructions and scripts to ensure every caller receives consistent, accurate information about your business."
    }
  ];

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />

      {/* Hero Section */}
      <section className="bg-brand-red text-white py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
            Our Features
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Discover the comprehensive suite of features that make AnswerOne the premier
            choice for professional telephone answering services in New York.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="w-16 h-16 bg-brand-red rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12 text-brand-red">
            Advanced Capabilities
          </h2>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Call Screening & Routing</h3>
              <p className="text-gray-700 mb-4">
                Our intelligent call routing ensures that urgent calls reach you immediately, while
                routine inquiries are handled according to your preferences.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Priority call identification</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Custom routing rules</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Emergency escalation protocols</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Appointment Scheduling</h3>
              <p className="text-gray-700 mb-4">
                Let our team manage your calendar. We can schedule, confirm, and reschedule
                appointments according to your availability.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Calendar integration</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Automated reminders</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>No-show reduction</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4">Bilingual Services</h3>
              <p className="text-gray-700 mb-4">
                Serve a diverse customer base with our bilingual receptionist team, fluent in
                English and Spanish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-brand-red text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            Ready to Experience the Difference?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied businesses that trust AnswerOne for their communication needs.
          </p>
          <a
            href="tel:17187488888"
            className="inline-block bg-brand-black text-white px-8 py-4 font-bold hover:bg-opacity-90 transition text-center leading-tight uppercase"
          >
            Call Us Today<br />(718) 748-8888
          </a>
        </div>
      </section>

      <PageFooter />
    </div>
  );
}
