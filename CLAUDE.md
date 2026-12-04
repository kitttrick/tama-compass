# Tama Compass

*Renamed from "Tama Evolution" on 2026-11-26 (app, package, GitHub repo `kitttrick/tama-compass`, Cloudflare Worker, and the folders, now `projects/personal/tama-compass/tama-compass/`).*

A web app for Tamagotchi Paradise owners. Pick a shell, the current life stage and a target Tama, and it tells you whether the target is still reachable and exactly how to get there. It can also show what a given Tama's Tama Cell looks like.

Stacks on top of the personal CLAUDE.md at `projects/personal/`.

---

# What it is

A fan-made companion tool for the physical Tamagotchi Paradise toy. It's a reference app, not a game, and it must not recreate the device or its gameplay.

**v1 features (Water, Land and Sky shells only):**
- **Path finder.** Inputs: shell, current life stage (Baby / Kid / Young / Adult), target Tama. Output: either "not reachable from here" with the reason, or the step-by-step route:
  - field (Baby → Kid)
  - dominant Kid-stage food type (Kid → Young)
  - cumulative care-mistake band (Young → Adult)
  - the secret-character connection rule where it applies
  - field unlock levels where the target needs a non-starting field
- **Tama Cell preview.** Pick a Tama and the app shows what its Tama Cell looks like on the way there: field cell icons (leaf / bubble / cloud), food icons, mistake spirals, hunger rice balls and happy suns.
- **Cell input (added to v1 on 2026-11-23, a scope change Katy approved).** The user enters what their Tama Cell currently shows (counts of field icons, food icons, care-mistake spirals, rice balls and suns) plus their shell and generation. The app shows what's still reachable. Example: 4 leaves + 1 carrot + 1 mistake → Land Kid → Toddle → Near Perfect → Mimitchi. Example: Purple Sky, 4 clouds, 1 mistake → no Perfect-care adults are reachable.

**Architecture: one engine, several ways in.** The slider flow, the cell input and the Tama Cell preview all go through the same "what's reachable from this state?" logic. The state must hold **counts** (mistakes so far, suns, rice balls, food icon counts), not just bands, so the cell input can use it. Design the data model for counts from the start.

**v2 (shipped 2026-11-26):** the Jade Forest, Orange Tropics and White Glacier shells, with the Forest, Tropical and Ice fields. New fields reuse Young species names (a Forest Roar is not a Land Roar), so always look a Young up through its field.

**Neon Planets (shipped 2026-12-04):** the fourth version (what Katy calls "space"). Three planets instead of fields, which work exactly like fields (Katy, from her device): start on **Cosmic Planet**, unlock **New Tamagotchi Planet** at Lv.4 (also on the wiki's Unlocks_and_Missions page) and **Tamagotchi Planet** at Lv.6 (Katy only). Planets are modelled as `Field`s with `place: 'planet'`, which only changes the on-screen wording ("Which planet is it on?", "needs a planet switch"). Kids: Galaxy Kid, Newtama Kid, Marutchi. Secret: **Mimimimitchi** (Cosmic, any Young except Mech). All 16 New Tamagotchi Planet adults and 5 Tamagotchi Planet adults (Furawatchi, Mametchi, Mimitchi, Kuchipatchi, Pochitchi) are characters that already exist on older shells, so they share ids and sprites. 129 unique characters in total. Data is from the wiki character list; Katy's fan growth charts in `source-materials/` agree except Curl Young's 0-1 mistake adult (chart: Violetchi, wiki: Furawatchi), where Katy chose the wiki.

**Look and feel:** PRETTY and very Tamagotchi. Pixel art, pastels, heavy retro 90s/00s web styling, monospace fonts, blinkies welcome. Design matters as much as function here.

**Retro restyle (live 2026-12-04, all Katy's picks):** light purple dotted page (`--paper: #f1eafd`); title in Silkscreen with a white pixel outline and lilac drop shadow; a deep purple scrolling marquee at the top; three blinkies (`src/components/Blinkies.tsx`: MERRY XMAS with red and green lights, I <3 KUROMAMETCHI, TAMAS SINCE 1996) plus FAN-MADE WITH <3 in the footer, each with a chasing-lights border whose gaps match its own background; a pink and lilac chasing-lights divider under the options box and above the footer; a sparkle trail behind the mouse; back-to-top buttons on each field/planet; an "under construction: untested" banner on the Cell input screen; a last-updated date stamped at build time; and a floating ✦ FEEDBACK speed-dial (bottom right) opening the feedback form and GitHub links. Decorations live in `src/components/Retro.tsx`. Every animation is slow (under 3 changes a second) and stops under "Reduce motion". Tried and dropped: a visit counter, the TAMA COMPASS blinkie, rainbow/ASCII/sparkle/zig-zag dividers.

**Icons (2026-12-04):** Kuromametchi in front of a pixel lightning bolt on deep pink, built by `scripts/make-icon.py` (standard library only; see its docstring). It writes `favicon.png`, `apple-touch-icon.png` (iOS home screen) and Android icons listed in `public/manifest.webmanifest`, including a maskable one centred on the art's smallest enclosing circle. iOS keeps the icon from when a shortcut was added, so testers must delete and re-add the shortcut to see a new one.

**Feedback (2026-12-04):** a Google Form on Katy's personal Google account (answers stay private to her) and GitHub Issues on the public repo. Both URLs are in `src/links.ts`. An automatic form-to-issue link (Apps Script) was considered and dropped as too much upkeep.

**Out of scope for now:** hunger and happiness drain rates and sick percentages. Ignore them even though the source material has them. Other features may come later, but only when Katy asks.

---

# Status

Project set up 2026-11-23. Scaffolded the same day with create-vite (react-ts template: Vite 8, React 19, TypeScript 7, oxlint for linting). All v1 evolution data is in `src/data/` (51 characters). The reachability engine is in `src/engine/reachability.ts` (2026-11-25), with tests alongside it. The starter demo page is still in place, and the path finder and cell input screens are built (`src/components/`), switched with tabs in `App.tsx`. The Tama Cell preview isn't built yet. Git branches: `main`, `data-model` and `reachability-engine` (the newest, based on `data-model`). **GitHub (2026-11-25; public since 2026-12-04):** repo `kitttrick/tama-compass` on Katy's **personal** account (made public for feedback after checking every commit on GitHub uses the noreply email; the work email only exists in local `refs/original` backups, which must never be pushed), over HTTPS, pushed via `gh`'s credential helper. `gh` is also signed in to her work account (`katy-bytes`), so check `gh api user --jq .login` shows `kitttrick` before any push. Commits here use a repo-local identity: `kitttrick` with GitHub's noreply email (her global git email is the work one). Pushing still needs Katy's OK each time. Commands: `npm run dev` (local preview at localhost:5173), `npm run build` (type-check + production build into `dist/`), `npm run lint`, `npm test` (Node's built-in test runner, no extra packages).

**Imports use `.ts` extensions** (`'./types.ts'`, not `'./types'`). Node runs the tests straight from the TypeScript files and needs the real extension. Test files are type-checked by `tsconfig.node.json`, not the app config.

**Engine rules (all confirmed by Katy from the device, 2026-11-25):**
- At Kid stage the Young goes to whichever food pile has the most icons. Late feeding can still change it, so every Young in the field stays reachable.
- Food from other fields still shows in the cell, but all of it counts as one "undetermined" pile. If that pile wins or ties, it's the default Young. A tie between any piles also gives the default Young.
- A Young can't switch field. Only a Kid can.
- Perfect needs 0 care mistakes **and** 5+ rice ball and 5+ sun fills. 0 mistakes with 5 rice and 4 sun is Near perfect.
- Care mistakes never go down, so a band stays reachable until its maximum is passed. Heavy neglect is always reachable, and secrets ignore mistakes.

**Hosting (decided 2026-11-23):** Cloudflare **Workers with Static Assets**, which Cloudflare now recommends for new static sites and SPAs. Don't use Cloudflare Pages. Use a **personal** Cloudflare account, never anything tied to Bytes. Deploy with Wrangler, Cloudflare's command-line tool. Set `not_found_handling = "single-page-application"` in the Wrangler config so refreshing a deep URL doesn't 404. Real URL paths are therefore fine, and hash routing isn't needed. Check the current free-plan limits at deploy time. Part of the point is learning: Cloudflare is a colleague's (Max's) area at work, so explain Cloudflare concepts as they come up.

**Live (2026-11-26):** https://tama-compass.kitttrick.workers.dev. Cloudflare account: Katy's **personal** one (outlook.com sign-in). Worker name `tama-compass` (Katy renamed it in the dashboard, so `wrangler.jsonc` matches; keep them in sync or a deploy creates a second Worker). Account subdomain `kitttrick` (renamed by Katy from the auto-created `tama-evolution`). **Deploys are automatic (2026-11-26):** Workers Builds (Cloudflare's built-in CI) is connected to `kitttrick/tama-compass`, so every push to `main` runs `npm test && npm run build` then `npx wrangler deploy`. A failing test stops the deploy. The Cloudflare GitHub app is limited to this one repo, and Cloudflare generated its own deploy token. Pushing to `main` therefore publishes the live site, so it still needs Katy's OK. Build logs are under the Worker's **Deployments** tab. A manual deploy (`npm run build && npx wrangler deploy`) still works for emergencies; `npx wrangler deploy --dry-run` checks without uploading. Wrangler's local login token (in `~/Library/Preferences/.wrangler/`) has very broad scopes, including billing, so don't use it in any pipeline. **Katy does the Cloudflare dashboard work herself (she's learning it):** explain the screens and give direct links, but don't click through the dashboard for her.

**Tech stack (decided 2026-11-23):** Vite + React + TypeScript, built as a fully static site with no server or backend. All evolution data is fixed, so nothing needs a server, and any static host will work. Use TypeScript types to describe the evolution data (e.g. every Young has exactly four adults), so the editor catches missing or misspelled entries.

**Path finder input flow (decided 2026-11-23):**
1. **Shell** (Water / Land / Sky).
2. **Stage slider:** Baby → Kid → Young → Adult.
3. **Stage-dependent follow-ups:**
   - **Baby:** nothing more. Show every Kid, Young and Adult on that shell. Paths through a not-yet-unlocked field are shown but tagged locked (e.g. "🔒 needs planet Lv.6"). Don't ask for the planet level.
   - **Kid:** ask "which field is it being raised in?". Show that field's 4 Youngs and their Adults. **Also show every other unlocked field's Youngs, tagged "needs a field switch (resets food)"** (decided 2026-11-23). Per the wiki, a Kid can switch field at any point and becomes that field's Kid. More than an hour in a field resets the cell to 4 of that field's icons and clears the food icons. Fields not unlocked yet get the 🔒 tag, as at Baby.
   - **Young:** ask the field AND "what has it mostly eaten?" (the field's food types plus a "mostly default pellets / mixed" option, which gives Float, Sprout or Rocky). That gives exactly one Young, so show its 4 Adults plus the secret character if eligible. Ask about food rather than the Young's name on purpose: the original 3 shells display the Flap/Chirp Young names swapped.
   - **Adult:** a reverse lookup. The user picks which adult they have, and the app shows the route backwards (field → food → care band) plus that Tama's Tama Cell. This is where the Tama Cell preview feature lives.

**Cell input flow (decided 2026-11-23):**
- Shell.
- Generation: "Which Tama is this on your device? 1st / 2nd / 3rd or later". This maps to 1 / 2 / 3 available fields, so there's no need to ask the planet level.
- Cell contents: field icons, food icons by type, mistake spirals, rice balls and suns.
- **Stage:** a Kid or Young always shows 4 icons of just one field (confirmed by Katy 2026-11-25), and that is the field it's in. If no field has 4 icons, infer Baby automatically. Otherwise ask one yes/no question: "Has it evolved into a Young yet?" Don't try to infer Kid vs Young from the icons. A Kid's food isn't locked yet (1 carrot could still become Roar), while a Young's is, and an empty food row can be a pellets-only Young.

**Secret characters (decided 2026-11-23):** show the secret as a **fifth, specially styled "✨ Secret" card** next to the four care-band adults, but only for eligible Youngs. Its step is "connect to 2 different shell colours during the Young stage", and care mistakes don't matter for it. In the data, store eligibility **once per shell** (e.g. Blue Water → Glide/Leap/Paddle), not as a fifth adult on each Young. Mermarintchi (Water: not Float), Chodracotchi (Land: Roar/Toddle/Lick, not Sprout; the TamaVault PDF wrongly says Lick only), Yayacorntchi (Sky: not Rocky). The pattern is the same on every shell: any Young except the default-diet one.

**Styling (decided 2026-11-23):** plain CSS, no UI kit, replicating the recipe of Pixel UI (`@joacod/pixel-ui`, Katy's favourite reference) in a pastel Tamagotchi palette. The ingredients, taken from Pixel UI's published `theme.css`:
- Unifontex pixel font, served as the trimmed "Tama Pixel" copy (see the font note under open questions)
- **Silkscreen** (added 2026-12-04, Katy's pick) for headings, the screen tabs and the choice buttons; Tama Pixel for all other text. Silkscreen is all capitals, so keep it off body text for readability. Self-hosted from `src/assets/fonts/silkscreen.woff2` (Google Fonts' basic Latin subset, OFL). Choice buttons use it at 12px, the biggest size where all seven shells fit on one row.
- colour palette as CSS custom properties (pastel Tama colours instead of Pixel UI's NES primaries)
- notched pixel corners on buttons and text boxes, which are a must-have. Draw them with four zero-blur `box-shadow`s offset 2px up/down/left/right using `currentColor`, so they recolour automatically. Avoid NES.css's SVG `border-image`, which bakes the colour in.
- hard-edged offset shadows with no blur (e.g. `4px 4px 0 0`)
- everything on an 8px spacing grid
- stepped animations (`steps(4, end)`) instead of smooth easing

Use `*.module.css` files for component-scoped styles. Use native `<select>` dropdowns to start. Only add Base UI (unstyled, accessible components) for dropdowns if the native open-list looks too out of place.

Look references: Pixel UI, RetroUI, PixelactUI, NES.css (corners only) and Katy's Tina Huang screenshots (pixel headings, monospace body, chunky framed panels, coloured panel header bars). Avoid: 8bitcn and PEEXEL, plus snes.css, which is too big and blocky. Keep it cute, not chunky.

---

# Project rules

- **The Tamagotchi fandom wiki is the source of truth for evolution data.** Katy is the final judge on conflicts. When the wiki and another source disagree, surface it to her. Don't pick silently.
- **Reference material** sits in `../source-materials/`, at the working root, never committed:
  - A Tamagotchi Paradise infographic (Water, Land and Sky; credits the fandom wiki).
  - A TamaVault PDF covering all six shells. It's useful but secondary, and it contains at least one known error about field unlock levels.
- **Field unlock order per shell** (source: the wiki's "Tamagotchi Paradise/Unlocks and Missions" page, which overrides the PDF. Katy confirmed the Purple Sky row herself on 2026-11-23; the other two rows come from the wiki only):

  | Shell | Starting field | Unlocks at Lv.4 | Unlocks at Lv.6 |
  |---|---|---|---|
  | Blue Water | Water | Sky | Land |
  | Pink Land | Land | Water | Sky |
  | Purple Sky | Sky | Land | Water |
  | Neon Planets | Cosmic Planet | New Tamagotchi Planet | Tamagotchi Planet |

- **Planet levels are goal-based, not one per adult.** Lv.1 = first Kid, Lv.2 = first Young, Lv.3 = first Adult, Lv.4 = breed or get a new egg, Lv.5 = switch fields for the first time, Lv.6–10 = raise your 2nd to 6th Adult. So a Tama's generation predicts its fields: the 1st Tama has the starting field only, the 2nd has 2 fields, and the 3rd or later has all 3.
- **Reading the wiki:** normal page URLs on `tamagotchi.fandom.com` are behind a Cloudflare bot check, so `curl` or WebFetch gets a "Just a moment…" page. Use the MediaWiki API instead: `https://tamagotchi.fandom.com/api.php?action=parse&page=<Page_Name>&prop=wikitext&format=json&formatversion=2`.

- **Character images:** use the fandom wiki's images, downloaded and served from the app itself. Never hotlink. Credit Bandai and the wiki, and include a "fan-made, not affiliated with Bandai" disclaimer. Keep every image in one folder, named by character ID, so they can be swapped for original art later. Context: the images are Bandai's copyright, and the wiki's CC BY-SA licence covers its text only.
- **Sprites are in `public/tamas/{id}.webp`** (done 2026-11-25): the wiki's on-device sprites (the third image in each Character_list row), 44-64px, shown at 1x (Katy's pick 2026-12-04, down from 2x) with `image-rendering: pixelated`. Only use whole-number scales: 1.5x looked lumpy on Katy's 1-dot-per-pixel external monitor. A test checks every character has one. **Getting more images (e.g. v2 shells, Tama Cell icons):** `static.wikia.nocookie.net` sits behind the same Cloudflare bot check, so `curl` gets a 403 "Just a moment..." page. Don't try to get around it. Katy saves them in her own browser, and Chrome receives **lossless WebP**, not the PNG the wiki lists, so match the downloads by file name, not by the API's SHA-1.
- **Keep it non-commercial.** No ads and no monetisation. That's what keeps the image-use risk low.
- **No paid hosting or services** without Katy's explicit OK (personal-layer rule).
- **Keep the evolution data separate from the UI.** Put it in its own data file or module. Code it as a tree with exceptions (secret characters, field unlocks), and work out reachability by walking backwards from the target.
- **Build time:** when git is initialised, add `CC-Session-Logs/` to `.gitignore`. Scaffolders such as `create-next-app` refuse a non-empty folder, so either use the merge/force option or scaffold first and then move the `.md` files in.

---

# Open questions / things to work out

*(Living list — add and remove as we go.)*

- A custom domain, later and optional. Katy is interested in learning DNS, and this is where the app overlaps with real Cloudflare work. A domain costs money, so flag the price and wait for Katy's OK first.
- ~~Deploy pipeline~~ Decided 2026-11-26: Workers Builds (see Hosting above).
- ~~The pastel palette~~ Reviewed 2026-12-04: Katy chose the light purple page and tweaked colours as she went (see Retro restyle above).
- Cell input is still untested against real devices (the banner on that screen says so). The Tama Cell preview isn't built yet. Bbmarutchi ("any field" adult) still isn't modelled.
- ~~The font is 2 MB~~ Fixed 2026-11-25: the app now uses **Tama Pixel**, UnifontEX trimmed to ~115 characters (10 KB) by `scripts/subset-font.py` and self-hosted from `src/assets/fonts/`. It is renamed because the OFL forbids modified copies using the Reserved Font Name "UnifontExMono". If the app starts showing a new character (another emoji or symbol), add it to `CHARS` in the script and re-run it, or it falls back to the system font. `@fontsource/unifontex` stays as a devDependency, only as the script's source.
- The Young names on screen use the wiki's names. The original 3 shells show the Flap/Chirp names swapped on the device, so the Sky results may need a note.
- What each Tama's Tama Cell looks like in detail, to confirm against the wiki.

---

# Learned Preferences

*Populated over time via /preserve. Rules that apply to every session in this project.*
