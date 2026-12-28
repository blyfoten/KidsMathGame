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

**Routing:** `App.tsx` defines three routes: `/login`, `/game`, `/store`.

**State:** `src/contexts/UserContext.tsx` holds the current player (profile, `score` in coins, owned `items`) and exposes `login`, `addCoins` and `buyItem`. Every change is saved to `localStorage` per player name, so siblings on one device keep separate coins. `/game` and `/store` redirect to `/login` when there is no player.

**Game flow:** `Game.tsx` runs the round: question → answer or timeout → result → next question. Questions and time limits per difficulty live in `src/utils/questions.ts`. A correct answer earns 10 coins plus up to 10 for speed. Voice input uses the Web Speech API (`src/utils/speech.ts`), and its button is hidden in browsers without it.

**Characters:** `Hero.tsx` draws all characters, moods and store items as one SVG. A new store item needs a drawing there, a price in `Store.tsx` and a name in `translations.ts`.

**Text:** All UI text goes in `src/utils/translations.ts`, in both English and Swedish.

**Audio:** `src/utils/audio.ts` synthesises sound effects with Web Audio; there are no audio files.

**TypeScript config:** `tsconfig.json` uses project references — `tsconfig.app.json` for `src/`, `tsconfig.node.json` for the Vite config.

## Hosting

`npm run build` outputs a static site in `dist/`. It must be served from the domain root, and unknown paths must fall back to `index.html` (client-side routing).

Live at <https://kidsmath.cfor.se>, on the home server `forslunds` in `~/git/KidsMathGame`. `docker-compose.yml` serves `dist/` with nginx on `172.17.0.1:3140`, and `cfor-infra/nginx_conf/kidsmath.conf` proxies to it. To update, run `git pull && npm ci && npm run build` there; restart the container only if `nginx.conf` changed.
