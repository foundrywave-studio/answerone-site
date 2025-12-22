# AnswerOne Website

## User Preferences
- **Communication Style**: Simple, everyday language. Avoid technical jargon.
- **Recent Changes Format**: Always include a client summary in italics that's suitable for invoices or status reports. Focus on results and benefits, not technical details.
- **Documentation Updates**: Update the Recent Changes section in this file at each checkpoint.

## Overview
This is the AnswerOne company website - a professional telephone answering service based in New York. The site showcases their 24/7 receptionist services and has been serving businesses for over 40 years.

## Tech Stack
- **Framework**: Next.js 15.3.2 with App Router
- **Package Manager**: Bun
- **Styling**: Tailwind CSS
- **Font**: Work Sans (Google Font)
- **Build Mode**: Static export

## Project Structure
```
src/
  app/              - Next.js app router pages
    about/          - About page
    article/        - Articles page (legacy - being replaced by industry resources)
    contact/        - Contact page
    features/       - Features page
    industry/       - Industry pages
      [slug]/resources/        - Industry resource listing
      [slug]/resources/[article]/ - Individual article pages
    services/       - Services/pricing page
    privacy-policy/ - Privacy policy
    terms-conditions/ - Terms and conditions
  components/       - Reusable components
    ContactButton.tsx  - Responsive contact button (modal on desktop, call on mobile)
    ContactModal.tsx   - Contact form modal popup
    MobileMenu.tsx
    PageHeader.tsx
    PageFooter.tsx
    PlanContactButton.tsx - Pricing plan contact button
    ScrollToTop.tsx    - Floating scroll-to-top button
    mdx/             - MDX content components (VideoEmbed, DownloadButton, CallToAction)
  lib/
    mdx.ts          - MDX content utilities (reading, parsing articles)
    utils.ts        - General utilities
content/
  industries/       - Industry-specific MDX articles
    healthcare/     - Healthcare articles
    legal/          - Legal services articles
    property-management/
    professional-services/
    home-services/
    small-business/
  resources/        - General business articles (for internal linking)
functions/
  api/
    contact.js      - Cloudflare Pages Function for form submission (uses Resend API)
public/
  images/           - Static image assets
```

## Development Setup
The project is configured to run in the Replit environment:

- **Dev Server**: Runs on port 5000 with host 0.0.0.0
- **Hot Reload**: Enabled with Turbopack
- **Cross-Origin**: Configured to allow Replit proxy requests

### Scripts
- `bun run dev` - Start development server on port 5000
- `bun run build` - Build static export
- `bun run start` - Start production server
- `bun run lint` - Run TypeScript type checking and ESLint
- `bun run format` - Format code with Biome

## Deployment
Configured for static site deployment:
- **Type**: Static
- **Build Command**: `bun run build`
- **Output Directory**: `out`

The site uses Next.js static export feature and outputs to the `/out` directory for hosting.

## Recent Changes

### December 22, 2025 (Update 8 - Final - Implementation Complete)
*Completed "Human-First" content architecture with three silos: /human-vs-ai (thought leadership), /industries (solutions hub), and /capabilities (service offerings). Enhanced industry landing pages with deep-silo content. All internal linking and SEO schema in place.*

**Capabilities Page:**
- Replaced generic "Features" with benefit-driven /capabilities page featuring industry filtering
- Created IndustryFilter & IndustryFilterClient components for dynamic filtering (All, Medical, Home Services, Legal, Small Business)
- 9 capabilities with emoji icons, descriptions, and industry-specific benefits
- SEO metadata: Title "Human-Powered Answering Capabilities | AnswerOne" with AI-competitive messaging
- 301 redirect: /features → /capabilities to preserve search rankings

**Industries Hub:**
- Created content/industries/index.mdx with "Choose Your Solution" messaging
- Built new /industry page rendering hub MDX content with IndustryCard component layout
- Created IndustryCard.tsx component showing 6 industry solutions with features and icons
- Added getIndustriesHub() function to mdx.ts for hub content retrieval
- Links to all 6 industry landing pages (Healthcare, Home Services, Legal, Property Management, Small Business, Professional Services)

**Enhanced Industry Landing Pages (All 6 Complete):**
- **Healthcare**: Clinical triage focus, HIPAA compliance emphasis, AI vs. Human comparison table, 4-point resource grid
- **Home Services**: 2-Minute Rule messaging, dispatch ROI, emergency triage logic, CRM integration details  
- **Legal Services**: Case screening & conflict check workflows, professional intake best practices, legal-specific comparison table
- **Small Business**: Virtual front desk ROI, scalability messaging, 83% customer expectation stat, cost-efficiency comparison
- **Professional Services**: Discretion-first approach, conflict checking, expert intake specialists, high-ticket firm positioning
- **Property Management**: Maintenance triage efficiency (60% noise reduction), vendor dispatch logic, tenant satisfaction focus

**Component Ecosystem:**
- IndustryCard: Responsive card component with image, title, description, and feature checkmarks
- IndustryFilter: Tabbed industry selector for capabilities page
- IndustryFilterClient: Client-side filtering logic for capability lists
- All components integrated into mdx/index.tsx exports for MDX content usage

**SEO & Schema:**
- JSON-LD Article schema implemented on all article pages
- JSON-LD BreadcrumbList schema on all resource pages
- Updated cross-linking: Human vs AI pillar links to /capabilities with "See All Capabilities" CTA
- Internal linking strategy established: /industry → /industries → /capabilities → industry pages

**Architecture Complete:**
✅ /human-vs-ai/ - Thought leadership pillar (4 articles: index, medical-priority, business-growth, cost-of-missed-calls)
✅ /industries/ - Solution hub with IndustryCard grid linking to 6 industry pages
✅ /capabilities/ - Service offering page with dynamic industry filtering
✅ All industry landing pages with index.mdx custom content and resource articles

### December 22, 2025 (Update 7)
*Created Professional Services landing page emphasizing brand image and client-first approach. All six industry landing pages now complete.*

- Created professional services industry index page (`content/industries/professional-services/index.mdx`)

### December 22, 2025 (Update 6)
*Created Small Business landing page highlighting unlimited scalability and ROI benefits with links to service selection and efficiency guides.*

- Created small business industry index page (`content/industries/small-business/index.mdx`)

### December 22, 2025 (Update 5)
*Created Property Management landing page with triage efficiency messaging and links to after-hours best practices and revenue calculator.*

- Created property management industry index page (`content/industries/property-management/index.mdx`)

### December 22, 2025 (Update 4)
*Created Legal Services landing page with case screening and conflict check messaging, linked to client intake and Human vs AI articles.*

- Created legal services industry index page (`content/industries/legal/index.mdx`)

### December 22, 2025 (Update 3)
*Created Home Services landing page highlighting the "2-Minute Rule" for contractor call answering with links to HVAC, plumbing, and revenue calculator resources.*

- Created home services industry index page (`content/industries/home-services/index.mdx`)

### December 22, 2025 (Update 2)
*Created enhanced Healthcare landing page with HIPAA compliance messaging, clinical triage features, and curated resource links. Improved search engine descriptions across the Human vs AI section.*

- Created healthcare industry index page (`content/industries/healthcare/index.mdx`)
- Added `getIndustryIndex()` function to mdx.ts for rendering industry landing pages
- Updated resources page to render MDX index content when available
- Optimized SEO meta descriptions for all Human vs AI articles with action-oriented copy

### December 22, 2025
*Added 301 redirects to preserve search rankings when migrating from old site. Created dedicated HVAC and plumbing service pages. Built new "Human vs AI" content section with 4 articles comparing live operators to automated systems.*

- Created `_redirects` file for Cloudflare Pages
- Added redirects from old industry URLs (e.g., /medical-answering-service) to new structure
- Added short URL aliases (/medical, /legal, etc.) for convenience
- Created HVAC and plumbing placeholder articles under home-services
- Added ComparisonTable component for feature comparisons in articles
- Created new `/human-vs-ai/` content section with pillar page and 3 supporting articles

### December 6, 2025
*Updated About page award logos to reflect 2025 achievements - CAM-X Top Ten (16 years) and ATSI Award of Excellence (18 years).*

- Updated CAM-X award logo to 2025 Top Ten version
- Updated ATSI award logo to 2025 version (18 years)
- Added user preferences documentation

### November 28, 2025
- Initial import from GitHub
- Configured for Replit environment:
  - Updated dev server to run on port 5000
  - Added `allowedDevOrigins` to support Replit proxy
  - Set up workflow for Next.js dev server
  - Configured static deployment
- Installed all dependencies with Bun

### Accessibility Improvements (WCAG Compliance)
- **Skip Navigation Link**: Added "Skip to main content" link at the top of PageHeader for keyboard users
- **Focus States**: Added visible focus-visible outlines to all interactive elements in globals.css
- **Semantic HTML**: Wrapped all page content in `<main id="main-content">` landmark elements
- **Mobile Menu Accessibility**:
  - Escape key closes the menu
  - Focus returns to hamburger button on close
  - Conditional rendering removes links from tab order when menu is closed
  - Added aria-expanded and aria-controls attributes to toggle button

### Performance Improvements
- **Script Deferral**: Third-party same-runtime script loaded with defer attribute
- **Font Loading**: Added font-display: swap to Google Fonts for faster text rendering
- **Static Export**: Site builds to static HTML for optimal load times

## Contact Form Setup
The contact forms use **Resend API** via Cloudflare Pages Functions.

### Email Recipients
Form submissions are sent to:
- admin@answerone.net
- answerone@mindspring.com
- chboyce@myeasydata.com

### Environment Variables (Cloudflare Pages)
Set these in Cloudflare Pages Dashboard → Settings → Environment Variables:
- `RESEND_API_KEY` - Your Resend API key

### Verified Domain
- From address: noreply@web.answerone.net

### Forms Location
- **ContactModal.tsx**: Popup form triggered by "Contact Us" buttons on desktop
- **Contact page**: Full contact form at /contact
- On mobile, buttons show "Click to Call" and dial (718) 748-8888 directly

## MDX Content System

### Overview
The site uses MDX (Markdown + JSX components) for industry-specific articles. Content is stored as `.mdx` files and rendered at build time for optimal SEO.

### Industry Landing Pages
Industries can have a custom landing page by creating an `index.mdx` file in their folder:
- `content/industries/healthcare/index.mdx` - Custom healthcare landing page
- The index content replaces the default article listing with rich MDX content
- Use Callout, IconGrid, and LinkCard components to create engaging landing pages

### Adding New Articles
1. Create a new `.mdx` file in the appropriate industry folder under `content/industries/`
2. Add frontmatter at the top of the file:
```yaml
---
title: "Your Article Title"
description: "Brief description for SEO"
date: "2025-01-15"
type: article  # or: video, download
author: "AnswerOne Team"
readTime: "5 min read"
thumbnail: /images/articles/your-image.jpg  # optional
featured: false
ctaKeyword: "Your Custom Keyword"  # appears in the automatic CTA at bottom
relatedArticles:  # optional - specify exact articles to show as related
  - hipaa-compliant-phone-answering
  - after-hours-medical-answering
---
```
3. Write content in Markdown below the frontmatter
4. Include internal links to other articles (important for SEO):
   ```markdown
   See our [HIPAA compliance guide](/industry/healthcare/resources/hipaa-compliant-phone-answering/).
   ```
5. Optional components for special content:
   - `<VideoEmbed url="https://youtube.com/..." title="..." />` - Embed videos
   - `<DownloadButton file="/downloads/file.pdf" label="Download" />` - Download buttons

**Note:** A CTA block is automatically added at the end of every article using your `ctaKeyword`.

### URL Structure
- `/industry/healthcare/resources/` - Healthcare articles list
- `/industry/healthcare/resources/article-slug/` - Individual article
- `/industry/legal/resources/` - Legal articles list
- etc.

### SEO Features
- Automatic meta tags from frontmatter
- Article schema markup (JSON-LD)
- BreadcrumbList schema markup (JSON-LD) - auto-generated at build time
- Breadcrumb navigation
- Related articles section

## Documentation

A setup guide for implementing this MDX content system on other projects is available at:
- `docs/mdx-content-system-setup.md` - Complete step-by-step guide

## Known Warnings
- Hydration mismatch warning: Intentional - the ClientBody component handles browser extension interference
- Image aspect ratio warnings: Development-mode suggestions from Next.js that don't affect rendering
