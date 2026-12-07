// audio.js — tiny WebAudio chimes, generated in code: no audio files.
// A soft click, a warm success chime, and the dawn bell. Created lazily on
// the first user gesture, so the page never asks for sound before it is played.

let audioCtx = null;

export function ensureAudio() {
  try {
    if (!audioCtx) {
      const Ctor = window.AudioContext ?? window.webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
    }
    if (audioCtx.state === 'suspended') void audioCtx.resume();
    return audioCtx;
  } catch {
    return null;
  }
}

function tone(ctx, freq, startAt, duration, volume) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, startAt);
  gain.gain.linearRampToValueAtTime(volume, startAt + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startAt);
  osc.stop(startAt + duration + 0.05);
}

export function playClick() {
  const ctx = ensureAudio();
  if (!ctx) return;
  tone(ctx, 660, ctx.currentTime, 0.12, 0.08);
}

export function playSuccess() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  tone(ctx, 523.25, now, 0.35, 0.12); // C5
  tone(ctx, 659.25, now + 0.09, 0.35, 0.12); // E5
  tone(ctx, 783.99, now + 0.18, 0.5, 0.12); // G5
}

export function playDawnBell() {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime;
  // Six strikes of the Great Clock, low and golden.
  for (let i = 0; i < 6; i++) {
    tone(ctx, 196, now + i * 0.55, 0.9, 0.16); // G3
    tone(ctx, 392, now + i * 0.55, 0.7, 0.07); // G4 shimmer
  }
}
