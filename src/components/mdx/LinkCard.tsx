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
      className="group block p-6 bg-gray-50 rounded-2xl border border-transparent hover:border-brand-red/30 hover:bg-red-50 transition-all duration-300 h-full"
    >
      <div className="flex flex-col h-full">
        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-red">
          {title}
        </h3>
        <p className="text-gray-600 text-sm flex-grow">
          {description}
        </p>
        <div className="mt-4 text-brand-red font-semibold flex items-center gap-1 text-sm">
          Learn More <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </a>
  );
};
