// Lightweight Web Audio API warm acoustic preview player for Call Moments

class WarmAudioPreview {
  constructor() {
    this.ctx = null;
    this.timer = null;
    this.noteTimer = null;
    this.activeId = null;
  }

  stop(onStop) {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.noteTimer) {
      clearTimeout(this.noteTimer);
      this.noteTimer = null;
    }
    this.activeId = null;
    if (onStop) onStop();
  }

  playNote(freq, duration = 0.65) {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return;
      this.ctx = new AudioContext();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  start(id, notes, onProgress, onComplete) {
    this.stop();
    this.activeId = id;

    const totalDurationMs = 9000;
    const startedAt = Date.now();
    let noteIdx = 0;

    const triggerChime = () => {
      if (this.activeId !== id) return;
      this.playNote(notes[noteIdx % notes.length], 0.9);
      noteIdx += 1;
      if (Date.now() - startedAt < totalDurationMs - 600) {
        this.noteTimer = setTimeout(triggerChime, 950);
      }
    };

    triggerChime();

    this.timer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const pct = Math.min(100, Math.round((elapsed / totalDurationMs) * 100));
      onProgress(pct);
      if (elapsed >= totalDurationMs) {
        this.stop(onComplete);
      }
    }, 120);
  }
}

export const previewPlayer = new WarmAudioPreview();
