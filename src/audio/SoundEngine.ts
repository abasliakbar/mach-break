/**
 * Lightweight procedural Web Audio synthesizer for jet turbine hum, afterburner roar,
 * canopy wind, autocannon fire, missile launch, lock tones, flares, and explosions.
 */
export class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private turbineOsc: OscillatorNode | null = null;
  private turbineSubOsc: OscillatorNode | null = null;
  private turbineGain: GainNode | null = null;
  private turbineFilter: BiquadFilterNode | null = null;
  private abNoiseGain: GainNode | null = null;
  private abFilter: BiquadFilterNode | null = null;
  private windGain: GainNode | null = null;
  private windFilter: BiquadFilterNode | null = null;

  private unlocked = false;
  private muted = false;
  private lockBeepTimer = 0;
  private warnBeepTimer = 0;

  public unlock(): void {
    if (this.unlocked) {
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.34;
      this.masterGain.connect(this.ctx.destination);

      // Shared pinkish noise buffer
      const bufferSize = this.ctx.sampleRate * 2;
      this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const output = this.noiseBuffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.08 * white) / 1.08;
        lastOut = output[i];
      }

      // Turbine
      this.turbineFilter = this.ctx.createBiquadFilter();
      this.turbineFilter.type = 'bandpass';
      this.turbineFilter.frequency.value = 320;
      this.turbineFilter.Q.value = 2.4;

      this.turbineGain = this.ctx.createGain();
      this.turbineGain.gain.value = 0;

      this.turbineOsc = this.ctx.createOscillator();
      this.turbineOsc.type = 'sawtooth';
      this.turbineOsc.frequency.value = 110;

      this.turbineSubOsc = this.ctx.createOscillator();
      this.turbineSubOsc.type = 'triangle';
      this.turbineSubOsc.frequency.value = 55;

      this.turbineOsc.connect(this.turbineFilter);
      this.turbineSubOsc.connect(this.turbineFilter);
      this.turbineFilter.connect(this.turbineGain);
      this.turbineGain.connect(this.masterGain);
      this.turbineOsc.start();
      this.turbineSubOsc.start();

      // Afterburner roar
      const abSource = this.ctx.createBufferSource();
      abSource.buffer = this.noiseBuffer;
      abSource.loop = true;
      this.abFilter = this.ctx.createBiquadFilter();
      this.abFilter.type = 'lowpass';
      this.abFilter.frequency.value = 220;
      this.abNoiseGain = this.ctx.createGain();
      this.abNoiseGain.gain.value = 0;
      abSource.connect(this.abFilter);
      this.abFilter.connect(this.abNoiseGain);
      this.abNoiseGain.connect(this.masterGain);
      abSource.start();

      // Wind rush
      const windSource = this.ctx.createBufferSource();
      windSource.buffer = this.noiseBuffer;
      windSource.loop = true;
      this.windFilter = this.ctx.createBiquadFilter();
      this.windFilter.type = 'bandpass';
      this.windFilter.frequency.value = 600;
      this.windFilter.Q.value = 1.2;
      this.windGain = this.ctx.createGain();
      this.windGain.gain.value = 0;
      windSource.connect(this.windFilter);
      this.windFilter.connect(this.windGain);
      this.windGain.connect(this.masterGain);
      windSource.start();

      this.unlocked = true;
    } catch {
      // Audio unavailable
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.34, this.ctx.currentTime, 0.05);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public update(
    dt: number,
    speedRatio: number,
    throttle: number,
    afterburner: boolean,
    isCockpit: boolean,
    lockState: 'none' | 'searching' | 'locking' | 'locked',
    missileIncoming: boolean
  ): void {
    if (!this.unlocked || !this.ctx || !this.turbineOsc || !this.turbineSubOsc || !this.turbineGain || !this.turbineFilter || !this.abNoiseGain || !this.abFilter || !this.windGain || !this.windFilter) {
      return;
    }

    const now = this.ctx.currentTime;
    const cs = Math.max(0, Math.min(1, speedRatio));
    const ct = Math.max(0, Math.min(1, throttle));

    const baseFreq = 92 + ct * 118 + cs * 52 + (afterburner ? 28 : 0);
    this.turbineOsc.frequency.setTargetAtTime(baseFreq, now, 0.08);
    this.turbineSubOsc.frequency.setTargetAtTime(baseFreq * 0.5, now, 0.08);
    this.turbineFilter.frequency.setTargetAtTime(isCockpit ? 240 + ct * 320 : 340 + ct * 460, now, 0.08);
    this.turbineGain.gain.setTargetAtTime((0.1 + ct * 0.12) * (isCockpit ? 0.72 : 1.0), now, 0.08);

    const abLevel = afterburner ? 0.85 : 0.14 + ct * 0.22;
    this.abFilter.frequency.setTargetAtTime((afterburner ? 640 : 180 + ct * 160) * (isCockpit ? 0.65 : 1.0), now, 0.1);
    this.abNoiseGain.gain.setTargetAtTime(abLevel * (isCockpit ? 0.52 : 0.75), now, 0.1);

    const windLevel = (0.04 + cs * 0.34) * (isCockpit ? 0.42 : 1.0);
    this.windFilter.frequency.setTargetAtTime(380 + cs * 980, now, 0.1);
    this.windGain.gain.setTargetAtTime(windLevel, now, 0.1);

    // Lock-on chirp tones
    if (lockState === 'locking') {
      this.lockBeepTimer -= dt;
      if (this.lockBeepTimer <= 0) {
        this.lockBeepTimer = 0.22;
        this.playTone(980, 0.07, 0.16, 'triangle');
      }
    } else if (lockState === 'locked') {
      this.lockBeepTimer -= dt;
      if (this.lockBeepTimer <= 0) {
        this.lockBeepTimer = 0.1;
        this.playTone(1580, 0.08, 0.18, 'square');
      }
    } else {
      this.lockBeepTimer = 0;
    }

    // Incoming missile warning chirp
    if (missileIncoming) {
      this.warnBeepTimer -= dt;
      if (this.warnBeepTimer <= 0) {
        this.warnBeepTimer = 0.24;
        this.playTone(620, 0.09, 0.22, 'sawtooth');
      }
    } else {
      this.warnBeepTimer = 0;
    }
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
    osc.stop(now + duration + 0.01);
  }

  public playCannon(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1150;
    filter.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.06);

    this.playTone(135, 0.045, 0.22, 'sawtooth');
  }

  public playMissileLaunch(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(1600, now + 0.35);
    filter.frequency.exponentialRampToValueAtTime(280, now + 0.9);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.65, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.95);
  }

  public playFlare(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 1800;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.45, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.18);
    this.playTone(320, 0.08, 0.25, 'triangle');
  }

  public playHit(): void {
    this.playTone(1320, 0.045, 0.22, 'triangle');
  }

  public playExplosion(): void {
    if (!this.ctx || !this.masterGain || !this.noiseBuffer || this.muted) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(920, now);
    filter.frequency.exponentialRampToValueAtTime(85, now + 1.15);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(1.05, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(now);
    src.stop(now + 1.25);
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.unlocked = false;
    }
  }
}
