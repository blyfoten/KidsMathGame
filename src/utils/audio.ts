// Sound effects are synthesised, so there are no audio files to host.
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
