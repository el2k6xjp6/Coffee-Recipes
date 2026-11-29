# Coffee Brew Timer ☕

開源手沖咖啡計時器，收錄世界冠軍與知名咖啡師的配方，一步一步帶你沖煮。
An open-source coffee brewing timer with step-by-step recipes from world champions and well-known baristas.

🔗 https://coffee.el2k6xjp6.com

## Features

- **16 sourced recipes** across 9 brewers — V60, Switch / Clever, Kalita Wave, Origami, Chemex, AeroPress, French press, moka pot and siphon. Includes Tetsu Kasuya (4:6, Devil's Recipe 2025 / Original), James Hoffmann, Matt Winton, Scott Rao, Du Jianing (2019 WBrC) and Hario. Every recipe links to its original source; unconfirmed timings are labelled.
- **Brewing guides** (`/brew/[slug]`): an intro, tips, gear and all recipes for each brewer, with sources and a reserved slot for affiliate links.
- **Prepare screen**: adjustable dose with auto-scaled water and ice, required gear, prep checklist, step overview, a "no scale?" guide, and grind settings for 6 popular grinders.
- **Brew timer**: 3-second countdown, target weight + amount for this pour, pour-time windows, next-step countdown, sound & vibration cues, screen wake lock and drift-free timing.
- **After brewing**: taste feedback with adjustment tips (plus Kasuya's own 4:6 tuning rules), remembered for next time.
- **4:6 options**: sweeter / balanced / brighter and lighter / standard / stronger, following Kasuya's rules.
- Favourites, remembered dose and grinder (stored in the browser), difficulty sorting, Traditional Chinese / English, installable PWA.
- **SEO**: statically generated pages, Recipe / Breadcrumb / ItemList structured data, per-page metadata, hreflang and sitemap.

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

Run the tests (recipe logic + data checks for every recipe and translation):

```bash
pnpm test
```

## Deployment (Cloudflare Pages, static export)

The site is a **fully static export**: `pnpm build` writes plain HTML / CSS / JS to `out/`, and Cloudflare Pages serves those files. There is no Next.js server in production.

Cloudflare Pages settings:

| Setting                | Value                   |
| ---------------------- | ----------------------- |
| Framework preset       | None                    |
| Build command          | `pnpm build`            |
| Build output directory | `out`                   |
| Node.js version        | read from `.nvmrc` (24) |

Because there's no server:

- Redirects live in `public/_redirects` and security headers (CSP etc.) in `public/_headers`.
- The root `/` picks a language in the browser (saved choice → browser language → English) in `src/app/(root)/page.tsx`.
- Open Graph images are generated at build time.

To test exactly like Cloudflare Pages (applies `_headers` and `_redirects`):

```bash
pnpm build && npx wrangler pages dev out
```

## Project structure

| Path                         | What it is                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------- |
| `src/data/recipes.ts`        | All recipes. `targetWater` is the **cumulative** weight on the scale.           |
| `src/data/methods.ts`        | Brewing guide pages (one per brewer), including `buyLinks` for affiliate links. |
| `src/data/grinders.ts`       | Grinder settings by brew method (source: Honest Coffee Guide).                  |
| `src/messages/*.json`        | Translations (`en`, `zh-TW`).                                                   |
| `src/i18n/clientMessages.ts` | Which translation namespaces are sent to the browser.                           |
| `src/utils/seo.ts`           | Structured data (JSON-LD) and the site URL.                                     |
| `ATTRIBUTION.md`             | Credits for every recipe. The table is generated: run `pnpm attribution`.       |

## Adding a recipe

1. Add an entry to `src/data/recipes.ts`. Required: `difficulty`, `updatedAt` (YYYY-MM-DD, used in the sitemap) and `equipment`.
2. Add the name, description and any new step / equipment texts to **both** `src/messages/en.json` and `src/messages/zh-TW.json`.
3. Set `sourceUrl` to the original video or article. If step timings aren't confirmed, set `needsReview: true`.
4. Optional fields:
   - `totalTime`: the source's total brew time in seconds.
   - `pourUntil` on a step: only when the source states how long the pour should take.
   - `prepNoteKeys`: extra prep checklist items.
   - `heatOnStove`: for brewers heated on the stove (moka pot, siphon).
   - `grinderSettings`: only when the source names a grinder setting.
   - `feedbackTips`: recipe-specific adjustment advice.
5. If the recipe uses a new brewer, add it to a guide in `src/data/methods.ts`.
6. Run `pnpm attribution` to update the credits table in `ATTRIBUTION.md` from the recipe data.
7. Run `pnpm test`: it checks step order, water, pour windows, total time and translations for every recipe.

If a client component starts using a new translation namespace, add it to `src/i18n/clientMessages.ts`, otherwise the key name is shown instead of the text.

## Affiliate links

Add links to `buyLinks` in `src/data/methods.ts`. The "Where to buy" section and the disclosure only appear when a guide has links, and the links get `rel="sponsored"` automatically.

## Search Console: pages to request indexing

After a deploy, open Search Console → **URL inspection** → paste a URL → **Test live URL** → **Request indexing**. Google limits how many requests you can send per day, so work through the list in order (home pages first) over several days and tick them off here. The sitemap (`/sitemap.xml`) already lists every page, so Google will also find the rest on its own.

52 URLs in total. `pnpm test` fails if this list gets out of sync with the sitemap.

### 1. 首頁（先送這兩個） (2)

- [ ] https://coffee.el2k6xjp6.com/en
- [ ] https://coffee.el2k6xjp6.com/zh-TW

### 2. 沖法頁 (18)

- [ ] https://coffee.el2k6xjp6.com/en/brew/v60
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/v60
- [ ] https://coffee.el2k6xjp6.com/en/brew/switch
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/switch
- [ ] https://coffee.el2k6xjp6.com/en/brew/kalita-wave
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/kalita-wave
- [ ] https://coffee.el2k6xjp6.com/en/brew/origami
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/origami
- [ ] https://coffee.el2k6xjp6.com/en/brew/chemex
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/chemex
- [ ] https://coffee.el2k6xjp6.com/en/brew/aeropress
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/aeropress
- [ ] https://coffee.el2k6xjp6.com/en/brew/french-press
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/french-press
- [ ] https://coffee.el2k6xjp6.com/en/brew/moka-pot
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/moka-pot
- [ ] https://coffee.el2k6xjp6.com/en/brew/siphon
- [ ] https://coffee.el2k6xjp6.com/zh-TW/brew/siphon

### 3. 食譜頁 (32)

- [ ] https://coffee.el2k6xjp6.com/en/recipe/god-devil-standard
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/god-devil-standard
- [ ] https://coffee.el2k6xjp6.com/en/recipe/god-devil-switch
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/god-devil-switch
- [ ] https://coffee.el2k6xjp6.com/en/recipe/tetsu-kasuya-46
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/tetsu-kasuya-46
- [ ] https://coffee.el2k6xjp6.com/en/recipe/matt-winton-five-pour
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/matt-winton-five-pour
- [ ] https://coffee.el2k6xjp6.com/en/recipe/hoffmann-ultimate-v60
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/hoffmann-ultimate-v60
- [ ] https://coffee.el2k6xjp6.com/en/recipe/hoffmann-better-1-cup-v60
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/hoffmann-better-1-cup-v60
- [ ] https://coffee.el2k6xjp6.com/en/recipe/scott-rao-v60
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/scott-rao-v60
- [ ] https://coffee.el2k6xjp6.com/en/recipe/japanese-iced-v60
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/japanese-iced-v60
- [ ] https://coffee.el2k6xjp6.com/en/recipe/simple-switch-immersion
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/simple-switch-immersion
- [ ] https://coffee.el2k6xjp6.com/en/recipe/aeropress-standard
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/aeropress-standard
- [ ] https://coffee.el2k6xjp6.com/en/recipe/hoffmann-french-press
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/hoffmann-french-press
- [ ] https://coffee.el2k6xjp6.com/en/recipe/chemex-classic
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/chemex-classic
- [ ] https://coffee.el2k6xjp6.com/en/recipe/kalita-wave-ozone
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/kalita-wave-ozone
- [ ] https://coffee.el2k6xjp6.com/en/recipe/origami-du-jianing
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/origami-du-jianing
- [ ] https://coffee.el2k6xjp6.com/en/recipe/siphon-hario
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/siphon-hario
- [ ] https://coffee.el2k6xjp6.com/en/recipe/moka-pot-hoffmann
- [ ] https://coffee.el2k6xjp6.com/zh-TW/recipe/moka-pot-hoffmann

## Tech

Next.js 15 (App Router) · next-intl · Tailwind CSS 4 · next-pwa

## License & attribution

- **Code**: [MIT](LICENSE).
- **Recipes**: all recipes belong to their original authors. This project only collects them and turns them into a timer — every recipe links to its source. See [ATTRIBUTION.md](ATTRIBUTION.md) for the full list of authors, sources and how to request a correction or removal.
