// Procedural Web Audio API ambient mountain breeze + subtle Andalusian acoustic resonance
// Zero external asset dependencies; runs smoothly with auto-ducking during voiceover narration.

type WebkitAudioWindow = Window & {
  webkitAudioContext?: typeof AudioContext;
};

export class AmbientSoundscapeEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private windNode: AudioBufferSourceNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private pluckTimerId: number | null = null;

  private enabled = true;
  private userVolume = 0.28;
  private isDucked = false;
  private running = false;

  private ensureContext(): AudioContext | null {
    if (this.ctx) return this.ctx;
    const w = window as WebkitAudioWindow;
    const AudioCtx = window.AudioContext ?? w.webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    const duckGain = ctx.createGain();

    masterGain.gain.value = this.enabled ? this.userVolume : 0;
    duckGain.gain.value = this.isDucked ? 0.26 : 1.0;

    duckGain.connect(masterGain);
    masterGain.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.duckGain = duckGain;
    return ctx;
  }

  public start(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.duckGain) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (this.running) return;
    this.running = true;

    // 1. Soft mountain wind (filtered noise buffer with gentle LFO sweep)
    const sampleRate = ctx.sampleRate;
    const bufferLen = sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferLen, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferLen; i += 1) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.2;
    }

    const windSource = ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 340;
    windFilter.Q.value = 1.6;

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.09;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 120;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);

    const windGain = ctx.createGain();
    windGain.gain.value = 0.16;

    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.duckGain);

    windSource.start();
    windLfo.start();
    this.windNode = windSource;
    this.droneOscs.push(windLfo);

    // 2. Warm stone-hall harmonic fifth pad (D3 + A3)
    const padFreqs = [146.83, 220.0];
    padFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;

      const gain = ctx.createGain();
      gain.gain.value = idx === 0 ? 0.045 : 0.02;

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.duckGain!);
      osc.start();
      this.droneOscs.push(osc);
    });

    // 3. Sparse delicate acoustic Spanish Phrygian harmonic notes (D4, Eb4, F#4, A4, G4)
    const motif = [293.66, 311.13, 369.99, 440.0, 392.0, 311.13];
    let step = 0;

    const schedulePluck = () => {
      if (!this.running || !this.ctx || !this.duckGain) return;
      if (this.enabled && this.ctx.state === 'running') {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const env = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.value = motif[step % motif.length];
        step += 1;

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1100, now);
        filter.frequency.exponentialRampToValueAtTime(260, now + 2.4);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.042, now + 0.04);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);

        osc.connect(filter);
        filter.connect(env);
        env.connect(this.duckGain);

        osc.start(now);
        osc.stop(now + 2.9);
      }

      const nextDelayMs = 2900 + Math.floor(Math.random() * 2100);
      this.pluckTimerId = window.setTimeout(schedulePluck, nextDelayMs);
    };

    this.pluckTimerId = window.setTimeout(schedulePluck, 700);
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (enabled && !this.running) {
      this.start();
    }
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = enabled ? this.userVolume : 0;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, 0.25);
  }

  public setVolume(vol: number): void {
    this.userVolume = Math.max(0, Math.min(1, vol));
    if (!this.ctx || !this.masterGain || !this.enabled) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.userVolume, now, 0.15);
  }

  public setDucking(isSpeaking: boolean): void {
    this.isDucked = isSpeaking;
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;
    const target = isSpeaking ? 0.25 : 1.0;
    this.duckGain.gain.cancelScheduledValues(now);
    this.duckGain.gain.setTargetAtTime(target, now, 0.35);
  }

  public dispose(): void {
    this.running = false;
    if (this.pluckTimerId !== null) {
      window.clearTimeout(this.pluckTimerId);
      this.pluckTimerId = null;
    }
    try {
      this.windNode?.stop();
    } catch {
      // ignore if already stopped
    }
    this.windNode = null;
    for (const osc of this.droneOscs) {
      try {
        osc.stop();
      } catch {
        // ignore
      }
    }
    this.droneOscs = [];
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.duckGain = null;
  }
}
