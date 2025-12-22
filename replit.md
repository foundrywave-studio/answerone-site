# AnswerOne Website

## Overview
The AnswerOne website provides professional telephone answering services based in New York, showcasing 24/7 receptionist services with over 40 years of experience. The project's business vision is to dominate local SEO for answering services in NYC boroughs and establish a "Human-First" content architecture to differentiate from AI-driven competitors, targeting specific industries with tailored solutions and demonstrating market leadership.

## User Preferences
- **Communication Style**: Simple, everyday language. Avoid technical jargon.
- **Recent Changes Format**: Always include a client summary in italics that's suitable for invoices or status reports. Focus on results and benefits, not technical details.
- **Documentation Updates**: Update the Recent Changes section in this file at each checkpoint.

## System Architecture
The project utilizes Next.js 15.3.2 with the App Router for its framework, styled with Tailwind CSS, and uses Work Sans from Google Fonts. It's configured for static export for optimal performance.

**Five Foundational Content Silos:**
1. `/human-vs-ai/` - Thought leadership positioning human alternative to AI
2. `/industries/` - 6 industry-specific solutions with comparison tables
3. `/capabilities/` - 9 service offerings with dynamic industry filtering
4. `/locations/` - Hyper-local NYC borough pages (Manhattan, Brooklyn, Queens, Bronx, Staten Island)
5. `/the-answerone-way/` - Quality & training demonstrating operational trust (NEW)

**UI/UX Decisions:**
- **"Human-First" Content Architecture**: Organized into three content silos: `/human-vs-ai` (thought leadership), `/industries` (solutions hub), and `/capabilities` (service offerings).
- **NYC Location Silo**: Dedicated borough-specific location pages for hyper-local SEO targeting Manhattan, Brooklyn, Queens, The Bronx, and Staten Island, each with unique positioning.
- **Accessibility**: Implements WCAG compliance with a "Skip to main content" link, visible focus states, semantic HTML, and accessible mobile menu navigation (escape key close, focus return, aria attributes).
- **Performance**: Achieved through script deferral, `font-display: swap` for fonts, and static HTML export.

**Technical Implementations:**
- **MDX Content System**: Uses MDX for industry-specific articles, allowing for rich content with JSX components. Articles are stored as `.mdx` files with frontmatter for metadata, processed at build time for SEO.
- **Dynamic Content**: Industry landing pages can be customized using `index.mdx` files, replacing default article listings with richer layouts using components like `Callout`, `IconGrid`, and `LinkCard`.
- **Component Ecosystem**: Includes reusable components like `ContactButton`, `ContactModal`, `MobileMenu`, `PageHeader`, `PageFooter`, `PlanContactButton`, `ScrollToTop`, `IndustryCard`, `IndustryFilter`, and `ComparisonTable`.
- **SEO Features**: Automatic meta tags from MDX frontmatter, JSON-LD Article and BreadcrumbList schema markup, breadcrumb navigation, and related articles sections.
- **Contact Forms**: Utilize Cloudflare Pages Functions to handle submissions, integrating with Resend API.

**System Design Choices:**
- **Project Structure**: Clear separation of `app/` (Next.js pages), `components/` (reusable UI), `lib/` (utilities), `content/` (MDX articles), `functions/` (API endpoints), and `public/` (static assets).
- **Development Setup**: Optimized for Replit environment with dev server on port 5000, Turbopack hot reload, and cross-origin allowance for Replit proxy.
- **Deployment**: Static site deployment to Cloudflare Pages, building to an `/out` directory.

## External Dependencies
- **Resend API**: Used for sending emails from contact form submissions via Cloudflare Pages Functions.
- **Google Fonts**: Specifically Work Sans.