import React from 'react';

interface Props {
  type?: 'info' | 'warning' | 'success';
  children: React.ReactNode;
}

export const Callout = ({ type = 'info', children }: Props) => {
  const styles = {
    info: 'bg-gray-100 border-gray-400 text-gray-800',
    warning: 'bg-amber-50 border-amber-400 text-amber-900',
    success: 'bg-green-50 border-green-400 text-green-900',
  };

  return (
    <div className={`my-6 p-4 border-l-4 rounded-r-lg ${styles[type]}`}>
      {children}
    </div>
  );
};
