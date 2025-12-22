import React from 'react';

interface CalloutProps {
  children: React.ReactNode;
  type?: 'info' | 'warning' | 'success';
}

export const Callout = ({ children, type = 'info' }: CalloutProps) => {
  const styles = {
    info: 'bg-gray-50 border-brand-red text-gray-800',
    warning: 'bg-amber-50 border-amber-500 text-amber-800',
    success: 'bg-emerald-50 border-emerald-500 text-emerald-800',
  };

  const icons = {
    info: '💡',
    warning: '⚠️',
    success: '✅',
  };

  return (
    <div className={`my-6 p-4 rounded-lg border-l-4 ${styles[type]} shadow-sm`}>
      <div className="flex gap-3">
        <span className="text-xl">{icons[type]}</span>
        <div className="text-sm md:text-base font-medium">{children}</div>
      </div>
    </div>
  );
};
