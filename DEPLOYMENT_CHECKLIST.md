# Production Deployment Checklist for Next.js Static Sites

## Reusable Prompt: Complete SEO, Security & Redirect Configuration

This checklist ensures a Next.js static export project is fully optimized for production deployment on Cloudflare Pages with comprehensive SEO, security headers, and proper domain consolidation.

---

## Task 1: Implement Site-Wide Canonical Tags

**Goal:** Add self-referencing canonical tags to all pages to prevent duplicate content issues.

**Files to Update:**
- `src/app/layout.tsx` - Root layout with canonical for homepage
- All page route files (`src/app/[route]/page.tsx`)
- Dynamic route metadata generators (`generateMetadata` functions)

**Implementation:**

1. Create `src/lib/canonical.ts`:
```typescript
export const CANONICAL_DOMAIN = 'https://your-domain.com';

export function getCanonicalUrl(pathname: string = '/'): string {
  if (!pathname.startsWith('/')) pathname = '/' + pathname;
  if (pathname !== '/' && pathname.endsWith('/')) pathname = pathname.slice(0, -1);
  return `${CANONICAL_DOMAIN}${pathname}`;
}
```

2. Add to `src/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  // ... existing metadata
  alternates: {
    canonical: "https://your-domain.com",
  },
};
```

3. Add to static pages:
```typescript
export const metadata: Metadata = {
  alternates: {
    canonical: "https://your-domain.com/page-path",
  },
};
```

4. Add to dynamic routes in `generateMetadata`:
```typescript
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    // ... other metadata
    alternates: {
      canonical: `https://your-domain.com/route/${slug}`,
    },
  };
}
```

**Verification:**
- Build succeeds with `next build`
- All 33+ pages render without errors
- Canonical tags point to non-www domain only

---

## Task 2: Deploy 301 Redirects for Domain Consolidation

**Goal:** Route all traffic to the non-www canonical domain and clean up home page aliases.

**Files to Create:**

1. **`public/_redirects`** (Cloudflare Pages format):
```
# Home alias cleanup
/home / 301
/index.html / 301
/index / 301
```

2. **Configure Cloudflare Page Rule:**
- Domain: `www.your-domain.com/*`
- Action: Forwarding URL (301 Permanent)
- Target: `https://your-domain.com/:splat`

**Verification:**
- Test redirect: `www.your-domain.com/any-path` → `your-domain.com/any-path` (preserves paths)
- Test home alias: `your-domain.com/home` → `your-domain.com/` (301)
- Test index: `your-domain.com/index.html` → `your-domain.com/` (301)

---

## Task 3: Deploy Security Headers for Cloudflare Pages

**Goal:** Add security and privacy headers to protect the site and user data.

**File: `public/_headers`**

Format (critical: no spaces before `/*`, 2-space indent for headers):
```
/*
  X-Frame-Options: SAMEORIGIN
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), interest-cohort=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.google-analytics.com https://static.cloudflareinsights.com https://www.googletagmanager.com https://unpkg.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com; img-src 'self' data: https:;
```

**Header Explanations:**

- **X-Frame-Options:** Prevents clickjacking (site can only be embedded in same origin)
- **X-Content-Type-Options:** Prevents MIME type sniffing
- **Referrer-Policy:** Controls referrer information leak
- **Permissions-Policy:** Disables hardware features (camera, microphone, geolocation) + FLoC
- **Content-Security-Policy:** Restricts resource loading to trusted sources
  - `script-src`: Self + Google Analytics + Google Tag Manager + unpkg
  - `style-src`: Self + unsafe-inline (for Tailwind) + Google Fonts
  - `font-src`: Self + data URIs + Google Fonts
  - `connect-src`: Self + Google Analytics variations + Google Tag Manager
  - `img-src`: Self + data URIs + all HTTPS sources
  - `default-src`: Fall back to 'self' for unlisted directives

**Additional Setup:**
- Enable HSTS in Cloudflare Dashboard (Settings > Security > HSTS)
  - Max Age: 31536000 (1 year)
  - Include Subdomains: Yes
  - Preload: Yes (optional, for HSTS Preload List)

**Verification:**
- Check security headers in browser DevTools (Network tab)
- Run through https://securityheaders.com
- Ensure no CSP violations in browser console

---

## Task 4: Resolve CSP Violations (If Encountered)

**Common Violations & Fixes:**

| Issue | Solution | Add to CSP |
|-------|----------|-----------|
| Google Tag Manager blocked | Add to script-src | `https://www.googletagmanager.com` |
| External libraries fail | Add to script-src | `https://unpkg.com` |
| Font files won't load | Add data: to font-src | `font-src 'self' data: https://fonts.gstatic.com` |
| Analytics connections timeout | Add connect-src directive | `connect-src 'self' https://*.google-analytics.com https://*.googletagmanager.com` |
| Inline styles conflict | Keep `'unsafe-inline'` in style-src for Tailwind | `style-src 'self' 'unsafe-inline'` |

**Debugging CSP:**
1. Open browser DevTools > Console
2. Look for "Refused to load..." messages
3. Extract the blocked source (domain/protocol)
4. Add to appropriate CSP directive in `_headers`
5. Rebuild and test

---

## Task 5: Verify Internal Links Use Non-WWW Domain

**Goal:** Ensure all internal navigation links point to the canonical domain.

**Search for Issues:**
```bash
# Find hardcoded domain references
grep -r "http://" src/ --include="*.tsx" --include="*.ts"
grep -r "www\." src/ --include="*.tsx" --include="*.ts" | grep -v ".mdx"
grep -r "href=" src/components/ | grep "http"
```

**What to Check:**
- Navigation menus (PageHeader, MobileMenu)
- Footer links (PageFooter)
- Hardcoded links in page content
- Schema markup (should reference `https://your-domain.com` only)
- Email links (use `mailto:` format)

**Fixes to Apply:**

| Issue | Fix |
|-------|-----|
| `<a href="http://domain.com">` | Change to `<a href="https://your-domain.com">` |
| `<a href="www.domain.com">` | Change to `<a href="https://your-domain.com">` |
| Hardcoded links in text | Use Next.js `Link` component: `<Link href="/path">` |
| Schema markup `url` fields | Use `https://your-domain.com` (non-www) |

**Verification:**
```bash
# Confirm all internal links use https:// and non-www
grep -r "href=" src/ | grep -E "http://|www\." | wc -l
# Should return 0 (except mailto: links)
```

---

## Task 6: Final Build & Deployment Verification

**Pre-Deployment:**
1. Run full build: `next build`
2. Verify all pages compile (should see "✓" indicators)
3. Check static export: `ls -la out/`
4. Verify `_redirects` and `_headers` are in `out/` directory

**Cloudflare Pages Deployment:**
1. Push code to Git repository
2. Connect repo to Cloudflare Pages
3. Set build command: `npm run build` (or `bun run build`)
4. Set output directory: `out`
5. Deploy

**Post-Deployment Tests:**
```bash
# Test domain consolidation
curl -I https://www.your-domain.com  # Should 301 redirect
curl -I https://your-domain.com      # Should 200 OK

# Test home alias cleanup
curl -I https://your-domain.com/home     # Should 301 → /
curl -I https://your-domain.com/index.html # Should 301 → /

# Test security headers
curl -I https://your-domain.com | grep -E "X-Frame|CSP|Permissions"

# Verify canonical tags in HTML
curl https://your-domain.com | grep canonical
```

---

## Checklist Summary

- [ ] Canonical tags added to all pages (root + static + dynamic routes)
- [ ] `public/_redirects` created with home alias rules
- [ ] Cloudflare Page Rule configured for www → non-www (301)
- [ ] `public/_headers` created with all security directives
- [ ] HSTS enabled in Cloudflare Dashboard
- [ ] CSP tested and violations resolved
- [ ] All internal links verified (no http://, no www.)
- [ ] Full build succeeds (`next build`)
- [ ] Static export verified (`out/` directory)
- [ ] Cloudflare Pages deployment configured
- [ ] Post-deployment tests passing

---

## Notes for Future Use

**Customization Variables:**
- Replace `https://your-domain.com` with actual production domain
- Replace `https://www.your-domain.com` with www variant
- Update CSP directives based on your analytics/tracking tools
- Adjust Permissions-Policy based on feature requirements

**Estimated Time:** 45-60 minutes per project

**Dependencies:**
- Next.js 13+ (App Router)
- Static export configuration (`next.config.js` with `output: 'export'`)
- Cloudflare Pages hosting
- Domain registered and DNS pointing to Cloudflare

**Common Pitfalls:**
1. Forgetting 2-space indentation in `_headers` → headers ignored
2. Adding spaces before `/*` in `_redirects`/`_headers` → format invalid
3. Using relative paths in canonical tags → SEO issues
4. Missing CSP directives → resources fail to load silently
5. Forgetting Cloudflare Page Rule → www traffic not redirected
