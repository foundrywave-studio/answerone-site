# Deploying to Cloudflare Pages

This guide will help you deploy the AnswerOne website to Cloudflare Pages.

## ✅ Prerequisites

- Your site is already on GitHub: https://github.com/chuckboyce/answerone-site
- You have a Cloudflare account (free tier works!)
- The site is configured for static export (`output: 'export'` in next.config.js)

## 🚀 Quick Deployment (via GitHub - RECOMMENDED)

This is the easiest method - automatic deployments on every git push!

### Step 1: Access Cloudflare Dashboard
1. Go to https://dash.cloudflare.com
2. Click **"Workers & Pages"** in the left sidebar
3. Click **"Create application"** → **"Pages"** tab
4. Click **"Connect to Git"**

### Step 2: Connect Your Repository
1. Click **"Connect GitHub"**
2. Authorize Cloudflare to access GitHub
3. Select your repository: **`answerone-site`**
4. Click **"Begin setup"**

### Step 3: Configure Build Settings

**CRITICAL:** Copy these settings exactly:

```
Project name: answerone-site
Production branch: main

Framework preset: Next.js (Static HTML Export)
Build command: bun install && bun run build
Build output directory: out
Root directory: / (default)
```

### Step 4: Deploy!
1. Click **"Save and Deploy"**
2. Wait 2-3 minutes for the build
3. Your site will be live at: `https://answerone-site.pages.dev`

### Step 5: Automatic Deployments (Bonus!)
✅ Every `git push` to main → Automatic production deployment
✅ Every pull request → Automatic preview deployment
✅ No manual work required!

## 📦 Alternative: Manual Deployment via CLI

If you prefer command-line deployment:

```bash
# 1. Build the site
cd answerone-site
bun install
bun run build

# 2. Deploy with wrangler
npx wrangler pages deploy out --project-name answerone-site
```

## 🌐 Custom Domain Setup

After deployment, add your custom domain:

1. In Cloudflare Pages project → **"Custom domains"**
2. Click **"Set up a custom domain"**
3. Enter: `answerone.net` (or `www.answerone.net`)
4. If domain is on Cloudflare DNS: Automatic configuration ✅
5. If not: Add the CNAME record shown

Example DNS record:
```
Type: CNAME
Name: www (or @)
Target: answerone-site.pages.dev
Proxy: Yes (orange cloud)
```

## 🔧 Troubleshooting

### Build Failed?
**Error:** "Missing entry-point to Worker script"
**Fix:** Make sure "Build output directory" is set to `out` (not `.next`)

### Pages Not Loading?
**Check:**
1. Build logs show "✓ Exporting (3/3)"
2. Output directory is `out`
3. `next.config.js` has `output: 'export'`

### Need to Rebuild?
Go to: Deployments → Click "Retry deployment" on any build

## 📊 What You Get

✅ **Free SSL certificate** (HTTPS automatic)
✅ **Global CDN** (Fast everywhere)
✅ **Unlimited bandwidth** (No traffic limits)
✅ **DDoS protection** (Built-in)
✅ **Analytics** (Web Analytics available)
✅ **Atomic deployments** (Zero downtime)

## 🎯 Project Structure

```
answerone-site/
├── src/               # Source code
├── public/images/     # Local images (232KB)
├── out/              # Built static files (after build)
├── next.config.js    # Configured for static export
├── wrangler.toml     # Cloudflare Pages config
└── package.json
```

## 💡 Pro Tips

1. **Preview Deployments:** Every branch push gets a unique URL
2. **Rollbacks:** Easy one-click rollback to any previous deployment
3. **Environment Variables:** Add them in Settings → Environment variables
4. **Build Cache:** Enabled automatically for faster builds

---

Need help? Check the build logs in the Cloudflare dashboard!
