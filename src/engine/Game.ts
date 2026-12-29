import * as THREE from 'three';
import { SoundManager } from '../audio/SoundManager';
import { EnemyJet } from '../entities/EnemyJet';
import type { JetId } from '../entities/JetSpecs';
import { PlayerJet } from '../entities/PlayerJet';
import { BULLET_SPEED, WeaponManager } from '../entities/Weapons';
import { HUD, type RadarBlip, type TargetHudItem } from '../ui/HUD';
import { CameraController } from './CameraController';
import { Environment } from './Environment';
import { InputManager } from './InputManager';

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
  private readonly cameraController: CameraController;
  private readonly input: InputManager;
  private readonly hud: HUD;
  private readonly audio: SoundManager;

  private readonly enemies: EnemyJet[] = [];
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

  private readonly aimDir = new THREE.Vector3();
  private readonly tmpVec1 = new THREE.Vector3();
  private readonly tmpVec2 = new THREE.Vector3();
  private readonly tmpProj = new THREE.Vector3();

  private readonly handleResize = () => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.renderer.setSize(w, h);
    this.cameraController.setAspect(w / h);
  };

  constructor(canvas: HTMLCanvasElement, hudRoot: HTMLElement) {
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = false;

    this.scene = new THREE.Scene();
    this.environment = new Environment(this.scene);
    this.player = new PlayerJet(this.scene, 'f22');
    this.weapons = new WeaponManager(this.scene);
    this.cameraController = new CameraController(window.innerWidth / (window.innerHeight || 1));
    this.cameraController.reset(this.player);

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

    // Project target diamonds
    const targetItems: TargetHudItem[] = [];
    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      this.tmpProj.copy(enemy.position).project(this.cameraController.camera);
      const visible = this.tmpProj.z > -1 && this.tmpProj.z < 1;
      const sx = (this.tmpProj.x * 0.5 + 0.5) * w;
      const sy = (-this.tmpProj.y * 0.5 + 0.5) * h;
      const distM = enemy.position.distanceTo(this.player.position);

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
        visible,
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
              this.weapons.spawnExplosion(enemy.position, 1.35);
              this.audio.playExplosion();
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
            this.weapons.spawnExplosion(enemy.position, 1.65);
            this.audio.playExplosion();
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
        this.weapons.spawnExplosion(this.player.position, 0.9);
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
    const dt = Math.min(Math.max(rawDt, 0.001), 0.05);

    // Freeze simulation cleanly while paused or viewing help manual during flight
    if (this.started && (this.paused || (this.helpVisible && !this.gameOver))) {
      this.renderer.render(this.scene, this.cameraController.camera);
      return;
    }

    this.cannonFireCooldown = Math.max(0, this.cannonFireCooldown - dt);
    this.missileFireCooldown = Math.max(0, this.missileFireCooldown - dt);

    // Player update
    this.cameraController.getAimWorldDirection(this.input.state.aimX, this.input.state.aimY, this.aimDir);
    const isCockpit = this.started && this.cameraController.mode === 'cockpit';
    const telemetry = this.player.update(dt, this.input.state, this.aimDir, isCockpit);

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

      const cmd = enemy.update(dt, this.player.position, this.player.velocity, this.player.forward, threatDist);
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
    const yawFwd = new THREE.Vector3(this.player.forward.x, 0, this.player.forward.z).normalize();
    const yawRight = new THREE.Vector3(-yawFwd.z, 0, yawFwd.x);

    for (const enemy of this.enemies) {
      if (!enemy.alive) continue;
      this.tmpVec1.copy(enemy.position).sub(this.player.position);
      radarBlips.push({
        relX: this.tmpVec1.dot(yawRight),
        relZ: -this.tmpVec1.dot(yawFwd),
        kind: 'enemy',
      });
    }

    let missileIncoming = false;
    for (const m of this.weapons.missiles) {
      if (!m.fromPlayer && !m.flareDistracted) {
        missileIncoming = true;
        this.tmpVec1.copy(m.position).sub(this.player.position);
        radarBlips.push({
          relX: this.tmpVec1.dot(yawRight),
          relZ: -this.tmpVec1.dot(yawFwd),
          kind: 'missile',
        });
      }
    }

    this.hud.update(
      dt,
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
      missileIncoming
    );

    if (this.started) {
      const speedNorm = Math.max(0, Math.min(1, (telemetry.speedKmh - this.player.spec.minSpeedKmh) / (this.player.spec.maxAbSpeedKmh - this.player.spec.minSpeedKmh)));
      this.audio.update(dt, speedNorm, telemetry.throttle, telemetry.afterburner, isCockpit, this.lockState, missileIncoming);
    }

    this.renderer.render(this.scene, this.cameraController.camera);
  };

  public dispose(): void {
    if (this.rafId !== null) cancelAnimationFrame(this.rafId);
    window.removeEventListener('resize', this.handleResize);
    this.input.dispose();
    this.audio.dispose();
    this.weapons.clear();
    for (const e of this.enemies) e.dispose();
    this.renderer.dispose();
  }
}
