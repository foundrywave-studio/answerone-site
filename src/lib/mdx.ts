import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');

export interface ArticleMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  type: 'article' | 'video' | 'download';
  industry: string;
  industrySlug: string;
  thumbnail?: string;
  videoUrl?: string;
  downloadUrl?: string;
  featured?: boolean;
  author?: string;
  readTime?: string;
  ctaKeyword?: string;
  relatedArticles?: string[];
}

export interface Article extends ArticleMeta {
  content: string;
}

const industryMap: Record<string, string> = {
  'healthcare': 'Healthcare',
  'legal': 'Legal Services',
  'property-management': 'Property Management',
  'professional-services': 'Professional Services',
  'home-services': 'Home Services',
  'small-business': 'Small Business',
};

function getFilesRecursively(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  
  const files: string[] = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });
  
  for (const item of items) {
    const fullPath = path.join(dir, item.name);
    if (item.isDirectory()) {
      files.push(...getFilesRecursively(fullPath));
    } else if (item.name.endsWith('.mdx') || item.name.endsWith('.md')) {
      files.push(fullPath);
    }
  }
  
  return files;
}

export function getArticlesByIndustry(industrySlug: string): ArticleMeta[] {
  const industryPath = path.join(contentDirectory, 'industries', industrySlug);
  const files = getFilesRecursively(industryPath).filter(f => !f.endsWith('index.mdx'));
  
  const articles = files.map((filePath) => {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    const slug = path.basename(filePath).replace(/\.mdx?$/, '');
    
    return {
      slug,
      title: data.title || 'Untitled',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      type: data.type || 'article',
      industry: industryMap[industrySlug] || industrySlug,
      industrySlug,
      thumbnail: data.thumbnail,
      videoUrl: data.videoUrl,
      downloadUrl: data.downloadUrl,
      featured: data.featured || false,
      author: data.author,
      readTime: data.readTime,
      ctaKeyword: data.ctaKeyword,
      relatedArticles: data.relatedArticles || [],
    } as ArticleMeta;
  });
  
  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticle(industrySlug: string, articleSlug: string): Article | null {
  const industryPath = path.join(contentDirectory, 'industries', industrySlug);
  const files = getFilesRecursively(industryPath);
  
  const filePath = files.find((f) => {
    const fileName = path.basename(f).replace(/\.mdx?$/, '');
    return fileName === articleSlug;
  });
  
  if (!filePath) return null;
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: articleSlug,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: industryMap[industrySlug] || industrySlug,
    industrySlug,
    thumbnail: data.thumbnail,
    videoUrl: data.videoUrl,
    downloadUrl: data.downloadUrl,
    featured: data.featured || false,
    author: data.author,
    readTime: data.readTime,
    ctaKeyword: data.ctaKeyword,
    relatedArticles: data.relatedArticles || [],
    content,
  };
}

export function getAllArticles(): ArticleMeta[] {
  const industries = Object.keys(industryMap);
  const allArticles: ArticleMeta[] = [];
  
  for (const industry of industries) {
    allArticles.push(...getArticlesByIndustry(industry));
  }
  
  return allArticles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getGeneralResources(): ArticleMeta[] {
  const resourcesPath = path.join(contentDirectory, 'resources');
  const files = getFilesRecursively(resourcesPath);
  
  const resources = files.map((filePath) => {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    const slug = path.basename(filePath).replace(/\.mdx?$/, '');
    
    return {
      slug,
      title: data.title || 'Untitled',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      type: data.type || 'article',
      industry: 'General',
      industrySlug: 'general',
      thumbnail: data.thumbnail,
      videoUrl: data.videoUrl,
      downloadUrl: data.downloadUrl,
      featured: data.featured || false,
      author: data.author,
      readTime: data.readTime,
    } as ArticleMeta;
  });
  
  return resources.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getResource(slug: string): Article | null {
  const filePath = path.join(contentDirectory, 'resources', `${slug}.mdx`);

  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'General',
    industrySlug: 'general',
    thumbnail: data.thumbnail,
    videoUrl: data.videoUrl,
    downloadUrl: data.downloadUrl,
    featured: data.featured || false,
    author: data.author,
    readTime: data.readTime,
    ctaKeyword: data.ctaKeyword,
    content,
  };
}

export function getAllIndustrySlugs(): string[] {
  return Object.keys(industryMap);
}

export function getIndustryName(slug: string): string {
  return industryMap[slug] || slug;
}

export function getArticlesBySlugs(slugs: string[]): ArticleMeta[] {
  const allArticles = getAllArticles();
  return slugs
    .map(slug => allArticles.find(article => article.slug === slug))
    .filter((article): article is ArticleMeta => article !== undefined);
}

export function getHumanVsAiArticles(): ArticleMeta[] {
  const sectionPath = path.join(contentDirectory, 'human-vs-ai');
  const files = getFilesRecursively(sectionPath);
  
  const articles = files.map((filePath) => {
    const fileContents = fs.readFileSync(filePath, 'utf8');
    const { data } = matter(fileContents);
    const slug = path.basename(filePath).replace(/\.mdx?$/, '');
    
    return {
      slug,
      title: data.title || 'Untitled',
      description: data.description || '',
      date: data.date || new Date().toISOString(),
      type: data.type || 'article',
      industry: 'Human vs AI',
      industrySlug: 'human-vs-ai',
      thumbnail: data.thumbnail,
      videoUrl: data.videoUrl,
      downloadUrl: data.downloadUrl,
      featured: data.featured || false,
      author: data.author,
      readTime: data.readTime,
      ctaKeyword: data.ctaKeyword,
      relatedArticles: data.relatedArticles || [],
    } as ArticleMeta;
  });
  
  return articles.sort((a, b) => {
    if (a.slug === 'index') return -1;
    if (b.slug === 'index') return 1;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getIndustryIndex(industrySlug: string): Article | null {
  const indexPath = path.join(contentDirectory, 'industries', industrySlug, 'index.mdx');
  
  if (!fs.existsSync(indexPath)) return null;
  
  const fileContents = fs.readFileSync(indexPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: 'index',
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: industryMap[industrySlug] || industrySlug,
    industrySlug,
    thumbnail: data.thumbnail,
    videoUrl: data.videoUrl,
    downloadUrl: data.downloadUrl,
    featured: data.featured || false,
    author: data.author,
    readTime: data.readTime,
    ctaKeyword: data.ctaKeyword,
    relatedArticles: data.relatedArticles || [],
    content,
  };
}

export function getHumanVsAiArticle(articleSlug: string): Article | null {
  const sectionPath = path.join(contentDirectory, 'human-vs-ai');
  const files = getFilesRecursively(sectionPath);
  
  const filePath = files.find((f) => {
    const fileName = path.basename(f).replace(/\.mdx?$/, '');
    return fileName === articleSlug;
  });
  
  if (!filePath) return null;
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: articleSlug,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'Human vs AI',
    industrySlug: 'human-vs-ai',
    thumbnail: data.thumbnail,
    videoUrl: data.videoUrl,
    downloadUrl: data.downloadUrl,
    featured: data.featured || false,
    author: data.author,
    readTime: data.readTime,
    ctaKeyword: data.ctaKeyword,
    relatedArticles: data.relatedArticles || [],
    content,
  };
}

export function getIndustriesHub(): Article | null {
  const hubPath = path.join(contentDirectory, 'industries', 'index.mdx');
  
  if (!fs.existsSync(hubPath)) return null;
  
  const fileContents = fs.readFileSync(hubPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: 'industries-hub',
    title: data.title || 'Industry Solutions',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'Industries',
    industrySlug: 'industries',
    thumbnail: data.thumbnail,
    featured: data.featured || false,
    author: data.author,
    content,
  };
}

export function getLocationsHub(): Article | null {
  const hubPath = path.join(contentDirectory, 'locations', 'index.mdx');
  
  if (!fs.existsSync(hubPath)) return null;
  
  const fileContents = fs.readFileSync(hubPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: 'locations-hub',
    title: data.title || 'NYC Locations',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'Locations',
    industrySlug: 'locations',
    thumbnail: data.thumbnail,
    featured: data.featured || false,
    author: data.author,
    content,
  };
}

export function getAllLocationBoroughs(): string[] {
  const locationsPath = path.join(contentDirectory, 'locations');
  if (!fs.existsSync(locationsPath)) return [];
  
  const files = fs.readdirSync(locationsPath).filter(f => 
    f.endsWith('.mdx') && f !== 'index.mdx'
  );
  
  return files.map(f => f.replace(/\.mdx$/, ''));
}

export function getLocationBorough(borough: string): Article | null {
  const filePath = path.join(contentDirectory, 'locations', `${borough}.mdx`);
  
  if (!fs.existsSync(filePath)) return null;
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: borough,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'Location',
    industrySlug: 'locations',
    thumbnail: data.thumbnail,
    featured: data.featured || false,
    author: data.author,
    content,
  };
}

export function getTheAnswerOneWayHub(): Article | null {
  const hubPath = path.join(contentDirectory, 'the-answerone-way', 'index.mdx');
  
  if (!fs.existsSync(hubPath)) return null;
  
  const fileContents = fs.readFileSync(hubPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: 'the-answerone-way-hub',
    title: data.title || 'The AnswerOne Way',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'The AnswerOne Way',
    industrySlug: 'the-answerone-way',
    thumbnail: data.thumbnail,
    featured: data.featured || false,
    author: data.author,
    content,
  };
}

export function getAllTheAnswerOneWayPages(): string[] {
  const waysPath = path.join(contentDirectory, 'the-answerone-way');
  if (!fs.existsSync(waysPath)) return [];
  
  const files = fs.readdirSync(waysPath).filter(f => 
    f.endsWith('.mdx') && f !== 'index.mdx'
  );
  
  return files.map(f => f.replace(/\.mdx$/, ''));
}

export function getTheAnswerOneWayPage(page: string): Article | null {
  const filePath = path.join(contentDirectory, 'the-answerone-way', `${page}.mdx`);
  
  if (!fs.existsSync(filePath)) return null;
  
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  
  return {
    slug: page,
    title: data.title || 'Untitled',
    description: data.description || '',
    date: data.date || new Date().toISOString(),
    type: data.type || 'article',
    industry: 'The AnswerOne Way',
    industrySlug: 'the-answerone-way',
    thumbnail: data.thumbnail,
    featured: data.featured || false,
    author: data.author,
    content,
  };
}

// ---------------------------------------------------------------------------
// SEO/GEO content cluster (see docs/pages.manifest.json)
// Verticals, comparisons and pricing share one shape: MDX body plus frontmatter
// FAQs, so each route can emit Service + FAQPage JSON-LD from a single source.
// ---------------------------------------------------------------------------

export interface FaqItem {
  q: string;
  a: string;
}

export interface ClusterPage {
  slug: string;
  title: string;
  description: string;
  h1: string;
  serviceType: string;
  areaServed: string[];
  faqs: FaqItem[];
  content: string;
}

function readClusterPage(section: string, slug: string): ClusterPage | null {
  const filePath = path.join(contentDirectory, section, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) return null;

  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title || 'Untitled',
    description: data.description || '',
    h1: data.h1 || data.title || 'Untitled',
    serviceType: data.serviceType || 'Telephone Answering Service',
    areaServed: data.areaServed || ['Brooklyn', 'Manhattan', 'Queens', 'The Bronx', 'Staten Island', 'New York City'],
    faqs: data.faqs || [],
    content,
  };
}

function listClusterSlugs(section: string): string[] {
  const sectionPath = path.join(contentDirectory, section);
  if (!fs.existsSync(sectionPath)) return [];

  return fs
    .readdirSync(sectionPath)
    .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx')
    .map((f) => f.replace(/\.mdx$/, ''));
}

export function getVerticalPage(slug: string): ClusterPage | null {
  return readClusterPage('answering-service', slug);
}

export function getAllVerticalSlugs(): string[] {
  return listClusterSlugs('answering-service');
}

export function getComparisonPage(slug: string): ClusterPage | null {
  return readClusterPage('compare', slug);
}

export function getAllComparisonSlugs(): string[] {
  return listClusterSlugs('compare');
}

export function getPricingPage(): ClusterPage | null {
  return readClusterPage('pricing', 'index');
}
