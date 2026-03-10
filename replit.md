# AnswerOne Website

## Overview
The AnswerOne website provides professional telephone answering services based in New York, showcasing 24/7 receptionist services with over 40 years of experience. The project's business vision is to dominate local SEO for answering services in NYC boroughs and establish a "Human-First" content architecture to differentiate from AI-driven competitors, targeting specific industries with tailored solutions and demonstrating market leadership.

## Recent Changes (March 10, 2026)

*Spring Offer Landing Page & Brand Assets: Built a high-converting B2B landing page for the Brooklyn Spring 2026 campaign with dedicated lead capture form, industry-specific messaging, trust signals, and LocalBusiness schema. Also created a complete favicon/icon set and optimized OG social sharing image for improved brand visibility across search and social platforms.*

### Completed (Mar 10):
1. **Spring Offer Landing Page** - Built `/lp/brooklyn-answering-service-spring-offer` with hero section, lead capture form, Human Advantage section, industry tabs, trust signals (ATSI/CAM-X awards), Google Maps embed, and dual CTA conversion flow.
2. **Lead Capture Form Component** - Created reusable `LeadCaptureForm` with name, company/industry, phone, and call volume dropdown fields. Submits to existing `/api/contact` endpoint with Spring Offer context.
3. **Favicon & Icon Set** - Created favicon.ico (16+32px), icon-192.png, icon-512.png, and apple-touch-icon.png (180px) from brand logo. All referenced in site metadata.
4. **OG Image Optimization** - Professional branded social sharing image (1200x630) optimized from 538KB to 120KB JPEG (77% reduction).
5. **CSP Updates** - Added consent manager domains to Content Security Policy headers.
6. **Sitemap Update** - Added landing page to sitemap.xml with high priority.

## Previous Changes (February 16, 2026)

*PageSpeed Lighthouse Optimization: Improved mobile performance score by deferring third-party tracking scripts, adding modern browser targeting to eliminate legacy polyfills, optimizing SVG icons (~25KB savings), adding lazy loading to all below-fold images, removing unused CSS, and optimizing resource hints for faster page loads. These changes target FCP, LCP, and overall Speed Index improvements.*

### Completed (Feb 16):
1. **Script Deferral** - Moved Google Tag Manager and SmallBiz tracking from `afterInteractive` to `lazyOnload` to eliminate render-blocking impact on FCP/LCP.
2. **Resource Hints** - Added preconnect for backend.leadconnectorhq.com (300ms LCP savings), downgraded unused preconnects to dns-prefetch.
3. **Modern Browser Targeting** - Added `.browserslistrc` targeting last 2 versions of major browsers, eliminating ~11KB of legacy polyfills.
4. **Image Lazy Loading** - Added `loading="lazy"` to all below-fold images across homepage, about, services, and features pages.
5. **SVG Optimization** - Compressed 4 SVG icons with SVGO (~25KB total savings, 26-33% reduction per file).
6. **CSS Cleanup** - Removed unused dark theme variables and chart/card/popover CSS variables.
7. **Bundle Optimization** - Added `optimizePackageImports` for lucide-react tree-shaking, reduced font weights loaded.
8. **Server Component Conversion** - Converted PageFooter from client to server component (no client-side hooks needed).

## Previous Changes (February 09, 2026)

*Security and Identity Optimization: Patched a critical security vulnerability by upgrading Next.js to 15.1.11 and reinforced brand identity by updating trademark symbols and integrating professional business listings. Website is now faster, more secure, and professionally aligned with official registrations.*

### Completed (Feb 08-09):
1. **Critical Security Patch** - Upgraded Next.js from 15.1.8 to 15.1.11 to resolve CVSS 10.0 vulnerability (React2Shell).
2. **Social Media Integration** - Added Facebook, LinkedIn, and Google Business Profile links to both desktop header and mobile menu.
3. **Professional Listings** - Integrated ShowMeLocal membership icon in the footer for SEO and credibility.
4. **Footer Layout Refactoring** - Moved trademark and copyright statements to a dedicated, centered row at the bottom for a cleaner design.
5. **Trademark Compliance** - Updated "AnswerOne™" to the registered mark "AnswerOne®" across the footer.
6. **CSP & Tracking Fix** - Updated Content Security Policy (CSP) in `_headers` to allow LeadConnector/SmallBiz tracking services.
7. **Performance Optimization** - Removed unused preconnect hints for Google Fonts and fixed hydration mismatch errors.
8. **Hydration Reliability** - Added `suppressHydrationWarning` and converted footer to a Client Component to handle dynamic browser-side logic.

## Previous Changes (January 31, 2026)

*Website production-optimized for mobile performance: Improved Lighthouse mobile score with preconnect hints to Google services, aggressive browser caching for static assets (1-year immutable), gzip compression enabled, source maps disabled in production, and metadataBase configured. Previous achievements: site-wide canonical tags on all 33 pages, Google Tag Manager analytics (GA4: G-5SJ1YK0EEV), 301 redirects for home aliases, comprehensive security headers (CSP, Permissions-Policy), WCAG 2.1 Level AA accessibility, and domain consolidation (www → non-www via Cloudflare Page Rule). Ready for deployment to Cloudflare Pages.*

### Completed (Dec 22-23):
1. **Fixed Cloudflare Pages Build Errors** - Resolved MDX apostrophe syntax errors; deleted `/industry/[slug]/resources` route causing pre-render failures.
2. **Google Map Integration** - Added Brooklyn headquarters Google Maps embed to /locations hub.
3. **FAQ Sections with AEO** - Added JSON-LD FAQPage schemas to Healthcare and Legal pages for featured snippets and SGE optimization.
4. **Complete Image Optimization** - Converted all 26 images to WebP format, removed 6 PNG files.
5. **Cross-Silo Linking (E-E-A-T)** - Added "Why Trust Us?" sections on all 6 industry pages linking to /the-answerone-way/quality-assurance.
6. **Footer Calculator CTA** - Added "What's a Missed Call Really Costing You?" to footer with revenue impact messaging.
7. **High-Trust Award Badge** - Created TrustBadge component (17-year ATSI, 15-year CAM-X) on all 6 industry pages.
8. **Home Services Lead Delivery** - Updated home-services page with "Instant Lead Delivery" messaging for contractor workflows.
9. **SEO Foundation Files** - Created sitemap.xml (33 pages with priority hierarchy) and robots.txt (AI bot restrictions, crawl guidelines, 1-second delay).
10. **Production Build** - Rebuilt static export to include all 33 pages, capabilities page fix, and SEO files. Ready for Cloudflare Pages deployment.

## User Preferences
- **Communication Style**: Simple, everyday language. Avoid technical jargon.
- **Recent Changes Format**: Always include a client summary in italics that's suitable for invoices or status reports. Focus on results and benefits, not technical details.
- **Documentation Updates**: Update the Recent Changes section in this file at each checkpoint.

## System Architecture
The project utilizes Next.js 15.1.11 with the App Router for its framework, styled with Tailwind CSS, and uses Work Sans from Google Fonts. It's configured for static export for optimal performance.

**Five Foundational Content Silos (Complete):**
1. `/human-vs-ai/` - Thought leadership positioning human alternative to AI (4 articles + ROI calculator)
2. `/industries/` - 6 industry-specific solutions with comparison tables (Healthcare, Legal, Home Services, Property Management, Small Business, Professional Services)
3. `/capabilities/` - 9 service offerings with dynamic industry filtering
4. `/locations/` - Hyper-local NYC borough pages (Manhattan, Brooklyn, Queens, Bronx, Staten Island) with unique positioning
5. `/the-answerone-way/` - Quality & training demonstrating operational trust
   - Agent Training & Certification (ATSI/CAM-X awards, 3-phase certification)
   - Quality Assurance (weekly reviews, live monitoring, 100% recording)
   - Disaster Recovery (geographic redundancy, backup power, multi-site failover)

**UI/UX Decisions:**
- **"Human-First" Content Architecture**: Five interconnected content silos positioning AnswerOne as award-winning, human-first alternative to AI, with emphasis on transparency and operational excellence.
- **NYC Location Silo**: Dedicated borough-specific location pages for hyper-local SEO (Manhattan=professional, Brooklyn=SMB growth, Queens=trades/multilingual, Bronx=healthcare, Staten Island=relationship-driven).
- **Trust & Transparency**: The AnswerOne Way silo demonstrates operational trust through awards, quality systems, and disaster recovery infrastructure.
- **Accessibility**: WCAG compliance with "Skip to main content" link, visible focus states, semantic HTML, and accessible mobile menu (escape key close, focus return, aria attributes).
- **Performance**: Script deferral, `font-display: swap` for fonts, and static HTML export.

**Technical Implementations:**
- **MDX Content System**: Rich content with JSX components, frontmatter metadata, processed at build time for SEO.
- **Dynamic Content**: Index.mdx files for custom landing pages using components like `Callout`, `IconGrid`, `LinkCard`, `ComparisonTable`.
- **Component Ecosystem**: `ContactButton`, `ContactModal`, `MobileMenu`, `PageHeader`, `PageFooter`, `PlanContactButton`, `ScrollToTop`, `IndustryCard`, `IndustryFilter`, `ComparisonTable`, and more.
- **SEO Features**: Meta tags from MDX frontmatter, JSON-LD Article/BreadcrumbList/FAQPage/Organization/LocalBusiness schema, breadcrumb navigation, related articles sections.
- **AEO Features**: Open Graph tags (og:title, og:description, og:image) for AI training and social sharing, Twitter/X Card tags for platform amplification.
- **Navigation**: Updated PageHeader and MobileMenu with "Why AnswerOne" and "Areas We Serve" cross-silo links.
- **Contact Forms**: Cloudflare Pages Functions with Resend API integration.
- **Local SEO**: LocalBusiness schema with areaServed (Brooklyn, Manhattan, Queens, Bronx, Staten Island, NYC).

**System Design Choices:**
- **Project Structure**: Separation of `app/` (routes), `components/` (UI), `lib/` (utilities), `content/` (MDX), `functions/` (API), `public/` (assets).
- **Development Setup**: Replit port 5000, Turbopack hot reload, cross-origin allowance.
- **Deployment**: Static site to Cloudflare Pages.

## External Dependencies
- **Resend API**: Email submissions from contact forms (RESEND_API_KEY secret configured)
- **Google Fonts**: Work Sans typeface
- **Cloudflare Pages**: Deployment and Functions hosting

## Content Audit (21+ Pages Complete)
- **Human vs AI**: 4 articles + calculator
- **Industries**: Hub + 6 industry pages
- **Capabilities**: Hub + 9 service pages
- **Locations**: Hub + 5 borough pages
- **The AnswerOne Way**: Hub + 3 deep-trust pages
