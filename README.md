# Marketing Command Center — Edvisor

Production dashboard for tracking, analyzing, and optimizing demo generation.

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (5 minutes)

### Step 1: Push to GitHub

```bash
cd marketing-command-center
git init
git add .
git commit -m "Initial: Marketing Command Center MVP"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/marketing-command-center.git
git push -u origin main
```

### Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) → sign in with GitHub
2. Click **"Add New Project"**
3. Import your `marketing-command-center` repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Done. You'll get a live URL like `marketing-command-center.vercel.app`

### Step 3: Push Updates

```bash
git add .
git commit -m "Update dashboard"
git push
```

Vercel auto-deploys on every push to `main`.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Recharts** (charts)
- **Lucide React** (icons)

## Architecture

```
src/
├── app/           → Pages and layout
├── components/    → Dashboard UI components
├── data/          → Mock data (replace with real data in Phase 2)
└── lib/           → Types and shared utilities
```

## Roadmap

- **Phase 1 (now):** Static mock data, full dashboard UI, KPI tracking, charts
- **Phase 2:** Connect real data (CSV/Google Sheets/HubSpot API)
- **Phase 3:** Intelligence layer with auto-generated insights
