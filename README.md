# DailyFuel v3.10.1

DailyFuel is a nutrition, food, hydration, activity and wellbeing web app with a phone-first experience and a separate desktop workspace. The phone layout keeps compact bottom navigation; desktop uses a left navigation rail, wider multi-column workspaces and larger data cards. Both layouts use the same browser-local profile and tracking data on that device.

## Main experiences

- **DailyFuel** — personal food diary, calorie and macro tracking, hydration, activity, progress, AI Fitness Coach guidance, and Mom Mode kitchen tools.
- **Family Portal** — a separate family-facing meal-preparation preview with a passcode demo, meal cards, Telugu/English/Hindi voice ingredient entry, sample substitutions and shopping list. It is currently a local preview, not a secure shared account.

## Tracking and planning

- Home is a summary: calorie balance, protein/carbs/fat/fibre, hydration, movement, motivation, a seven-day consistency view and a Suggested Meals shortcut.
- The full five-period meal plan stays in **Food**: breakfast, mid-morning snack, lunch, evening snack and dinner. Users can review suggestions, portions and ingredients, search foods, build a plate and log only what they actually eat.
- **AI Fitness Coach** contains Slim / Maintain / Bulk, body profile inputs, BMR and maintenance estimates, goal-based calorie and macro/fibre targets, basic safety checks, an approval step and a daily action checklist. Calculations use Mifflin–St Jeor and are educational estimates, not medical prescriptions. The coach chat is local rule-based guidance, not a hosted generative AI service.
- **Activity** contains walking sessions, step estimates, logged activity, weight and sleep records, and progress history.
- **Settings** is the central place for notification permissions, quiet hours, reminders, profile controls, install/update instructions, data export and privacy information. Meal and activity screens can also link directly to their relevant reminder controls.

## Important integration limits

This is a static GitHub Pages app. Data is saved in browser localStorage and is specific to the browser/device. It does not yet provide:
- Secure user accounts, a cloud database, cross-device sync or remote profile recovery.
- A real private Family Portal invitation, server-verified passcode, live meal-plan sharing, owner revocation or family push notifications.
- A hosted generative AI service for open-ended coaching or live AI meal generation.
- Automated food-photo recognition; uploaded photos are references and nutrition details must be reviewed and confirmed by the user.
- A native Android Health Connect integration or reliable system-wide background step access. Motion tracking is limited by browser/device sensor availability and page lifecycle; GPS walk estimates are not a replacement for a native pedometer.
- Guaranteed background push/alarm delivery from a static PWA. Calendar .ics reminders are an available user-controlled workaround.

These integrations require backend hosting, provider credentials, native Android code and user permissions. Do not put private API keys in this public static repository or describe a preview as a live secure service.

## Install and data

Open the HTTPS GitHub Pages site in a supported browser and choose **Install app** / **Add to Home Screen**. The desktop and phone interfaces are selected automatically by screen size. Export a JSON backup before clearing browser data or changing devices. A local profile PIN is a convenience lock, not strong encryption.

## Release notes — 3.10.0

- Added a dedicated desktop workspace while preserving the compact phone layout and shared local data.
- Added top-level DailyFuel / Family Portal navigation.
- Added a Home Suggested Meals shortcut to Food without duplicating the five-meal plan.
- Added a seven-day consistency summary based on recorded meals, water and activity.
- Removed a redundant Coach script that created a duplicate Coach screen.
- Removed the theme system from the app UI in line with the no-theme preference.
