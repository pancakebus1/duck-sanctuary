# Roadmap: GitHub -> App Store & Rewarded Ads

## 1. GitHub Workflow
- `main` branch: production live build (auto-deploys to Vercel / Netlify / GitHub Pages).
- `dev` branch: active feature testing.

## 2. Wrapping for iOS & Android with Capacitor
```bash
npm init -y
npm install @capacitor/core @capacitor/cli
npx cap init "YourGameName" "com.yourstudio.yourgame" --web-dir="."
npx cap add ios
npx cap add android
npx cap sync
```
Open `ios` in Xcode or `android` in Android Studio to test on real devices and submit to stores.

## 3. Adding Rewarded Video Ads (AdMob)
```bash
npm install @capacitor-community/admob
npx cap sync
```
Hook your ad call into `src/ads.js` inside `showRewardedAd(rewardType)` so buttons like **"2x Daily Reward"** and **"Watch Ad to Reroll"** seamlessly switch from test mode to real rewarded video ads.

## 4. App Store Checklist
- [ ] Privacy Policy URL hosted on GitHub Pages (required by Apple & Google).
- [ ] Account Deletion button in settings (required by Apple if you store user profiles/auth).
- [ ] App icon (1024x1024 PNG) & splash screen assets.
- [ ] Test Anonymous Auth upgrade flow (link Email / Apple Sign-In).
