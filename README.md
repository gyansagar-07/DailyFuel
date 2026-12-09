# DailyFuel v2.16.1

DailyFuel is a mobile-first nutrition, hydration and activity tracker. The original v2.16.0 single-file app is preserved as the app UI; this repository adds the files needed for a proper installable, offline-capable Progressive Web App (PWA).

## Included
- `index.html` — DailyFuel app (HTML, CSS and JavaScript).
- `manifest.json` — real PWA manifest for Chrome/Android installation.
- `sw.js` — service worker for app-shell caching and offline opening.
- `icons/dailyfuel.svg` — app icon.
- Local browser storage and JSON backup/export remain in the app.

## Publish with GitHub Pages
1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then Save.
4. Wait for GitHub Pages to publish. Open the Pages URL in Chrome on Android.
5. In Chrome, use **⋮ → Add to Home screen / Install app**. The app shell can then open offline after its first successful load.

## Phone steps and Android Health Connect
- The built-in motion tracker uses the phone's motion sensor while DailyFuel is open and the screen remains active. It is a foreground estimate, not a system-wide pedometer; Android may suspend it when the app is backgrounded or the screen is off.
- Use **Import Health CSV** in the activity area if you have a date + steps CSV exported from a compatible health service.
- A normal website/PWA cannot directly read Android Health Connect's protected step database. A reliable Health Connect integration requires a native Android companion app (or a Capacitor Android wrapper) that requests the user's Health Connect permissions and reads daily steps, then securely syncs the totals into DailyFuel. This repository does not claim that native bridge exists yet.
- Google Fit's older APIs are not the recommended route for a new integration. Keep the foreground sensor and CSV import as current options until a native Health Connect companion is implemented.

## Nutrition defaults
The app starts with 1,500 kcal, 120 g protein, 165 g carbohydrates, 40 g fat, 30 g fibre and 2,500 ml water. These are editable tracking defaults, not a medical prescription.

## Local preview
Open `index.html` in a browser. PWA installation, offline caching and reliable sensor access require an HTTPS-hosted deployment (such as GitHub Pages).
