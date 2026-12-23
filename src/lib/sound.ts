// Subtle Web Audio API synthesizer for authentic macOS tactile feedback

type SoundKind = 'click' | 'open' | 'close' | 'minimize' | 'unlock' | 'trash';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playOSSound(kind: SoundKind, enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const tone = (
    freqStart: number,
    freqEnd: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'sine',
    delay = 0
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now + delay);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, freqEnd),
      now + delay + duration
    );

    gain.gain.setValueAtTime(0.0001, now + delay);
    gain.gain.linearRampToValueAtTime(gainPeak, now + delay + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + delay);
    osc.stop(now + delay + duration + 0.01);
  };

  switch (kind) {
    case 'click':
      tone(680, 520, 0.045, 0.025, 'sine');
      break;
    case 'open':
      tone(340, 560, 0.11, 0.035, 'triangle');
      break;
    case 'close':
      tone(460, 220, 0.09, 0.03, 'sine');
      break;
    case 'minimize':
      tone(580, 260, 0.13, 0.032, 'sine');
      break;
    case 'unlock':
      tone(293.66, 293.66, 0.28, 0.035, 'sine', 0);
      tone(440, 440, 0.34, 0.035, 'sine', 0.06);
      tone(587.33, 587.33, 0.42, 0.03, 'triangle', 0.12);
      break;
    case 'trash':
      tone(220, 110, 0.16, 0.035, 'triangle');
      break;
  }
}
