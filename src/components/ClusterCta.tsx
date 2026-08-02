import Link from 'next/link';

interface ClusterCtaProps {
  heading: string;
  body: string;
  /** Pricing pages may use /free-trial as the primary CTA. */
  href?: string;
  label?: string;
}

export default function ClusterCta({
  heading,
  body,
  href = '/get-started',
  label = 'Get Started',
}: ClusterCtaProps) {
  return (
    <section className="py-12 lg:py-16 bg-brand-black text-white">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        <h2 className="text-2xl lg:text-3xl font-bold mb-4">{heading}</h2>
        <p className="text-slate-300 mb-8 leading-relaxed">{body}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href={href}
            className="inline-block bg-brand-red text-white px-8 py-4 font-bold hover:bg-opacity-90 transition uppercase"
          >
            {label}
          </Link>
          <a
            href="tel:17187488888"
            className="inline-block border border-white/30 text-white px-8 py-4 font-bold hover:bg-white/10 transition uppercase"
          >
            Call (718) 748-8888
          </a>
        </div>
      </div>
    </section>
  );
}
