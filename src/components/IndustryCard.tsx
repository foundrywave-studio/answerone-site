import Link from 'next/link';
import Image from 'next/image';

interface IndustryCardProps {
  title: string;
  description: string;
  href: string;
  image?: string;
  features: string[];
}

export default function IndustryCard({
  title,
  description,
  href,
  image,
  features,
}: IndustryCardProps) {
  return (
    <Link href={href}>
      <div className="group h-full bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer">
        {image && (
          <div className="relative w-full h-48 bg-gray-100 overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className="p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {description}
          </p>
          <div className="space-y-2 mb-6">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-2 text-sm text-gray-700">
                <span className="text-brand-red font-bold">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>
          <div className="inline-block text-brand-red font-semibold group-hover:translate-x-1 transition-transform">
            Explore {title.split(' ')[0]} →
          </div>
        </div>
      </div>
    </Link>
  );
}
