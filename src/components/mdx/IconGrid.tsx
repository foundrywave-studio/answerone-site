import React from 'react';

interface GridItem {
  icon: string;
  title: string;
  description: string;
}

export const IconGrid = ({ items }: { items: GridItem[] }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-10">
      {items.map((item, idx) => (
        <div key={idx} className="p-6 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
          <div className="text-3xl mb-4">{item.icon}</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
        </div>
      ))}
    </div>
  );
};
