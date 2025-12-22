import VideoEmbed from './VideoEmbed';
import DownloadButton from './DownloadButton';
import CallToAction from './CallToAction';
import { ComparisonTable } from './ComparisonTable';
import { Callout } from './Callout';
import { IconGrid } from './IconGrid';
import { LinkCard } from './LinkCard';
import { Quote } from './Quote';
import { MissedCallCalculator } from './MissedCallCalculator';
import { TrustBadge } from './TrustBadge';
import IndustryCard from '../IndustryCard';

export const mdxComponents = {
  VideoEmbed,
  DownloadButton,
  CallToAction,
  ComparisonTable,
  Callout,
  IconGrid,
  LinkCard,
  Quote,
  MissedCallCalculator,
  TrustBadge,
  IndustryCard,
  h1: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl lg:text-4xl font-bold mt-8 mb-4 text-gray-900" {...props} />
  ),
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl lg:text-3xl font-bold mt-8 mb-4 text-gray-900" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl lg:text-2xl font-bold mt-6 mb-3 text-gray-900" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-gray-700 leading-relaxed mb-4" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-brand-red pl-4 italic text-gray-600 my-6" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-brand-red hover:underline" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-gray-900" {...props} />
  ),
};

export { VideoEmbed, DownloadButton, CallToAction, ComparisonTable, Callout, IconGrid, LinkCard, Quote, MissedCallCalculator, TrustBadge, IndustryCard };
