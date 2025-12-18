
let audioContext: AudioContext | null = null;
let bgMusicInterval: any = null;
let bgMusicGain: GainNode | null = null;

const getAudioContext = () => {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 44100 });
  }
  return audioContext;
};

export const playClickSound = (isMuted: boolean) => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(400, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);

    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch (e) {}
};

export const playSuccessSound = (isMuted: boolean) => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'square';
        osc.frequency.value = freq;
        const startTime = now + (i * 0.08);
        gain.gain.setValueAtTime(0, startTime);
        gain.gain.linearRampToValueAtTime(0.05, startTime + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);
        osc.start(startTime);
        osc.stop(startTime + 0.4);
    });
  } catch (e) {}
};

export const playEnergyFullSound = (isMuted: boolean) => {
  if (isMuted) return;
  try {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.linearRampToValueAtTime(880, ctx.currentTime + 0.8);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.2);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
    osc.start();
    osc.stop(ctx.currentTime + 0.8);
  } catch (e) {}
};

/**
 * Reverts to the original energetic techno background music
 */
export const toggleBackgroundMusic = (isMuted: boolean) => {
  const ctx = getAudioContext();
  
  if (isMuted) {
    if (bgMusicGain) {
        bgMusicGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
    }
    if (bgMusicInterval) {
        clearInterval(bgMusicInterval);
        bgMusicInterval = null;
    }
    return;
  }

  if (ctx.state === 'suspended') ctx.resume();

  if (!bgMusicInterval) {
    bgMusicGain = ctx.createGain();
    bgMusicGain.connect(ctx.destination);
    bgMusicGain.gain.setValueAtTime(0.001, ctx.currentTime);
    bgMusicGain.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 1);

    const notes = [110, 123.47, 130.81, 146.83]; // A2, B2, C3, D3
    let step = 0;

    bgMusicInterval = setInterval(() => {
      if (ctx.state === 'suspended') return;
      const now = ctx.currentTime;
      
      // Fast Techno Bassline
      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.value = notes[step % notes.length];
      
      noteGain.gain.setValueAtTime(0.05, now);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      
      osc.connect(noteGain);
      noteGain.connect(bgMusicGain!);
      
      osc.start(now);
      osc.stop(now + 0.2);

      // Higher Percussive Note every 4 steps
      if (step % 4 === 0) {
        const perc = ctx.createOscillator();
        const percGain = ctx.createGain();
        perc.type = 'square';
        perc.frequency.setValueAtTime(220, now);
        percGain.gain.setValueAtTime(0.03, now);
        percGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        perc.connect(percGain);
        percGain.connect(bgMusicGain!);
        perc.start(now);
        perc.stop(now + 0.1);
      }

      step++;
    }, 187); // Fast Tempo (approx 160 BPM)
  } else {
    bgMusicGain?.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 1);
  }
};
