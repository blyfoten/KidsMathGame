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

**Routing:** `App.tsx` defines `/login`, `/game` (pick a rival), `/battle/<rival>` for each unlocked rival, and `/store`.

**State:** `src/contexts/UserContext.tsx` holds the current player (profile, `score` in coins, owned `items`, `xp`, `unlocked` rivals, `trophies`, answer `pace`). Every change is saved to `localStorage` per player name, so siblings on one device keep separate progress. `loadPlayer` fills in fields missing from older saves. All pages redirect to `/login` when there is no player.

**Game flow:** `Battle.tsx` runs a fight: a correct answer hits the rival (double in the first half of the time), a wrong one can be retried, and the rival strikes when time runs out. Hearts, XP, levels, coins and the strike time live in `src/utils/rivals.ts`; the strike time follows the player's own pace. Questions per rival live in `src/utils/questions.ts`. Voice input uses the Web Speech API (`src/utils/speech.ts`), and its button is hidden in browsers without it.

**Characters:** `Hero.tsx` draws all characters, moods, level stages (`EVOLVE_LEVELS`) and store items as one SVG, and `Rival.tsx` draws the rivals. A new store item needs a drawing there, a price in `Store.tsx`, a name and power text in `translations.ts` and its power in `Battle.tsx`.

**Text:** All UI text goes in `src/utils/translations.ts`, in both English and Swedish.

**Audio:** `src/utils/audio.ts` synthesises sound effects with Web Audio; there are no audio files.

**TypeScript config:** `tsconfig.json` uses project references — `tsconfig.app.json` for `src/`, `tsconfig.node.json` for the Vite config.

## Hosting

`npm run build` outputs a static site in `dist/`. It must be served from the domain root, and unknown paths must fall back to `index.html` (client-side routing).

Live at <https://kidsmath.cfor.se>, on the home server `forslunds` in `~/git/KidsMathGame`. `docker-compose.yml` serves `dist/` with nginx on `172.17.0.1:3140`, and `cfor-infra/nginx_conf/kidsmath.conf` proxies to it. To update, run `git pull && npm ci && npm run build` there; restart the container only if `nginx.conf` changed.
