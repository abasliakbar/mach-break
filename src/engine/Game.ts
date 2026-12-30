import * as THREE from 'three';
import { SoundManager } from '../audio/SoundManager';
import { EnemyJet } from '../entities/EnemyJet';
import type { JetId } from '../entities/JetSpecs';
import { PlayerJet } from '../entities/PlayerJet';
import { BULLET_SPEED, WeaponManager } from '../entities/Weapons';
import { HUD, type RadarBlip, type RwrThreat, type TargetHudItem } from '../ui/HUD';
import { CameraController } from './CameraController';
import { Environment } from './Environment';
import { InputManager } from './InputManager';
import { Carrier } from './Carrier';
import { ParticleSystems } from './ParticleSystems';
import { PostProcessor, type PostEffectParams } from './PostProcessor';

const CALLSIGNS = ['VIPER-1', 'GHOST-2', 'RED-3', 'KRAIT-4', 'TALON-5', 'BANDIT-6'];
const RECORDS_KEY = 'mach_break_records_v1';

interface Records {
  highScore: number;
  bestWave: number;
}

function loadRecords(): Records {
  try {
    const raw = localStorage.getItem(RECORDS_KEY);
    if (!raw) return { highScore: 0, bestWave: 1 };
    const parsed = JSON.parse(raw) as Partial<Records>;
    return {
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      bestWave: typeof parsed.bestWave === 'number' ? parsed.bestWave : 1,
    };
  } catch {
    return { highScore: 0, bestWave: 1 };
  }
}

function saveRecords(records: Records): void {
  try {
    localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage quota/privacy errors
  }
}

/**
 * Core Phase 2 game orchestrator:
 * - 4 selectable jets with live 3D preview behind hangar screen
 * - Enemy squadron waves & lightweight dogfight AI
 * - Autocannon fire, lock-on state machine, homing missiles, flares & explosions
 * - Full HUD telemetry, lead indicator & circular radar
 */
export class Game {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene: THREE.Scene;
  private readonly environment: Environment;
  private readonly player: PlayerJet;
  private readonly weapons: WeaponManager;
  private readonly particles: ParticleSystems;
  private readonly postProcessor: PostProcessor;
  private readonly cameraController: CameraController;
  private readonly input: InputManager;
  private readonly hud: HUD;
  private readonly audio: SoundManager;

  private readonly enemies: EnemyJet[] = [];
  private readonly carrier: Carrier;

  // Carrier trap tolerances (forgiving Top Gun-style pit stop)
  private readonly TRAP_MAX_SPEED_KMH = 180 / 0.539957; // 180 kt
  private readonly TRAP_MAX_SINK_MPS = 12 / 3.28084; // 12 ft/s
  private readonly TRAP_HEADING_DEG = 25;

  private nextEnemyId = 1;
  private cannonFireCooldown = 0;
  private missileFireCooldown = 0;
  private waveClearDelay = 0;
  private waveBannerShowing = false;
  private gameOver = false;

  // Lock-on tracking
  private lockTarget: EnemyJet | null = null;
  private lockProgress = 0; // 0..1
  private lockState: 'none' | 'searching' | 'locking' | 'locked' = 'none';

  private rafId: number | null = null;
  private lastTimestamp = 0;
  private started = false;
  private paused = false;
  private helpVisible = false;
  private records: Records = loadRecords();
  private hitStopTimer = 0;
  private boomFlash = 0;
  private hitFlash = 0;
  private smoothCloudMist = 0;
  private wasAfterburner = false;

  private readonly aimDir = new THREE.Vector3();
  private readonly tmpVec1 = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();
  private readonly yawFwd = new THREE.Vector3();
  private readonly yawRight = new THREE.Vector3();
  private readonly camFwd = new THREE.Vector3();
  private readonly sunWorldScratch = new THREE.Vector3();
  private readonly rwrThreats: RwrThreat[] = [];
  private readonly postParams: PostEffectParams = {
    radialBlur: 0,
    chromaOffset: 0,
    gVignette: 0,
    negGVignette: 0,
    sunGlare: 0,
    sunScreenX: 0.5,
    sunScreenY: 0.5,
    cloudMist: 0,
    boomFlash: 0,
  };

  private readonly handleResize = () => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.renderer.setSize(w, h);
    this.postProcessor.resize(w, h);
    this.cameraController.setAspect(w / h);
  };

  constructor(canvas: HTMLCanvasElement, hudRoot: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = false;

    this.scene = new THREE.Scene();
    this.environment = new Environment(this.scene);
    this.carrier = new Carrier();
    this.scene.add(this.carrier.root);
    this.player = new PlayerJet(this.scene, 'f22');
    this.weapons = new WeaponManager(this.scene);
    this.particles = new ParticleSystems(this.scene);
    this.cameraController = new CameraController(window.innerWidth / (window.innerHeight || 1));
    this.cameraController.reset(this.player);
    this.postProcessor = new PostProcessor(this.renderer, window.innerWidth, window.innerHeight);

    this.audio = new SoundManager();

    this.hud = new HUD(hudRoot, this.player.jetId, this.records, {
      onSelectJet: (jetId: JetId) => {
        this.player.setJetModel(jetId);
      },
      onStart: () => this.start(),
      onRestart: () => this.restart(),
      onResume: () => this.setPaused(false),
      onReturnHangar: () => this.returnToHangar(),
      onToggleHelp: () => this.toggleHelp(),
      onToggleMute: () => {
        this.audio.unlock();
        const muted = this.audio.toggleMute();
        this.hud.setMuted(muted);
      },
    });

    this.input = new InputManager({
      onCameraToggle: () => {
        if (!this.started || this.paused || this.gameOver) return;
        const mode = this.cameraController.toggleMode();
        this.hud.setCameraMode(mode);
      },
      onMuteToggle: () => {
        this.audio.unlock();
        const muted = this.audio.toggleMute();
        this.hud.setMuted(muted);
      },
      onFireMissile: () => {
        if (this.paused) return;
        this.tryFireMissile();
      },
      onDeployFlare: () => {
        if (this.paused) return;
        this.tryDeployFlare();
      },
      onReset: () => {
        if (!this.started || this.paused || this.gameOver) return;
        this.player.reset(false);
        this.input.centerAim();
        this.cameraController.reset(this.player);
      },
      onPauseToggle: () => {
        if (this.helpVisible) {
          this.setHelpVisible(false);
          return;
        }
        if (!this.started || this.gameOver) return;
        this.setPaused(!this.paused);
      },
      onHelpToggle: () => {
        this.toggleHelp();
      },
      onCobra: () => {
        if (!this.started || this.paused || this.gameOver) return;
        if (this.player.triggerCobra()) {
          this.cameraController.triggerShockwave(0.6);
        }
      },
      onToggleLandingGear: () => {
        if (!this.started || this.paused || this.gameOver) return;
        const gearDown = this.player.toggleLandingGear();
        this.hud.setLandingGear?.(gearDown);
      },
    });

    this.spawnWave(1);

    window.addEventListener('resize', this.handleResize);
    this.lastTimestamp = performance.now();
    this.loop(this.lastTimestamp);
  }

  private setPaused(paused: boolean): void {
    this.paused = paused;
    this.input.setActive(this.started && !paused && !this.gameOver && !this.helpVisible);
    this.hud.setPaused(paused);
  }

  private setHelpVisible(visible: boolean): void {
    this.helpVisible = visible;
    this.hud.setHelpVisible(visible);
    if (this.started && !this.gameOver) {
      this.input.setActive(!this.paused && !visible);
    }
  }

  private toggleHelp(): void {
    this.setHelpVisible(!this.helpVisible);
  }

  private updateRecords(): boolean {
    let isNew = false;
    if (this.player.score > this.records.highScore) {
      this.records.highScore = this.player.score;
      isNew = true;
    }
    if (this.player.wave > this.records.bestWave) {
      this.records.bestWave = this.player.wave;
      isNew = true;
    }
    if (isNew) {
      saveRecords(this.records);
      this.hud.setRecords(this.records.highScore, this.records.bestWave);
    }
    return isNew;
  }

  public start(): void {
    this.started = true;
    this.paused = false;
    this.helpVisible = false;
    this.gameOver = false;
    this.player.rig.root.visible = true;
    this.input.setActive(true);
    this.hud.setStarted(true);
    this.hud.setPaused(false);
    this.hud.setHelpVisible(false);
    this.hud.hideGameOver();
    this.hud.hideWaveBanner();
    this.hud.setCameraMode(this.cameraController.mode);
    this.audio.unlock();
  }

  public returnToHangar(): void {
    this.updateRecords();
    for (const e of this.enemies) e.dispose();
    this.enemies.length = 0;
    this.weapons.clear();
    this.particles.clear();
    this.hitStopTimer = 0;
    this.boomFlash = 0;
    this.hitFlash = 0;
    this.lockTarget = null;
    this.lockProgress = 0;
    this.lockState = 'none';
    this.waveClearDelay = 0;
    this.waveBannerShowing = false;
    this.started = false;
    this.paused = false;
    this.helpVisible = false;
    this.gameOver = false;

    this.player.reset(true);
    this.player.rig.root.visible = true;
    this.player.rig.airframe.visible = true;
    this.player.rig.cockpitFrame.visible = false;
    this.input.setActive(false);
    this.hud.setStarted(false);
    this.hud.setPaused(false);
    this.hud.setHelpVisible(false);
    this.hud.hideGameOver();
    this.hud.hideWaveBanner();
    this.spawnWave(1);
  }

  public restart(): void {
    for (const e of this.enemies) e.dispose();
    this.enemies.length = 0;
    this.weapons.clear();
    this.particles.clear();
    this.hitStopTimer = 0;
    this.boomFlash = 0;
    this.hitFlash = 0;
    this.lockTarget = null;
    this.lockProgress = 0;
    this.lockState = 'none';
    this.waveClearDelay = 0;
    this.waveBannerShowing = false;
    this.paused = false;
    this.helpVisible = false;
    this.gameOver = false;

    this.player.reset(true);
    this.player.rig.root.visible = true;
    this.input.centerAim();
    this.input.setActive(true);
    this.cameraController.reset(this.player);
    this.hud.setPaused(false);
    this.hud.setHelpVisible(false);
    this.hud.hideGameOver();
    this.hud.hideWaveBanner();
    this.spawnWave(1);
  }

  private triggerGameOver(): void {
    if (this.gameOver) return;
    this.gameOver = true;
    this.input.setActive(false);
    this.player.rig.root.visible = false;
    this.weapons.spawnExplosion(this.player.position, 1.8);
    this.audio.playExplosion();
    this.hud.hideWaveBanner();
    const isNewRecord = this.updateRecords();
    this.hud.showGameOver(this.player.score, this.player.wave, this.player.kills, isNewRecord);
  }

  private performTrap(): void {
    this.player.arrest(this.carrier.position, this.carrier.heading);
    this.player.hp = 100;
    this.player.missiles = this.player.maxMissiles;
    this.player.flares = this.player.maxFlares;
    this.hud.showTrapBanner();
  }

  private spawnWave(wave: number): void {
    // Wave 1 starts with 2 enemy jets; each wave adds +1 (up to 8) and scales AI agility/accuracy
    const count = Math.min(8, wave + 1);
    const enemyTypes: JetId[] = ['f22', 'f35', 'su57', 'j20'];
    const agilityScale = Math.min(1.55, 1 + (wave - 1) * 0.08);
    const accuracyScale = Math.min(1.65, 1 + (wave - 1) * 0.1);

    // Player horizontal heading basis for tactical 3-zone wave placement
    const fwdH = new THREE.Vector3(this.player.forward.x, 0, this.player.forward.z);
    if (fwdH.lengthSq() < 0.001) fwdH.set(0, 0, -1);
    fwdH.normalize();
    const rightH = new THREE.Vector3(-fwdH.z, 0, fwdH.x);

    for (let i = 0; i < count; i++) {
      // Cycle across 3 tactical zones:
      // 0 = Low / Ahead in valleys (dive down into canyons to chase)
      // 1 = Co-altitude / Front merge (Top Gun head-on merge)
      // 2 = High / Flanking (vertical energy dogfight)
      const zone = i % 3;
      const sideSign = i % 2 === 0 ? -1 : 1;
      let fwdDist = 1750;
      let sideOffset = 0;

      if (zone === 0) {
        fwdDist = 1280 + Math.random() * 680;
        sideOffset = (Math.random() - 0.5) * 950;
      } else if (zone === 1) {
        fwdDist = 1650 + Math.random() * 550;
        sideOffset = (Math.random() - 0.5) * 420;
      } else {
        fwdDist = 900 + Math.random() * 850;
        sideOffset = sideSign * (950 + Math.random() * 620);
      }

      const sx = this.player.position.x + fwdH.x * fwdDist + rightH.x * sideOffset;
      const sz = this.player.position.z + fwdH.z * fwdDist + rightH.z * sideOffset;
      const groundH = this.environment.getGroundHeight(sx, sz);

      let sy = this.player.position.y;
      if (zone === 0) {
        // Low valley / lake skimmer safely above terrain + 80m
        sy = Math.max(groundH + 80, Math.min(this.player.position.y - 160, groundH + 165));
      } else if (zone === 1) {
        // Co-altitude merge matching player altitude (clamped safely above ground)
        sy = Math.max(groundH + 110, this.player.position.y + (Math.random() - 0.5) * 80);
      } else {
        // High flanker above player
        sy = Math.max(groundH + 180, this.player.position.y + 220 + Math.random() * 260);
      }

      const spawnPos = new THREE.Vector3(sx, sy, sz);
      const jetType = enemyTypes[Math.floor(Math.random() * enemyTypes.length)];
      const callsign = CALLSIGNS[(wave + i) % CALLSIGNS.length];
      const enemy = new EnemyJet(
        this.scene,
        this.nextEnemyId++,
        jetType,
        spawnPos,
        callsign,
        { agilityScale, accuracyScale, wave }
      );
      this.enemies.push(enemy);
    }
  }

  private tryFireCannon(): void {
    if (this.player.cannonOverheated || this.cannonFireCooldown > 0) return;

    this.cannonFireCooldown = 0.068;
    this.player.addCannonHeat(0.036);
    this.player.rig.triggerMuzzleFlash();

    this.player.rig.muzzleAnchor.getWorldPosition(this.tmpVec1);
    // Fire along nose boresight with slight crisp realism spread
    this.tmpVec2.copy(this.player.forward);
    this.tmpVec2.x += (Math.random() - 0.5) * 0.008;
    this.tmpVec2.y += (Math.random() - 0.5) * 0.008;
    this.tmpVec2.z += (Math.random() - 0.5) * 0.008;
    this.tmpVec2.normalize();

    this.weapons.spawnBullet(this.tmpVec1, this.tmpVec2, this.player.velocity, true);
    this.audio.playCannon();
  }

  private tryFireMissile(): void {
    if (!this.started || this.missileFireCooldown > 0) return;
    if (this.lockState !== 'locked' || !this.lockTarget || !this.lockTarget.alive) return;
    if (!this.player.consumeMissile()) return;

    this.missileFireCooldown = 0.65;
    this.tmpVec1.copy(this.player.position).addScaledVector(this.player.up, -0.7).addScaledVector(this.player.forward, 2.5);
    this.weapons.spawnMissile(
      this.tmpVec1,
      this.player.forward,
      this.player.velocity.length(),
      this.lockTarget,
      true
    );
    this.audio.playMissileLaunch();
  }

  private tryDeployFlare(): void {
    if (!this.started || this.gameOver) return;
    if (!this.player.consumeFlare()) return;
    this.weapons.spawnFlares(this.player.position, this.player.right, this.player.forward, this.player.velocity, true);
    this.audio.playFlare();
  }

  private updateLockOn(dt: number): { targetItems: TargetHudItem[]; lead: { x: number; y: number; visible: boolean } } {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const lockCos = Math.cos(THREE.MathUtils.degToRad(this.player.spec.lockConeDeg));
    const maxLockRange = this.player.spec.lockRange;

    let bestCandidate: EnemyJet | null = null;
    let bestScore = -Infinity;
    let closestEnemy: EnemyJet | null = null;
    let closestDist = Infinity;

    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      this.tmpVec1.copy(enemy.position).sub(this.player.position);
      const dist = this.tmpVec1.length();
      if (dist < closestDist) {
        closestDist = dist;
        closestEnemy = enemy;
      }

      if (dist <= maxLockRange && dist > 80) {
        const dot = this.tmpVec1.normalize().dot(this.player.forward);
        if (dot >= lockCos) {
          const score = dot * 1000 - dist * 0.15;
          if (score > bestScore) {
            bestScore = score;
            bestCandidate = enemy;
          }
        }
      }
    }

    if (bestCandidate && this.started) {
      if (this.lockTarget === bestCandidate) {
        this.lockProgress = Math.min(1, this.lockProgress + dt / this.player.spec.lockTime);
      } else {
        this.lockTarget = bestCandidate;
        this.lockProgress = 0.08;
      }
      this.lockState = this.lockProgress >= 1 ? 'locked' : 'locking';
    } else {
      this.lockTarget = null;
      this.lockProgress = 0;
      this.lockState = 'none';
    }

    // Project target diamonds & off-screen directional arrow angles
    const targetItems: TargetHudItem[] = [];
    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      this.tmpVec1.copy(enemy.position).sub(this.player.position);
      const distM = this.tmpVec1.length();
      this.tmpProj.copy(enemy.position).project(this.cameraController.camera);
      const inFront = this.tmpProj.z > -1 && this.tmpProj.z < 1;
      const sx = (this.tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * h;

      // Relative screen-edge bearing (works even when enemy is directly behind player)
      const relX = this.tmpVec1.dot(this.player.right);
      const relY = this.tmpVec1.dot(this.player.up);
      const edgeAngle = Math.atan2(relX, relY);

      let state: 'searching' | 'locking' | 'locked' = 'searching';
      if (enemy === this.lockTarget) {
        state = this.lockState === 'locked' ? 'locked' : 'locking';
      }

      targetItems.push({
        id: enemy.id,
        callsign: enemy.callsign,
        screenX: sx,
        screenY: sy,
        distanceM: distM,
        hpRatio: enemy.hp / enemy.maxHp,
        lockState: state,
        visible: inFront,
        edgeAngle,
      });
    }

    // Compute Lead Indicator for closest enemy within gun range (1600m)
    let lead = { x: 0, y: 0, visible: false };
    if (closestEnemy && closestDist < 1600) {
      const tFlight = closestDist / BULLET_SPEED;
      this.tmpVec1.copy(closestEnemy.position).addScaledVector(closestEnemy.velocity, tFlight);
      this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);
      if (this.tmpProj.z > -1 && this.tmpProj.z < 1) {
        lead = {
          x: (this.tmpProj.x * 0.5 + 0.5) * w,
          y: (-this.tmpProj.y * 0.5 + 0.5) * h,
          visible: true,
        };
      }
    }

    return { targetItems, lead };
  }

  private checkCollisions(): void {
    // Bullets vs Enemies & Player
    for (let i = this.weapons.bullets.length - 1; i >= 0; i--) {
      const b = this.weapons.bullets[i];
      if (b.fromPlayer) {
        let hit = false;
        for (const enemy of this.enemies) {
          if (!enemy.alive) continue;
          if (b.position.distanceToSquared(enemy.position) < 16 * 16) {
            this.weapons.spawnHitSpark(b.position);
            const killed = enemy.applyDamage(b.damage);
            this.audio.playHit();

            this.tmpProj.copy(enemy.position).project(this.cameraController.camera);
            this.hud.flashHitMarker(
              (this.tmpProj.x * 0.5 + 0.5) * (window.innerWidth || 1),
              (-this.tmpProj.y * 0.5 + 0.5) * (window.innerHeight || 1)
            );

            if (killed) {
              this.player.score += 150;
              this.player.kills++;
              this.weapons.spawnExplosion(enemy.position, 1.55);
              this.particles.emitDebrisBurst(enemy.position, 32, 85);
              this.audio.playExplosion();
              this.hitStopTimer = 0.14;
              this.cameraController.triggerShockwave(0.85);
            } else {
              this.particles.emitDebrisBurst(b.position, 6, 40);
            }
            hit = true;
            break;
          }
        }
        if (hit) {
          this.scene.remove(b.mesh);
          this.weapons.bullets.splice(i, 1);
        }
      } else if (this.started && !this.gameOver && b.position.distanceToSquared(this.player.position) < 10 * 10) {
        const dmg = b.damage * this.player.spec.armorMultiplier;
        this.player.hp = Math.max(0, this.player.hp - dmg);
        this.hitFlash = Math.min(1, this.hitFlash + 0.55);
        this.weapons.spawnHitSpark(b.position);
        this.scene.remove(b.mesh);
        this.weapons.bullets.splice(i, 1);
        if (this.player.hp <= 0) {
          this.triggerGameOver();
        }
      }
    }

    // Missiles vs Enemies & Player
    for (let i = this.weapons.missiles.length - 1; i >= 0; i--) {
      const m = this.weapons.missiles[i];
      if (m.fromPlayer) {
        let hit = false;
        for (const enemy of this.enemies) {
          if (!enemy.alive) continue;
          if (m.position.distanceToSquared(enemy.position) < 22 * 22) {
            enemy.applyDamage(120);
            this.player.score += 250;
            this.player.kills++;
            this.weapons.spawnExplosion(enemy.position, 1.85);
            this.particles.emitDebrisBurst(enemy.position, 44, 110);
            this.audio.playExplosion();
            this.hitStopTimer = 0.15;
            this.cameraController.triggerShockwave(1.0);
            this.tmpProj.copy(enemy.position).project(this.cameraController.camera);
            this.hud.flashHitMarker(
              (this.tmpProj.x * 0.5 + 0.5) * (window.innerWidth || 1),
              (-this.tmpProj.y * 0.5 + 0.5) * (window.innerHeight || 1)
            );
            hit = true;
            break;
          }
        }
        if (hit) {
          this.scene.remove(m.mesh);
          this.weapons.missiles.splice(i, 1);
        }
      } else if (this.started && !this.gameOver && !m.flareDistracted && m.position.distanceToSquared(this.player.position) < 14 * 14) {
        const dmg = 28 * this.player.spec.armorMultiplier;
        this.player.hp = Math.max(0, this.player.hp - dmg);
        this.hitFlash = 0.9;
        this.cameraController.triggerShockwave(0.9);
        this.weapons.spawnExplosion(this.player.position, 0.9);
        this.particles.emitDebrisBurst(this.player.position, 22, 65);
        this.audio.playExplosion();
        this.scene.remove(m.mesh);
        this.weapons.missiles.splice(i, 1);
        if (this.player.hp <= 0) {
          this.triggerGameOver();
        }
      } else if (m.position.y < this.environment.getGroundHeight(m.position.x, m.position.z)) {
        // Missile terrain impact explosion against mountain ridge
        this.weapons.spawnExplosion(m.position, 0.72);
        this.scene.remove(m.mesh);
        this.weapons.missiles.splice(i, 1);
      }
    }
  }

  private readonly loop = (timestamp: number) => {
    this.rafId = requestAnimationFrame(this.loop);

    const rawDt = (timestamp - this.lastTimestamp) / 1000;
    this.lastTimestamp = timestamp;
    const realDt = Math.min(Math.max(rawDt, 0.001), 0.05);

    // Freeze simulation cleanly while paused or viewing help manual during flight
    if (this.started && (this.paused || (this.helpVisible && !this.gameOver))) {
      this.postProcessor.render(this.scene, this.cameraController.camera, this.postParams);
      return;
    }

    // Cinematic kill-cam / slow-mo hit-stop feel (0.15s brief slow-mo impact)
    let dt = realDt;
    if (this.hitStopTimer > 0) {
      this.hitStopTimer = Math.max(0, this.hitStopTimer - realDt);
      dt = realDt * 0.18;
    }
    this.boomFlash = Math.max(0, this.boomFlash - realDt * 2.4);
    this.hitFlash = Math.max(0, this.hitFlash - realDt * 3.2);

    this.cannonFireCooldown = Math.max(0, this.cannonFireCooldown - dt);
    this.missileFireCooldown = Math.max(0, this.missileFireCooldown - dt);

    // Player update
    this.cameraController.getAimWorldDirection(this.input.state.aimX, this.input.state.aimY, this.aimDir);
    const isCockpit = this.started && this.cameraController.mode === 'cockpit';
    const telemetry = this.player.update(dt, this.input.state, this.aimDir, isCockpit);

    // Carrier approach beacon cue (feeds the HUD and the trap detector)
    const carrierCue = this.carrier.getApproachCue(
      this.player.position,
      this.player.forward,
      -this.player.velocity.y, // positive = descending
      this.player.gearDown
    );

    // Carrier landing trap / arrest (forgiving Top Gun-style pit stop)
    if (
      this.started &&
      !this.gameOver &&
      !this.player.arrested &&
      this.player.gearDown
    ) {
      const headingDiffDeg = Math.abs(
        THREE.MathUtils.radToDeg(this.player.forward.angleTo(this.carrier.heading))
      );
      const sinkRateMps = -this.player.velocity.y; // positive = descending
      const overDeck = this.carrier.isTrapZone(this.player.position);
      const speedOk = this.player.speedKmh < this.TRAP_MAX_SPEED_KMH;
      const headingOk = headingDiffDeg < this.TRAP_HEADING_DEG;
      const sinkOk = sinkRateMps < this.TRAP_MAX_SINK_MPS;

      if (carrierCue && overDeck && speedOk && headingOk && sinkOk) {
        this.performTrap();
      }
    }

    // While arrested on the carrier deck: hold position & heading, allow relaunch
    if (this.player.arrested) {
      this.player.position.copy(this.carrier.position);
      this.player.position.y = this.carrier.deckTopY;
      const noseFwd = new THREE.Vector3(0, 0, -1);
      this.player.quaternion.setFromUnitVectors(noseFwd, this.carrier.heading);
      this.player.syncBasis();
      this.player.speedKmh = 0;
      this.player.velocity.set(0, 0, 0);

      const wantsLaunch = this.input.state.afterburner && !this.wasAfterburner;
      this.wasAfterburner = this.input.state.afterburner;
      if (wantsLaunch) {
        this.player.relaunch(this.carrier.heading);
        this.wasAfterburner = false;
      }
    }

    // Trigger sonic boom audio + pressure wave camera kick when crossing Mach 1.0 upward
    if (telemetry.justBrokeMach1) {
      this.audio.playSonicBoom();
      this.cameraController.triggerShockwave(1.1);
      this.boomFlash = 1.0;
    }

    if (this.started && !this.gameOver && this.input.state.fireCannon) {
      this.tryFireCannon();
    }

    // Enemies update (passing incoming player missile threat distance for EVADE state)
    let aliveCount = 0;
    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      aliveCount++;

      let threatDist: number | null = null;
      for (const m of this.weapons.missiles) {
        if (m.fromPlayer && !m.flareDistracted && m.target === enemy) {
          const d = m.position.distanceTo(enemy.position);
          if (threatDist === null || d < threatDist) threatDist = d;
        }
      }

      const cmd = enemy.update(
        dt,
        this.player.position,
        this.player.velocity,
        this.player.forward,
        threatDist,
        this.carrier.position,
        this.player.arrested
      );
      if (this.started && !this.gameOver && cmd) {
        if (cmd.deployFlare) {
          this.weapons.spawnFlares(enemy.position, enemy.right, enemy.forward, enemy.velocity, false);
        }
        if (cmd.firePrimary) {
          enemy.rig.muzzleAnchor.getWorldPosition(this.tmpVec1);
          this.weapons.spawnBullet(this.tmpVec1, enemy.forward, enemy.velocity, false);
        }
        if (cmd.fireMissile) {
          this.weapons.spawnMissile(
            enemy.position,
            enemy.forward,
            enemy.velocity.length(),
            { position: this.player.position, velocity: this.player.velocity, alive: true },
            false
          );
        }
      }
    }

    // Endless Wave Progression + "WAVE CLEARED" banner + resupply
    if (this.started && !this.gameOver && aliveCount === 0) {
      if (!this.waveBannerShowing) {
        this.waveBannerShowing = true;
        this.hud.showWaveBanner(`WAVE ${this.player.wave} CLEARED`, 'REARMING · +30 HP · +3 MSL · +4 FLARES');
      }
      this.waveClearDelay += dt;
      if (this.waveClearDelay >= 2.8) {
        this.waveClearDelay = 0;
        this.waveBannerShowing = false;
        this.hud.hideWaveBanner();
        this.player.wave++;
        this.player.resupplyWave();
        this.spawnWave(this.player.wave);
      }
    }

    this.weapons.update(dt);
    this.checkCollisions();

    if (!this.started) {
      // Live Top Gun-style orbiting camera circling selected fighter above the clouds
      this.cameraController.updateOrbit(dt, this.player);
    } else {
      this.cameraController.update(dt, this.player, this.started);
    }
    this.environment.update(dt, this.player.position);
    this.carrier.update(dt);

    // Project nose boresight & dynamic velocity vector (FPM)
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;

    this.tmpVec1.copy(this.player.position).addScaledVector(this.player.forward, 260);
    this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);
    const noseVisible = this.tmpProj.z > -1 && this.tmpProj.z < 1;
    const nosePxX = (this.tmpProj.x * 0.5 + 0.5) * w;
    const nosePxY = (-this.tmpProj.y * 0.5 + 0.5) * h;

    this.tmpVec1.copy(this.player.position).addScaledVector(this.player.velocity, 1.4);
    this.tmpProj.copy(this.tmpVec1).project(this.cameraController.camera);
    const fpmVisible = this.tmpProj.z > -1 && this.tmpProj.z < 1;
    const fpmPxX = (this.tmpProj.x * 0.5 + 0.5) * w;
    const fpmPxY = (-this.tmpProj.y * 0.5 + 0.5) * h;

    const { targetItems, lead } = this.updateLockOn(dt);

    // Build radar blips in player's horizontal reference frame
    const radarBlips: RadarBlip[] = [];
    this.yawFwd.set(this.player.forward.x, 0, this.player.forward.z).normalize();
    this.yawRight.set(-this.yawFwd.z, 0, this.yawFwd.x);
    const yawFwd = this.yawFwd;
    const yawRight = this.yawRight;

    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      this.tmpVec1.copy(enemy.position).sub(this.player.position);
      radarBlips.push({
        relX: this.tmpVec1.dot(yawRight),
        relZ: -this.tmpVec1.dot(yawFwd),
        kind: 'enemy',
      });
    }

    const speedNorm = Math.max(0, Math.min(1, (telemetry.speedKmh - this.player.spec.minSpeedKmh) / (this.player.spec.maxAbSpeedKmh - this.player.spec.minSpeedKmh)));
    this.particles.update(
      dt,
      this.cameraController.camera.position,
      this.player.velocity,
      this.player.position,
      this.player.forward,
      this.player.right,
      speedNorm,
      this.started && telemetry.afterburner
    );

    let missileIncoming = false;
    this.rwrThreats.length = 0;
    for (const m of this.weapons.missiles) {
      if (!m.fromPlayer && !m.flareDistracted) {
        missileIncoming = true;
        this.tmpVec1.copy(m.position).sub(this.player.position);
        const relX = this.tmpVec1.dot(yawRight);
        const relZ = -this.tmpVec1.dot(yawFwd);
        radarBlips.push({
          relX,
          relZ,
          kind: 'missile',
        });
        this.rwrThreats.push({ angleRad: Math.atan2(relX, -relZ) });
      }
    }

    this.hud.update(
      realDt,
      telemetry,
      this.input.state.mousePxX,
      this.input.state.mousePxY,
      nosePxX,
      nosePxY,
      noseVisible,
      fpmPxX,
      fpmPxY,
      fpmVisible,
      targetItems,
      lead,
      radarBlips,
      this.player.spec.lockRange,
      this.lockState,
      missileIncoming,
      this.rwrThreats,
      carrierCue
    );

    if (this.started) {
      const altRatio = Math.max(0, Math.min(1, telemetry.altitudeM / 4200));
      this.audio.update(
        realDt,
        speedNorm,
        telemetry.throttle,
        telemetry.afterburner,
        isCockpit,
        this.lockState,
        missileIncoming,
        telemetry.gpwsWarning,
        altRatio
      );
    }

    // Update single-pass GLSL post-processing uniforms
    const targetMist = this.started ? this.environment.getCloudDensityAt(this.cameraController.camera.position) : 0;
    this.smoothCloudMist = THREE.MathUtils.damp(this.smoothCloudMist, targetMist, 5.5, realDt);

    this.cameraController.camera.getWorldDirection(this.camFwd);
    const sunDot = this.camFwd.dot(this.environment.sunDirection);
    const sunGlare = sunDot > 0.35 ? Math.pow((sunDot - 0.35) / 0.65, 2.0) : 0;
    this.sunWorldScratch
      .copy(this.cameraController.camera.position)
      .addScaledVector(this.environment.sunDirection, 8000)
      .project(this.cameraController.camera);

    this.postParams.radialBlur = this.started
      ? Math.min(1, Math.max(0, (speedNorm - 0.42) * 1.1) + (telemetry.afterburner ? 0.38 : 0) + (telemetry.supersonic ? 0.32 : 0))
      : 0;
    this.postParams.chromaOffset = this.started
      ? Math.min(1, (telemetry.afterburner ? 0.25 : 0) + (telemetry.supersonic ? 0.35 : 0) + this.boomFlash * 0.85)
      : 0;
    this.postParams.gVignette = this.started
      ? Math.min(1, Math.max(0, (telemetry.gForce - 3.0) * 0.16) + (telemetry.cobraActive ? 0.45 : 0))
      : 0;
    this.postParams.negGVignette = Math.min(1, Math.max(0, -telemetry.gForce * 0.42) + this.hitFlash * 0.72);
    this.postParams.sunGlare = sunGlare;
    this.postParams.sunScreenX = this.sunWorldScratch.x * 0.5 + 0.5;
    this.postParams.sunScreenY = this.sunWorldScratch.y * 0.5 + 0.5;
    this.postParams.cloudMist = this.smoothCloudMist;
    this.postParams.boomFlash = this.boomFlash;

    this.postProcessor.render(this.scene, this.cameraController.camera, this.postParams);
  };

  public dispose(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.input.dispose();
    this.audio.dispose();
    this.weapons.clear();
    this.particles.clear();
    this.postProcessor.dispose();
    this.carrier.dispose();
    for (const e of this.enemies) e.dispose();
    this.renderer.dispose();
  }
}
