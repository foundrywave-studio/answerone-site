# AnswerOne Website

## Overview
The AnswerOne website provides professional telephone answering services based in New York, showcasing 24/7 receptionist services with over 40 years of experience. The project's business vision is to dominate local SEO for answering services in NYC boroughs and establish a "Human-First" content architecture to differentiate from AI-driven competitors, targeting specific industries with tailored solutions and demonstrating market leadership.

## Recent Changes (December 22, 2025)

*Website refinements complete: Fixed MDX syntax errors preventing Cloudflare Pages deployment, removed broken industry resource links, added Brooklyn headquarters Google Map embed to /locations hub to ground site in NYC geography, implemented high-trust award badge on all industry pages, and added calculator to footer for engagement. All 33 pages now building successfully with zero pre-render errors. Site is production-ready and fully optimized for deployment.*

### Completed Today:
1. **Fixed Cloudflare Pages Build Errors** - Resolved MDX apostrophe syntax errors in healthcare page by using double quotes for descriptions; deleted `/industry/[slug]/resources` route causing pre-render failures.
2. **Google Map Integration** - Added interactive Google Maps embed to /locations hub showcasing Brooklyn headquarters (7014 13th Avenue, Brooklyn, NY 11228) to ground site in NYC geography.
3. **FAQ Sections with AEO** - Added structured FAQ sections with JSON-LD FAQPage schemas to Healthcare and Legal industry pages to target featured snippets and Answer Engine Optimization (Gemini/SGE).
4. **Complete Image Optimization** - Converted all images to WebP format (26 WebP files), removed 6 PNG files (atsi-award, camx-award, human-vs-ai-hero, and plan icons), improving mobile performance and page load times.
5. **Cross-Silo Linking for E-E-A-T** - Added "Why Trust Us?" sections on all 6 industry pages that link to `/the-answerone-way/quality-assurance`, strengthening the trust signal and encouraging discovery of operational excellence content.
6. **Calculator in Footer for Dwell Time** - Added prominent "Missed Call Calculator" CTA to footer with revenue impact summary, driving traffic to interactive tool and increasing time-on-site engagement.
7. **High-Trust Award Badge** - Created TrustBadge component showcasing 17-year ATSI Award and 15-year CAM-X Award streaks, positioned directly under hero sections on all 6 industry pages for maximum visibility and credibility signaling.
8. **Production Ready** - All 33 pages now compile without errors, zero pre-render failures, 100% WebP image optimization, complete cross-silo linking architecture, award credibility badges on all industry pages, and footer engagement optimization. Ready for Cloudflare Pages deployment.

## User Preferences
- **Communication Style**: Simple, everyday language. Avoid technical jargon.
- **Recent Changes Format**: Always include a client summary in italics that's suitable for invoices or status reports. Focus on results and benefits, not technical details.
- **Documentation Updates**: Update the Recent Changes section in this file at each checkpoint.

## System Architecture
The project utilizes Next.js 15.3.2 with the App Router for its framework, styled with Tailwind CSS, and uses Work Sans from Google Fonts. It's configured for static export for optimal performance.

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
- **SEO Features**: Meta tags from MDX frontmatter, JSON-LD Article/BreadcrumbList schema, breadcrumb navigation, related articles sections.
- **Navigation**: Updated PageHeader and MobileMenu with "Why AnswerOne" and "Areas We Serve" cross-silo links.
- **Contact Forms**: Cloudflare Pages Functions with Resend API integration.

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
