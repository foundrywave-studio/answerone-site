import React from 'react';

interface GridItem {
  icon: string;
  title: string;
  description: string;
}

export const IconGrid = ({ items }: { items: GridItem[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
      {items.map((item, idx) => (
        <div 
          key={idx} 
          className="p-6 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-300"
        >
          <div className="text-3xl mb-3">{item.icon}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
          <div className="text-gray-600 leading-relaxed">{item.description}</div>
        </div>
      ))}
    </div>
  );
};
