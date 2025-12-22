'use client';

import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import IndustryFilter from '@/components/IndustryFilter';

export default function CapabilitiesPage() {
  const [activeTab, setActiveTab] = useState('all');

  const capabilities = [
    {
      title: "24/7 Live Receptionist",
      capability: "Your Business is Always Open",
      description: "Don't let your marketing dollars go to waste on a voicemail. Our human agents provide a professional first impression around the clock, ensuring you never miss a midnight lead or an early morning emergency.",
      tags: ["small-business", "home-services", "legal"],
      benefits: ["100% human-powered", "Bilingual support available", "Zero-latency call pick-up"],
      icon: "👤"
    },
    {
      title: "Urgent Call Patching",
      capability: "Instant Connection to Your VIPs",
      description: "We filter out the noise so you can focus on the work. Our agents identify high-priority callers and patch them directly to your mobile phone, briefing you on the situation before you ever say 'Hello.'",
      tags: ["medical", "legal", "small-business"],
      benefits: ["Eliminate phone tag", "Discreet screening of solicitors", "Warm hand-offs for every call"],
      icon: "📞"
    },
    {
      title: "On-Call Scheduling",
      capability: "A Full Calendar Without the Admin",
      description: "We bridge the gap between 'Interested' and 'Booked.' Our agents integrate with your existing scheduling software to secure appointments in real-time while the caller is still on the line.",
      tags: ["medical", "home-services"],
      benefits: ["Direct EHR/CRM integration", "Live calendar synchronization", "Immediate booking confirmations"],
      icon: "📅"
    },
    {
      title: "HIPAA Compliant Messaging",
      capability: "Secure Communication You Can Trust",
      description: "For medical practices, security is non-negotiable. We ensure every message containing Protected Health Information (PHI) is delivered through secure, encrypted channels that meet 2026 HIPAA standards.",
      tags: ["medical"],
      benefits: ["BAA agreement coverage", "End-to-end encryption", "Full audit trails for every message"],
      icon: "🔒"
    },
    {
      title: "Message Delivery",
      capability: "Your Messages, Your Way",
      description: "AnswerOne connects high-priority calls in real-time, prepping you first. We deliver messages via call, text, or email immediately, at intervals, or using a customized combo approach to fit your needs.",
      tags: ["medical", "legal", "small-business"],
      benefits: ["Multi-channel delivery", "Scheduled message batching", "Real-time priority alerts"],
      icon: "📨"
    },
    {
      title: "Call Screening & Routing",
      capability: "Smart Filtering for Your Priorities",
      description: "With our intelligent screening system, high-priority clients are routed directly to you while we handle routine inquiries with professionalism. Customize protocols for each caller type.",
      tags: ["legal", "medical", "small-business"],
      benefits: ["Industry-specific protocols", "Custom call routing rules", "Instant caller tagging"],
      icon: "🎯"
    },
    {
      title: "Dispatch Management",
      capability: "Your Field Team, Perfectly Coordinated",
      description: "Our state-of-the-art dashboard keeps track of all your field employees. We deliver specific tasks to assigned staff and dispatch messages, ensuring you always know where your team is.",
      tags: ["home-services", "small-business"],
      benefits: ["Real-time GPS tracking", "Task assignment workflow", "Completion confirmation"],
      icon: "🚗"
    },
    {
      title: "Appointment Booking",
      capability: "Turn Calls Into Confirmed Bookings",
      description: "Our agents don't just take appointments—they close the sale. With direct integrations to your scheduling system, we confirm availability and secure the booking before the call ends.",
      tags: ["medical", "home-services", "legal"],
      benefits: ["Zero double-bookings", "Automated confirmations", "Real-time availability sync"],
      icon: "✅"
    },
    {
      title: "Emergency Protocol Management",
      capability: "Ready When Seconds Count",
      description: "For on-call teams and emergency services, we manage complex escalation protocols with precision. Your team gets instant notifications through their preferred channels.",
      tags: ["medical"],
      benefits: ["Customized escalation rules", "Multi-channel alerts", "Documented response times"],
      icon: "🚨"
    }
  ];

  const filteredCapabilities = activeTab === 'all' 
    ? capabilities 
    : capabilities.filter(c => c.tags.includes(activeTab));

  return (
    <div className="min-h-screen font-sans">
      <PageHeader />
      <main id="main-content">
        <section className="bg-brand-red text-white py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 animate-fade-in-up">
              Irreplaceable Human Intelligence
            </h1>
            <p className="text-xl max-w-3xl mx-auto leading-relaxed">
              Explore the capabilities that turn a standard answering service into a strategic growth partner for your business.
            </p>
          </div>
        </section>

        <section className="py-12 lg:py-16 bg-white">
          <div className="container mx-auto px-4">
            <IndustryFilter activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-gray-50">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="grid md:grid-cols-2 gap-12">
              {filteredCapabilities.map((cap, index) => (
                <div key={cap.title} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-lg transition-shadow">
                  <div className="text-5xl mb-4">{cap.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{cap.title}</h3>
                  <p className="text-brand-red font-semibold text-lg mb-4">{cap.capability}</p>
                  <p className="text-gray-700 mb-6 leading-relaxed">{cap.description}</p>
                  <div className="space-y-2">
                    {cap.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2">
                        <span className="text-brand-red font-bold mt-1">✓</span>
                        <span className="text-gray-600">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-24 bg-brand-red text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Business Communication?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's discuss which capabilities matter most for your industry and goals.
            </p>
            <ContactButton variant="cta" />
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
