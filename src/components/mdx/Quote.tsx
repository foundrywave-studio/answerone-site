import React from 'react';

interface Props {
  author?: string;
  children: React.ReactNode;
}

export const Quote = ({ author, children }: Props) => {
  return (
    <figure className="my-8 p-6 bg-gray-50 rounded-lg border-l-4 border-brand-red">
      <blockquote className="text-lg text-gray-700 italic leading-relaxed">
        {children}
      </blockquote>
      {author && (
        <figcaption className="mt-4 text-gray-600 font-medium">
          — {author}
        </figcaption>
      )}
    </figure>
  );
};
