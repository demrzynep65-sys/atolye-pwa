// Atölye // 00:40 — Özgün Noir Ses Motoru ve WAV Üreteci
export class NoirAudioEngine {
  constructor() {
    this.muted = false;
    this.ctx = null;
    this.masterGain = null;
    this.ambientNodes = null;
    this.currentTrack = null;
    this.customUrls = {
      door: null,
      scream: null,
      scene: null,
      office: null,
      board: null,
      interrogation: null,
      autopsy: null,
      lab: null,
    };
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.65;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.65, this.ctx.currentTime, 0.04);
    }
    if (muted) this.stopAmbient();
  }

  stopAmbient() {
    if (!this.ambientNodes) return;
    try {
      this.ambientNodes.stopFn();
    } catch {}
    this.ambientNodes = null;
    this.currentTrack = null;
  }

  playAmbient(sceneKey) {
    if (this.muted) return;
    if (this.currentTrack === sceneKey && this.ambientNodes) return;
    this.stopAmbient();
    this.currentTrack = sceneKey;

    if (this.customUrls[sceneKey]) {
      const audio = new Audio(this.customUrls[sceneKey]);
      audio.loop = true;
      audio.volume = 0.45;
      audio.play().catch(() => {});
      this.ambientNodes = { stopFn: () => { audio.pause(); audio.src = ''; } };
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    const bus = ctx.createGain();
    bus.gain.value = 0.22;
    bus.connect(this.masterGain);

    const timers = [];
    const activeOscs = [];

    const makeDrone = (freq, type, vol) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = vol;
      osc.connect(g).connect(bus);
      osc.start();
      activeOscs.push(osc);
    };

    if (sceneKey === 'office') {
      const chords = [
        [146.83, 220.0, 261.63, 329.63],
        [116.54, 174.61, 220.0, 293.66],
        [98.0, 146.83, 196.0, 233.08],
        [110.0, 164.81, 207.65, 261.63],
      ];
      let step = 0;
      const playChord = () => {
        if (this.muted || this.currentTrack !== 'office') return;
        const notes = chords[step % chords.length];
        step += 1;
        const now = ctx.currentTime;
        notes.forEach((f, idx) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(f, now);
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.06, now + 0.08);
          g.gain.exponentialRampToValueAtTime(0.0008, now + 2.6);
          osc.connect(g).connect(bus);
          osc.start(now);
          osc.stop(now + 2.7);
        });
      };
      playChord();
      timers.push(setInterval(playChord, 2800));
    } else if (sceneKey === 'board') {
      makeDrone(55, 'sawtooth', 0.08);
      let tick = false;
      const pulse = () => {
        if (this.muted || this.currentTrack !== 'board') return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(tick ? 980 : 760, now);
        tick = !tick;
        g.gain.setValueAtTime(0.035, now);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 0.05);
        osc.connect(g).connect(bus);
        osc.start(now);
        osc.stop(now + 0.06);
      };
      pulse();
      timers.push(setInterval(pulse, 620));
    } else if (sceneKey === 'interrogation') {
      makeDrone(49, 'sine', 0.25);
      makeDrone(98.5, 'triangle', 0.05);
    } else if (sceneKey === 'autopsy') {
      makeDrone(61.74, 'sine', 0.16);
      makeDrone(185, 'sine', 0.03);
    } else if (sceneKey === 'lab') {
      makeDrone(120, 'sawtooth', 0.04);
      makeDrone(240, 'sine', 0.05);
    } else {
      makeDrone(43.65, 'sine', 0.22);
      const bufferSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.25;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      src.loop = true;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      const g = ctx.createGain();
      g.gain.value = 0.12;
      src.connect(filter).connect(g).connect(bus);
      src.start();
      activeOscs.push(src);
    }

    this.ambientNodes = {
      stopFn: () => {
        timers.forEach(clearInterval);
        activeOscs.forEach((n) => { try { n.stop(); } catch {} });
        bus.disconnect();
      },
    };
  }

  playDoorCreak() {
    if (this
