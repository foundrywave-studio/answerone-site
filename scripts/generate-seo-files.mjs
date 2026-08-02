#!/usr/bin/env node
// Generates public/sitemap.xml and public/llms.txt from the actual app routes
// and content/ frontmatter, so both stay in sync as pages are added or removed.
//
// Run manually with `npm run generate:seo`. Also runs automatically via the
// `prebuild` npm lifecycle hook before every `next build`.

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import matter from 'gray-matter';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const APP_DIR = path.join(ROOT, 'src', 'app');
const CONTENT_DIR = path.join(ROOT, 'content');
const CANONICAL_DOMAIN = 'https://answerone.net';

// Static, hand-authored pages. Every non-dynamic page.tsx under src/app MUST
// have an entry here — discoverStaticAppRoutes() below throws if one is
// missing, so a newly added page can't silently fall out of the sitemap/llms.txt
// the way /features and /services previously did.
const STATIC_PAGES = [
  {
    route: '/',
    title: 'AnswerOne — 24/7 Live Answering Service',
    description: 'US-based human receptionists answering calls 24/7 for NYC-area businesses since 1967.',
    priority: '1.0',
    changefreq: 'monthly',
    file: 'page.tsx',
  },
  {
    route: '/about',
    title: 'About AnswerOne',
    description: 'Company history and background.',
    priority: '0.8',
    changefreq: 'monthly',
    file: 'about/page.tsx',
  },
  {
    route: '/capabilities',
    title: 'Capabilities',
    description: 'Full list of AnswerOne service capabilities.',
    priority: '0.8',
    changefreq: 'monthly',
    file: 'capabilities/page.tsx',
  },
  {
    route: '/contact',
    title: 'Contact AnswerOne',
    description: 'How to reach AnswerOne.',
    priority: '0.8',
    changefreq: 'monthly',
    file: 'contact/page.tsx',
  },
  {
    route: '/features',
    title: 'Features',
    description: 'Feature-by-feature breakdown of the AnswerOne live answering service.',
    priority: '0.8',
    changefreq: 'monthly',
    file: 'features/page.tsx',
  },
  {
    route: '/services',
    title: 'Services & Plans',
    description: 'AnswerOne service plans.',
    priority: '0.8',
    changefreq: 'monthly',
    file: 'services/page.tsx',
  },
  {
    route: '/resources',
    title: 'Resources',
    description: 'Guides and articles on choosing, evaluating, and getting the most out of a live answering service.',
    priority: '0.7',
    changefreq: 'monthly',
    file: 'resources/page.tsx',
  },
  {
    route: '/pricing',
    title: 'Answering Service Pricing',
    description: 'AnswerOne plan structure and what drives monthly cost.',
    contentFile: 'pricing/index.mdx',
    priority: '0.95',
    changefreq: 'monthly',
    file: 'pricing/page.tsx',
  },
  {
    route: '/get-started',
    title: 'Get Started With AnswerOne',
    description: 'Start live 24/7 answering: script, escalation rules, and message delivery set up before you go live.',
    priority: '0.9',
    changefreq: 'monthly',
    file: 'get-started/page.tsx',
  },
  {
    route: '/free-trial',
    title: 'Free Trial',
    description: 'Try AnswerOne free. Live US-based receptionists, no contract.',
    priority: '0.9',
    changefreq: 'monthly',
    file: 'free-trial/page.tsx',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy',
    description: 'AnswerOne privacy policy.',
    priority: '0.5',
    changefreq: 'yearly',
    file: 'privacy-policy/page.tsx',
  },
  {
    route: '/terms-conditions',
    title: 'Terms & Conditions',
    description: 'AnswerOne terms and conditions.',
    priority: '0.5',
    changefreq: 'yearly',
    file: 'terms-conditions/page.tsx',
  },
];

// Content-driven sections: a hub page backed by content/<dir>/index.mdx, plus
// detail pages resolved from that same content directory. `mode: 'siblings'`
// means detail slugs are sibling .mdx files; `mode: 'subdirs'` means each
// detail slug is a subdirectory with its own index.mdx (industries only,
// since those subdirectories also hold extra sub-articles with no live route
// — see discoverIndustrySlugs()).
const DYNAMIC_SECTIONS = [
  { route: '/human-vs-ai', contentDir: 'human-vs-ai', mode: 'siblings', hubPriority: '0.85', detailPriority: '0.8' },
  { route: '/industry', contentDir: 'industries', mode: 'subdirs', hubPriority: '0.9', detailPriority: '0.85' },
  { route: '/locations', contentDir: 'locations', mode: 'siblings', hubPriority: '0.9', detailPriority: '0.8' },
  { route: '/the-answerone-way', contentDir: 'the-answerone-way', mode: 'siblings', hubPriority: '0.9', detailPriority: '0.85' },
];

// Content sections whose detail pages are sibling .mdx files but which have no
// hub route of their own (unlike DYNAMIC_SECTIONS). /answering-service and
// /compare exist only as dynamic segments -- there is no /answering-service page.
const FLAT_CONTENT_SECTIONS = [
  { route: '/answering-service', contentDir: 'answering-service', priority: '0.9' },
  { route: '/compare', contentDir: 'compare', priority: '0.85' },
];

function getLastMod(absPath) {
  try {
    const relPath = path.relative(ROOT, absPath);
    const out = execSync(`git log -1 --format=%cs -- "${relPath}"`, { cwd: ROOT }).toString().trim();
    if (out) return out;
  } catch {
    // fall through to mtime below (e.g. file not yet committed)
  }
  return fs.statSync(absPath).mtime.toISOString().slice(0, 10);
}

function readFrontmatter(absPath) {
  const { data } = matter(fs.readFileSync(absPath, 'utf8'));
  return data;
}

// Walk src/app and return every non-dynamic route that has a page.tsx/page.mdx,
// skipping bracketed ([slug]) segments — those belong to DYNAMIC_SECTIONS.
function discoverStaticAppRoutes(dir = APP_DIR, segments = []) {
  const routes = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('[') || entry.name.startsWith('.')) continue;
    const childDir = path.join(dir, entry.name);
    const childSegments = [...segments, entry.name];
    const hasPage = fs.existsSync(path.join(childDir, 'page.tsx')) || fs.existsSync(path.join(childDir, 'page.mdx'));
    if (hasPage) {
      routes.push('/' + childSegments.join('/'));
    }
    routes.push(...discoverStaticAppRoutes(childDir, childSegments));
  }
  return routes;
}

function discoverIndustrySlugs() {
  const industriesDir = path.join(CONTENT_DIR, 'industries');
  return fs.readdirSync(industriesDir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(industriesDir, e.name, 'index.mdx')))
    .map((e) => e.name);
}

// Flat, standalone content with no hub of its own: content/resources/*.mdx,
// each rendered at /resources/<slug>. The /resources hub itself lives in
// STATIC_PAGES since it's a hand-authored page, not MDX-driven.
function buildResourceRoutes() {
  const resourcesDir = path.join(CONTENT_DIR, 'resources');
  if (!fs.existsSync(resourcesDir)) return [];

  return fs.readdirSync(resourcesDir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => {
      const slug = f.replace(/\.mdx$/, '');
      const absFile = path.join(resourcesDir, f);
      const data = readFrontmatter(absFile);
      const route = `/resources/${slug}`;
      return {
        loc: `${CANONICAL_DOMAIN}${route}`,
        path: route,
        title: data.title || route,
        description: data.description || '',
        lastmod: getLastMod(absFile),
        changefreq: 'monthly',
        priority: '0.6',
      };
    });
}

// Sub-articles nested under each industry's own directory, rendered at
// /industry/<slug>/resources/<article>. Distinct from each industry's
// index.mdx (the hub itself, handled by DYNAMIC_SECTIONS' 'subdirs' mode).
function buildIndustryArticleRoutes() {
  const industriesDir = path.join(CONTENT_DIR, 'industries');
  const routes = [];

  for (const slug of discoverIndustrySlugs()) {
    const industryDir = path.join(industriesDir, slug);
    const articleFiles = fs.readdirSync(industryDir)
      .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx');

    for (const f of articleFiles) {
      const articleSlug = f.replace(/\.mdx$/, '');
      const absFile = path.join(industryDir, f);
      const data = readFrontmatter(absFile);
      const route = `/industry/${slug}/resources/${articleSlug}`;
      routes.push({
        loc: `${CANONICAL_DOMAIN}${route}`,
        path: route,
        title: data.title || route,
        description: data.description || '',
        lastmod: getLastMod(absFile),
        changefreq: 'monthly',
        priority: '0.75',
      });
    }
  }

  return routes;
}

function buildFlatSectionRoutes() {
  const routes = [];

  for (const section of FLAT_CONTENT_SECTIONS) {
    const sectionDir = path.join(CONTENT_DIR, section.contentDir);
    if (!fs.existsSync(sectionDir)) continue;

    const files = fs.readdirSync(sectionDir)
      .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx');

    for (const f of files) {
      const slug = f.replace(/\.mdx$/, '');
      const absFile = path.join(sectionDir, f);
      const data = readFrontmatter(absFile);
      const route = `${section.route}/${slug}`;
      routes.push({
        loc: `${CANONICAL_DOMAIN}${route}`,
        path: route,
        title: data.title || route,
        description: data.description || '',
        lastmod: getLastMod(absFile),
        changefreq: 'monthly',
        priority: section.priority,
      });
    }
  }

  return routes;
}

function buildRoutes() {
  const routes = [];

  for (const page of STATIC_PAGES) {
    const absFile = path.join(APP_DIR, page.file);
    // Pages whose copy lives in MDX source their title/description from the
    // frontmatter, so the sitemap and the page itself cannot drift apart.
    const fm = page.contentFile
      ? readFrontmatter(path.join(CONTENT_DIR, page.contentFile))
      : null;
    routes.push({
      loc: `${CANONICAL_DOMAIN}${page.route}`,
      path: page.route,
      title: fm?.title || page.title,
      description: fm?.description || page.description,
      lastmod: getLastMod(absFile),
      changefreq: page.changefreq,
      priority: page.priority,
    });
  }

  for (const section of DYNAMIC_SECTIONS) {
    const sectionDir = path.join(CONTENT_DIR, section.contentDir);
    const hubFile = path.join(sectionDir, 'index.mdx');
    const hubData = readFrontmatter(hubFile);
    routes.push({
      loc: `${CANONICAL_DOMAIN}${section.route}`,
      path: section.route,
      title: hubData.title || section.route,
      description: hubData.description || '',
      lastmod: getLastMod(hubFile),
      changefreq: 'monthly',
      priority: section.hubPriority,
    });

    const slugs = section.mode === 'subdirs'
      ? discoverIndustrySlugs()
      : fs.readdirSync(sectionDir)
          .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx')
          .map((f) => f.replace(/\.mdx$/, ''));

    for (const slug of slugs) {
      const detailFile = section.mode === 'subdirs'
        ? path.join(sectionDir, slug, 'index.mdx')
        : path.join(sectionDir, `${slug}.mdx`);
      const data = readFrontmatter(detailFile);
      const route = `${section.route}/${slug}`;
      routes.push({
        loc: `${CANONICAL_DOMAIN}${route}`,
        path: route,
        title: data.title || route,
        description: data.description || '',
        lastmod: getLastMod(detailFile),
        changefreq: 'monthly',
        priority: section.detailPriority,
      });
    }
  }

  routes.push(...buildFlatSectionRoutes());
  routes.push(...buildResourceRoutes());
  routes.push(...buildIndustryArticleRoutes());

  return routes;
}

function assertNoOrphanRoutes(routes) {
  const knownStatic = new Set(STATIC_PAGES.map((p) => p.route));
  const dynamicPrefixes = DYNAMIC_SECTIONS.map((s) => s.route);
  const discovered = discoverStaticAppRoutes();

  const missing = discovered.filter((route) => {
    if (knownStatic.has(route)) return false;
    if (dynamicPrefixes.some((prefix) => route === prefix || route.startsWith(`${prefix}/`))) return false;
    return true;
  });

  if (missing.length > 0) {
    throw new Error(
      `generate-seo-files: found page.tsx route(s) with no sitemap/llms.txt entry: ${missing.join(', ')}. ` +
      `Add each to STATIC_PAGES (or a DYNAMIC_SECTIONS entry) in scripts/generate-seo-files.mjs.`
    );
  }

  const staleStatic = STATIC_PAGES.filter((p) => !fs.existsSync(path.join(APP_DIR, p.file)));
  if (staleStatic.length > 0) {
    throw new Error(
      `generate-seo-files: STATIC_PAGES references page(s) that no longer exist: ${staleStatic.map((p) => p.route).join(', ')}. ` +
      `Remove them from scripts/generate-seo-files.mjs.`
    );
  }

  return routes;
}

function buildSitemapXml(routes) {
  const urlEntries = routes.map((r) => `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;
}

function buildLlmsTxt(routes) {
  const byPath = Object.fromEntries(routes.map((r) => [r.path, r]));
  const link = (r) => `- [${r.title}](${r.loc}): ${r.description}`;

  const humanVsAi = routes.filter((r) => r.path === '/human-vs-ai' || r.path.startsWith('/human-vs-ai/'));
  const industries = routes.filter((r) => r.path === '/industry' || r.path.startsWith('/industry/'));
  const locations = routes.filter((r) => r.path === '/locations' || r.path.startsWith('/locations/'));
  const theWay = routes.filter((r) => r.path === '/the-answerone-way' || r.path.startsWith('/the-answerone-way/'));
  const resources = routes.filter((r) => r.path === '/resources' || r.path.startsWith('/resources/'));
  const verticals = routes.filter((r) => r.path.startsWith('/answering-service/'));
  const comparisons = routes.filter((r) => r.path.startsWith('/compare/'));

  return `# AnswerOne

> AnswerOne is a 24/7 live answering service based in New York City, providing US-based human receptionists — no bots, no offshore call centers — to businesses since 1967.

This file lists the pages most relevant to AI assistants and answer engines summarizing or citing AnswerOne. See /robots.txt for crawler access rules.

## Company

${['/', '/about', '/capabilities', '/services', '/features', '/contact'].map((p) => link(byPath[p])).join('\n')}

## Answering Service by Industry

Vertical-specific coverage: what AnswerOne handles, how calls are triaged, and what each industry pays.

${verticals.map(link).join('\n')}

## Pricing, Plans & Comparisons

${[byPath['/pricing'], ...comparisons, byPath['/get-started'], byPath['/free-trial']].filter(Boolean).map(link).join('\n')}

## Human vs AI

Data and analysis on why human-answered calls outperform automated/AI answering for lead conversion and patient safety.

${humanVsAi.map(link).join('\n')}

## The AnswerOne Way

${theWay.map(link).join('\n')}

## Industries Served

${industries.map(link).join('\n')}

## NYC Locations

${locations.map(link).join('\n')}

## Resources

${resources.map(link).join('\n')}

## Legal

${['/privacy-policy', '/terms-conditions'].map((p) => link(byPath[p])).join('\n')}
`;
}

function main() {
  const routes = buildRoutes();
  assertNoOrphanRoutes(routes);

  fs.writeFileSync(path.join(ROOT, 'public', 'sitemap.xml'), buildSitemapXml(routes));
  fs.writeFileSync(path.join(ROOT, 'public', 'llms.txt'), buildLlmsTxt(routes));

  console.log(`Generated sitemap.xml and llms.txt with ${routes.length} URLs.`);
}

main();
