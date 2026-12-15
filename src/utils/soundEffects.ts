let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(freq: number, startOffset: number, duration: number, type: OscillatorType, gainPeak: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSuccessChime(enabled: boolean): void {
  if (!enabled) return;
  try {
    playTone(523.25, 0, 0.14, 'sine', 0.09); // C5
    playTone(659.25, 0.08, 0.18, 'sine', 0.09); // E5
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export function playErrorTone(enabled: boolean): void {
  if (!enabled) return;
  try {
    playTone(240, 0, 0.16, 'triangle', 0.08);
    playTone(190, 0.1, 0.2, 'triangle', 0.08);
  } catch {
    // Ignore audio context autoplay restrictions
  }
}

export function playFanfare(enabled: boolean): void {
  if (!enabled) return;
  try {
    playTone(523.25, 0, 0.14, 'triangle', 0.09);
    playTone(659.25, 0.09, 0.14, 'triangle', 0.09);
    playTone(783.99, 0.18, 0.16, 'triangle', 0.1);
    playTone(1046.5, 0.28, 0.32, 'sine', 0.11);
  } catch {
    // Ignore audio context autoplay restrictions
  }
}
