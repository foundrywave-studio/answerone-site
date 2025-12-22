import React from 'react';

interface LinkCardProps {
  title: string;
  description: string;
  href: string;
  icon: string;
}

export const LinkCard = ({ title, description, href, icon }: LinkCardProps) => {
  return (
    <a 
      href={href} 
      className="group block p-6 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 h-full"
    >
      <div className="flex flex-col h-full">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 leading-relaxed flex-grow">
          {description}
        </p>
        <div className="mt-4 text-brand-red font-semibold flex items-center gap-1">
          Learn More <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </a>
  );
};
