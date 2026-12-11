# DailyFuel v3.0.0

DailyFuel is a mobile-first nutrition, food, hydration, activity and wellbeing PWA. The existing v2.16 tracker is retained and extended with a new feature layer.

## Included in this release
- Existing food search, meal logging, calorie and macro totals, water tracking, activity history, motion-sensor step estimate, CSV import, profile editor and JSON export.
- Five-tab navigation: Home, Food, Scanner, Kitchen and More.
- Personal local profiles with separate pantry, nutrition logs, routines, weight and sleep records. Optional PIN is a convenience lock, not encryption.
- MOM MODE pantry list, recipe suggestions from available ingredients, shopping suggestions, browser speech input and text-to-speech cooking steps.
- Food photo upload/camera preview with manual food, portion, cooking method, oil and nutrition correction before confirmation. Automated image recognition is not connected.
- AI Fitness Coach estimates BMR and maintenance calories using Mifflin–St Jeor, evaluates requested pace and target BMI, warns about aggressive goals, and only applies a suggested target after user action. This is an educational estimate, not medical advice.
- Morning/evening weight entries, sleep logs, daily routine checklist and food history with local midnight rollover.
- GPS-based live walking session with estimated steps derived from distance; GPS can be unavailable or inaccurate.
- Forest Green, Sage Light, Midnight and Warm Biscuit themes; basic English/Telugu/Hindi navigation labels.
- CSV export and print-to-PDF, zoom-in splash screen, updated PWA cache and app assets.

## Important integration status
This repository is hosted as a static GitHub Pages site and stores data in browser localStorage. It does **not** currently include:
- Secure cloud accounts or cross-device cloud synchronization.
- A hosted AI service for conversational coaching or generated meal plans.
- Computer-vision food recognition.
- A native Android Health Connect bridge or reliable background system-wide step access.
- Push-notification server infrastructure.

These cannot be safely faked in a static client. They require a backend/provider configuration and, for Health Connect, a native Android companion or wrapper with the user's permission. The current motion sensor works only while the page is active and the device allows sensor access; CSV import remains available.

## PWA deployment
The GitHub Actions workflow deploys the repository root to GitHub Pages when changes reach `main`. The new v3 assets are cached by the service worker. Open the hosted HTTPS URL in Android Chrome and choose **Install app** / **Add to Home screen**.

## Data and safety
- Local profiles are stored in the current browser on the current device. Clearing browser data can erase them; export a backup regularly.
- The optional profile PIN is a convenience gate, not strong device encryption.
- Calorie and weight-loss estimates are not a medical prescription. The coach does not apply a plan when its basic safety checks flag a high-risk goal.
- Food estimates depend on the ingredients, brands, cooking method and measured portion.

## v3.1.3 — Universe themes, coach chat and family experience preview

- Added selectable Forest Green, Minecraft-inspired, Avengers-inspired, TFI/Telugu cinema, Hollywood-inspired, Anime-inspired and Minimal themes.
- The selected universe controls the dashboard's daily motivation line and a matching song recommendation. TFI mode rotates short dialogue excerpts across Telugu films, with movie/character attribution and a humorous, mass or thoughtful mood label. Some universes use clearly labeled DailyFuel-original inspired lines.
- Added saved quote favorites and a daily song card that opens a search in YouTube rather than attempting unlicensed in-app playback.
- Added a separate mobile-first family.html experience preview with a passcode gate, today's sample meal cards, Telugu/English/Hindi voice ingredient input, rule-based sample substitutions and a grocery list.
- Added a settings card in the main app to preview the family page and copy today's locally saved meal-plan summary.
- Added a Coach chat interface with local answers from saved calories, protein, meal-plan and weight-goal data. It clearly identifies itself as a local guidance preview; a hosted AI service is required for open-ended AI conversation.

### Family sharing integration status

The family page in this release is a UI preview, not a live private sharing service. The existing app stores user profiles and meal plans in browser localStorage. A permanent cross-device invitation link, server-verified passcode, automatic plan updates, family push notifications, and owner-controlled revocation require a configured cloud backend and authenticated owner accounts. The app intentionally does not generate a fake share link or claim that a local preview is private. The preview passcode is displayed on the page and must never be reused for real data.

### Theme quote and music notes

- Movie dialogue excerpts are kept short and attributed where known. The quote catalogue is a starter set and should be expanded with properly verified attribution and rights review.
- Song cards link to provider search results; DailyFuel does not stream or bundle commercial music.
- Theme artwork should use original inspired visual design or appropriately licensed assets, not copied movie posters, franchise logos or unlicensed character artwork.


### v3.1.4 update reliability fix
- Corrected the app's internal version to match the published release.
- Updated the service worker to prefer fresh hosted files while retaining offline cache fallback.
- Added an explicit `SKIP_WAITING` message handler and refreshed the app shell cache.
