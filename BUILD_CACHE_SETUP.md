# Cloudflare Pages Build Cache Setup for Next.js Static Export

## Overview
Build caching accelerates rebuilds on Cloudflare Pages by caching Next.js build outputs between deployments. For AnswerOne (static export), this reduces rebuild time from ~30-60 seconds to 10-15 seconds.

## Current Setup Status

✅ **Already Configured:**
- `.next/` directory in `.gitignore` (prevents committing build cache locally)
- `next.config.js` set to `output: 'export'` (static export)
- All pages pre-rendered at build time

---

## Enable Build Cache in Cloudflare Pages

### Step 1: Access Cloudflare Dashboard
1. Go to **https://dash.cloudflare.com**
2. Select your domain
3. Navigate to **Pages**
4. Click on your **AnswerOne project**

### Step 2: Configure Build Cache
1. Go to **Settings** (in the project)
2. Find **Build** section
3. Click **Build caching**
4. Toggle **Enable build caching** to ON
5. Save changes

### Step 3: Verify Configuration
After enabling:
- First rebuild will save to cache
- Subsequent rebuilds will restore from cache automatically
- Check build logs for: "Restoring build cache..." message

---

## What Gets Cached

**Automatic Detection:**
- `.next/cache/` - Next.js build cache (JavaScript, CSS optimization)
- `node_modules/` - Dependency cache
- `.next/static/` - Pre-built assets

**Cache Limits:**
- **Storage:** 10 GB per project
- **TTL:** 7 days (renewed on each read)
- **Purge:** Oldest artifacts removed if exceeding 10 GB

---

## Expected Performance Improvement

### Build Time Reduction

| Metric | Before Cache | After Cache | Savings |
|--------|-------------|------------|---------|
| **First Build** | 50-60 sec | 50-60 sec | N/A (fresh) |
| **Rebuild #2** | 50-60 sec | 15-20 sec | -67% faster |
| **Rebuild #3+** | 50-60 sec | 15-20 sec | -67% faster |

### Savings Per Month

```
10 deployments/month × 40 sec saved = 6+ minutes saved
100 deployments/month × 40 sec saved = 66+ minutes saved
```

---

## Troubleshooting

### "No build cache found" Warning
**Solution:** First deployment after enabling cache will show this warning. Second deployment onwards will use cache.

### Cache Not Being Used
**Check:**
1. Verify build cache is enabled in Cloudflare dashboard
2. Ensure `package.json` has `next` as dependency
3. Check build logs for "Restoring build cache..." message
4. Clear cache if issues persist: Settings > Build > Clear cache

### Cache Size Growing Too Large
**Action:** Cloudflare automatically purges oldest artifacts when exceeding 10 GB. No manual action needed.

---

## Local Development Note

Your `.gitignore` already prevents committing `.next/` locally:
```
# next.js
/.next/
```

This is **correct**. The `.next/` directory:
- Is automatically generated during `npm run build`
- Should not be committed to Git
- Will be regenerated fresh on each Cloudflare Pages build

---

## Next Steps

1. ✅ Enable build cache in Cloudflare dashboard (Steps 1-2 above)
2. Make a small change to your code (e.g., update a comment)
3. Push to Git and trigger a new Cloudflare Pages deployment
4. Second deployment will be 67% faster ✨

---

## Reference Links

- **Cloudflare Build Caching Docs:** https://developers.cloudflare.com/pages/configuration/build-caching/
- **Next.js Build Output:** https://nextjs.org/docs/app/api-reference/next-config-js#output
- **Your Project Settings:** Visit Cloudflare Pages > AnswerOne > Settings > Build
