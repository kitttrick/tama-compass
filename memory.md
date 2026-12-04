# Memory Log

*Session records and decisions. Dated, chronological, most recent at bottom. Read on demand — not auto-loaded every session.*

## 2026-11-23 — Project created
Plan signed off (no PRD). The agreed approach is a retro, pixel-art, pastel web app with two features for v1: a path finder (shell + life stage + target Tama → reachable? + steps) and a Tama Cell preview. It covers the Water, Land and Sky shells, with Forest, Tropical and Glacier in v2.

## 2026-11-23 — Data and image decisions
The fandom wiki is the source of truth, and Katy judges conflicts. Drain rates are out of scope. Katy confirmed the field unlock order: on Water and Land shells, Sky unlocks at Lv.4 and the remaining field at Lv.6. On the Sky shell, Land unlocks at Lv.4 and Water at Lv.6. This corrects the TamaVault PDF. Wiki character images will be used, credited to Bandai and the wiki, self-hosted (not hotlinked) and kept non-commercial. Katy accepted the low takedown risk.

## 2026-11-23 — Tech stack chosen
Vite + React + TypeScript, built as a static site with no backend. Next.js was ruled out because its server features aren't needed, since all the data is fixed. Plain HTML/JS was ruled out because the path finder's linked dropdowns get fiddly without a framework. Vite's role is to compile TypeScript and JSX, bundle the npm libraries for the browser, and provide the local dev server.

## 2026-11-23 — Styling chosen
Plain CSS replicating Pixel UI's recipe (Unifontex font, notched corners via four `currentColor` box-shadows, hard no-blur shadows, 8px grid, `steps()` animations) in a pastel Tama palette. These kits were rejected as dependencies:
- **NES.css:** colours baked into 21 SVG border-images, and unmaintained since May 2022.
- **Pixel UI itself:** 3 stars, one maintainer, and it pulls in Tailwind and Base UI.
- **PixelactUI and 8bitcn:** built on shadcn and Tailwind.

Native `<select>` dropdowns for now, with Base UI only if needed later.

## 2026-11-23 — Hosting chosen
Cloudflare Workers with Static Assets, on a personal account. GitHub Pages was the original lean (free, same place as the repo, but it needs a public repo and a Vite `base` subpath). Cloudflare won as a learning opportunity: it's Max's area at work. Cloudflare Pages was ruled out because Cloudflare's own docs now steer new projects to Workers. Netlify was ruled out because of its credit-based free plan, which pauses sites when credits run out. A custom domain is a possible later add-on for learning DNS, but it's paid, so it needs Katy's OK.

## 2026-11-23 — Path finder input flow designed
Katy designed the flow: shell → stage slider (Baby/Kid/Young/Adult) → stage-specific follow-ups. Kid asks for the field. Young asks for the field plus the main food, which avoids the device's Flap/Chirp name swap. At Baby, locked fields are shown with a lock tag rather than asking for the planet level. Adult does a reverse lookup ("how did I get this one?") and shows the Tama Cell, which merges the two v1 features.

## 2026-11-23 — Secret characters display
The secret character shows as a fifth "✨ Secret" card alongside the four care-band adults, only for eligible Youngs. The data stores eligibility once per shell rather than duplicating it on each Young.

## 2026-11-23 — Correction: Pink Land field unlock order
The earlier "Data and image decisions" entry was wrong for Pink Land. Claude had filled in the Water and Land shell orders from the PDF, and only the Sky shell order had actually been confirmed by Katy. The wiki (Unlocks and Missions page) gives Pink Land as Water at Lv.4 and Sky at Lv.6. Katy confirmed the wiki order. Blue Water (Sky@4, Land@6) and Purple Sky (Land@4, Water@6) already matched.

## 2026-11-23 — Cell input feature added to v1
This is a scope change to the signed-off plan, approved by Katy. The user enters their current Tama Cell contents, shell and generation (1st / 2nd / 3rd+ Tama on the device), and the app shows what's still reachable. The stage is inferred as Baby when there are fewer than 4 field icons; otherwise the app asks "evolved into a Young yet?". The engine must work with counts, not bands. The generation question replaces asking for the planet level, because levels are goal-based: Lv.4 comes from starting the 2nd generation and Lv.6 from raising the 2nd adult. Claude had wrongly assumed one level per adult until Katy corrected it with the wiki.

## 2026-11-23 — Kid stage can switch fields
The wiki says a Kid can switch field at any time and turns into that field's Kid. More than an hour in a field resets the cell to 4 of its icons and clears the food icons. This contradicts the original "the field locks the Kid" flow. Katy chose to show other unlocked fields' Youngs at the Kid stage, tagged "needs a field switch (resets food)". Other wiki facts for the engine: a max of 4 food icons in the cell (the oldest drops off), care-mistake spirals max at 6, and a Baby's cell can hold a mix of field icon types.

## 2026-11-23 — Correction: Chodracotchi eligibility
The TamaVault PDF said Chodracotchi was Lick Young only, and that was originally recorded. The wiki says Roar, Toddle or Lick (not Sprout), and Katy's infographic agrees. Katy chose the wiki. All three secrets now follow the same rule: any Young except the default-diet one.

## 2026-11-23 — v1 evolution data complete
All three v1 fields (water.ts, land.ts, sky.ts) and shells.ts were written from the wiki character list: 48 adults + 3 secrets = 51, matching the wiki's stated total. Two names differ from the PDF, and the wiki spellings are used: "Tustustchi" (PDF: Tusushtchi) and the Corn foods (wiki: Cherries/Cherry Pie; PDF: Cherry/Piece of Corn).

## 2026-11-26 — Renamed to Tama Compass and live
The reachability engine, path finder and cell input screens are built (16 tests). The app uses 51 self-hosted on-device sprites and a 10 KB trimmed "Tama Pixel" font. It is live at https://tama-compass.kitttrick.workers.dev (Katy's personal Cloudflare account; Worker `tama-compass`, subdomain `kitttrick`, both renamed by Katy in the dashboard). Code is in private repo `kitttrick/tama-compass` on branch `reachability-engine`, not yet merged to `main`. On 26 Nov, Katy renamed the project from Tama Evolution to Tama Compass. The folders are still `tama-evolution/` until a fresh session started from the vault root renames them.

## 2026-11-26 — Folders renamed to tama-compass
Both project folders were renamed from `tama-evolution/` to `tama-compass/` (now `projects/personal/tama-compass/tama-compass/`), finishing the rename. `projects/personal/CLAUDE.md` and this project's CLAUDE.md were updated to match. Older session logs still mention the old folder name; they were left as a historical record.

## 2026-11-26 — Auto-deploy via Workers Builds
Deploys are automatic: Cloudflare Workers Builds is connected to `kitttrick/tama-compass` (Katy set it up in the dashboard). Every push to `main` runs `npm test && npm run build`, then `npx wrangler deploy`; a failing test blocks the deploy. The GitHub app is limited to this one repo, and Cloudflare generated its own deploy token. Chosen over GitHub Actions to avoid managing a long-lived API token. Pushing to `main` now means publishing, so it still needs Katy's OK.

## 2026-11-26 — v2 shells live
Jade Forest, Orange Tropics and White Glacier shipped (main `ee35ba7`): Forest, Tropical and Ice field data from the wiki, 50 new sprites, predator/prey tags (all checked against the wiki Predator page), 101 unique characters. Kuchipatchi is shared by Sky and Forest. Also fixed cell input showing every field's foods, and made the card pop animation replay on every shell change (Katy's choice).

## 2026-11-26 — Neon Planets parked
Katy confirmed "space" means the Neon Planets version and chose to leave it until more is known. She's getting one at the end of December. The wiki has its character list, but its secret character was still unknown.

## 2026-12-04 — Neon Planets live
Katy bought the device and Neon Planets shipped: Cosmic, New Tamagotchi and Tamagotchi planets modelled as fields with `place: 'planet'`, wiki data, 28 new sprites (saved by Katy via Save Page As), secret Mimimimitchi. Unlock order: Lv.4 from the wiki, full order from Katy. Curl Young's 0-1 mistake adult: Katy chose the wiki's Furawatchi over her fan chart's Violetchi. 129 unique characters, 22 tests.

## 2026-12-04 — Home screen icons
The old lightning-bolt favicon was Vite's placeholder logo. Replaced with Kuromametchi (Katy's pick, over Mametchi) in front of a pixel bolt on a darker pink, via `scripts/make-icon.py`. Added `apple-touch-icon.png` for iPhones and a web app manifest with a maskable icon for Android (a friend is testing on Android).

## 2026-12-04 — Purple retro restyle
Katy switched the page from cream to light purple and added retro touches: Silkscreen for headings, tabs and choice buttons (12px so all seven shells fit one row), marquee, blinkies with chasing-light borders, a lights divider, sparkle trail, back-to-top buttons. Sprites went from 2x to 1x with four cards per row: 1.5x looked lumpy on Katy's external monitor (1 dot per pixel), so only whole-number scales are used.

## 2026-12-04 — Feedback and public repo
Feedback goes through a private Google Form (header image saved in `source-materials/`) and GitHub Issues. Katy dropped an automatic form-to-issue workflow as too much hassle. The repo was made public after confirming no work email or secrets are in anything pushed to GitHub.
