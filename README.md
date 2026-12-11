# Pranesh B R · Portfolio

The homepage takes Pranesh’s portfolio through one continuous side-scrolling world. Select **Run full route** to follow the runner from Karur to the finish flag, with **Pause run** and **Resume run** available along the way. The phone controls stay available in portrait and landscape. Scroll down or swipe up to run forward, and reverse the gesture to run back. Back, Next, the arrow keys, and chapter links take you directly to checkpoints. Visitors who prefer reduced motion or disable JavaScript get a regular reading layout with the same content and case studies.

Click the trail or tab to it, then hold **A** or **D** to run. Press **W**, use **Space** while the trail itself has focus, or tap **Jump** to collect the five optional tokens. A new full run resets the tokens.

Select **Time trial** for the automatic obstacle course. Jump over six barriers, collect tokens for speed boosts, and try to beat your personal best. Each barrier hit adds two seconds. Pause time does not count. Sound is opt-in and your personal best is stored on this device. Open the route map to find the 3D city.

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Developer World is available at `/world`. Drive with WASD or the arrow keys. Use Space to brake, F to enter or exit, E to interact, M to open the map, R to reset the vehicle, and Escape for settings. Touch screens get a joystick and action buttons.

## Build and verify

```sh
npm run lint
npm run typecheck
npm test -- --runInBand
npm run build
npm run start
```

With the app running, use `npm run test:e2e` and `node scripts/measure-world.mjs`. The browser tools default to localhost port 3000 and accept a `PLAYWRIGHT_BASE_URL`. Install Playwright Chromium with `npx playwright install chromium` if Chrome is unavailable. The measurement script accepts `--mobile`, `--software` and `--throttle`.

The default Vercel Next.js preset builds this app. The contact link uses the visitor’s email client. The town plays synthesized audio and the scripted dialogue runs locally without API keys.

## Content and assets

- `lib/portfolio.ts` contains projects, skills, links and credentials.
- `lib/city.ts` contains the city layout and destinations. `components/city` contains original procedural models, game logic and audio.
- Certificate artwork belongs to its respective issuers. Published previews come from the supplied documents. The homepage uses a public Twincord sign-in capture and a Bouquet Shop capture from the local source build.
- `scripts/prepare-resume.py` generates the public résumé. It requires Python with ReportLab. Keep source documents with residential details and private offer letters outside `public`.

Verification, measurements and known limits are tracked in `PROGRESS.md`.
