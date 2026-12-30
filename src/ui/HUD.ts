import type { CameraMode } from '../engine/CameraController';
import type { CarrierApproachCue } from '../engine/Carrier';
import { JET_ORDER, JET_SPECS, type JetId } from '../entities/JetSpecs';
import type { PlayerTelemetry } from '../entities/PlayerJet';

export interface TargetHudItem {
  id: number;
  callsign: string;
  screenX: number;
  screenY: number;
  distanceM: number;
  hpRatio: number;
  lockState: 'searching' | 'locking' | 'locked';
  visible: boolean;
  edgeAngle?: number; // Radians for off-screen edge arrow
}

export interface RwrThreat {
  angleRad: number; // 0 = ahead, +PI/2 = right, PI = behind
}

export interface RadarBlip {
  relX: number; // Relative right in world units
  relZ: number; // Relative forward in world units (negative = ahead)
  kind: 'enemy' | 'missile';
}

/**
 * Crisp green/cyan fighter-jet HUD overlay:
 * - Mouse-aim reticle + nose boresight + dynamic velocity vector (FPM)
 * - Scrolling vertical Airspeed & Altitude tapes + top compass + pitch ladder
 * - Weapon panel (M61 heat bar, 6 Missiles, 10 Flares)
 * - Projected enemy lock-on diamonds (green -> blinking yellow -> solid red LOCKED)
 * - Autocannon lead indicator circle
 * - Circular Canvas radar/minimap (enemies + incoming missiles)
 * - 4-Jet selection hangar overlay
 */
export class HUD {
  private readonly root: HTMLElement;
  private readonly hudLayer: HTMLElement;
  private readonly startOverlay: HTMLElement;

  private readonly aimReticle: HTMLElement;
  private readonly noseReticle: HTMLElement;
  private readonly fpmReticle: HTMLElement;
  private readonly leadIndicator: HTMLElement;
  private readonly leadLine: SVGLineElement;
  private readonly hitMarker: HTMLElement;
  private readonly targetLayer: HTMLElement;
  private readonly edgeLayer: HTMLElement;
  private readonly rwrRingEl: HTMLElement;
  private readonly rwrArrowsEl: HTMLElement;
  private readonly gpwsEl: HTMLElement;
  private readonly canopyGlassEl: HTMLElement;
  private readonly machBadgeEl: HTMLElement;
  private readonly pitchWrap: HTMLElement;
  private readonly pitchInner: HTMLElement;

  private readonly headingStrip: HTMLElement;
  private readonly headingValue: HTMLElement;
  private readonly speedScale: HTMLElement;
  private readonly speedValue: HTMLElement;
  private readonly machValue: HTMLElement;
  private readonly altScale: HTMLElement;
  private readonly altValue: HTMLElement;
  private readonly throttleFill: HTMLElement;
  private readonly throttlePct: HTMLElement;
  private readonly abBadge: HTMLElement;
  private readonly brkBadge: HTMLElement;
  private readonly gValue: HTMLElement;
  private readonly warningEl: HTMLElement;
  private readonly lockBannerEl: HTMLElement;
  private readonly gearIndicatorEl: HTMLElement;
  private readonly carrierBeaconEl: HTMLElement;
  private readonly trapBannerEl: HTMLElement;
  private readonly trapBannerTitleEl: HTMLElement;
  private readonly trapBannerSubEl: HTMLElement;
  private readonly camModeEl: HTMLElement;
  private readonly audioStateEl: HTMLElement;
  private readonly muteBtnEl: HTMLButtonElement;
  private readonly jetNameEl: HTMLElement;
  private readonly scoreEl: HTMLElement;
  private readonly killsEl: HTMLElement;
  private readonly waveEl: HTMLElement;
  private readonly hpFillEl: HTMLElement;
  private readonly vignetteEl: HTMLElement;
  private readonly waveBannerEl: HTMLElement;
  private readonly waveBannerTitleEl: HTMLElement;
  private readonly waveBannerSubEl: HTMLElement;
  private readonly gameOverOverlay: HTMLElement;
  private readonly goScoreEl: HTMLElement;
  private readonly goWaveEl: HTMLElement;
  private readonly goKillsEl: HTMLElement;
  private readonly goNewRecordEl: HTMLElement;
  private readonly bestScoreEl: HTMLElement;
  private readonly bestWaveEl: HTMLElement;
  private readonly pauseOverlay: HTMLElement;
  private readonly helpOverlay: HTMLElement;

  private readonly heatFillEl: HTMLElement;
  private readonly heatLabelEl: HTMLElement;
  private readonly missileCountEl: HTMLElement;
  private readonly missilePipsEl: HTMLElement;
  private readonly flareCountEl: HTMLElement;

  private readonly radarCanvas: HTMLCanvasElement;
  private readonly radarCtx: CanvasRenderingContext2D;

  private readonly targetPool = new Map<number, HTMLElement>();
  private readonly edgePool = new Map<number, HTMLElement>();
  private hitTimer = 0;
  private trapBannerTimer = 0;
  private gearDown = false;
  private telemetryTimer = 0;
  private readonly telemetryInterval = 0.055; // ~18 Hz DOM text/bar & radar updates

  // Aviation unit conversions (display layer only; flight sim stays internal km/h / m)
  private readonly KMH_TO_KT = 0.539957;
  private readonly M_TO_FT = 3.28084;

  private readonly headingPxPerDeg = 3.2;
  private readonly pitchPxPerDeg = 5.2;
  private readonly speedPxPerUnit = 0.22;
  private readonly altPxPerUnit = 0.24;

  constructor(
    container: HTMLElement,
    initialJet: JetId,
    records: { highScore: number; bestWave: number },
    callbacks: {
      onSelectJet: (id: JetId) => void;
      onStart: () => void;
      onRestart: () => void;
      onResume: () => void;
      onReturnHangar: () => void;
      onToggleHelp: () => void;
      onToggleMute: () => void;
    }
  ) {
    this.root = container;

    const cardsHtml = JET_ORDER.map((id) => {
      const s = JET_SPECS[id];
      return `
        <button class="jet-card ${id === initialJet ? 'selected' : ''}" data-jet="${id}" type="button">
          <div class="jet-card-role">${s.role}</div>
          <div class="jet-card-name">${s.name}</div>
          <div class="jet-card-desc">${s.tagline}</div>
          <div class="stat-row"><span>SPD</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${s.stats.speed}%"></div></div></div>
          <div class="stat-row"><span>AGL</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${s.stats.agility}%"></div></div></div>
          <div class="stat-row"><span>LCK</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${s.stats.lock}%"></div></div></div>
          <div class="stat-row"><span>ARM</span><div class="stat-bar"><div class="stat-bar-fill" style="width:${s.stats.armor}%"></div></div></div>
        </button>
      `;
    }).join('');

    this.root.innerHTML = `
      <div class="hud-layer hidden" id="hud-layer">
        <div class="speed-vignette" id="speed-vignette"></div>
        <div class="canopy-glass" id="canopy-glass"></div>

        <!-- Projected target lock-on diamonds & off-screen directional arrows -->
        <div class="target-layer" id="target-layer"></div>
        <div class="target-layer" id="edge-layer"></div>

        <!-- Center Threat RWR Bearing Ring -->
        <div class="rwr-ring" id="rwr-ring">
          <div id="rwr-arrows"></div>
        </div>

        <!-- Smooth Anti-Aliased SVG Lead Pipper -->
        <div class="lead-indicator" id="lead-indicator">
          <svg viewBox="0 0 36 36" width="36" height="36">
            <circle cx="18" cy="18" r="13" fill="none" stroke="rgba(255, 224, 92, 0.94)" stroke-width="1.8" />
            <circle cx="18" cy="18" r="2.1" fill="rgba(255, 240, 160, 0.98)" />
            <line x1="18" y1="1" x2="18" y2="5" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="18" y1="31" x2="18" y2="35" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="1" y1="18" x2="5" y2="18" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
            <line x1="31" y1="18" x2="35" y2="18" stroke="rgba(255, 224, 92, 0.9)" stroke-width="1.6" />
          </svg>
        </div>

        <!-- Connector line between nose boresight & mouse aim reticle -->
        <svg class="lead-line">
          <line id="lead-line" x1="0" y1="0" x2="0" y2="0" stroke="rgba(242, 248, 255, 0.32)" stroke-width="1.2" stroke-dasharray="4 5" />
        </svg>

        <!-- Pitch Ladder -->
        <div class="pitch-ladder-wrap" id="pitch-wrap">
          <div class="pitch-ladder-inner" id="pitch-inner"></div>
        </div>

        <!-- Mouse Aim Reticle -->
        <div class="reticle-aim" id="reticle-aim">
          <svg viewBox="0 0 48 48" width="48" height="48">
            <circle cx="24" cy="24" r="15" fill="none" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" stroke-dasharray="8 6" />
            <circle cx="24" cy="24" r="2.2" fill="rgba(88, 255, 168, 0.96)" />
            <line x1="24" y1="2" x2="24" y2="8" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="24" y1="40" x2="24" y2="46" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="2" y1="24" x2="8" y2="24" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
            <line x1="40" y1="24" x2="46" y2="24" stroke="rgba(245, 250, 255, 0.92)" stroke-width="1.5" />
          </svg>
        </div>

        <!-- Plane Nose Crosshair -->
        <div class="reticle-nose" id="reticle-nose">
          <svg viewBox="0 0 34 34" width="34" height="34">
            <path d="M4 17 H12 L15 21 L19 13 L22 17 H30" fill="none" stroke="rgba(88, 255, 168, 0.94)" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" />
          </svg>
        </div>

        <!-- Dynamic Velocity Vector (Flight Path Marker) -->
        <div class="reticle-fpm" id="reticle-fpm">
          <svg viewBox="0 0 30 30" width="30" height="30">
            <circle cx="15" cy="15" r="5" fill="none" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="3" y1="15" x2="10" y2="15" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="20" y1="15" x2="27" y2="15" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
            <line x1="15" y1="5" x2="15" y2="10" stroke="rgba(76, 228, 255, 0.88)" stroke-width="1.4" />
          </svg>
        </div>

        <div class="hit-marker" id="hit-marker"></div>

        <!-- Top Compass -->
        <div class="heading-tape">
          <div class="heading-strip" id="heading-strip"></div>
        </div>
        <div class="heading-caret">
          <div class="heading-caret-tri"></div>
          <span id="heading-value">000</span>
        </div>

        <!-- Carrier beacon / glideslope cue (shown on final approach) -->
        <div class="carrier-beacon" id="carrier-beacon">
          <span id="carrier-beacon-dist">--.-- NM</span>
          <span id="carrier-beacon-heading">HDG --°</span>
          <span id="carrier-beacon-cue" class="cue-off">--</span>
        </div>

        <!-- Left Vertical Airspeed Tape -->
        <div class="tape-widget left">
          <div class="tape-track">
            <div class="tape-scale" id="speed-scale"></div>
          </div>
          <div class="hud-tape-box speed">
            <div class="hud-tape-label">AIRSPEED</div>
            <div class="hud-tape-value" id="speed-value">920</div>
            <div class="hud-tape-sub" id="mach-value">KMH · M 0.74</div>
          </div>
        </div>

        <!-- Throttle Gauge -->
        <div class="throttle-panel">
          <div class="throttle-track">
            <div class="throttle-fill" id="throttle-fill"></div>
          </div>
          <div class="throttle-meta">
            <span>
              <span class="badge ab" id="badge-ab">AB</span>
              <span class="badge brk" id="badge-brk">BRK</span>
            </span>
            <span id="throttle-pct">THR 62%</span>
          </div>
        </div>

        <!-- Right Vertical Altitude Tape -->
        <div class="tape-widget right">
          <div class="tape-track">
            <div class="tape-scale" id="alt-scale"></div>
          </div>
          <div class="hud-tape-box altitude">
            <div class="hud-tape-label">ALTITUDE</div>
            <div class="hud-tape-value" id="alt-value">620</div>
            <div class="hud-tape-sub">FT MSL</div>
          </div>
        </div>

        <div class="gforce-panel" id="g-value">G +1.0</div>

        <!-- Landing gear / hook indicator -->
        <div class="gear-indicator" id="gear-indicator">GEAR UP</div>

        <!-- Top-left status -->
        <div class="hud-status-tl">
          <div class="status-chip"><strong id="jet-name">F-22 RAPTOR</strong></div>
          <div class="status-chip">CAM: <strong id="cam-mode">CHASE</strong></div>
          <button class="status-chip mute-btn" id="btn-mute" type="button">AUDIO: <strong id="audio-state">ON</strong> [V]</button>
          <div class="status-chip">
            <span>HULL</span>
            <div class="hp-bar-mini"><div class="hp-bar-mini-fill" id="hp-fill" style="width:100%"></div></div>
          </div>
        </div>

        <!-- Top-right wave / score / kills -->
        <div class="hud-status-tr">
          <div class="status-chip">WAVE <strong id="wave-val">1</strong></div>
          <div class="status-chip">KILLS <strong id="kills-val">0</strong></div>
          <div class="status-chip">SCORE <strong id="score-val">0</strong></div>
        </div>

        <!-- Wave Cleared Banner -->
        <div class="wave-banner" id="wave-banner">
          <div class="wave-banner-title" id="wave-banner-title">WAVE CLEARED</div>
          <div class="wave-banner-sub" id="wave-banner-sub">+HP · +MISSILES · +FLARES</div>
        </div>

        <!-- Carrier trap banner (brief ~2.5s) -->
        <div class="trap-banner" id="trap-banner">
          <div class="trap-banner-title" id="trap-banner-title">TRAP!</div>
          <div class="trap-banner-sub" id="trap-banner-sub">LANDED — REARMED & REPAIRED</div>
        </div>

        <!-- Warnings & Supersonic Badge -->
        <div class="supersonic-badge" id="mach-badge">MACH 1+</div>
        <div class="hud-warning" id="hud-warning">PULL UP · LOW ALTITUDE</div>
        <div class="gpws-chevron" id="gpws-chevron">
          <svg viewBox="0 0 64 26" width="56" height="22">
            <path d="M8 20 L32 4 L56 20" fill="none" stroke="rgba(255, 204, 72, 0.96)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span>PULL UP</span>
        </div>
        <div class="lock-status-banner" id="lock-banner"></div>

        <!-- Bottom-left Circular Radar + Compact Key Legend -->
        <div class="radar-wrap">
          <div class="radar-frame">
            <canvas id="radar-canvas" width="296" height="296"></canvas>
            <div class="radar-label">3.0 KM</div>
          </div>
          <div class="controls-hint-compact">
            <span><kbd>LMB</kbd>/<kbd>SPC</kbd> GUN</span>
            <span><kbd>RMB</kbd>/<kbd>R</kbd> MSL</span>
            <span><kbd>F</kbd> FLARES</span>
            <span><kbd>W</kbd><kbd>S</kbd> THR · <kbd>SHF</kbd> AB</span>
            <span><kbd>A</kbd><kbd>D</kbd> ROLL · <kbd>Q</kbd><kbd>E</kbd> YAW</span>
            <span><kbd>C</kbd> CAM · <kbd>X</kbd> COBRA · <kbd>V</kbd> MUTE · <kbd>H</kbd> HELP</span>
          </div>
        </div>

        <!-- Bottom-right Weapons Status Panel -->
        <div class="weapon-panel">
          <div>
            <div class="weapon-row">
              <span class="weapon-label">M61A2 CANNON</span>
              <span class="weapon-val" id="heat-label">READY</span>
            </div>
            <div class="heat-track">
              <div class="heat-fill" id="heat-fill"></div>
            </div>
          </div>
          <div class="weapon-row">
            <span class="weapon-label">AIM-9X / AMRAAM</span>
            <span class="weapon-val" id="missile-count">6 / 6</span>
          </div>
          <div class="missile-pips" id="missile-pips"></div>
          <div class="weapon-row">
            <span class="weapon-label">FLARES [F]</span>
            <span class="weapon-val" id="flare-count">10 / 10</span>
          </div>
        </div>
      </div>

      <!-- Top Gun-inspired Hangar Start Screen over live 3D orbiting jet -->
      <div class="start-overlay" id="start-overlay">
        <div class="start-hero">
          <div class="title-kicker">AIR SUPERIORITY COMBAT SIMULATOR</div>
          <h1 class="title-main">MACH BREAK</h1>
          <div class="start-records">
            <span>BEST SCORE <strong id="best-score">${records.highScore}</strong></span>
            <span>·</span>
            <span>BEST WAVE <strong id="best-wave">${records.bestWave}</strong></span>
          </div>
        </div>
        <div class="start-bottom-dock">
          <div class="jet-grid" id="jet-grid">${cardsHtml}</div>
          <div class="start-actions">
            <button class="btn-launch" id="btn-launch" type="button">LAUNCH SORTIE</button>
            <button class="btn-secondary" id="btn-start-help" type="button">CONTROLS [H]</button>
          </div>
        </div>
      </div>

      <!-- Pause Menu (ESC) -->
      <div class="modal-overlay" id="pause-overlay">
        <div class="modal-card">
          <div class="title-kicker">FLIGHT SUSPENDED</div>
          <h2 class="modal-title">PAUSED</h2>
          <div class="pause-buttons">
            <button class="btn-launch" id="btn-resume" type="button">RESUME</button>
            <button class="btn-secondary" id="btn-pause-help" type="button">CONTROLS [H]</button>
            <button class="btn-secondary" id="btn-pause-restart" type="button">RESTART SORTIE</button>
            <button class="btn-secondary" id="btn-hangar" type="button">RETURN TO HANGAR</button>
          </div>
        </div>
      </div>

      <!-- Controls Legend Overlay (H) -->
      <div class="modal-overlay" id="help-overlay">
        <div class="modal-card">
          <div class="title-kicker">FLIGHT MANUAL</div>
          <h2 class="modal-title">CONTROLS</h2>
          <div class="controls-table">
            <div class="ctrl-item"><span>Aim / Steer</span><kbd>MOUSE</kbd></div>
            <div class="ctrl-item"><span>Autocannon</span><kbd>LMB / SPC</kbd></div>
            <div class="ctrl-item"><span>Throttle Up</span><kbd>W</kbd></div>
            <div class="ctrl-item"><span>Fire Missile</span><kbd>RMB / R</kbd></div>
            <div class="ctrl-item"><span>Throttle Down</span><kbd>S</kbd></div>
            <div class="ctrl-item"><span>Deploy Flares</span><kbd>F</kbd></div>
            <div class="ctrl-item"><span>Afterburner</span><kbd>SHIFT</kbd></div>
            <div class="ctrl-item"><span>Camera View</span><kbd>C</kbd></div>
            <div class="ctrl-item"><span>Airbrake</span><kbd>CTRL</kbd></div>
            <div class="ctrl-item"><span>Mute Audio</span><kbd>V</kbd></div>
            <div class="ctrl-item"><span>Manual Roll</span><kbd>A / D</kbd></div>
            <div class="ctrl-item"><span>Pause Menu</span><kbd>ESC</kbd></div>
            <div class="ctrl-item"><span>Manual Yaw</span><kbd>Q / E</kbd></div>
            <div class="ctrl-item"><span>Cobra (Su57/F22)</span><kbd>X</kbd></div>
            <div class="ctrl-item"><span>Reset Position</span><kbd>BKSP</kbd></div>
          </div>
          <button class="btn-launch" id="btn-close-help" type="button">CLOSE [H]</button>
        </div>
      </div>

      <!-- Game Over Overlay -->
      <div class="gameover-overlay" id="gameover-overlay">
        <div class="title-kicker" style="color: var(--hud-red)">SIGNAL LOST</div>
        <h2 class="gameover-title">SHOT DOWN</h2>
        <div class="new-record-badge" id="go-new-record">NEW PERSONAL RECORD</div>
        <div class="gameover-stats">
          <div class="go-stat"><div class="go-stat-label">SCORE</div><div class="go-stat-val" id="go-score">0</div></div>
          <div class="go-stat"><div class="go-stat-label">WAVE</div><div class="go-stat-val" id="go-wave">1</div></div>
          <div class="go-stat"><div class="go-stat-label">KILLS</div><div class="go-stat-val" id="go-kills">0</div></div>
        </div>
        <div class="start-actions">
          <button class="btn-launch" id="btn-restart" type="button">RESTART SORTIE</button>
          <button class="btn-secondary" id="btn-go-hangar" type="button">HANGAR</button>
        </div>
      </div>
    `;

    this.hudLayer = this.root.querySelector('#hud-layer')!;
    this.startOverlay = this.root.querySelector('#start-overlay')!;
    this.aimReticle = this.root.querySelector('#reticle-aim')!;
    this.noseReticle = this.root.querySelector('#reticle-nose')!;
    this.fpmReticle = this.root.querySelector('#reticle-fpm')!;
    this.leadIndicator = this.root.querySelector('#lead-indicator')!;
    this.leadLine = this.root.querySelector('#lead-line') as unknown as SVGLineElement;
    this.hitMarker = this.root.querySelector('#hit-marker')!;
    this.targetLayer = this.root.querySelector('#target-layer')!;
    this.edgeLayer = this.root.querySelector('#edge-layer')!;
    this.rwrRingEl = this.root.querySelector('#rwr-ring')!;
    this.rwrArrowsEl = this.root.querySelector('#rwr-arrows')!;
    this.gpwsEl = this.root.querySelector('#gpws-chevron')!;
    this.canopyGlassEl = this.root.querySelector('#canopy-glass')!;
    this.machBadgeEl = this.root.querySelector('#mach-badge')!;
    this.pitchWrap = this.root.querySelector('#pitch-wrap')!;
    this.pitchInner = this.root.querySelector('#pitch-inner')!;

    this.headingStrip = this.root.querySelector('#heading-strip')!;
    this.headingValue = this.root.querySelector('#heading-value')!;
    this.speedScale = this.root.querySelector('#speed-scale')!;
    this.speedValue = this.root.querySelector('#speed-value')!;
    this.machValue = this.root.querySelector('#mach-value')!;
    this.altScale = this.root.querySelector('#alt-scale')!;
    this.altValue = this.root.querySelector('#alt-value')!;
    this.throttleFill = this.root.querySelector('#throttle-fill')!;
    this.throttlePct = this.root.querySelector('#throttle-pct')!;
    this.abBadge = this.root.querySelector('#badge-ab')!;
    this.brkBadge = this.root.querySelector('#badge-brk')!;
    this.gValue = this.root.querySelector('#g-value')!;
    this.warningEl = this.root.querySelector('#hud-warning')!;
    this.lockBannerEl = this.root.querySelector('#lock-banner')!;
    this.gearIndicatorEl = this.root.querySelector('#gear-indicator')!;
    this.carrierBeaconEl = this.root.querySelector('#carrier-beacon')!;
    this.trapBannerEl = this.root.querySelector('#trap-banner')!;
    this.trapBannerTitleEl = this.root.querySelector('#trap-banner-title')!;
    this.trapBannerSubEl = this.root.querySelector('#trap-banner-sub')!;
    this.camModeEl = this.root.querySelector('#cam-mode')!;
    this.audioStateEl = this.root.querySelector('#audio-state')!;
    this.muteBtnEl = this.root.querySelector('#btn-mute') as HTMLButtonElement;
    this.jetNameEl = this.root.querySelector('#jet-name')!;
    this.scoreEl = this.root.querySelector('#score-val')!;
    this.killsEl = this.root.querySelector('#kills-val')!;
    this.waveEl = this.root.querySelector('#wave-val')!;
    this.hpFillEl = this.root.querySelector('#hp-fill')!;
    this.vignetteEl = this.root.querySelector('#speed-vignette')!;
    this.waveBannerEl = this.root.querySelector('#wave-banner')!;
    this.waveBannerTitleEl = this.root.querySelector('#wave-banner-title')!;
    this.waveBannerSubEl = this.root.querySelector('#wave-banner-sub')!;
    this.gameOverOverlay = this.root.querySelector('#gameover-overlay')!;
    this.goScoreEl = this.root.querySelector('#go-score')!;
    this.goWaveEl = this.root.querySelector('#go-wave')!;
    this.goKillsEl = this.root.querySelector('#go-kills')!;
    this.goNewRecordEl = this.root.querySelector('#go-new-record')!;
    this.bestScoreEl = this.root.querySelector('#best-score')!;
    this.bestWaveEl = this.root.querySelector('#best-wave')!;
    this.pauseOverlay = this.root.querySelector('#pause-overlay')!;
    this.helpOverlay = this.root.querySelector('#help-overlay')!;

    this.heatFillEl = this.root.querySelector('#heat-fill')!;
    this.heatLabelEl = this.root.querySelector('#heat-label')!;
    this.missileCountEl = this.root.querySelector('#missile-count')!;
    this.missilePipsEl = this.root.querySelector('#missile-pips')!;
    this.flareCountEl = this.root.querySelector('#flare-count')!;

    this.radarCanvas = this.root.querySelector('#radar-canvas') as HTMLCanvasElement;
    this.radarCtx = this.radarCanvas.getContext('2d')!;

    this.buildHeadingTicks();
    this.buildPitchLadder();
    this.buildVerticalTapes();

    const cards = this.root.querySelectorAll<HTMLButtonElement>('.jet-card');
    cards.forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.dataset.jet as JetId;
        cards.forEach((c) => c.classList.toggle('selected', c === card));
        callbacks.onSelectJet(id);
      });
    });

    (this.root.querySelector('#btn-launch') as HTMLButtonElement).addEventListener('click', () => callbacks.onStart());
    (this.root.querySelector('#btn-start-help') as HTMLButtonElement).addEventListener('click', () => callbacks.onToggleHelp());
    (this.root.querySelector('#btn-resume') as HTMLButtonElement).addEventListener('click', () => callbacks.onResume());
    (this.root.querySelector('#btn-pause-help') as HTMLButtonElement).addEventListener('click', () => callbacks.onToggleHelp());
    (this.root.querySelector('#btn-pause-restart') as HTMLButtonElement).addEventListener('click', () => callbacks.onRestart());
    (this.root.querySelector('#btn-hangar') as HTMLButtonElement).addEventListener('click', () => callbacks.onReturnHangar());
    (this.root.querySelector('#btn-close-help') as HTMLButtonElement).addEventListener('click', () => callbacks.onToggleHelp());
    (this.root.querySelector('#btn-restart') as HTMLButtonElement).addEventListener('click', () => callbacks.onRestart());
    (this.root.querySelector('#btn-go-hangar') as HTMLButtonElement).addEventListener('click', () => callbacks.onReturnHangar());
    this.muteBtnEl.addEventListener('click', () => callbacks.onToggleMute());
  }

  private buildHeadingTicks(): void {
    const labels: Record<number, string> = { 0: 'N', 45: 'NE', 90: 'E', 135: 'SE', 180: 'S', 225: 'SW', 270: 'W', 315: 'NW' };
    const frag = document.createDocumentFragment();
    for (let deg = -180; deg <= 540; deg += 5) {
      const norm = ((deg % 360) + 360) % 360;
      const isMajor = norm % 15 === 0;
      const tick = document.createElement('div');
      tick.className = isMajor ? 'heading-tick major' : 'heading-tick';
      tick.style.left = `${deg * this.headingPxPerDeg}px`;
      if (isMajor) {
        const lbl = document.createElement('span');
        lbl.textContent = labels[norm] ?? norm.toString().padStart(3, '0');
        tick.appendChild(lbl);
      }
      const bar = document.createElement('div');
      bar.className = 'heading-tick-bar';
      tick.appendChild(bar);
      frag.appendChild(tick);
    }
    this.headingStrip.appendChild(frag);
  }

  private buildPitchLadder(): void {
    const frag = document.createDocumentFragment();
    for (let deg = -80; deg <= 80; deg += 10) {
      const rung = document.createElement('div');
      rung.className = 'pitch-rung';
      if (deg === 0) rung.classList.add('horizon');
      if (deg < 0) rung.classList.add('negative');
      rung.style.top = `${-deg * this.pitchPxPerDeg}px`;

      const lblL = document.createElement('span');
      lblL.className = 'pitch-rung-label';
      lblL.textContent = deg === 0 ? '' : Math.abs(deg).toString();
      const lineL = document.createElement('div');
      lineL.className = 'pitch-rung-line left';
      const gap = document.createElement('div');
      gap.style.width = '30px';
      const lineR = document.createElement('div');
      lineR.className = 'pitch-rung-line right';
      const lblR = document.createElement('span');
      lblR.className = 'pitch-rung-label';
      lblR.textContent = deg === 0 ? '' : Math.abs(deg).toString();

      rung.append(lblL, lineL, gap, lineR, lblR);
      frag.appendChild(rung);
    }
    this.pitchInner.appendChild(frag);
  }

  private buildVerticalTapes(): void {
    const sFrag = document.createDocumentFragment();
    for (let spd = 0; spd <= 1600; spd += 50) {
      const el = document.createElement('div');
      el.className = 'tape-tick';
      el.style.top = `${-spd * this.speedPxPerUnit}px`;
      el.innerHTML = `<span>${spd % 200 === 0 ? spd : ''}</span><div class="tape-tick-line"></div>`;
      sFrag.appendChild(el);
    }
    this.speedScale.appendChild(sFrag);

    const aFrag = document.createDocumentFragment();
    for (let alt = 0; alt <= 15000; alt += 200) {
      const el = document.createElement('div');
      el.className = 'tape-tick';
      el.style.top = `${-alt * this.altPxPerUnit}px`;
      el.innerHTML = `<div class="tape-tick-line"></div><span>${alt % 200 === 0 ? alt : ''}</span>`;
      aFrag.appendChild(el);
    }
    this.altScale.appendChild(aFrag);
  }

  public setStarted(started: boolean): void {
    this.startOverlay.classList.toggle('dismissed', started);
    this.hudLayer.classList.toggle('hidden', !started);
  }

  public setCameraMode(mode: CameraMode): void {
    this.camModeEl.textContent = mode === 'cockpit' ? 'COCKPIT' : 'CHASE';
    this.pitchWrap.classList.toggle('cockpit', mode === 'cockpit');
    this.canopyGlassEl.classList.toggle('active', mode === 'cockpit');
  }

  public setMuted(muted: boolean): void {
    this.audioStateEl.textContent = muted ? 'MUTED' : 'ON';
    this.muteBtnEl.classList.toggle('muted', muted);
  }

  public setLandingGear(gearDown: boolean): void {
    this.gearDown = gearDown;
    this.gearIndicatorEl.textContent = gearDown ? 'GEAR DOWN · HOOK ARMED' : 'GEAR UP';
    this.gearIndicatorEl.classList.toggle('gear-down', gearDown);
    this.gearIndicatorEl.classList.toggle('gear-up', !gearDown);
  }

  public showTrapBanner(): void {
    this.trapBannerTitleEl.textContent = 'TRAP!';
    this.trapBannerSubEl.textContent = 'LANDED — REARMED & REPAIRED';
    this.trapBannerEl.classList.add('active');
    this.trapBannerTimer = 2.5;
  }

  private updateTrapBanner(dt: number): void {
    if (this.trapBannerTimer > 0) {
      this.trapBannerTimer = Math.max(0, this.trapBannerTimer - dt);
      if (this.trapBannerTimer <= 0) {
        this.trapBannerEl.classList.remove('active');
      }
    }
  }

  public showWaveBanner(title: string, subtitle: string): void {
    this.waveBannerTitleEl.textContent = title;
    this.waveBannerSubEl.textContent = subtitle;
    this.waveBannerEl.classList.add('active');
  }

  public hideWaveBanner(): void {
    this.waveBannerEl.classList.remove('active');
  }

  public setRecords(highScore: number, bestWave: number): void {
    this.bestScoreEl.textContent = highScore.toString();
    this.bestWaveEl.textContent = bestWave.toString();
  }

  public setPaused(paused: boolean): void {
    this.pauseOverlay.classList.toggle('active', paused);
  }

  public setHelpVisible(visible: boolean): void {
    this.helpOverlay.classList.toggle('active', visible);
  }

  public showGameOver(score: number, wave: number, kills: number, isNewRecord: boolean): void {
    this.goScoreEl.textContent = score.toString();
    this.goWaveEl.textContent = wave.toString();
    this.goKillsEl.textContent = kills.toString();
    this.goNewRecordEl.classList.toggle('active', isNewRecord);
    this.gameOverOverlay.classList.add('active');
  }

  public hideGameOver(): void {
    this.gameOverOverlay.classList.remove('active');
  }

  public flashHitMarker(pxX: number, pxY: number): void {
    this.hitTimer = 0.14;
    this.hitMarker.style.left = `${pxX}px`;
    this.hitMarker.style.top = `${pxY}px`;
    this.hitMarker.classList.add('active');
  }

  private drawRadar(blips: RadarBlip[], lockRange: number): void {
    const ctx = this.radarCtx;
    const size = this.radarCanvas.width;
    const cx = size * 0.5;
    const cy = size * 0.5;
    const radius = size * 0.46;

    ctx.clearRect(0, 0, size, size);

    // Range rings
    ctx.strokeStyle = 'rgba(88, 255, 168, 0.22)';
    ctx.lineWidth = 1.5;
    for (const r of [0.33, 0.66, 1.0]) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius * r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Crosshairs
    ctx.beginPath();
    ctx.moveTo(cx - radius, cy);
    ctx.lineTo(cx + radius, cy);
    ctx.moveTo(cx, cy - radius);
    ctx.lineTo(cx, cy + radius);
    ctx.stroke();

    // Forward lock cone wedge
    ctx.fillStyle = 'rgba(88, 255, 168, 0.08)';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, Math.min(radius, (lockRange / 3000) * radius), -Math.PI * 0.5 - 0.34, -Math.PI * 0.5 + 0.34);
    ctx.closePath();
    ctx.fill();

    // Player chevron in center
    ctx.fillStyle = 'rgba(88, 255, 168, 0.96)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 10);
    ctx.lineTo(cx + 7, cy + 8);
    ctx.lineTo(cx, cy + 4);
    ctx.lineTo(cx - 7, cy + 8);
    ctx.closePath();
    ctx.fill();

    // Blips (3000m radar range)
    const maxRange = 3000;
    for (const b of blips) {
      const nx = b.relX / maxRange;
      const nz = b.relZ / maxRange; // negative = forward (up on radar)
      const dist = Math.hypot(nx, nz);
      const scale = dist > 0.94 ? 0.94 / dist : 1;
      const px = cx + nx * scale * radius;
      const py = cy + nz * scale * radius;

      if (b.kind === 'enemy') {
        ctx.fillStyle = '#ff4f4f';
        ctx.strokeStyle = '#ffd2d2';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py - 6);
        ctx.lineTo(px + 6, py);
        ctx.lineTo(px, py + 6);
        ctx.lineTo(px - 6, py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ffc848';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  public update(
    dt: number,
    t: PlayerTelemetry,
    mousePxX: number,
    mousePxY: number,
    nosePxX: number,
    nosePxY: number,
    noseVisible: boolean,
    fpmPxX: number,
    fpmPxY: number,
    fpmVisible: boolean,
    targets: TargetHudItem[],
    leadIndicator: { x: number; y: number; visible: boolean },
    radarBlips: RadarBlip[],
    lockRange: number,
    overallLockState: 'none' | 'searching' | 'locking' | 'locked',
    missileIncoming: boolean,
    rwrThreats: RwrThreat[] = [],
    carrierCue: CarrierApproachCue | null = null
  ): void {
    // Hit marker fade
    if (this.hitTimer > 0) {
      this.hitTimer = Math.max(0, this.hitTimer - dt);
      if (this.hitTimer <= 0) this.hitMarker.classList.remove('active');
    }

    // Reticles
    this.aimReticle.style.left = `${mousePxX}px`;
    this.aimReticle.style.top = `${mousePxY}px`;
    this.noseReticle.style.left = `${nosePxX}px`;
    this.noseReticle.style.top = `${nosePxY}px`;
    this.noseReticle.style.opacity = noseVisible ? '1' : '0';

    this.fpmReticle.style.left = `${fpmPxX}px`;
    this.fpmReticle.style.top = `${fpmPxY}px`;
    this.fpmReticle.style.opacity = fpmVisible ? '0.88' : '0';

    if (noseVisible) {
      this.leadLine.setAttribute('x1', nosePxX.toFixed(1));
      this.leadLine.setAttribute('y1', nosePxY.toFixed(1));
      this.leadLine.setAttribute('x2', mousePxX.toFixed(1));
      this.leadLine.setAttribute('y2', mousePxY.toFixed(1));
      this.leadLine.style.opacity = Math.hypot(mousePxX - nosePxX, mousePxY - nosePxY) > 18 ? '1' : '0';
    } else {
      this.leadLine.style.opacity = '0';
    }

    // Lead indicator circle
    if (leadIndicator.visible) {
      this.leadIndicator.style.left = `${leadIndicator.x}px`;
      this.leadIndicator.style.top = `${leadIndicator.y}px`;
      this.leadIndicator.style.opacity = '1';
    } else {
      this.leadIndicator.style.opacity = '0';
    }

    // Target diamonds + clamped off-screen directional edge arrows
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const padX = Math.max(46, cx - 54);
    const padY = Math.max(46, cy - 54);

    const activeIds = new Set<number>();
    for (const item of targets) {
      activeIds.add(item.id);
      let el = this.targetPool.get(item.id);
      if (!el) {
        el = document.createElement('div');
        el.className = 'target-box';
        el.innerHTML = `
          <div class="target-diamond"></div>
          <div class="target-meta"><span class="t-call"></span><br/><span class="t-dist"></span></div>
          <div class="target-hp"><div class="target-hp-fill"></div></div>
        `;
        this.targetLayer.appendChild(el);
        this.targetPool.set(item.id, el);
      }

      const onScreen =
        item.visible &&
        item.screenX > 24 &&
        item.screenX < w - 24 &&
        item.screenY > 24 &&
        item.screenY < h - 24;

      el.style.display = onScreen ? 'flex' : 'none';
      if (onScreen) {
        el.style.left = `${item.screenX}px`;
        el.style.top = `${item.screenY}px`;
        el.className = `target-box ${item.lockState}`;
        el.querySelector('.t-call')!.textContent = item.lockState === 'locked' ? 'LOCKED' : item.callsign;
        el.querySelector('.t-dist')!.textContent = `${Math.round(item.distanceM)}m`;
        (el.querySelector('.target-hp-fill') as HTMLElement).style.width = `${Math.max(0, item.hpRatio * 100)}%`;
      }

      // Off-screen directional arrow clamped cleanly to viewport border
      let arrowEl = this.edgePool.get(item.id);
      if (!arrowEl) {
        arrowEl = document.createElement('div');
        arrowEl.className = 'edge-arrow';
        this.edgeLayer.appendChild(arrowEl);
        this.edgePool.set(item.id, arrowEl);
      }
      if (!onScreen && item.edgeAngle !== undefined) {
        const dx = Math.sin(item.edgeAngle);
        const dy = -Math.cos(item.edgeAngle);
        const scale = Math.min(
          Math.abs(dx) > 0.001 ? padX / Math.abs(dx) : 9999,
          Math.abs(dy) > 0.001 ? padY / Math.abs(dy) : 9999
        );
        arrowEl.style.display = 'block';
        arrowEl.style.left = `${cx + dx * scale - 7}px`;
        arrowEl.style.top = `${cy + dy * scale - 6.5}px`;
        arrowEl.style.transform = `rotate(${(item.edgeAngle * 180) / Math.PI}deg)`;
        arrowEl.classList.toggle('locked', item.lockState === 'locked');
      } else {
        arrowEl.style.display = 'none';
      }
    }
    for (const [id, el] of this.targetPool.entries()) {
      if (!activeIds.has(id)) {
        el.remove();
        this.targetPool.delete(id);
      }
    }
    for (const [id, el] of this.edgePool.entries()) {
      if (!activeIds.has(id)) {
        el.remove();
        this.edgePool.delete(id);
      }
    }

    // Threat RWR ring arrows pointing to incoming missiles
    this.rwrRingEl.classList.toggle('active', rwrThreats.length > 0);
    if (rwrThreats.length > 0) {
      let html = '';
      for (let i = 0; i < rwrThreats.length; i++) {
        const deg = (rwrThreats[i].angleRad * 180) / Math.PI;
        html += `<div class="rwr-arrow" style="transform: rotate(${deg}deg) translate(-7px, -124px);"></div>`;
      }
      this.rwrArrowsEl.innerHTML = html;
    }

    // Throttle heavy DOM text, tape transforms & radar redraw to ~18 Hz (reticles stay 60 Hz)
    this.telemetryTimer += dt;
    if (this.telemetryTimer < this.telemetryInterval) return;
    this.telemetryTimer = 0;

    // Landing gear indicator
    this.gearIndicatorEl.style.display = this.gearDown ? 'block' : 'none';

    // Carrier beacon / glideslope cue (final approach)
    if (carrierCue) {
      const { distanceNm, headingDiffDeg, cue } = carrierCue;
      this.carrierBeaconEl.style.display = 'block';
      this.carrierBeaconEl.querySelector('#carrier-beacon-dist')!.textContent =
        distanceNm.toFixed(2) + ' NM';
      const cueEl = this.carrierBeaconEl.querySelector('#carrier-beacon-cue')!;
      cueEl.textContent = cue ?? '--';
      cueEl.className = `cue-${cue ?? 'off'}`;
      const headingEl = this.carrierBeaconEl.querySelector('#carrier-beacon-heading');
      if (headingEl) {
        headingEl.textContent = `HDG ${Math.round(headingDiffDeg)}°`;
      }
    } else {
      this.carrierBeaconEl.style.display = 'none';
    }

    this.updateTrapBanner(dt);

    // Heading compass, pitch ladder & vertical tapes
    const hdg = Math.round(t.headingDeg) % 360;
    this.headingValue.textContent = hdg.toString().padStart(3, '0');
    this.headingStrip.style.transform = `translateX(${-t.headingDeg * this.headingPxPerDeg}px)`;
    this.pitchInner.style.transform = `rotate(${-t.rollDeg}deg) translateY(${t.pitchDeg * this.pitchPxPerDeg}px)`;

    const speedKt = t.speedKmh * this.KMH_TO_KT;
    this.speedValue.textContent = Math.round(speedKt).toString() + ' KT';
    this.machValue.textContent = `M ${t.mach.toFixed(2)}`;
    this.speedScale.style.transform = `translateY(${speedKt * this.speedPxPerUnit}px)`;

    const altFt = t.altitudeM * this.M_TO_FT;
    this.altValue.textContent = Math.round(altFt).toString() + ' FT';
    this.altScale.style.transform = `translateY(${altFt * this.altPxPerUnit}px)`;

    const pct = Math.round(t.throttle * 100);
    this.throttleFill.style.width = `${t.afterburner ? 100 : pct}%`;
    this.throttleFill.classList.toggle('ab', t.afterburner);
    this.throttleFill.classList.toggle('brake', t.airbrake && !t.afterburner);
    this.throttlePct.textContent = t.afterburner ? 'MAX AB' : `THR ${pct}%`;
    this.abBadge.classList.toggle('active', t.afterburner);
    this.brkBadge.classList.toggle('active', t.airbrake);

    this.gValue.textContent = `G +${t.gForce.toFixed(1)}`;
    this.gValue.style.color = t.gForce > 6.8 ? 'var(--hud-amber)' : 'var(--hud-cyan)';

    this.jetNameEl.textContent = t.jetName.toUpperCase();
    this.waveEl.textContent = t.wave.toString();
    this.killsEl.textContent = t.kills.toString();
    this.scoreEl.textContent = t.score.toString();
    this.hpFillEl.style.width = `${Math.max(0, t.hp)}%`;
    this.hpFillEl.style.background = t.hp < 35 ? 'var(--hud-red)' : t.hp < 65 ? 'var(--hud-amber)' : 'var(--hud-green)';

    // Weapons panel
    this.heatFillEl.style.width = `${Math.round(t.cannonHeat * 100)}%`;
    this.heatFillEl.classList.toggle('overheat', t.cannonOverheated);
    this.heatLabelEl.textContent = t.cannonOverheated ? 'OVERHEAT' : `${Math.round(t.cannonHeat * 100)}%`;
    this.heatLabelEl.classList.toggle('empty', t.cannonOverheated);

    this.missileCountEl.textContent = `${t.missiles} / ${t.maxMissiles}`;
    this.missileCountEl.classList.toggle('empty', t.missiles === 0);
    if (this.missilePipsEl.children.length !== t.maxMissiles) {
      this.missilePipsEl.innerHTML = Array.from({ length: t.maxMissiles }, () => `<div class="missile-pip"></div>`).join('');
    }
    Array.from(this.missilePipsEl.children).forEach((pip, idx) => {
      pip.classList.toggle('used', idx >= t.missiles);
    });

    this.flareCountEl.textContent = `${t.flares} / ${t.maxFlares}`;
    this.flareCountEl.classList.toggle('empty', t.flares === 0);

    // Warning banner priority: incoming missile > GPWS > low altitude
    this.gpwsEl.classList.toggle('active', t.gpwsWarning && !missileIncoming);
    this.machBadgeEl.classList.toggle('active', t.supersonic || t.cobraActive);
    this.machBadgeEl.textContent = t.cobraActive ? 'COBRA · POST-STALL' : `MACH ${t.mach.toFixed(2)}`;

    if (missileIncoming) {
      this.warningEl.textContent = 'MISSILE INCOMING · PRESS [F] FLARES';
      this.warningEl.classList.add('active');
    } else if (t.lowAltitudeWarning && !t.gpwsWarning) {
      this.warningEl.textContent = 'LOW ALTITUDE · TERRAIN';
      this.warningEl.classList.add('active');
    } else {
      this.warningEl.classList.remove('active');
    }

    // Lock status banner
    if (overallLockState === 'locked') {
      this.lockBannerEl.textContent = 'LOCKED · [RMB / R] FIRE';
      this.lockBannerEl.className = 'lock-status-banner locked';
    } else if (overallLockState === 'locking') {
      this.lockBannerEl.textContent = 'ACQUIRING LOCK...';
      this.lockBannerEl.className = 'lock-status-banner locking';
    } else {
      this.lockBannerEl.className = 'lock-status-banner';
    }

    const vig = Math.min(0.85, (t.afterburner ? 0.38 : 0) + Math.max(0, (t.gForce - 3.5) * 0.1));
    this.vignetteEl.style.opacity = vig.toFixed(2);

    this.drawRadar(radarBlips, lockRange);
  }
}
