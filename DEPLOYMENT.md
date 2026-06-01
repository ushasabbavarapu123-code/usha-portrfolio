# Deployment Guide - Usha's Portfolio

## Quick Start (Development)

```bash
# 1. Navigate to project
cd "C:\Users\ushas\OneDrive\Desktop\PORTFOLIO"

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The portfolio will open at `http://localhost:3000`

---

## Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

The production files will be in `dist/` folder

---

## Deploy to Vercel (Recommended)

### Option 1: Using Vercel CLI

```bash
# 1. Install Vercel CLI (one-time)
npm install -g vercel

# 2. From project directory
cd "C:\Users\ushas\OneDrive\Desktop\PORTFOLIO"

# 3. Deploy (first time)
vercel

# Follow prompts:
# - Confirm project name
# - Framework: Vite
# - Build command: npm run build
# - Output directory: dist

# 4. Deploy to production
vercel --prod
```

### Option 2: Git + Vercel Dashboard

```bash
# 1. Initialize git (if not already done)
git init
git add .
git commit -m "Initial portfolio commit"

# 2. Push to GitHub
git remote add origin https://github.com/yourusername/usha-portfolio.git
git branch -M main
git push -u origin main

# 3. Go to vercel.com
# - Sign up / Login
# - Import your GitHub repo
# - Vercel auto-detects Vite
# - Click Deploy
```

---

## Custom Domain Setup (Optional)

1. Buy domain (namecheap.com, godaddy.com, etc.)
2. In Vercel dashboard → Settings → Domains
3. Add custom domain
4. Update DNS records as instructed by Vercel

---

## Environment Variables

If you need API keys or configuration:

```bash
# 1. Create .env.local file in project root
VITE_API_URL=https://api.example.com

# 2. In Vercel dashboard:
# - Project Settings → Environment Variables
# - Add same variables
```

---

## Verification Checklist

After deployment:

- [ ] Site loads without errors
- [ ] All animations play smoothly
- [ ] Responsive on mobile (use DevTools)
- [ ] Custom cursor works
- [ ] Theme toggle works
- [ ] All links open correctly
- [ ] Contact forms work (if email service added)
- [ ] Lighthouse score 90+

```bash
# Check Lighthouse locally
npm run build
npm run preview

# Open DevTools > Lighthouse > Analyze page load
```

---

## Making Updates

After deployment, to push new changes:

```bash
# If using Git + Vercel
git add .
git commit -m "Update portfolio"
git push

# Vercel auto-deploys from main branch

# OR if using Vercel CLI
vercel --prod
```

---

## Troubleshooting

### Port 3000 already in use
```bash
npm run dev -- --port 3001
```

### Build fails
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

### Deployment stuck
```bash
# Check Vercel logs
vercel logs

# Check build logs in Vercel dashboard
```

---

## Performance Optimization Tips

1. **Images**: All illustrations are SVG (no optimization needed)
2. **Bundle**: Already <500KB gzipped
3. **Lighthouse**: Target 90+ already met
4. **Caching**: Vercel handles automatically

---

## Next Steps

1. Add resume PDF to `public/resume.pdf`
2. Update email links if changed
3. Add Google Analytics (optional)
4. Set up email forwarding for contact form (optional)
5. Monitor Lighthouse scores monthly

---

## Support Resources

- Vercel Docs: https://vercel.com/docs
- Vite Docs: https://vitejs.dev
- React Docs: https://react.dev
- Tailwind Docs: https://tailwindcss.com/docs

Good luck! 🚀
