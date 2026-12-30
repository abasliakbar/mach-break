# Carrier Landing System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove external GLB jet models, switch the HUD to aviation units (kt / ft), and add a procedural aircraft carrier with a forgiving Top Gun-style carrier landing/trap + relaunch system to mach-break.

**Architecture:** Keep the flight sim in internal km/h/m and convert units only at the HUD display layer. Delete ModelLoader/GLTFLoader and the two .glb files so JetModel's procedural builders are the only jet path. Add a focused `src/engine/Carrier.ts` (deck, island, centerlines/landing box, deck lights, wake) ticked by `Game.ts`; Game owns trap detection, arrest, and relaunch; PlayerJet carries landing-gear/arrested state; EnemyJet avoids the carrier and ignores a parked player. HUD shows kt/ft tapes, gear/hook indicator, carrier-beacon glideslope cue, and a 2.5s trap banner.

**Tech Stack:** Vite, TypeScript 5.7, Three.js 0.172, HTML/CSS DOM HUD (existing patterns).

**Spec:** `docs/superpowers/plans/2026-12-30-carrier-landing-system.md` (this document). Traps/banner tolerances were approved in conversation: speed < 180 kt, generous heading & glideslope margins, ~2.5s banner, Shift/throttle relaunch.

## Global Constraints

- `npm run build` = `tsc --noEmit && vite build` must pass with zero errors.
- Keep 60 FPS: carrier drawn with few meshes, wake/deck lights cheap, no per-frame heavy allocations in the loop.
- Unit conversion at the HUD layer ONLY; internal sim stays km/h / m (no retuning of KMH_TO_WORLD_MPS, GPWS, speed envelopes, or terrain thresholds).
- No dangling references to `ModelLoader`, `GLTFLoader`, or `/models/*` after Task 1.
- Trap conditions: gear down, over flight deck, heading aligned (forgiving, ~±25°), speed < 180 kt, safe (gentle) sink rate.
- On trap: arrest jet (pin to deck, kill velocity), restore HP/missiles/flares, show "TRAP! / LANDED — REARMED & REPAIRED" banner ~2.5s.
- Relaunch: Shift + throttle up while arrested.
- Banner is brief (~2.5s); player can launch right back into the fight.
- Enemies must not collide with the carrier and must not attack/interfere with a player parked on deck.
- `G` key toggles landing gear with a subtle HUD gear/hook indicator.

## Review Focus

Input classes / failure modes the spec implies but individual task tests may not cover, each pinned to the owning task:

1. **Dangling GLB/ModelLoader imports after removal** — no import of `../engine/ModelLoader` or `three/examples/jsm/loaders/GLTFLoader` may remain; tsc must pass. (Task 1)
2. **Internal units untouched** — GPWS (< 90 m AGL), terrain floor, KMH_TO_WORLD_MPS, speed envelopes stay km/h/m; only HUD text/tapes convert to kt/ft. (Task 2)
3. **Carrier sits on the lake surface** — carrier root at WATER_LEVEL near spawn, not sunk into terrain or floating above it; draw calls bounded for 60 FPS. (Task 3)
4. **Trap forgiveness & false-trap rejection** — arrest only when ALL conditions met (gear down, over deck, aligned heading, < 180 kt, gentle sink); gear-up/too-fast/too-steep approaches must NOT trap. (Task 4)
5. **Enemy non-interference** — when the player is arrested on deck, enemies receive no player target and steer clear of the carrier. (Task 5)

## File Structure

- Create: `src/engine/Carrier.ts` — Carrier class (procedural deck, island, centerlines, landing box, deck lights, wake), approach-cue math, trap-zone test, update/dispose.
- Create: `docs/superpowers/plans/2026-12-30-carrier-landing-system.md` — this plan.
- Modify: `src/engine/Game.ts` — instantiate & tick Carrier; G-key → gear toggle; trap detection in loop; arrest/relaunch orchestration; enemy AI carrier-awareness & parked-player protection.
- Modify: `src/engine/InputManager.ts` — add `onToggleLandingGear` callback; handle `KeyG` (non-repeat, when active).
- Modify: `src/entities/PlayerJet.ts` — add `gearDown`, `arrested`; `toggleLandingGear()`; `arrest()`; `relaunch()`; skip flight physics when arrested; telemetry reflects arrest/gear.
- Modify: `src/entities/EnemyJet.ts` — carrier repulsion in aim; ignore player target when player arrested.
- Modify: `src/entities/JetModel.ts` — remove `customGlb` GLB branch and `ModelLoader` import (procedural only).
- Modify: `src/ui/HUD.ts` — kt/ft speed & altitude values + tape labels & sub-units ("KT", "FT MSL", Mach); gear/hook indicator chip; carrier-beacon glideslope HUD (NM/ft, heading, ON GLIDESLOPE/TOO LOW/TOO HIGH); trap banner element; retain reticles/radar at 60 Hz.
- Modify: `src/style.css` — trap banner + gear indicator styles.
- Delete: `src/engine/ModelLoader.ts`.
- Delete: `public/models/F22.glb`, `public/models/SU57.glb`.

## Tasks

### Task 1: Remove GLB models & ModelLoader; revert to procedural jets

**Files:**
- Delete: `src/engine/ModelLoader.ts`
- Delete: `public/models/F22.glb`
- Delete: `public/models/SU57.glb`
- Modify: `src/entities/JetModel.ts:1-2, 216-257` — remove `import { ModelLoader }` and the `if (customGlb)` block so procedural builders are the only path; keep afterburners, wingtip anchors, muzzle flash/light, vapor cone, wing vapor intact.
- Modify: `src/engine/Game.ts:11, 204-210` — remove `import { ModelLoader }` and the `preloadAll` hot-swap block in the constructor.
- Modify: `src/entities/PlayerJet.ts:129-136` — remove `refreshJetModel` (now unused).
- Modify: `src/entities/EnemyJet.ts:202-214` — remove `refreshModel` (now unused).

**Interfaces:**
- Consumes: nothing new.
- Produces: `JetModel.buildFighterJet` is the sole jet visual source; `Game` no longer references `ModelLoader`.

- [ ] **Step 1:** Delete `src/engine/ModelLoader.ts`, `public/models/F22.glb`, `public/models/SU57.glb`.
- [ ] **Step 2:** Edit `JetModel.ts` to drop the GLB branch + import.
- [ ] **Step 3:** Edit `Game.ts` to drop `ModelLoader` import + preloadAll block.
- [ ] **Step 4:** Edit `PlayerJet.ts` and `EnemyJet.ts` to drop `refreshJetModel`/`refreshModel`.
- [ ] **Step 5:** Run `npx tsc --noEmit`; expect zero errors (confirm no GLTFLoader/ModelLoader references remain).
- [ ] **Step 6:** Commit.

### Task 2: Aviation units (kt / ft) on the HUD

**Files:**
- Modify: `src/ui/HUD.ts` — speed/altitude display & tapes.

**Interfaces:**
- Consumes: `PlayerTelemetry.speedKmh`, `.altitudeM`, `.mach` (internal units, unchanged).
- Produces: HUD text shows kt/ft; constants `KMH_TO_KT = 0.539957`, `M_TO_FT = 3.28084` in HUD.

- [ ] **Step 1:** Add conversion constants to HUD; change `speedValue` to show rounded kt + " KT"; change `machValue` to `M X.XX` (drop "KMH").
- [ ] **Step 2:** Change `altValue` to show rounded ft + " FT"; change altitude tape sub-label to "FT MSL"; retune speed tape loop to kt range (0..1600 kt step 50) and altitude tape to ft range (0..15000 ft step 200) with transforms in converted units.
- [ ] **Step 3:** Run `npx tsc --noEmit`; expect zero errors.
- [ ] **Step 4:** Commit.

### Task 3: Procedural Aircraft Carrier entity

**Files:**
- Create: `src/engine/Carrier.ts`.
- Modify: `src/engine/Game.ts:56, 132-134, 751` — add `carrier` field, instantiate in constructor, add `this.carrier.root` to scene, tick `this.carrier.update(dt)` in loop.

**Interfaces (Carrier):**
```ts
export interface CarrierApproachCue {
  distanceNm: number;      // nautical miles to carrier
  distanceFt: number;      // feet to carrier
  headingDiffDeg: number;  // abs diff between player heading & carrier heading (0..180)
  cue: 'ON_GLIDESLOPE' | 'TOO_LOW' | 'TOO_HIGH' | 'OFF_AXIS' | null;
  sinkRateFps: number;     // positive = descending, ft/s
  maxSinkRateFps: number;
}

export class Carrier {
  readonly root: THREE.Group;
  readonly position = new THREE.Vector3();   // deck center
  readonly heading = new THREE.Vector3();    // forward along deck
  readonly right = new THREE.Vector3();
  readonly deckHalfLength: number;
  readonly deckHalfWidth: number;
  constructor();
  update(dt: number): void;                  // animate deck lights / wake
  getApproachCue(playerPos, playerFwd, playerVerticalSpeedMps, gearDown: boolean): CarrierApproachCue | null;
  isTrapZone(worldPos: THREE.Vector3): boolean;  // true over flight deck
  dispose(): void;
}
```
- Consumes (from Game/Environment): nothing; carrier placed at a fixed lake position near spawn (WATER_LEVEL).
- Produces: carrier mesh in scene; approach-cue data; trap-zone test.

- [ ] **Step 1:** Write `Carrier.ts`: build deck (long flat box), island on starboard, white centerline + yellow landing-box markings, cheap deck lights (small emissive meshes), wake quad behind carrier; position at WATER_LEVEL on the lake near spawn.
- [ ] **Step 2:** Implement `getApproachCue` (distance in NM/ft, heading diff, 3° glideslope cue with generous bands) and `isTrapZone`.
- [ ] **Step 3:** Wire into `Game.ts` (instantiate, add to scene, tick).
- [ ] **Step 4:** Run `npx tsc --noEmit`; expect zero errors.
- [ ] **Step 5:** Commit.

### Task 4: Landing gear, trap detection, arrest, relaunch

**Files:**
- Modify: `src/engine/InputManager.ts` — add `onToggleLandingGear` callback; `KeyG` toggle (non-repeat, when active).
- Modify: `src/entities/PlayerJet.ts` — add `gearDown`, `arrested`; `toggleLandingGear(): boolean`; `arrest(deckPos, deckHeading)`; `relaunch()`: skip flight physics & keep on deck when arrested; telemetry speedKmh=0 when arrested.
- Modify: `src/engine/Game.ts` — G-key wiring; trap detection each frame (gear down + trap zone + aligned heading + <180 kt + gentle sink → arrest); on arrest show banner via HUD, restore HP/missiles/flares; while arrested pin player to deck aligned to carrier; relaunch on Shift + throttle up.
- Modify: `src/ui/HUD.ts` — gear/hook indicator chip ("GEAR DOWN"/"GEAR UP" + hook armed); trap banner element shown ~2.5s; carrier-beacon glideslope HUD (NM/ft distance, heading, cue) when within beacon range.
- Modify: `src/style.css` — trap banner + gear indicator styles.

**Interfaces:**
- Consumes: `Carrier.getApproachCue`, `Carrier.isTrapZone`; InputManager G callback.
- Produces: `PlayerJet.gearDown`, `.arrested`, `.toggleLandingGear()`, `.arrest()`, `.relaunch()`; HUD beacon + banner + gear chip.

- [ ] **Step 1:** Add `onToggleLandingGear` + `KeyG` to `InputManager.ts`.
- [ ] **Step 2:** Add gear/arrest state + `toggleLandingGear`/`arrest`/`relaunch` to `PlayerJet.ts`; skip flight physics when arrested.
- [ ] **Step 3:** Wire G-key in `Game.ts`; implement trap detection + arrest + relaunch in the loop; restore HP/missiles/flares on trap.
- [ ] **Step 4:** Add HUD gear chip, beacon glideslope HUD, trap banner; add CSS styles.
- [ ] **Step 5:** Run `npx tsc --noEmit`; expect zero errors.
- [ ] **Step 6:** Commit.

### Task 5: Carrier-aware enemy AI + parked-player protection

**Files:**
- Modify: `src/entities/EnemyJet.ts` — add carrier repulsion (steer away when near carrier); when player arrested, ignore player target (wander/merge, don't attack).
- Modify: `src/engine/Game.ts` — pass carrier position to enemies each frame; suppress enemy fire at arrested player.

**Interfaces:**
- Consumes: `Carrier.position`, `PlayerJet.arrested`.
- Produces: enemies avoid carrier; no enemy weapons target a parked player.

- [ ] **Step 1:** Add carrier-avoidance steering to `EnemyJet.update` (repulsion vector when within ~1200 m of carrier).
- [ ] **Step 2:** In `Game.ts`, pass carrier position to enemies; when `player.arrested`, enemies do not target/fire at player.
- [ ] **Step 3:** Run `npx tsc --noEmit`; expect zero errors.
- [ ] **Step 4:** Commit.

### Task 6: Full build verification + commit

**Files:**
- None (verification only).

- [ ] **Step 1:** Run `npm run build` (`tsc --noEmit && vite build`); expect zero errors, clean emit.
- [ ] **Step 2:** Commit the whole branch with a descriptive message.
- [ ] **Step 3:** Report completion to the user.

## Self-Review

- Spec coverage: all three requested updates (GLB removal/procedural revert, kt/ft HUD, carrier + landing system) map to Tasks 1–5; Task 6 verifies. No gaps.
- Step scan: each step is one checkable action; no step carries more than one decision.
- Type consistency: `CarrierApproachCue`, `Carrier.getApproachCue`/`isTrapZone`, `PlayerJet.gearDown`/`.arrested`/`.toggleLandingGear()`/`.arrest()`/`.relaunch()`, `InputManager.onToggleLandingGear` are defined once and consumed by matching tasks.
- Review Focus: all five items have an owning task and a verification step (tsc build in each task).
- Proportion: plan is sized to the spec; bodies are signatures/pseudocode-level, not a transcript.

Plan complete and saved to `docs/superpowers/plans/2026-12-30-carrier-landing-system.md`. Please review the plan. Does it capture what you want, and which execution approach should we use?

- **Native** - I implement every task myself in this session, then one fresh reviewer checks the whole branch. Fastest; no independent review until the end. (Recommended here: tasks are tightly coupled through Game.ts interfaces, so keeping them in one session avoids interface drift.)
- **Subagent-driven** - A fresh subagent implements each task and a fresh reviewer checks it before the next starts, then a whole-branch review. Most thorough; costs a fresh context per task and per review.