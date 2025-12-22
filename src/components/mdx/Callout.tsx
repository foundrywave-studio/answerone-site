import React from 'react';

interface CalloutProps {
  children: React.ReactNode;
  type?: 'info' | 'warning' | 'success';
}

export const Callout = ({ children, type = 'info' }: CalloutProps) => {
  const styles = {
    info: 'bg-brand-offwhite border-brand-red',
    warning: 'bg-amber-50 border-amber-500',
    success: 'bg-emerald-50 border-emerald-600',
  };

  const icons = {
    info: '💡',
    warning: '⚠️',
    success: '✅',
  };

  return (
    <div className={`my-6 p-5 rounded-lg border-l-4 ${styles[type]}`}>
      <div className="flex gap-3 items-start">
        <span className="text-xl flex-shrink-0">{icons[type]}</span>
        <div className="text-gray-700 leading-relaxed">{children}</div>
      </div>
    </div>
  );
};
