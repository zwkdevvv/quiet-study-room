export type SfxKey = 'pen_click' | 'page_turn' | 'wood_chime' | 'footstep' | 'ui_tap' | 'coin_roll';

export class SoundManager {
  private ctx: AudioContext | null = null;
  private buffers = new Map<SfxKey, AudioBuffer>();
  private bgmEl: HTMLAudioElement | null = null;
  private unlocked = false;
  private enabled = true;
  private loadingStarted = false;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (this.bgmEl) {
      this.bgmEl.muted = !enabled;
      if (enabled && this.unlocked && this.bgmEl.paused) {
        this.bgmEl.play().catch(() => {});
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public unlock(): void {
    if (!this.unlocked) {
      this.unlocked = true;
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx && !this.ctx) {
          this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      } catch {
        // Ignore if audio unavailable
      }
    }

    if (!this.loadingStarted) {
      this.loadingStarted = true;
      this.preloadBuffers();
      this.startBgm();
    } else if (this.bgmEl && this.enabled && this.bgmEl.paused) {
      this.bgmEl.play().catch(() => {});
    }
  }

  private startBgm(): void {
    try {
      const audio = new Audio('assets/audio/study_bgm.mp3');
      audio.loop = true;
      audio.volume = 0.28;
      audio.muted = !this.enabled;
      this.bgmEl = audio;
      if (this.enabled) {
        audio.play().catch(() => {});
      }
    } catch {
      // Ignore
    }
  }

  private preloadBuffers(): void {
    const map: Record<SfxKey, string> = {
      pen_click: 'assets/audio/pen_click.wav',
      page_turn: 'assets/audio/page_turn.wav',
      wood_chime: 'assets/audio/wood_chime.wav',
      footstep: 'assets/audio/footstep.wav',
      ui_tap: 'assets/audio/ui_tap.wav',
      coin_roll: 'assets/audio/coin_roll.wav',
    };
    for (const [key, url] of Object.entries(map) as Array<[SfxKey, string]>) {
      fetch(url)
        .then((res) => res.arrayBuffer())
        .then((ab) => (this.ctx ? this.ctx.decodeAudioData(ab) : Promise.reject('no ctx')))
        .then((buf) => {
          this.buffers.set(key, buf);
        })
        .catch(() => {
          // Fallback synth handles playback if decode fails
        });
    }
  }

  public play(key: SfxKey, volume = 0.6): void {
    if (!this.enabled) return;
    if (!this.unlocked) return;

    const buf = this.buffers.get(key);
    if (this.ctx && buf) {
      try {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        const src = this.ctx.createBufferSource();
        const gain = this.ctx.createGain();
        src.buffer = buf;
        gain.gain.value = volume;
        src.connect(gain);
        gain.connect(this.ctx.destination);
        src.start();
        return;
      } catch {
        // Fallback below
      }
    }

    // Lightweight synthesized fallback if buffer hasn't finished decoding
    if (this.ctx) {
      try {
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        const freq = key === 'wood_chime' ? 587 : key === 'coin_roll' ? 880 : key === 'pen_click' ? 1400 : 420;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.08 * volume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
      } catch {
        // Ignore
      }
    }
  }
}
