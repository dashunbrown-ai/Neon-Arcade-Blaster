# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Neon Arcade Blaster

Two-artifact game: `artifacts/neon-arcade` (Vite/React web) + `artifacts/neon-arcade-mobile` (Expo WebView wrapper).

Online multiplayer uses a WebSocket relay in `artifacts/api-server` at `/api/ws`:
- Clients send `{t:'create'}` (host) or `{t:'join', code}` (client) → server returns `created`/`joined`/`opponent` events.
- Host is authoritative: sends `{t:'state', p1, p2, b, e, pu, lv, sk}` ~30Hz; client sends `{t:'input', x, s}` ~25Hz.
- Server enforces roles (only host may emit `state`/`evt`, only client may emit `input`) and prevents duplicate room ops on the same socket.
- Rooms cleaned up when host disconnects or after 30 minutes idle.
- Room codes: 4 chars from `ABCDEFGHJKLMNPQRSTUVWXYZ23456789` (no I/O/0/1).

LocalStorage keys: `neonArcadeHigh`, `neonCredits`, `neonOwnedShips`, `neonCurrentShip`, `neonMusic` ('on'/'off'), `neonAuto` ('on'/'off').

Battle/Online mode is **co-op**: both ships start at the bottom (P1 at W*0.35, P2 at W*0.65), both face up, no friendly fire. Enemies spawn from the top moving down (same as solo). Game ends only when both players are dead; winner is the higher score (draw on tie). Auto-fire applies to both players in local battle.

Bosses spawn on level transitions to **5/10/15/20**: type `'boss'`, size `W*0.25` (clamped 80–220), `hp = level*8`, `pts = level*100`, side-to-side motion bouncing off walls, drops one of each powerup (rapid/triple/shield) on death. Network enemy type encoding: 0=asteroid, 1=alien, 2=boss.

Keyboard input is ignored when an INPUT/TEXTAREA/SELECT/contentEditable element has focus, so typing the room code (e.g. with the letter "S") no longer triggers ship movement.

Mobile uses `Vibration` and a postMessage bridge from the WebView for haptics.

**Expo Go gating** (`artifacts/neon-arcade-mobile/lib/nativeBridge.native.ts`): `react-native-google-mobile-ads` and `expo-in-app-purchases` are third-party native modules NOT bundled in Expo Go. Their `require()` doesn't throw there, but their module-init side effects corrupt the native↔JS bridge and silently kill all touch events (symptom: app loads but nothing is tappable). The bridge detects Expo Go via `Constants.executionEnvironment === ExecutionEnvironment.StoreClient` and skips those two requires; they still load in custom dev builds and production. `expo-secure-store` is first-party and is always required. Do NOT reintroduce unconditional requires of these modules.

**WebView baseUrl required** (`artifacts/neon-arcade-mobile/app/index.tsx`): the WebView source MUST include `baseUrl: "https://neon-arcade.local/"`. Without it, the document origin is `about:blank` and iOS WKWebView throws SecurityError on `localStorage.getItem(...)`, which crashes the IIFE at the top of `gameHtml.ts` (line ~459) before any button click handlers are attached — visible symptom: menu renders, native HTML controls (checkbox) toggle, but no `<button>` taps work.

Mobile vibration policy: do NOT call `vibrate()` on every laser shot — that buzzes the phone constantly because the auto-fire cooldown is 100–200ms. Vibrate only on damage events (shield break, hit) and keep durations modest (≤40ms, no patterns).

### Online multiplayer notes (May 2026 update)

- Mobile WebSocket URL prioritizes `EXPO_PUBLIC_DOMAIN` over `window.location.host` because the mobile artifact's preview is served from the expo dev domain, which doesn't proxy `/api`.
- Web client lets joiners use either mouse/touch or arrow keys (WASD too) for movement.
- Battle HUD shows "YOU (P1)" or "YOU (P2)" / "OPPONENT" labels in online mode so each player knows which ship they control.
- iOS Safari fix: touch handlers now update `netLocalInput` directly when online client (because `e.preventDefault()` on touchstart suppresses synthetic pointer/mouse events on iOS, so the dedicated `pointermove`/`pointerdown` listeners never fire on iPhone). Online host's touch is also restricted to P1 movement only (top-half taps no longer waste a `justShot` on the remote-controlled P2).
- `showHUD(mode)` MUST set explicit `display:'block'` (not `''`) for `#battleHUD`, because `#battleHUD` has `display:none` in CSS — empty string falls back to that and hides the entire battle HUD (scores/lives/level invisible). `#autoBar` is solo-only — hide it in battle modes.
- Pause is relayed via `{t:'pause', p:0|1}` over the WS room — either side may send (server forwards to peer). Receiver sets local `state='paused'` and shows the paused overlay with title `OPPONENT PAUSED` so each player sees when the other has paused.
