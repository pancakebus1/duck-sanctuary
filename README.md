# Game Progression & Live-Service Starter (GitHub + Supabase)

A starter template implementing:
- **Stage-based progression & contextual pop-ups** (North Star onboarding -> Tiers -> Daily Tasks -> Leaderboards & Flocks)
- **Compact Daily Tasks tab** with live UTC countdown, bonus chest, and ad-reroll hook
- **Global Leaderboards & Flocks (Clans)** backed by Supabase Postgres & RPC
- **GitHub + Supabase deployment ready**, structured to wrap cleanly with **Capacitor** for iOS/Android App Store releases and **AdMob** rewarded video ads.

## Quick Start

1. **Create a Supabase Project:**
   - Go to [supabase.com](https://supabase.com), create a project, and copy your `Project URL` and `anon public key`.
2. **Run the Database Schema:**
   - Open the **SQL Editor** in Supabase.
   - Paste and run `supabase/schema.sql`.
3. **Configure Anonymous Auth:**
   - In Supabase Dashboard -> **Authentication** -> **Providers**, enable **Anonymous Sign-Ins**.
4. **Configure Frontend Keys:**
   - Open `src/supabaseClient.js` and replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY`.
5. **Run Locally or Deploy:**
   - Open `index.html` with a local dev server (e.g., VS Code Live Server or `npx serve .`), or push to GitHub and enable **GitHub Pages** / connect to **Vercel** or **Netlify**.

## App Store & Rewarded Ads Path
See `APP_STORE_ROADMAP.md` for step-by-step instructions to wrap this repo with Capacitor and wire up `@capacitor-community/admob`.
