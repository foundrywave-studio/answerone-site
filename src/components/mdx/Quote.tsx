interface QuoteProps {
  author: string;
  role?: string;
  children: React.ReactNode;
}

export function Quote({ author, role, children }: QuoteProps) {
  return (
    <figure className="my-8 p-6 bg-gray-50 border-l-4 border-brand-red rounded-lg">
      <blockquote className="text-lg text-gray-700 italic leading-relaxed mb-4">
        {children}
      </blockquote>
      <figcaption className="text-gray-600">
        <span className="font-semibold text-gray-900">— {author}</span>
        {role && <span className="text-gray-500">, {role}</span>}
      </figcaption>
    </figure>
  );
}
