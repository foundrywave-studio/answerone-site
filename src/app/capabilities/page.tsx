import { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import PageFooter from '@/components/PageFooter';
import ContactButton from '@/components/ContactButton';
import IndustryFilterClient from '@/components/IndustryFilterClient';

export const metadata: Metadata = {
  title: 'Human-Powered Answering Capabilities | AnswerOne',
  description: 'Explore 100% human-powered answering capabilities. From HIPAA-compliant triage to real-time dispatch, see why 24/7 live reception beats AI for your business.',
  alternates: {
    canonical: "https://answerone.net/capabilities",
  },
  openGraph: {
    url: "https://answerone.net/capabilities",
    title: 'Better Than AI: Discover AnswerOne\'s Human Answering Capabilities',
    description: 'Stop losing leads to bots. Explore our 24/7 live reception, secure medical triage, and real-time scheduling solutions.',
    type: 'website',
    images: [
      {
        url: 'https://answerone.net/images/og-image-v2.jpg',
        width: 1200,
        height: 630,
        alt: 'AnswerOne - Professional Answering Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Better Than AI: Discover AnswerOne\'s Human Answering Capabilities',
    description: 'Stop losing leads to bots. Explore our 24/7 live reception, secure medical triage, and real-time scheduling solutions.',
    images: ['https://answerone.net/images/og-image-v2.jpg'],
  },
};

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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://answerone.net" },
    { "@type": "ListItem", position: 2, name: "Capabilities", item: "https://answerone.net/capabilities" },
  ],
};

export default function CapabilitiesPage() {
  return (
    <div className="min-h-screen font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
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
            <IndustryFilterClient capabilities={capabilities} />
          </div>
        </section>
      </main>
      <PageFooter />
    </div>
  );
}
