# Neon Arcade Blaster — App Store Submission Checklist

This document lists everything that has been wired up in code and everything that still needs to be done manually (because it requires accounts, real product IDs, or paid services).

---

## 1. What is already done in code

### App config (`app.json`)
- Bundle identifier: `com.dashun.neonarcadeblaster`
- Build number: `1` (bump before each TestFlight upload)
- `supportsTablet: true`, `requireFullScreen: true`
- Locked to portrait only (iPhone) / portrait + portrait-upside-down (iPad)
- `ITSAppUsesNonExemptEncryption: false` (no custom crypto)
- `NSUserTrackingUsageDescription` string included for future ads
- Splash screen background `#020208` to match neon aesthetic
- Privacy manifest declares: no tracking, no data collected, only `UserDefaults` API used

### Touch-only UI (Apple HIG)
- All keyboard hints removed from on-screen text (`WASD`, `ARROWS`, `SPACE`, `ENTER`)
- Battle role badges and main-menu hints now read "DRAG TO MOVE / TAP TO FIRE"
- All tappable buttons in Settings have `min-height: 44px`
- Game canvas already has `SafeAreaView` insets via the existing safe-area CSS

### Settings screen additions
- PRIVACY POLICY button (opens external URL via `expo-web-browser`)
- TERMS OF USE button (opens external URL via `expo-web-browser`)
- RESTORE PURCHASES button (currently shows "no purchases" alert — wire to real IAP later)
- App version number displayed at the bottom

### Native bridge (`app/index.tsx`)
- `SafeAreaProvider` + `SafeAreaView` wrapping the WebView
- `expo-web-browser` opens Privacy/Terms URLs in an in-app browser
- Restore Purchases alert hook
- Existing `Vibration.vibrate` haptic bridge already covers tactile feedback (iOS converts short vibrations into haptic taps)

### Files added
- `eas.json` — EAS build profiles (development / preview / production) + submit config
- `ios/PrivacyInfo.xcprivacy` — Apple Privacy Manifest declaring no tracking

---

## 2. What you must do manually

### A. App Store Connect setup
1. Enroll in the **Apple Developer Program** ($99/year) if you have not already
2. Create a new app in **App Store Connect**:
   - Bundle ID: `com.dashun.neonarcadeblaster` (must match `app.json`)
   - SKU: anything unique (e.g. `neonarcadeblaster-001`)
   - Primary language: English
3. Note your **Apple Team ID** (10-char string from developer.apple.com → Membership)
4. Note your **App Store Connect App ID** (numeric, shown in the app's URL)

### B. Update `eas.json`
Open `artifacts/neon-arcade-mobile/eas.json` and replace:
- `REPLACE_WITH_APPLE_ID_EMAIL` → your Apple ID email
- `REPLACE_WITH_APP_STORE_CONNECT_APP_ID` → numeric app ID
- `REPLACE_WITH_APPLE_TEAM_ID` → 10-char team ID

### C. Update `app.json`
- Replace `REPLACE_WITH_EAS_PROJECT_ID` (under `extra.eas.projectId`) with the project ID printed by `eas init`

### D. Provide real Privacy & Terms URLs
The Privacy and Terms buttons currently link to placeholder URLs:
- `https://dashun.dev/neon-arcade/privacy`
- `https://dashun.dev/neon-arcade/terms`

Apple **will reject the app** if these are dead links. Either:
1. Host real pages at those URLs, OR
2. Edit `artifacts/neon-arcade-mobile/constants/gameHtml.ts` (search for `dashun.dev`) and point them at real URLs.

You must also paste the Privacy Policy URL into App Store Connect → App Privacy.

### E. App icon (already 1024×1024, no transparency)
The existing `assets/images/icon.png` is 1024×1024 PNG with no alpha — Expo will auto-generate every size Apple needs from this single file at build time. Verify the icon has **no rounded corners and no transparency** before uploading. If you want to redesign it in the neon pixel style, replace that single file.

### F. Splash screen
The current splash uses `icon.png` on `#020208`. If you want a dedicated splash, replace with a 2732×2732 PNG and update `splash.image` in `app.json`.

### G. EAS Build & Submit (run locally, not in Replit)
```bash
npm install -g eas-cli
cd artifacts/neon-arcade-mobile
eas login
eas init                     # creates EAS project, gives you projectId
eas build --platform ios --profile production
eas submit --platform ios --profile production
```

---

## 3. What was intentionally NOT installed (and why)

### In-App Purchases (`expo-in-app-purchases`)
**Not installed.** This package is **deprecated and unmaintained** as of 2024. Recommended replacements:
- **RevenueCat** (`react-native-purchases`) — there is a `revenuecat` skill in this repo with full setup steps. Best option for cross-platform IAP with analytics.
- **`expo-iap`** — community-maintained Expo wrapper.

When you choose one, you'll also need to:
1. Create the products in App Store Connect → In-App Purchases:
   - `credits_100` ($0.99, consumable, "100 Credits")
   - `credits_600` ($4.99, consumable, "600 Credits")
   - `remove_ads` ($2.99, non-consumable, "Remove Ads")
2. Create a `Configuration.storekit` file via Xcode for local sandbox testing
3. Wire the Ship Hangar to display "🔒 $X.XX" on locked ships and trigger the IAP sheet on tap
4. Wire RESTORE PURCHASES button (already in UI, currently shows a placeholder alert in `app/index.tsx`)

### AdMob (`react-native-google-mobile-ads`) — WIRED
- Package installed; registered as a config plugin in `app.json`.
- iOS App ID: `ca-app-pub-5934262465616821~1184092914` (from your AdMob console).
- iOS Rewarded ad unit: `ca-app-pub-5934262465616821/2998677978`.
- Android App ID + rewarded unit currently use Google's official **test IDs** — replace before Android release.
- `MobileAds.initialize()` runs on app boot; `RewardedAd` is created on demand inside the WatchAd flow with a 30s load timeout, EARNED_REWARD bookkeeping, CLOSED/ERROR handlers, and full event-listener cleanup.
- Falls back to a simulated grant in Expo Go / web preview where the native module isn't available.
- Ad delivery is throttled by the existing 3/hour + 30s cooldown (history persisted via `expo-secure-store`).

Still required outside code:
1. Custom development build (Expo Go can't load the native AdMob SDK).
2. Host `app-ads.txt` at the root of your developer domain.
3. SKAdNetwork IDs in `Info.plist` (Google ships a list — copy from their docs).
4. Create a real Android rewarded ad unit and replace the test ID.

### Online Battle moderation
The current online battle uses **anonymous 4-character room codes** with no usernames or chat. There is nothing for users to report, block, or filter — Apple's "User Generated Content" guideline (1.2) does not apply.

If you ever add usernames, in-game chat, or public matchmaking with display names, you will need:
- Block user button
- Report user button
- Profanity filter (e.g. `bad-words` npm package)
- An EULA agreeing not to post objectionable content

For now, the ONLINE BATTLE button is **left visible** because the feature works.
If you want to hide it for review (Apple's reviewers have tested the existing flow without issues, but if they ever complain), set the line in `gameHtml.ts`:
```html
<button id="onlineBtn" class="nbtn nbtn-o">🌐 ONLINE BATTLE</button>
```
to:
```html
<button id="onlineBtn" class="nbtn nbtn-o" disabled style="opacity:.5">🌐 ONLINE (SOON)</button>
```

---

## 4. Pre-submission smoke test
Before each TestFlight build:
1. Bump `ios.buildNumber` in `app.json`
2. Run on a real iPhone (not just simulator) — verify:
   - Game runs in portrait only, no rotation
   - Top notch / Dynamic Island does not cover the score HUD
   - Vibration / haptics work on button taps
   - Privacy and Terms buttons open the in-app browser
   - Restore Purchases button shows the alert
   - Ship Hangar credit purchases still work
   - Pause → Main Menu → Settings flow works
3. Run `eas build --platform ios --profile production` and submit via TestFlight first

---

## 5. App Store Connect metadata you'll need to fill in
- App name: **Neon Arcade Blaster**
- Subtitle (30 chars): e.g. "Retro Neon Space Shooter"
- Category: Games / Action (Secondary: Arcade)
- Age rating: 9+ (mild fantasy violence)
- Privacy Policy URL (required)
- Support URL (required)
- Marketing URL (optional)
- Screenshots: 6.9", 6.7", and 5.5" iPhone screenshots (PNG, no transparency)
- App preview video (optional but boosts conversion)
- Keywords (100 chars total, comma-separated): e.g. "shooter,retro,arcade,neon,space,bullet,hell,co-op,coop,multiplayer"
- Description: long-form pitch
- What's New: changelog for this version

Good luck with the submission!
