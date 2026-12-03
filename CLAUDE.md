# Missions & Sidequests

A personal life-gamification PWA. Real-life progress *is* character progress: complete one main **Mission** and any number of **Sidequests** in real life to level up 8 attributes. PS1-era Spyro/Crash look. Local-first, installable on phone, no backend.

## Run
- Dev: `npm run dev` → http://localhost:5173
- Build: `npm run build` then `npm run preview`
- Stack: Vite + React + TS, `zustand` (persist → localStorage), `recharts`, `idb-keyval` (evidence photos), `vite-plugin-pwa`, `@anthropic-ai/sdk` (browser-side quest gen).

## Core model
- **8 attributes** (`src/data/attributes.ts`): vitality, discipline, intellect, craft, creativity, charisma, empathy, resolve. Each: `seedScore` (0-10, starting frame only), `level` (starts = seedScore, **uncapped**), `xp`.
- **4 worlds** (`src/data/worlds.ts`): health, wealth, relationships, lifestyle — used to categorize the mission + sidequests.
- **Onboarding** (`src/screens/Onboarding.tsx`): name → 24-question Likert test (`testQuestions.ts`) → `scoreSeeds()` → **zero-sum budget** redistribution (raise one stat, drop another; can't exceed the total) → Lock In. After lock, attributes only rise via completed quests. MBTI-flavor "type" derived in `seeding.ts` (flavor only, not a stat).
- **One main mission** total (not one per world), with checkpoints. **Sidequests** live in an ever-growing **Log** (`status: available`); the player picks any to do, anytime.
- **Claiming XP** requires an evidence note (+ optional photo) via `CompleteModal` → logged to the **Logbook**. Honor system; the note is the proof. XP splits across the quest's tagged attributes; level curve `xpForNext(level)=100*max(level,1)` in `lib/xp.ts`.

## AI quest generation (`src/lib/generate.ts`)
- On-demand only, via `GenerateModal`. Player sets intent each time: world + optional attribute focus + mode (strengths / weakness / balanced / surprise). **No auto-weighting** — current levels are passed as reference only.
- Output = **suggestions** (`status: suggested`) in a review tray; player Accepts (→ `available`) or Dismisses. Nothing auto-assigned.
- Uses the player's own Anthropic key from **Settings** (stored on-device in localStorage), default model `claude-haiku-4-5`. Browser-side SDK call (`dangerouslyAllowBrowser`), `output_config.format` json_schema, validated before entering the store. App fully works without a key (12 starter quests in `sidequestSeed.ts`).

## State
- Single `zustand` store `src/store/useGame.ts`, persisted to localStorage key `missions-and-sidequests`. Evidence photos in IndexedDB via `idb-keyval` (downscaled JPEG). `resetGame()` wipes both.
- Navigation: lightweight context in `src/nav.ts` (no router). Completion flow: `src/completion.ts` context → App renders CompleteModal + GemBurst.

## Lessons learnt
- (none yet)

## Current status
- v1 complete: onboarding (test+budget+lock), Home (mission), World (sidequests + add + generate + suggestions), Sidequest Log, Character (radar), Logbook, Settings, PWA install. Built 2026-05-27.

## Next steps (deferred)
- Cloud sync across devices (currently local-only).
- 3D/WebGL visuals, sound, streaks.
