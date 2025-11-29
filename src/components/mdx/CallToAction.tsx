import { Phone } from 'lucide-react';
import ContactButton from '@/components/ContactButton';

interface CallToActionProps {
  title?: string;
  description?: string;
}

export default function CallToAction({ 
  title = "Ready to Get Started?",
  description = "Contact us today to learn how we can help your business."
}: CallToActionProps) {
  return (
    <div className="my-8 bg-brand-red text-white rounded-lg p-8 text-center">
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="mb-6 opacity-90">{description}</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <ContactButton variant="cta" />
        <a
          href="tel:+17187488888"
          className="inline-flex items-center justify-center gap-2 bg-white text-brand-red px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          <Phone size={18} />
          (718) 748-8888
        </a>
      </div>
    </div>
  );
}
