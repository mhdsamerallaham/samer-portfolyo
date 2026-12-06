/**
 * Shutter Street — Pure Web Audio API Procedural Soundscape
 * - OFF by default, never autoplays.
 * - Zero audio files: synthesizes night street room tone, roller shutter clatter,
 *   and soft velocity-reactive street wind.
 */

class ShutterAudioEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.windGain = null;
    this.windFilter = null;
    this.enabled = false;
    this.lastShutterAt = 0;
  }

  _init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.0;
    this.master.connect(this.ctx.destination);

    // 1. Low street room tone (55Hz subtle transformer hum)
    const hum = this.ctx.createOscillator();
    hum.type = 'sine';
    hum.frequency.value = 55;
    const humGain = this.ctx.createGain();
    humGain.gain.value = 0.035;
    hum.connect(humGain);
    humGain.connect(this.master);
    hum.start();

    // 2. Filtered noise buffer for night wind / room air
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const out = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      out[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = out[i];
      out[i] *= 2.8;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    this.windFilter = this.ctx.createBiquadFilter();
    this.windFilter.type = 'bandpass';
    this.windFilter.frequency.value = 220;
    this.windFilter.Q.value = 1.4;

    this.windGain = this.ctx.createGain();
    this.windGain.gain.value = 0.05;

    noise.connect(this.windFilter);
    this.windFilter.connect(this.windGain);
    this.windGain.connect(this.master);
    noise.start();
  }

  toggle() {
    if (!this.enabled) {
      this._init();
      if (!this.ctx) return false;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.linearRampToValueAtTime(0.45, this.ctx.currentTime + 0.35);
      this.enabled = true;
    } else {
      if (this.ctx && this.master) {
        this.master.gain.cancelScheduledValues(this.ctx.currentTime);
        this.master.gain.linearRampToValueAtTime(0.0, this.ctx.currentTime + 0.25);
      }
      this.enabled = false;
    }
    return this.enabled;
  }

  setScrollVelocity(vel) {
    if (!this.enabled || !this.ctx || !this.windFilter || !this.windGain) return;
    const speed = Math.min(1, Math.abs(vel) / 35);
    const now = this.ctx.currentTime;
    this.windFilter.frequency.setTargetAtTime(190 + speed * 420, now, 0.12);
    this.windGain.gain.setTargetAtTime(0.045 + speed * 0.11, now, 0.12);
  }

  playShutterClatter() {
    if (!this.enabled || !this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    if (now - this.lastShutterAt < 0.45) return;
    this.lastShutterAt = now;

    // 5 metallic ratchet clicks mimicking a corrugated roller shutter lifting
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.042;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(140 + i * 28, t);
      osc.frequency.exponentialRampToValueAtTime(62, t + 0.032);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.036);
      osc.connect(gain);
      gain.connect(this.master);
      osc.start(t);
      osc.stop(t + 0.04);
    }
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.master = null;
      this.enabled = false;
    }
  }
}

export const shutterAudio = new ShutterAudioEngine();
