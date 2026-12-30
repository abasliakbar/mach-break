export interface InputState {
  aimX: number;
  aimY: number;
  mousePxX: number;
  mousePxY: number;
  throttleUp: boolean;
  throttleDown: boolean;
  afterburner: boolean;
  airbrake: boolean;
  rollLeft: boolean;
  rollRight: boolean;
  yawLeft: boolean;
  yawRight: boolean;
  fireCannon: boolean;
  active: boolean;
}

/**
 * Handles seamless War Thunder-style free-floating screen-space mouse aim
 * (no pointer lock required), keyboard overrides, and Phase 2 weapon inputs:
 * - Left Click / Spacebar: Autocannon
 * - Right Click / R: Homing Missile
 * - F: Deploy Flares
 */
export class InputManager {
  public readonly state: InputState;
  private readonly keys = new Set<string>();
  private mouseLeftDown = false;
  private readonly onCameraToggle: () => void;
  private readonly onMuteToggle: () => void;
  private readonly onFireMissile: () => void;
  private readonly onDeployFlare: () => void;
  private readonly onReset: () => void;
  private readonly onPauseToggle: () => void;
  private readonly onHelpToggle: () => void;
  private readonly onCobra: () => void;
  private readonly onToggleLandingGear: () => void;

  private readonly handleMouseMove = (e: MouseEvent) => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const pad = 28;
    const px = Math.max(pad, Math.min(w - pad, e.clientX));
    const py = Math.max(pad, Math.min(h - pad, e.clientY));

    this.state.mousePxX = px;
    this.state.mousePxY = py;
    this.state.aimX = (px / w) * 2 - 1;
    this.state.aimY = -((py / h) * 2 - 1);
  };

  private readonly handleMouseDown = (e: MouseEvent) => {
    if (!this.state.active) return;
    if (e.button === 0) {
      this.mouseLeftDown = true;
      this.syncKeys();
    } else if (e.button === 2) {
      e.preventDefault();
      this.onFireMissile();
    }
  };

  private readonly handleMouseUp = (e: MouseEvent) => {
    if (e.button === 0) {
      this.mouseLeftDown = false;
      this.syncKeys();
    }
  };

  private readonly handleContextMenu = (e: MouseEvent) => {
    if (this.state.active) {
      e.preventDefault();
    }
  };

  private readonly handleTouchMove = (e: TouchEvent) => {
    if (e.touches.length === 0) return;
    const t = e.touches[0];
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    const pad = 28;
    const px = Math.max(pad, Math.min(w - pad, t.clientX));
    const py = Math.max(pad, Math.min(h - pad, t.clientY));
    this.state.mousePxX = px;
    this.state.mousePxY = py;
    this.state.aimX = (px / w) * 2 - 1;
    this.state.aimY = -((py / h) * 2 - 1);
  };

  private readonly handleKeyDown = (e: KeyboardEvent) => {
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }

    if (!e.repeat) {
      if (code === 'Escape') this.onPauseToggle();
      if (code === 'KeyH') this.onHelpToggle();
      if (code === 'KeyC') this.onCameraToggle();
      if (code === 'KeyV') this.onMuteToggle();
      if (code === 'KeyR' && this.state.active) this.onFireMissile();
      if (code === 'KeyF' && this.state.active) this.onDeployFlare();
      if (code === 'KeyX' && this.state.active) this.onCobra();
      if (code === 'KeyG' && this.state.active) this.onToggleLandingGear();
      if (code === 'Backspace' && this.state.active) this.onReset();
    }

    this.keys.add(code);
    this.syncKeys();
  };

  private readonly handleKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
    this.syncKeys();
  };

  private readonly handleBlur = () => {
    this.keys.clear();
    this.mouseLeftDown = false;
    this.syncKeys();
  };

  private readonly handleResize = () => {
    const w = window.innerWidth || 1;
    const h = window.innerHeight || 1;
    this.state.mousePxX = (this.state.aimX * 0.5 + 0.5) * w;
    this.state.mousePxY = (-this.state.aimY * 0.5 + 0.5) * h;
  };

  constructor(callbacks: {
    onCameraToggle: () => void;
    onMuteToggle: () => void;
    onFireMissile: () => void;
    onDeployFlare: () => void;
    onReset: () => void;
    onPauseToggle: () => void;
    onHelpToggle: () => void;
    onCobra: () => void;
    onToggleLandingGear: () => void;
  }) {
    this.onCameraToggle = callbacks.onCameraToggle;
    this.onMuteToggle = callbacks.onMuteToggle;
    this.onFireMissile = callbacks.onFireMissile;
    this.onDeployFlare = callbacks.onDeployFlare;
    this.onReset = callbacks.onReset;
    this.onPauseToggle = callbacks.onPauseToggle;
    this.onHelpToggle = callbacks.onHelpToggle;
    this.onCobra = callbacks.onCobra;
    this.onToggleLandingGear = callbacks.onToggleLandingGear;

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 720;
    this.state = {
      aimX: 0,
      aimY: 0,
      mousePxX: w * 0.5,
      mousePxY: h * 0.5,
      throttleUp: false,
      throttleDown: false,
      afterburner: false,
      airbrake: false,
      rollLeft: false,
      rollRight: false,
      yawLeft: false,
      yawRight: false,
      fireCannon: false,
      active: false,
    };

    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    window.addEventListener('mousedown', this.handleMouseDown);
    window.addEventListener('mouseup', this.handleMouseUp);
    window.addEventListener('contextmenu', this.handleContextMenu);
    window.addEventListener('touchmove', this.handleTouchMove, { passive: true });
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
    window.addEventListener('blur', this.handleBlur);
    window.addEventListener('resize', this.handleResize);
  }

  public centerAim(): void {
    this.state.aimX = 0;
    this.state.aimY = 0;
    this.state.mousePxX = (window.innerWidth || 1280) * 0.5;
    this.state.mousePxY = (window.innerHeight || 720) * 0.5;
  }

  public setActive(active: boolean): void {
    this.state.active = active;
    if (active) {
      this.centerAim();
    } else {
      this.mouseLeftDown = false;
      this.state.fireCannon = false;
    }
  }

  private syncKeys(): void {
    this.state.throttleUp = this.keys.has('KeyW') || this.keys.has('ArrowUp');
    this.state.throttleDown = this.keys.has('KeyS') || this.keys.has('ArrowDown');
    this.state.afterburner = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
    this.state.airbrake = this.keys.has('ControlLeft') || this.keys.has('ControlRight');
    this.state.rollLeft = this.keys.has('KeyA') || this.keys.has('ArrowLeft');
    this.state.rollRight = this.keys.has('KeyD') || this.keys.has('ArrowRight');
    this.state.yawLeft = this.keys.has('KeyQ');
    this.state.yawRight = this.keys.has('KeyE');
    this.state.fireCannon = this.mouseLeftDown || this.keys.has('Space');
  }

  public dispose(): void {
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('contextmenu', this.handleContextMenu);
    window.removeEventListener('touchmove', this.handleTouchMove);
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('blur', this.handleBlur);
    window.removeEventListener('resize', this.handleResize);
  }
}
