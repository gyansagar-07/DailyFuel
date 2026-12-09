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
