/**
 * maqam_audio_engine.js (v2)
 * Drop-in 10-Instrument Arabic Quarter-Tone Web Audio Synthesizer Plugin
 * Fixes global playTone binding, prevents double-injection, and strengthens acoustic contrast between instruments.
 */
(function () {
  if (window.__MAQAM_ENGINE_V2_LOADED__) return;
  window.__MAQAM_ENGINE_V2_LOADED__ = true;

  const INSTRUMENTS = [
    { id: "oud", label: "Oud (عود) — Warm Plucked Lute" },
    { id: "qanun", label: "Qanun (قانون) — Shimmering Zither" },
    { id: "nay", label: "Nay (ناي) — Breathy Bamboo Flute" },
    { id: "violin", label: "Kamanjah / Violin (كمان) — Bowed String" },
    { id: "accordion", label: "Oriental Accordion (أكورديون شرقي)" },
    { id: "buzuq", label: "Buzuq (بزق) — Bright Metallic Lute" },
    { id: "kawala", label: "Kawala (كولة) — Deep Folk Reed Flute" },
    { id: "mizmar", label: "Mizmar / Rababa (مزمار / ربابة)" },
    { id: "guitar", label: "Mediterranean Nylon Guitar (جيتار)" },
    { id: "sine", label: "Pure Reference Tone (نغمة مرجعية)" }
  ];

  let sharedCtx = null;
  let activeInstrument = localStorage.getItem("maqam_preferred_instrument") || "oud";

  function getContext() {
    if (!sharedCtx) {
      sharedCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (sharedCtx.state === "suspended") {
      sharedCtx.resume();
    }
    return sharedCtx;
  }

  function createNoiseBuffer(ctx, duration) {
    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function synthesizeTone(freq, duration = 0.65) {
    const ctx = getContext();
    const now = ctx.currentTime;
    const selectEl = document.getElementById("timbreSelect");
    const instrument = (selectEl && selectEl.value) ? selectEl.value : activeInstrument;

    const masterGain = ctx.createGain();
    masterGain.connect(ctx.destination);

    if (instrument === "oud") {
      // Deep woody plucked lute: rapid filter sweep from warm bright attack to mellow body
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();

      osc1.type = "triangle";
      osc2.type = "sawtooth";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.0015, now);

      const g2 = ctx.createGain();
      g2.gain.setValueAtTime(0.45, now);
      g2.gain.exponentialRampToValueAtTime(0.05, now + 0.25);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 5.5, now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(180, freq * 1.15), now + 0.35);
      filter.Q.setValueAtTime(2.5, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.42, now + 0.01);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.1);

      osc1.connect(filter);
      osc2.connect(g2);
      g2.connect(filter);
      filter.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration * 1.15);
      osc2.stop(now + duration * 1.15);

    } else if (instrument === "qanun") {
      // Crisp metallic triple-course zither with sparkling upper octave & long ring
      const partials = [
        { ratio: 1, type: "sawtooth", amp: 0.24 },
        { ratio: 1.004, type: "sawtooth", amp: 0.22 },
        { ratio: 2, type: "triangle", amp: 0.16 },
        { ratio: 3, type: "sine", amp: 0.08 }
      ];
      const filter = ctx.createBiquadFilter();
      filter.type = "highshelf";
      filter.frequency.setValueAtTime(1800, now);
      filter.gain.setValueAtTime(9, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.36, now + 0.004);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.45);

      filter.connect(masterGain);

      partials.forEach((p) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = p.type;
        osc.frequency.setValueAtTime(freq * p.ratio, now);
        g.gain.setValueAtTime(p.amp, now);
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + duration * 1.5);
      });

    } else if (instrument === "nay" || instrument === "kawala") {
      // Breathy bamboo flute: slow breathy swell, air noise chiff, and expressive pitch vibrato
      const isKawala = instrument === "kawala";
      const osc = ctx.createOscillator();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = isKawala ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);

      vib.type = "sine";
      vib.frequency.setValueAtTime(isKawala ? 4.6 : 5.8, now);
      vibGain.gain.setValueAtTime(0, now);
      vibGain.gain.linearRampToValueAtTime(freq * 0.016, now + 0.16);

      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(isKawala ? freq * 2.2 : freq * 3.5, now);

      // Distinct breath air chiff
      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx, duration + 0.25);
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.setValueAtTime(freq * 2.1, now);
      noiseFilter.Q.setValueAtTime(2.5, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(isKawala ? 0.11 : 0.085, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.002, now + duration + 0.15);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(masterGain);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.38, now + 0.11);
      masterGain.gain.setValueAtTime(0.34, now + duration * 0.78);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.22);

      osc.connect(filter);
      filter.connect(masterGain);

      osc.start(now);
      vib.start(now);
      noise.start(now);
      osc.stop(now + duration + 0.25);
      vib.stop(now + duration + 0.25);
      noise.stop(now + duration + 0.25);

    } else if (instrument === "violin") {
      // Bowed Arabic Kamanjah: slow bow swell + 3 detuned saws + rich vibrato
      const detunes = [-8, 0, 9];
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 5.2, now);

      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();
      vib.frequency.setValueAtTime(5.6, now);
      vibGain.gain.setValueAtTime(0, now);
      vibGain.gain.linearRampToValueAtTime(freq * 0.015, now + 0.14);
      vib.connect(vibGain);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.32, now + 0.13);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.28);

      filter.connect(masterGain);

      detunes.forEach((cents) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(cents, now);
        vibGain.connect(osc.frequency);
        g.gain.setValueAtTime(0.16, now);
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + duration + 0.3);
      });
      vib.start(now);
      vib.stop(now + duration + 0.3);

    } else if (instrument === "accordion") {
      // Oriental Musette Accordion: wide +/-16 cent reed beating + square reed bite
      const reeds = [
        { detune: -16, type: "sawtooth", amp: 0.15 },
        { detune: 0, type: "square", amp: 0.10 },
        { detune: 16, type: "sawtooth", amp: 0.15 }
      ];
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(freq * 2.4, now);
      filter.Q.setValueAtTime(0.85, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.34, now + 0.025);
      masterGain.gain.setValueAtTime(0.31, now + duration * 0.85);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.12);

      filter.connect(masterGain);

      reeds.forEach((r) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = r.type;
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime(r.detune, now);
        g.gain.setValueAtTime(r.amp, now);
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + duration + 0.14);
      });

    } else if (instrument === "buzuq") {
      // Bright, sharp metallic long-necked lute with strong octave harmonic
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();

      osc1.type = "sawtooth";
      osc2.type = "square";
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const highGain = ctx.createGain();
      highGain.gain.setValueAtTime(0.18, now);
      highGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.5);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 9, now);
      filter.frequency.exponentialRampToValueAtTime(freq * 2.1, now + duration);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.32, now + 0.004);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.15);

      osc1.connect(filter);
      osc2.connect(highGain);
      highGain.connect(filter);
      filter.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration * 1.2);
      osc2.stop(now + duration * 1.2);

    } else if (instrument === "mizmar") {
      // Piercing nasal double-reed folk horn with resonant formant & fast vibrato
      const osc = ctx.createOscillator();
      const formant = ctx.createBiquadFilter();
      const vib = ctx.createOscillator();
      const vibGain = ctx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now);

      vib.frequency.setValueAtTime(6.8, now);
      vibGain.gain.setValueAtTime(freq * 0.018, now);
      vib.connect(vibGain);
      vibGain.connect(osc.frequency);

      formant.type = "bandpass";
      formant.frequency.setValueAtTime(1250, now);
      formant.Q.setValueAtTime(4.0, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.42, now + 0.03);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.1);

      osc.connect(formant);
      formant.connect(masterGain);

      osc.start(now);
      vib.start(now);
      osc.stop(now + duration + 0.12);
      vib.stop(now + duration + 0.12);

    } else if (instrument === "guitar") {
      // Warm Spanish/Mediterranean nylon string pluck
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();

      osc.type = "triangle";
      sub.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      sub.frequency.setValueAtTime(freq * 2, now);

      const subG = ctx.createGain();
      subG.gain.setValueAtTime(0.14, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(freq * 4.2, now);
      filter.frequency.exponentialRampToValueAtTime(freq * 1.05, now + duration * 0.9);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.42, now + 0.006);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.3);

      osc.connect(filter);
      sub.connect(subG);
      subG.connect(filter);
      filter.connect(masterGain);

      osc.start(now);
      sub.start(now);
      osc.stop(now + duration * 1.35);
      sub.stop(now + duration * 1.35);

    } else {
      // Pure Reference Sine Tone
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      masterGain.gain.setValueAtTime(0.28, now);
      masterGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }
  }

  function installEngine() {
    // Override global playTone cleanly
    window.playTone = synthesizeTone;

    const selectEl = document.getElementById("timbreSelect");
    if (!selectEl) return;

    // Clone node to wipe any old inline/attached event listeners cleanly
    const freshSelect = selectEl.cloneNode(false);
    INSTRUMENTS.forEach((inst) => {
      const opt = document.createElement("option");
      opt.value = inst.id;
      opt.textContent = inst.label;
      if (inst.id === activeInstrument) opt.selected = true;
      freshSelect.appendChild(opt);
    });

    freshSelect.addEventListener("change", function () {
      activeInstrument = this.value;
      localStorage.setItem("maqam_preferred_instrument", activeInstrument);
      synthesizeTone(293.66, 0.45);
    });

    selectEl.parentNode.replaceChild(freshSelect, selectEl);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installEngine);
  } else {
    installEngine();
  }
})();
