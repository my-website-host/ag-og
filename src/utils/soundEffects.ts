class SoundEffects {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType = 'sine',
    volume = 0.06,
    delaySec = 0,
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  }

  public playPickupChime(): void {
    this.playTone(523.25, 0.14, 'triangle', 0.07, 0);
    this.playTone(659.25, 0.18, 'triangle', 0.07, 0.07);
    this.playTone(783.99, 0.22, 'sine', 0.06, 0.14);
  }

  public playNotificationPop(): void {
    this.playTone(698.46, 0.12, 'sine', 0.06, 0);
    this.playTone(987.77, 0.18, 'sine', 0.05, 0.06);
  }

  public playMessageSent(): void {
    this.playTone(440, 0.08, 'sine', 0.045, 0);
    this.playTone(587.33, 0.1, 'sine', 0.05, 0.04);
  }

  public playMessageReceived(): void {
    this.playTone(587.33, 0.09, 'triangle', 0.05, 0);
    this.playTone(783.99, 0.11, 'triangle', 0.045, 0.05);
  }

  public playUnlockSparkle(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.22, 'triangle', 0.055, idx * 0.07);
    });
  }
}

export const soundFx = new SoundEffects();

