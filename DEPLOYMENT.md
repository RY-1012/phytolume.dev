# 🚀 Free Deployment Guide for Phytolume.dev

Your portfolio is now configured to work 100% FREE without any required setup! All integrations (GitHub API, Supabase) are optional.

## ✅ What's Free & Ready

- ✅ **GitHub Username**: Set to `RY-1012`
- ✅ **No Environment Variables Required**: Works out of the box
- ✅ **GitHub API**: Uses public API (60 requests/hour, no token needed)
- ✅ **Supabase**: Optional - portfolio works without it

## 🌐 100% Free Hosting Options

### Option 1: Vercel (Recommended - Best for Next.js)
**Free Tier**: Unlimited personal projects, 100GB bandwidth/month

1. Push code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/RY-1012/phytolume.dev.git
   git push -u origin main
   ```

2. Deploy to Vercel:
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy" (no environment variables needed!)

**Your site will be live at**: `https://phytolume-dev.vercel.app`

### Option 2: Netlify
**Free Tier**: 100GB bandwidth/month, 300 build minutes/month

1. Push to GitHub (same as above)

2. Deploy to Netlify:
   - Go to [netlify.com](https://netlify.com)
   - Sign in with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

### Option 3: GitHub Pages (Static Export)
**Free Tier**: Unlimited for public repositories

1. Update `next.config.mjs`:
   ```javascript
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
     transpilePackages: ['three'],
   };
   ```

2. Build and deploy:
   ```bash
   npm run build
   # Use gh-pages package to deploy
   ```

### Option 4: Cloudflare Pages
**Free Tier**: Unlimited bandwidth, 500 builds/month

1. Push to GitHub
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect GitHub and select repository
4. Deploy!

## 🎯 Recommended: Vercel

Vercel is the creator of Next.js and provides:
- ✅ Zero configuration deployment
- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Automatic preview deployments for PRs
- ✅ Free custom domain support
- ✅ Perfect Next.js optimization

## 📊 Optional Enhancements (Still Free!)

### Increase GitHub API Rate Limit (Optional)
If you want to fetch more data (5000 requests/hour instead of 60):

1. Create GitHub Personal Access Token:
   - Go to [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
   - Click "Generate new token (classic)"
   - Select scopes: `public_repo`, `read:user`
   - Copy the token

2. In Vercel:
   - Go to your project → Settings → Environment Variables
   - Add: `GITHUB_TOKEN` with your token value

### Add Visitor Analytics (Optional)
If you want to track visitors (100% free):

1. Create free Supabase account:
   - Go to [supabase.com](https://supabase.com)
   - Create new project (free tier: 500MB database, 50,000 monthly active users)
   
2. Create table:
   ```sql
   CREATE TABLE visitor_interactions (
     id BIGSERIAL PRIMARY KEY,
     session_id TEXT NOT NULL,
     interaction_type TEXT NOT NULL,
     metadata JSONB,
     timestamp TIMESTAMPTZ NOT NULL,
     user_agent TEXT,
     ip_address TEXT
   );
   ```

3. In Vercel, add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_KEY`

## 🔥 Quick Start (Local Development)

```bash
# Install dependencies
npm install --legacy-peer-deps

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🎨 Customize Your Portfolio

All your info is ready to customize:

1. **Skills**: Edit `components/ecosystem/SkillCanopy.tsx`
2. **Projects**: Edit `components/ecosystem/ProjectOrganisms.tsx`
3. **Experience**: Edit `components/ecosystem/ExperienceRoots.tsx`
4. **GitHub Username**: Already set to `RY-1012`

## 📱 100% Free Resources Summary

| Service | What It Does | Free Tier |
|---------|-------------|-----------|
| **Vercel** | Hosting | Unlimited projects, 100GB bandwidth |
| **GitHub** | Code hosting | Unlimited public repos |
| **GitHub API** | Fetch repos/commits | 60 requests/hour (5000 with free token) |
| **Supabase** | Analytics (optional) | 500MB DB, 50K users |

## 🚀 Next Steps

1. **Test locally**: `npm run dev`
2. **Push to GitHub**: See commands above
3. **Deploy to Vercel**: Connect GitHub repo
4. **Share your link**: `https://phytolume-dev.vercel.app` or custom domain

Everything is 100% FREE forever! 🎉
