import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import PageFooter from "@/components/PageFooter";
import ContactButton from "@/components/ContactButton";
import { Building2, Heart, Briefcase, Home, Wrench, Scale, ArrowRight } from "lucide-react";

export default function IndustryPage() {
  const industries = [
    {
      icon: Heart,
      title: "Healthcare",
      slug: "healthcare",
      description: "HIPAA-compliant answering services for medical practices, clinics, and healthcare providers. We handle appointment scheduling, patient inquiries, and emergency calls with care and professionalism."
    },
    {
      icon: Scale,
      title: "Legal Services",
      slug: "legal",
      description: "Confidential call handling for law firms and attorneys. Our team is trained to manage sensitive information and urgent client matters with discretion and accuracy."
    },
    {
      icon: Home,
      title: "Property Management",
      slug: "property-management",
      description: "24/7 tenant support, maintenance requests, and emergency response for property managers and real estate professionals. Never miss a critical call from tenants or vendors."
    },
    {
      icon: Briefcase,
      title: "Professional Services",
      slug: "professional-services",
      description: "Enhance your professional image with dedicated receptionist support for consultants, accountants, and business services. We represent your brand with excellence."
    },
    {
      icon: Wrench,
      title: "Home Services",
      slug: "home-services",
      description: "Round-the-clock call management for contractors, plumbers, electricians, and HVAC professionals. Capture every service request and emergency call."
    },
    {
      icon: Building2,
      title: "Small Business",
      slug: "small-business",
      description: "Affordable solutions for startups and small businesses. Get enterprise-level receptionist services without the enterprise cost."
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
            Industries We Serve
          </h1>
          <p className="text-xl max-w-3xl mx-auto leading-relaxed">
            Specialized answering services tailored to your industry's unique needs
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 p-8 rounded-lg hover:shadow-lg transition-shadow duration-300 flex flex-col"
                >
                  <div className="w-16 h-16 bg-brand-red rounded-lg flex items-center justify-center mb-6">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{industry.title}</h3>
                  <p className="text-gray-700 leading-relaxed flex-grow">{industry.description}</p>
                  <Link 
                    href={`/industry/${industry.slug}/resources`}
                    className="inline-flex items-center gap-2 text-brand-red font-semibold mt-6 hover:underline"
                  >
                    View Resources
                    <ArrowRight size={18} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industry-Specific Features */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-12 text-brand-red">
            Industry-Specific Solutions
          </h2>

          <div className="max-w-5xl mx-auto space-y-8">
            {/* Healthcare */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Heart className="text-brand-red" />
                Healthcare Solutions
              </h3>
              <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>HIPAA-compliant call handling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Appointment scheduling & reminders</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>On-call physician dispatching</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Patient information intake</span>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Scale className="text-brand-red" />
                Legal Services Solutions
              </h3>
              <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Confidential message handling</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Client intake & screening</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Court deadline management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Attorney-specific call routing</span>
                </li>
              </ul>
            </div>

            {/* Property Management */}
            <div className="bg-white p-8 rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
                <Home className="text-brand-red" />
                Property Management Solutions
              </h3>
              <ul className="grid md:grid-cols-2 gap-4 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>24/7 emergency maintenance dispatch</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Tenant inquiry management</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Work order creation & tracking</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-brand-red mt-1">✓</span>
                  <span>Multi-property call management</span>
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
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let us show you how our industry-specific solutions can help your business grow.
          </p>
          <ContactButton variant="cta" />
        </div>
      </section>
      </main>
      <PageFooter />
    </div>
  );
}
