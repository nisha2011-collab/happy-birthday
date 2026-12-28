// Gentle music-box Web Audio synthesizer for Potti's birthday tune and celebration chimes.

let sharedAudioCtx: AudioContext | null = null;
let stopTimer: number | null = null;
let activeOscillators: OscillatorNode[] = [];

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

export function stopBirthdayTune() {
  if (stopTimer !== null) {
    window.clearTimeout(stopTimer);
    stopTimer = null;
  }
  activeOscillators.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Ignore already-stopped nodes.
    }
  });
  activeOscillators = [];
}

function scheduleMusicBoxNote(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  volume: number
) {
  // Fundamental sine for warm celesta body
  const oscMain = ctx.createOscillator();
  const gainMain = ctx.createGain();
  oscMain.type = 'sine';
  oscMain.frequency.value = freq;

  // Soft octave harmonic shimmer
  const oscOvertone = ctx.createOscillator();
  const gainOvertone = ctx.createGain();
  oscOvertone.type = 'triangle';
  oscOvertone.frequency.value = freq * 2;

  gainMain.gain.setValueAtTime(0.0001, startTime);
  gainMain.gain.exponentialRampToValueAtTime(volume, startTime + 0.02);
  gainMain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  gainOvertone.gain.setValueAtTime(0.0001, startTime);
  gainOvertone.gain.exponentialRampToValueAtTime(volume * 0.14, startTime + 0.015);
  gainOvertone.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.65);

  oscMain.connect(gainMain);
  gainMain.connect(ctx.destination);
  oscOvertone.connect(gainOvertone);
  gainOvertone.connect(ctx.destination);

  oscMain.start(startTime);
  oscOvertone.start(startTime);
  oscMain.stop(startTime + duration + 0.02);
  oscOvertone.stop(startTime + duration + 0.02);

  activeOscillators.push(oscMain, oscOvertone);
}

export function playBirthdayTune(onFinish?: () => void): boolean {
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    stopBirthdayTune();

    const melody: Array<[number, number]> = [
      // Note Hz, duration factor
      [523.25, 0.72], [523.25, 0.55], [587.33, 1.05], [523.25, 1.05], [698.46, 1.05], [659.25, 1.85],
      [523.25, 0.72], [523.25, 0.55], [587.33, 1.05], [523.25, 1.05], [783.99, 1.05], [698.46, 1.85],
      [523.25, 0.72], [523.25, 0.55], [1046.5, 1.05], [880.0, 1.05], [698.46, 1.0], [659.25, 1.0], [587.33, 1.65],
      [932.33, 0.72], [932.33, 0.55], [880.0, 1.05], [698.46, 1.05], [783.99, 1.05], [698.46, 2.2],
    ];

    const beat = 0.34;
    let time = ctx.currentTime + 0.08;

    melody.forEach(([freq, factor]) => {
      const noteDuration = beat * factor;
      scheduleMusicBoxNote(ctx, freq, time, Math.max(0.28, noteDuration * 1.15), 0.11);
      time += noteDuration;
    });

    const totalMs = Math.ceil((time - ctx.currentTime) * 1000) + 150;
    stopTimer = window.setTimeout(() => {
      stopTimer = null;
      activeOscillators = [];
      onFinish?.();
    }, totalMs);

    return true;
  } catch {
    return false;
  }
}

export function playCelebrationChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    const now = ctx.currentTime + 0.02;
    chord.forEach((freq, idx) => {
      scheduleMusicBoxNote(ctx, freq, now + idx * 0.085, 0.85, 0.075);
    });
  } catch {
    // Silent fallback when audio cannot start.
  }
}
