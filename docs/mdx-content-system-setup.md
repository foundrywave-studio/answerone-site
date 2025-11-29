# MDX Content System Setup Guide

A complete guide for implementing an MDX-based content management system in Next.js 15+ projects. This system enables Git-based content management for articles, guides, and resources organized by category.

## Overview

This system provides:
- MDX content files with frontmatter metadata
- Dynamic routing for category/article pages
- SEO-optimized pages with JSON-LD schema markup
- Reusable components for videos, downloads, and CTAs
- Static site generation for optimal performance

## Prerequisites

- Next.js 15+ with App Router
- Node.js 18+ or Bun
- Tailwind CSS (for styling examples)

---

## Step 1: Install Dependencies

```bash
# Using npm
npm install next-mdx-remote-client gray-matter

# Using bun
bun add next-mdx-remote-client gray-matter
```

**Package purposes:**
- `next-mdx-remote-client` - Renders MDX content on the server (RSC compatible)
- `gray-matter` - Parses frontmatter from MDX files

---

## Step 2: Create Folder Structure

```
your-project/
├── content/
│   └── categories/           # Your content categories
│       ├── category-one/     # e.g., "healthcare", "tutorials"
│       │   ├── article-slug.mdx
│       │   └── another-article.mdx
│       └── category-two/
│           └── article-slug.mdx
├── src/
│   ├── app/
│   │   └── [category]/
│   │       └── resources/
│   │           ├── page.tsx           # Category listing
│   │           └── [article]/
│   │               └── page.tsx       # Individual article
│   ├── components/
│   │   └── mdx/
│   │       └── index.tsx              # MDX components
│   └── lib/
│       └── mdx.ts                     # MDX utilities
```

---

## Step 3: Create MDX Utility Functions

Create `src/lib/mdx.ts`:

```typescript
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

// Define your categories
export const CATEGORIES = [
  { slug: 'category-one', name: 'Category One', description: 'Description here' },
  { slug: 'category-two', name: 'Category Two', description: 'Description here' },
] as const;

export type CategorySlug = typeof CATEGORIES[number]['slug'];

export interface ArticleFrontmatter {
  title: string;
  description: string;
  date: string;
  type?: 'article' | 'video' | 'download';
  author?: string;
  readTime?: string;
  thumbnail?: string;
  featured?: boolean;
  ctaKeyword?: string;  // Custom keyword for the auto-generated CTA at the end of articles
  relatedArticles?: string[];  // Array of article slugs to show as related (falls back to same-category articles if not specified)
}

export interface Article {
  slug: string;
  category: string;
  frontmatter: ArticleFrontmatter;
  content: string;
}

const contentDirectory = path.join(process.cwd(), 'content/categories');

export function getCategoryBySlug(slug: string) {
  return CATEGORIES.find(cat => cat.slug === slug);
}

export function getArticlesForCategory(categorySlug: string): Article[] {
  const categoryPath = path.join(contentDirectory, categorySlug);
  
  if (!fs.existsSync(categoryPath)) {
    return [];
  }

  const files = fs.readdirSync(categoryPath).filter(file => file.endsWith('.mdx'));

  const articles = files.map(filename => {
    const filePath = path.join(categoryPath, filename);
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug: filename.replace('.mdx', ''),
      category: categorySlug,
      frontmatter: data as ArticleFrontmatter,
      content,
    };
  });

  // Sort by date, newest first
  return articles.sort((a, b) => 
    new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime()
  );
}

export function getArticle(categorySlug: string, articleSlug: string): Article | null {
  const filePath = path.join(contentDirectory, categorySlug, `${articleSlug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug: articleSlug,
    category: categorySlug,
    frontmatter: data as ArticleFrontmatter,
    content,
  };
}

export function getAllArticles(): Article[] {
  return CATEGORIES.flatMap(category => getArticlesForCategory(category.slug));
}

export function getAllArticlePaths() {
  return getAllArticles().map(article => ({
    category: article.category,
    article: article.slug,
  }));
}
```

---

## Step 4: Create MDX Components

Create `src/components/mdx/index.tsx`:

```tsx
import React from 'react';

// Call-to-Action Block
export function CallToAction({ 
  title, 
  description 
}: { 
  title: string; 
  description: string;
}) {
  return (
    <div className="my-8 p-6 bg-gray-100 rounded-lg border-l-4 border-red-600">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-700 mb-4">{description}</p>
      <a 
        href="/contact" 
        className="inline-block bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700"
      >
        Contact Us
      </a>
    </div>
  );
}

// Video Embed Component
export function VideoEmbed({ 
  url, 
  title 
}: { 
  url: string; 
  title: string;
}) {
  // Extract video ID from YouTube URL
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([^&\n?#]+)/);
    return match ? match[1] : null;
  };

  const videoId = getYouTubeId(url);
  
  if (!videoId) {
    return <p>Invalid video URL</p>;
  }

  return (
    <div className="my-8">
      <div className="relative pb-[56.25%] h-0 overflow-hidden rounded-lg">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full"
        />
      </div>
      <p className="text-sm text-gray-600 mt-2 text-center">{title}</p>
    </div>
  );
}

// Download Button Component
export function DownloadButton({ 
  file, 
  label 
}: { 
  file: string; 
  label: string;
}) {
  return (
    <a
      href={file}
      download
      className="inline-flex items-center gap-2 my-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      {label}
    </a>
  );
}

// Component map for MDXRemote
export const mdxComponents = {
  CallToAction,
  VideoEmbed,
  DownloadButton,
  // Add default HTML element styling
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-bold mt-8 mb-4" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-semibold mt-6 mb-3" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="mb-4 leading-relaxed" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc pl-6 mb-4 space-y-2" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="text-red-600 hover:underline" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-4 border-gray-300 pl-4 italic my-4" {...props} />
  ),
};
```

---

## Step 5: Create Category Listing Page

Create `src/app/[category]/resources/page.tsx`:

```tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { 
  CATEGORIES, 
  getCategoryBySlug, 
  getArticlesForCategory 
} from '@/lib/mdx';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map(category => ({
    category: category.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);
  
  if (!categoryData) return { title: 'Not Found' };

  return {
    title: `${categoryData.name} Resources`,
    description: categoryData.description,
  };
}

export default async function CategoryResourcesPage({ params }: Props) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    notFound();
  }

  const articles = getArticlesForCategory(category);

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">{categoryData.name} Resources</h1>
      <p className="text-gray-600 mb-8">{categoryData.description}</p>

      {articles.length === 0 ? (
        <p>No articles available yet. Check back soon!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map(article => (
            <Link
              key={article.slug}
              href={`/${category}/resources/${article.slug}`}
              className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition-shadow"
            >
              <span className="text-sm text-red-600">
                {article.frontmatter.type || 'Article'}
              </span>
              <h2 className="text-xl font-semibold mt-2 mb-2">
                {article.frontmatter.title}
              </h2>
              <p className="text-gray-600 text-sm">
                {article.frontmatter.description}
              </p>
              {article.frontmatter.readTime && (
                <span className="text-xs text-gray-500 mt-4 block">
                  {article.frontmatter.readTime}
                </span>
              )}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
```

---

## Step 6: Create Article Page

Create `src/app/[category]/resources/[article]/page.tsx`:

```tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { 
  CATEGORIES, 
  getCategoryBySlug, 
  getArticle, 
  getAllArticlePaths,
  getArticlesForCategory 
} from '@/lib/mdx';
import { mdxComponents } from '@/components/mdx';

interface Props {
  params: Promise<{ category: string; article: string }>;
}

export async function generateStaticParams() {
  return getAllArticlePaths();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category, article: articleSlug } = await params;
  const article = getArticle(category, articleSlug);

  if (!article) return { title: 'Not Found' };

  return {
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    openGraph: {
      title: article.frontmatter.title,
      description: article.frontmatter.description,
      type: 'article',
      publishedTime: article.frontmatter.date,
      authors: article.frontmatter.author ? [article.frontmatter.author] : undefined,
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { category, article: articleSlug } = await params;
  const categoryData = getCategoryBySlug(category);
  const article = getArticle(category, articleSlug);

  if (!categoryData || !article) {
    notFound();
  }

  // Get related articles (excluding current)
  const relatedArticles = getArticlesForCategory(category)
    .filter(a => a.slug !== articleSlug)
    .slice(0, 3);

  // JSON-LD Schema for SEO
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.frontmatter.title,
    description: article.frontmatter.description,
    datePublished: article.frontmatter.date,
    author: {
      '@type': 'Organization',
      name: article.frontmatter.author || 'Your Company Name',
    },
  };

  // Breadcrumb Schema for search results
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://yoursite.com/',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: categoryData.name,
        item: `https://yoursite.com/${category}/resources/`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: article.frontmatter.title,
        item: `https://yoursite.com/${category}/resources/${articleSlug}/`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <main className="max-w-4xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm mb-8">
          <Link href={`/${category}/resources`} className="text-red-600 hover:underline">
            {categoryData.name}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-600">{article.frontmatter.title}</span>
        </nav>

        {/* Article Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{article.frontmatter.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-600">
            {article.frontmatter.date && (
              <time>{new Date(article.frontmatter.date).toLocaleDateString()}</time>
            )}
            {article.frontmatter.readTime && (
              <span>{article.frontmatter.readTime}</span>
            )}
          </div>
        </header>

        {/* Article Content */}
        <article className="prose prose-lg max-w-none">
          <MDXRemote source={article.content} components={mdxComponents} />
        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-8 border-t">
            <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedArticles.map(related => (
                <Link
                  key={related.slug}
                  href={`/${category}/resources/${related.slug}`}
                  className="p-4 bg-gray-50 rounded hover:bg-gray-100"
                >
                  <h3 className="font-semibold">{related.frontmatter.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}
```

---

## Step 7: Create Your First Article

Create `content/categories/category-one/my-first-article.mdx`:

```mdx
---
title: "My First Article Title"
description: "A brief description for SEO and previews"
date: "2025-01-15"
type: article
author: "Your Name"
readTime: "5 min read"
featured: true
ctaKeyword: "Professional"
relatedArticles:
  - after-hours-guide
  - best-practices-article
---

This is the introduction paragraph of your article. It will be rendered as regular Markdown.

## Section Heading

You can use all standard Markdown features:

- Bullet points
- **Bold text**
- *Italic text*
- [Links](/contact)

### Internal Linking (Important for SEO)

Link to other articles using standard markdown links. This is the recommended approach for SEO:

For related information, see our guide on 
[handling after-hours calls](/category-one/resources/after-hours-guide/).

You can also link to articles in other categories:
[Legal client intake best practices](/category-two/resources/client-intake/).

### Subsection

More content here. You can also use custom components for special content:

## Embedding Videos

<VideoEmbed 
  url="https://www.youtube.com/watch?v=dQw4w9WgXcQ" 
  title="Product Demo Video"
/>

## Downloadable Resources

<DownloadButton 
  file="/downloads/guide.pdf" 
  label="Download the Complete Guide"
/>

## Conclusion

Your conclusion paragraph here. The system automatically adds a CTA block at the end 
of every article using your `ctaKeyword` from frontmatter.
```

**Notes:**
- The `CallToAction` component is automatically added at the end of each article. You don't need to add it manually. The CTA uses your `ctaKeyword` frontmatter field.
- The `relatedArticles` field is optional. If specified, those exact articles will be shown in the "Related Resources" section. If not specified, the system automatically shows up to 3 other articles from the same category.

---

## Step 8: Update Next.js Config (if needed)

If you encounter issues with MDX compilation, ensure your `next.config.ts` includes:

```typescript
const nextConfig = {
  // Enable static export if deploying to static hosting
  output: 'export',
  
  // Trailing slashes for cleaner URLs
  trailingSlash: true,
  
  // Other config...
};

export default nextConfig;
```

---

## Step 9: Required CSS/Tailwind Configuration

The MDX content system uses specific Tailwind CSS classes. Add these to your project:

### Tailwind Config (`tailwind.config.ts`)

Add a brand color to your theme:

```typescript
import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#cb2d2d',    // Primary brand color (adjust to your brand)
          black: '#1b1d25',  // Secondary dark color
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
```

### CSS Classes Used by the System

The following Tailwind classes are used throughout the MDX components:

**Brand Colors:**
- `bg-brand-red` - Primary CTA background
- `text-brand-red` - Links and accent text
- `border-brand-red` - Blockquote borders
- `hover:text-brand-red` - Link hover states

**Typography (MDX Content):**
- `text-gray-900` - Headings
- `text-gray-700` - Body text
- `text-gray-600` - Secondary text, blockquotes
- `text-gray-500` - Metadata, breadcrumbs

**Layout:**
- `bg-gray-50` - Section backgrounds
- `bg-gray-100` - Hover states
- `bg-gray-200` - Video placeholder
- `border-gray-200` - Borders

**If using a different brand color**, do a find-and-replace:
- Replace `brand-red` with your color name (e.g., `brand-blue`)
- Update the hex value in tailwind.config.ts

---

## Step 10: Test Your Setup

```bash
# Development
bun run dev   # or npm run dev

# Build (verifies static generation)
bun run build   # or npm run build
```

Visit:
- `http://localhost:5000/category-one/resources/` - Category listing
- `http://localhost:5000/category-one/resources/my-first-article/` - Article page

---

## Customization Tips

### Adding New Categories

1. Add to `CATEGORIES` array in `src/lib/mdx.ts`
2. Create folder `content/categories/new-category/`
3. Add `.mdx` files to the folder

### Adding New MDX Components

1. Create component in `src/components/mdx/index.tsx`
2. Add to `mdxComponents` object
3. Use in MDX files with `<ComponentName prop="value" />`

### Internal Linking Best Practices

Use standard markdown links within your article content for SEO benefits:

```markdown
For more information, see our [complete HIPAA guide](/healthcare/resources/hipaa-guide/).

Related: [After-hours call handling](/healthcare/resources/after-hours-calls/) 
is also important for medical practices.
```

**Tips for internal linking:**
- Include 2-3 internal links per article
- Use descriptive anchor text (not "click here")
- Link to related articles within the same category
- Cross-link between categories when relevant
- Links in content are more valuable for SEO than sidebar links

### SEO Enhancements

- Add `thumbnail` to frontmatter for social sharing images
- BreadcrumbList schema is automatically generated for each article
- Article schema (JSON-LD) is automatically generated from frontmatter
- Create XML sitemap including all article URLs

---

## Troubleshooting

**Articles not showing up:**
- Verify file extension is `.mdx` (not `.md`)
- Check frontmatter has valid YAML syntax
- Ensure date format is valid (YYYY-MM-DD)

**Build errors:**
- Run `bun run build` to see detailed error messages
- Check that all MDX components exist and are exported

**Styling issues:**
- Add Tailwind Typography plugin for prose styles
- Customize `mdxComponents` for consistent styling

---

## File Reference

| File | Purpose |
|------|---------|
| `src/lib/mdx.ts` | Utility functions for reading/parsing content |
| `src/components/mdx/index.tsx` | Custom MDX components |
| `src/app/[category]/resources/page.tsx` | Category listing page |
| `src/app/[category]/resources/[article]/page.tsx` | Individual article page |
| `content/categories/*/` | MDX content files organized by category |

---

## Questions?

This system was built for the AnswerOne website project. For the original implementation, refer to:
- `src/lib/mdx.ts`
- `src/app/industry/[slug]/resources/`
- `content/industries/`
