# AGENTS.md

Universal project context for all AI coding agents (Claude Code, Copilot CLI, Gemini CLI, Codex, etc.).

## Commands

```bash
npm run dev      # Vite dev server
npm run build    # Production build
npm run lint     # ESLint
npm run preview  # Preview production build
```

No test framework configured. Verify correctness by running `npm run build`, `npm run lint` and `npx tsc -p tsconfig.app.json --noEmit` (the build does not type-check).

## Stack

React 18 + TypeScript (strict) + Vite + Tailwind CSS + React Router v6 + Lucide React

## Architecture

**Routing:** `App.tsx` defines `/login`, `/game` (pick a rival), `/battle/<rival>/<star level>` for each unlocked fight, and `/store`.

**State:** `src/contexts/UserContext.tsx` holds the current player. Coins, unlocked rivals, stars, answer pace and bought characters belong to the player. XP and gear belong to each character (`heroes`), so a new character starts from level 1 with nothing; read them with `progressOf`. Every change is saved to `localStorage` per player name, so siblings on one device keep separate progress. `loadPlayer` converts older saves. All pages redirect to `/login` when there is no player.

**Game flow:** `Battle.tsx` runs a fight: a correct answer hits the rival (double in the first half of the time), a wrong one can be retried, and the rival strikes when time runs out. Rivals, hearts, XP, levels, coins and the strike time live in `src/utils/rivals.ts`; the strike time follows the player's own pace. Questions per rival and star level live in `src/utils/questions.ts`. Voice input uses the Web Speech API (`src/utils/speech.ts`), and its button is hidden in browsers without it.

**Store:** `src/utils/catalogue.ts` lists all items (slot, price, power) and characters (price or what earns them). A new item needs an entry there, a name in `translations.ts`, and a drawing in `Hero.tsx`, or for a dance a pose function in `src/utils/dances.ts`. Powers are applied in `Battle.tsx`.

**Drawings:** `Hero.tsx` draws all characters, moods, level stages (`EVOLVE_LEVELS`) and items as one SVG, `DancingHero.tsx` moves those same parts for a dance, and `Rival.tsx` draws the rivals.

**Text:** All UI text goes in `src/utils/translations.ts`, in both English and Swedish.

**Audio:** `src/utils/audio.ts` synthesises sound effects with Web Audio, and plays the dance music from `public/audio/<dance>.mp3`. A dance follows the measured tempo of its file (`bpm` and `musicFrom` in `src/utils/dances.ts`).

**TypeScript config:** `tsconfig.json` uses project references — `tsconfig.app.json` for `src/`, `tsconfig.node.json` for the Vite config.

## Hosting

`npm run build` outputs a static site in `dist/`. It must be served from the domain root, and unknown paths must fall back to `index.html` (client-side routing).

Live at <https://kidsmath.cfor.se>, on the home server `forslunds` in `~/git/KidsMathGame`. `docker-compose.yml` serves `dist/` with nginx on `172.17.0.1:3140`, and `cfor-infra/nginx_conf/kidsmath.conf` proxies to it. To update, run `git pull && npm ci && npm run build` there; restart the container only if `nginx.conf` changed.
