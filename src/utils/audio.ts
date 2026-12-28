// Sound effects are synthesised. Only the dance music comes from files, in public/audio.
let context: AudioContext | undefined;

const playNotes = (frequencies: number[], length: number, type: OscillatorType, volume: number) => {
  context ??= new AudioContext();
  void context.resume();
  frequencies.forEach((frequency, i) => {
    const start = context!.currentTime + i * length;
    const oscillator = context!.createOscillator();
    const gain = context!.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + length * 1.5);
    oscillator.connect(gain).connect(context!.destination);
    oscillator.start(start);
    oscillator.stop(start + length * 1.5);
  });
};

export const playCorrectSound = () => playNotes([523, 784], 0.12, 'triangle', 0.3);
export const playIncorrectSound = () => playNotes([294, 220], 0.2, 'sine', 0.3);
export const playTimerSound = () => playNotes([880], 0.06, 'sine', 0.1);
export const playCelebrationSound = () => playNotes([523, 659, 784, 1047], 0.12, 'triangle', 0.3);

/**
 * Repeats `length` seconds of a file from `from`, twice. `startedAt` is when the dance began
 * (performance.now), so the music joins in at the right place once it has loaded.
 * Returns a function that stops it.
 */
export const playMusic = (url: string, from: number, length: number, startedAt: number) => {
  const ctx = (context ??= new AudioContext());
  void ctx.resume();
  let source: AudioBufferSourceNode | undefined;
  let stopped = false;

  const start = async () => {
    const buffer = await ctx.decodeAudioData(await (await fetch(url)).arrayBuffer());
    if (stopped) return;

    // Blends the end of the loop into what comes before its start, so the repeat does not click.
    const rate = buffer.sampleRate;
    const fade = Math.round(rate * 0.01);
    const loopStart = Math.round(from * rate);
    const loopEnd = Math.round((from + length) * rate);
    for (let channel = 0; channel < buffer.numberOfChannels; channel++) {
      const data = buffer.getChannelData(channel);
      for (let i = 1; i <= fade; i++) {
        data[loopEnd - i] = (data[loopEnd - i] * i + data[loopStart - i] * (fade - i)) / fade;
      }
    }

    source = ctx.createBufferSource();
    const gain = ctx.createGain();
    gain.gain.value = 0.5;
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = loopStart / rate;
    source.loopEnd = loopEnd / rate;
    source.connect(gain).connect(ctx.destination);
    const danced = (performance.now() - startedAt) / 1000 + (ctx.outputLatency || 0);
    source.start(0, source.loopStart + (danced % length));
    source.stop(ctx.currentTime + 2 * length);
  };
  // Without the file the hero dances in silence.
  start().catch(() => {});

  return () => {
    stopped = true;
    source?.stop();
  };
};
