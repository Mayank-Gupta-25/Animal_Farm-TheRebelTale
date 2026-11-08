/**
 * Lightweight Web Audio API atmospheric soundscape generator.
 * Produces a gentle pastoral wind & distant harmonic drone when unmuted,
 * requiring zero external audio files.
 */
class AmbientAudioController {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private isPlaying = false;

  public start() {
    if (this.isPlaying || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }

      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.035, this.ctx.currentTime + 1.2);
      masterGain.connect(this.ctx.destination);

      // Warm harmonic fifth drone (D3 + A3)
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(146.83, this.ctx.currentTime); // D3
      osc2.frequency.setValueAtTime(220.0, this.ctx.currentTime); // A3

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(340, this.ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterGain);

      osc1.start();
      osc2.start();

      this.gainNode = masterGain;
      this.isPlaying = true;
    } catch {
      // Ignore autoplay restrictions until user interaction
    }
  }

  public stop() {
    if (!this.isPlaying || !this.ctx || !this.gainNode) return;
    try {
      this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
      setTimeout(() => {
        if (this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend();
        }
        this.isPlaying = false;
      }, 420);
    } catch {
      this.isPlaying = false;
    }
  }
}

export const ambientAudio = new AmbientAudioController();

