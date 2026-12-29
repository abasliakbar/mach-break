/**
 * Pure Web Audio API procedural sound synthesizer (zero external assets).
 * Initialized cleanly on the first user click/interaction.
 */
export class SoundManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  // Continuous jet engine nodes
  private engineNoiseGain: GainNode | null = null;
  private engineNoiseFilter: BiquadFilterNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineSubOsc: OscillatorNode | null = null;
  private engineOscGain: GainNode | null = null;
  private engineOscFilter: BiquadFilterNode | null = null;

  // Continuous Sidewinder-style missile lock-on oscillator (growl -> solid high tone)
  private lockOsc: OscillatorNode | null = null;
  private lockGain: GainNode | null = null;
  private lockLfoTimer = 0;

  // Afterburner crackle layer
  private abCrackleGain: GainNode | null = null;
  private abCrackleFilter: BiquadFilterNode | null = null;

  // RWR & GPWS warning timers
  private rwrTimer = 0;
  private rwrStep = 0;
  private gpwsTimer = 0;
  private gpwsStep = 0;

  // Wind rush
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;

  private unlocked = false;
  private muted = false;

  public unlock(): void {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.36;
      this.masterGain.connect(this.ctx.destination);

      // Shared 2-second pinkish noise buffer for smooth jet roar, whooshes, and explosions
      const bufferSize = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = this.noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.08 * white) / 1.08;
        lastOut = output[i];
      }

      // 1a. Continuous jet engine low oscillator hum (dual turbine harmonics)
      this.engineOscFilter = this.ctx.createBiquadFilter();
      this.engineOscFilter.type = 'bandpass';
      this.engineOscFilter.frequency.value = 240;
      this.engineOscFilter.Q.value = 1.8;

      this.engineOscGain = this.ctx.createGain();
      this.engineOscGain.gain.value = 0;

      this.engineOsc = this.ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc.frequency.value = 95;

      this.engineSubOsc = this.ctx.createOscillator();
      this.engineSubOsc.type = 'triangle';
      this.engineSubOsc.frequency.value = 47.5;

      this.engineOsc.connect(this.engineOscFilter);
      this.engineSubOsc.connect(this.engineOscFilter);
      this.engineOscFilter.connect(this.engineOscGain);
      this.engineOscGain.connect(this.masterGain);
      this.engineOsc.start();
      this.engineSubOsc.start();

      // 1b. Continuous jet exhaust roar (filtered noise, booms loudly on Afterburner)
      const jetNoise = this.ctx.createBufferSource();
      jetNoise.buffer = this.noiseBuffer;
      jetNoise.loop = true;

      this.engineNoiseFilter = this.ctx.createBiquadFilter();
      this.engineNoiseFilter.type = 'lowpass';
      this.engineNoiseFilter.frequency.value = 220;
      this.engineNoiseFilter.Q.value = 0.85;

      this.engineNoiseGain = this.ctx.createGain();
      this.engineNoiseGain.gain.value = 0;

      jetNoise.connect(this.engineNoiseFilter);
      this.engineNoiseFilter.connect(this.engineNoiseGain);
      this.engineNoiseGain.connect(this.masterGain);
      jetNoise.start();

      // 1b-ii. Roaring afterburner crackle layer (bandpass-filtered noise)
      const abCrackle = this.ctx.createBufferSource();
      abCrackle.buffer = this.noiseBuffer;
      abCrackle.loop = true;

      this.abCrackleFilter = this.ctx.createBiquadFilter();
      this.abCrackleFilter.type = 'bandpass';
      this.abCrackleFilter.frequency.value = 1150;
      this.abCrackleFilter.Q.value = 0.7;

      this.abCrackleGain = this.ctx.createGain();
      this.abCrackleGain.gain.value = 0;

      abCrackle.connect(this.abCrackleFilter);
      this.abCrackleFilter.connect(this.abCrackleGain);
      this.abCrackleGain.connect(this.masterGain);
      abCrackle.start();

      // 1c. High-speed slipstream wind
      const windNoise = this.ctx.createBufferSource();
      windNoise.buffer = this.noiseBuffer;
      windNoise.loop = true;

      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 540;
      this.windFilter.Q.value = 1.1;

      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;

      windNoise.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      windNoise.start();

      // 2. Continuous missile lock-on tone (low pulsing growl -> solid high-pitched tone)
      this.lockOsc = this.ctx.createOscillator();
      this.lockOsc.type = 'sawtooth';
      this.lockOsc.frequency.value = 190;

      const lockFilter = this.ctx.createBiquadFilter();
      lockFilter.type = 'lowpass';
      lockFilter.frequency.value = 1800;

      this.lockGain = this.ctx.createGain();
      this.lockGain.gain.value = 0;

      this.lockOsc.connect(lockFilter);
      lockFilter.connect(this.lockGain);
      this.lockGain.connect(this.masterGain);
      this.lockOsc.start();

      this.unlocked = true;
    } catch {
      // Web Audio blocked or unsupported
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.36, this.ctx.currentTime, 0.04);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public update(
    dt: number,
    speedRatio: number,
    throttle: number,
    afterburner: boolean,
    isCockpit: boolean,
    lockState: 'none' | 'searching' | 'locking' | 'locked',
    missileIncoming: boolean,
    gpwsWarning = false,
    altitudeRatio = 0.2
  ): void {
    if (
      !this.unlocked ||
      !this.ctx ||
      !this.engineOsc ||
      !this.engineSubOsc ||
      !this.engineOscGain ||
      !this.engineOscFilter ||
      !this.engineNoiseGain ||
      !this.engineNoiseFilter ||
      !this.abCrackleGain ||
      !this.abCrackleFilter ||
      !this.windGain ||
      !this.windFilter ||
      !this.lockOsc ||
      !this.lockGain
    ) {
      return;
    }

    const now = this.ctx.currentTime;
    const cs = Math.max(0, Math.min(1, speedRatio));
    const ct = Math.max(0, Math.min(1, throttle));
    const cockpitMul = isCockpit ? 0.68 : 1.0;

    // 1. Jet engine hum & roar scaling with airspeed and booming on Afterburner
    const baseFreq = 82 + ct * 112 + cs * 72 + (afterburner ? 36 : 0);
    this.engineOsc.frequency.setTargetAtTime(baseFreq, now, 0.07);
    this.engineSubOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.07);
    this.engineOscFilter.frequency.setTargetAtTime(
      (220 + ct * 290 + cs * 190) * (isCockpit ? 0.72 : 1.0),
      now,
      0.08
    );
    this.engineOscGain.gain.setTargetAtTime((0.08 + ct * 0.1 + cs * 0.06) * cockpitMul, now, 0.08);

    const roarFreq = afterburner ? 860 : 185 + ct * 170 + cs * 140;
    const roarGain = (afterburner ? 1.12 : 0.14 + ct * 0.22 + cs * 0.14) * cockpitMul;
    this.engineNoiseFilter.frequency.setTargetAtTime(roarFreq * (isCockpit ? 0.72 : 1.0), now, 0.09);
    this.engineNoiseGain.gain.setTargetAtTime(roarGain, now, 0.09);

    // Afterburner crackle bursts
    const crackleMod = afterburner ? 0.26 + Math.random() * 0.18 : 0.0;
    this.abCrackleGain.gain.setTargetAtTime(crackleMod * cockpitMul, now, 0.04);
    this.abCrackleFilter.frequency.setTargetAtTime(880 + Math.random() * 720, now, 0.04);

    // Altitude/speed-scaled wind rush (slightly thinner air feel at high altitude)
    const airDensity = Math.max(0.58, 1.0 - altitudeRatio * 0.35);
    this.windFilter.frequency.setTargetAtTime(380 + cs * 1120, now, 0.09);
    this.windGain.gain.setTargetAtTime((0.03 + cs * 0.34) * airDensity * (isCockpit ? 0.4 : 1.0), now, 0.09);

    // 2. AIM-9X Lock-On Audio: low growl searching/locking -> pure screaming lock tone
    if (lockState === 'locking') {
      this.lockLfoTimer += dt * 12.5;
      const pulse = 0.5 + 0.5 * Math.sin(this.lockLfoTimer * Math.PI * 2);
      this.lockOsc.type = 'sawtooth';
      this.lockOsc.frequency.setTargetAtTime(165 + pulse * 62, now, 0.02);
      this.lockGain.gain.setTargetAtTime(0.06 + pulse * 0.1, now, 0.02);
    } else if (lockState === 'locked') {
      this.lockOsc.type = 'triangle';
      this.lockOsc.frequency.setTargetAtTime(1480, now, 0.015);
      this.lockGain.gain.setTargetAtTime(0.16, now, 0.02);
    } else {
      this.lockLfoTimer = 0;
      this.lockGain.gain.setTargetAtTime(0, now, 0.04);
    }

    // 3. RWR Warning: urgent double-beep + synthesized warning pulse
    if (missileIncoming) {
      this.rwrTimer -= dt;
      if (this.rwrTimer <= 0) {
        if (this.rwrStep === 0) {
          this.playTone(960, 0.065, 0.2, 'square');
          this.playTone(480, 0.065, 0.08, 'sawtooth');
          this.rwrTimer = 0.095;
          this.rwrStep = 1;
        } else if (this.rwrStep === 1) {
          this.playTone(1180, 0.065, 0.22, 'square');
          this.rwrTimer = 0.26;
          this.rwrStep = 2;
        } else {
          this.playTone(540, 0.11, 0.12, 'sawtooth');
          this.rwrTimer = 0.22;
          this.rwrStep = 0;
        }
      }
    } else {
      this.rwrTimer = 0;
      this.rwrStep = 0;
    }

    // 4. GPWS PULL UP double-whoop chime
    if (gpwsWarning && !missileIncoming) {
      this.gpwsTimer -= dt;
      if (this.gpwsTimer <= 0) {
        if (this.gpwsStep === 0) {
          this.playSweepTone(580, 960, 0.14, 0.18, 'sawtooth');
          this.gpwsTimer = 0.18;
          this.gpwsStep = 1;
        } else {
          this.playSweepTone(640, 1080, 0.15, 0.2, 'sawtooth');
          this.gpwsTimer = 0.56;
          this.gpwsStep = 0;
        }
      }
    } else {
      this.gpwsTimer = 0;
      this.gpwsStep = 0;
    }
  }

  private playSweepTone(fStart: number, fEnd: number, duration: number, volume: number, type: OscillatorType): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + duration);
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  /**
   * Crisp supersonic sonic boom pressure wave: brief silence/muffle dip
   * followed by a deep sub-bass thump and air crack.
   */
  public playSonicBoom(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    // Brief transonic pressure dip before the boom hits
    const normalGain = 0.36;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(normalGain * 0.25, now);
    this.masterGain.gain.exponentialRampToValueAtTime(normalGain, now + 0.16);

    // Delayed deep sub-bass thump
    const boomTime = now + 0.09;
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(118, boomTime);
    sub.frequency.exponentialRampToValueAtTime(26, boomTime + 0.65);
    sg.gain.setValueAtTime(0.95, boomTime);
    sg.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.72);
    sub.connect(sg);
    sg.connect(this.masterGain);
    sub.start(boomTime);
    sub.stop(boomTime + 0.75);

    // Crisp N-wave air crack
    const crack = this.ctx.createBufferSource();
    crack.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1850, boomTime);
    filter.frequency.exponentialRampToValueAtTime(95, boomTime + 0.58);
    const cg = this.ctx.createGain();
    cg.gain.setValueAtTime(1.1, boomTime);
    cg.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.62);
    crack.connect(filter);
    filter.connect(cg);
    cg.connect(this.masterGain);
    crack.start(boomTime);
    crack.stop(boomTime + 0.65);
  }

  private playTone(freq: number, duration: number, volume: number, type: OscillatorType): void {
    if (!this.ctx || !this.masterGain || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(volume, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  /** Punchy rapid-fire M61 autocannon thump + metallic snap */
  public playCannon(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1280;
    filter.Q.value = 1.3;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.052);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.058);

    // Rotary M61 Vulcan mechanical buzz harmonic
    const thump = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thump.type = 'sawtooth';
    thump.frequency.setValueAtTime(175, now);
    thump.frequency.exponentialRampToValueAtTime(58, now + 0.052);
    tg.gain.setValueAtTime(0.28, now);
    tg.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    thump.connect(tg);
    tg.connect(this.masterGain);
    thump.start(now);
    thump.stop(now + 0.06);
  }

  /** Missile ignition crack + sweeping whoosh */
  public playMissileLaunch(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1850, now + 0.28);
    filter.frequency.exponentialRampToValueAtTime(260, now + 0.95);
    filter.Q.value = 0.9;

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.72, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.98);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 1.02);

    this.playTone(210, 0.14, 0.2, 'triangle');
  }

  /** Flare countermeasure pop + sizzling hiss */
  public playFlare(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1950;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.48, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.21);

    this.playTone(340, 0.065, 0.24, 'triangle');
  }

  /** Crisp high metallic hit confirmation tick */
  public playHit(): void {
    this.playTone(1680, 0.036, 0.2, 'triangle');
    this.playTone(2520, 0.024, 0.12, 'sine');
  }

  /** Deep layered explosion boom on kills */
  public playExplosion(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(980, now);
    filter.frequency.exponentialRampToValueAtTime(68, now + 1.35);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(1.15, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.42);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 1.45);

    // Sub-bass shockwave punch
    const sub = this.ctx.createOscillator();
    const sg = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(92, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.55);
    sg.gain.setValueAtTime(0.62, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    sub.connect(sg);
    sg.connect(this.masterGain);
    sub.start(now);
    sub.stop(now + 0.6);
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.unlocked = false;
    }
  }
}
