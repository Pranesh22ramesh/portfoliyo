const preferenceKey = 'folio-trail-sound';
const masterVolume = 0.22;

type Note = {
  pitch: number;
  duration: number;
  delay?: number;
  endPitch?: number;
};

const cues = {
  start: [
    { pitch: 330, duration: 0.09 },
    { pitch: 494, duration: 0.12, delay: 0.08 },
  ],
  jump: [{ pitch: 220, endPitch: 490, duration: 0.15 }],
  pickup: [
    { pitch: 523, duration: 0.08 },
    { pitch: 784, duration: 0.14, delay: 0.065 },
  ],
  hit: [{ pitch: 170, endPitch: 82, duration: 0.2 }],
  checkpoint: [
    { pitch: 392, duration: 0.09 },
    { pitch: 587, duration: 0.12, delay: 0.08 },
    { pitch: 698, duration: 0.16, delay: 0.16 },
  ],
  finish: [
    { pitch: 523, duration: 0.12 },
    { pitch: 659, duration: 0.12, delay: 0.11 },
    { pitch: 784, duration: 0.12, delay: 0.22 },
    { pitch: 1047, duration: 0.26, delay: 0.33 },
  ],
} satisfies Record<string, Note[]>;

type Cue = keyof typeof cues;
type Output = { context: AudioContext; volume: GainNode };

export function createTrailSound() {
  let enabled = false;
  try {
    enabled = window.localStorage.getItem(preferenceKey) === 'on';
  } catch {
    // Sound remains available without a saved preference.
  }
  let output: Output | undefined;

  function getOutput() {
    if (output) return output;
    if (typeof window.AudioContext !== 'function') return;
    try {
      const context = new window.AudioContext();
      const volume = context.createGain();
      volume.gain.value = masterVolume;
      volume.connect(context.destination);
      output = { context, volume };
      return output;
    } catch {
      // Audio availability must not affect play.
    }
  }

  function schedule(audio: Output, cue: Cue) {
    if (!enabled || audio !== output || document.hidden) return;
    const { context, volume } = audio;
    const start = context.currentTime;
    const sequence: readonly Note[] = cues[cue];
    for (const note of sequence) {
      const time = start + (note.delay ?? 0);
      const tone = context.createOscillator();
      const envelope = context.createGain();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(note.pitch, time);
      if (note.endPitch) tone.frequency.exponentialRampToValueAtTime(note.endPitch, time + note.duration);
      envelope.gain.setValueAtTime(0.001, time);
      envelope.gain.linearRampToValueAtTime(0.4, time + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.001, time + note.duration);
      tone.connect(envelope).connect(volume);
      tone.start(time);
      tone.stop(time + note.duration + 0.01);
      tone.onended = () => {
        tone.disconnect();
        envelope.disconnect();
      };
    }
  }

  return {
    get enabled() {
      return enabled;
    },
    setEnabled(next: boolean) {
      enabled = next;
      try {
        window.localStorage.setItem(preferenceKey, next ? 'on' : 'off');
      } catch {
        // The current session can still use the toggle.
      }
      const audio = next ? getOutput() : output;
      if (!audio) return;
      audio.volume.gain.value = next ? masterVolume : 0;
      if (next && audio.context.state !== 'running') void audio.context.resume().catch(() => {});
    },
    play(cue: Cue) {
      if (!enabled || document.hidden) return;
      const audio = getOutput();
      if (!audio) return;
      if (audio.context.state === 'running') {
        schedule(audio, cue);
        return;
      }
      // Drop stale sounds when the browser is waiting for an audio gesture.
      const requested = performance.now();
      void audio.context.resume().then(() => {
        if (performance.now() - requested < 250) schedule(audio, cue);
      }).catch(() => {});
    },
    dispose() {
      enabled = false;
      const audio = output;
      output = undefined;
      if (audio) void audio.context.close().catch(() => {});
    },
  };
}
