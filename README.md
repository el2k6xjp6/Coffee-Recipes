# Coffee Brew Timer ☕

開源手沖咖啡計時器，收錄世界冠軍與知名咖啡師的配方，一步一步帶你沖煮。
An open-source pour-over timer with step-by-step recipes from world champions and well-known baristas.

🔗 https://coffee.el2k6xjp6.com

## Features

- **Verified recipes**: Tetsu Kasuya (4:6, Devil's Recipe 2025 / Original), James Hoffmann (V60, 1 Cup, AeroPress, French Press), Matt Winton, Scott Rao, and more — each with a link to the original source
- **Prepare screen**: required gear, adjustable dose, auto-scaled water, prep checklist and a full step overview
- **Brew timer**: target weight + amount for this pour, next-step countdown, sound & vibration cues, screen wake lock, drift-free timing
- Traditional Chinese / English, installable PWA

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Adding a recipe

1. Add an entry to `src/data/recipes.ts`. `targetWater` is the **cumulative** weight on the scale.
2. Add the name, description and any new step texts to both `src/messages/en.json` and `src/messages/zh-TW.json`.
3. Set `sourceUrl` to the original video or article. If step timings aren't confirmed, set `needsReview: true`.

## Tech

Next.js 15 (App Router) · next-intl · Tailwind CSS 4 · next-pwa

## License

MIT
