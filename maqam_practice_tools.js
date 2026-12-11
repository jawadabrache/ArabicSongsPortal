/**
 * maqam_practice_tools.js
 * Drop-in Tonic Qarar Drone, Opening Phrase Looper & Step-by-Step Note Trainer Plugin
 * Automatically injects a practice bar into .workspace across all 35 Artist Maqam Keyboard HTML files.
 * Integrates seamlessly with maqam_tempo_control.js and maqam_audio_engine.js.
 */
(function () {
  if (window.__MAQAM_PRACTICE_LOADED__) return;
  window.__MAQAM_PRACTICE_LOADED__ = true;

  let droneCtx = null;
  let droneNodes = null;
  let isDroneOn = false;
  let droneVolume = parseFloat(localStorage.getItem("maqam_drone_volume")) || 0.22;

  let isLoopingPhrase = false;
  let loopTimer = null;
  let stepIndex = 0;

  function ensureDroneContext() {
    if (!droneCtx) {
      droneCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (droneCtx.state === "suspended") {
      droneCtx.resume();
    }
    return droneCtx;
  }

  function resolveTonicFreq() {
    if (typeof currentSong === "undefined" || !currentSong) return 146.83; // D3 default
    let tonicLabel = (currentSong.tonic || "D4").trim();
    // Normalize quarter-tone markers if any
    tonicLabel = tonicLabel.replace("½♭", "qb");

    // Extract note name and octave
    const match = tonicLabel.match(/^([A-G](?:#|b|qb)?)(\d)$/);
    let baseFreq = 293.66;
    if (match && typeof window.getFreq === "function") {
      const notePart = match[1];
      const octave = parseInt(match[2], 10);
      // Query octave 4 frequency from page's getFreq() and shift octave
      const f4 = window.getFreq(notePart + "4");
      if (f4 && f4 > 0) {
        baseFreq = f4 * Math.pow(2, octave - 4);
      }
    } else if (typeof window.getFreq === "function" && currentSong.scale && currentSong.scale[0]) {
      baseFreq = window.getFreq(currentSong.scale[0]);
    }

    // Place drone in warm bass/baritone register (110 Hz - 220 Hz)
    while (baseFreq > 220) baseFreq /= 2;
    while (baseFreq < 105) baseFreq *= 2;
    return baseFreq;
  }

  function startDrone() {
    stopDrone(true);
    const ctx = ensureDroneContext();
    const now = ctx.currentTime;
    const rootFreq = resolveTonicFreq();
    const fifthFreq = rootFreq * 1.4983; // Pure-ish fifth (Ghammaz / dominant anchor)

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, now);
    masterGain.gain.linearRampToValueAtTime(droneVolume, now + 0.45);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(520, now);
    filter.Q.setValueAtTime(1.2, now);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Warm bowed cello/oud Qarar root + subtle fifth + octave shimmer
    const oscRoot1 = ctx.createOscillator();
    const oscRoot2 = ctx.createOscillator();
    const oscFifth = ctx.createOscillator();

    oscRoot1.type = "sawtooth";
    oscRoot2.type = "triangle";
    oscFifth.type = "sine";

    oscRoot1.frequency.setValueAtTime(rootFreq, now);
    oscRoot2.frequency.setValueAtTime(rootFreq * 1.0015, now);
    oscFifth.frequency.setValueAtTime(fifthFreq, now);

    const g1 = ctx.createGain();
    const g2 = ctx.createGain();
    const g5 = ctx.createGain();
    g1.gain.setValueAtTime(0.32, now);
    g2.gain.setValueAtTime(0.45, now);
    g5.gain.setValueAtTime(0.18, now);

    oscRoot1.connect(g1);
    oscRoot2.connect(g2);
    oscFifth.connect(g5);

    g1.connect(filter);
    g2.connect(filter);
    g5.connect(filter);

    oscRoot1.start(now);
    oscRoot2.start(now);
    oscFifth.start(now);

    droneNodes = { oscRoot1, oscRoot2, oscFifth, masterGain };
    isDroneOn = true;
    updateDroneUI();
  }

  function stopDrone(immediate = false) {
    if (droneNodes && droneCtx) {
      const { oscRoot1, oscRoot2, oscFifth, masterGain } = droneNodes;
      const now = droneCtx.currentTime;
      try {
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(masterGain.gain.value, now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + (immediate ? 0.04 : 0.25));
        setTimeout(() => {
          try {
            oscRoot1.stop();
            oscRoot2.stop();
            oscFifth.stop();
          } catch (e) {}
        }, immediate ? 60 : 280);
      } catch (e) {}
      droneNodes = null;
    }
    isDroneOn = false;
    updateDroneUI();
  }

  function updateDroneUI() {
    const btn = document.getElementById("maqamDroneBtn");
    const label = document.getElementById("maqamDroneTonicLabel");
    if (label && typeof currentSong !== "undefined" && currentSong) {
      label.textContent = `Qarar: ${currentSong.tonic || "D4"}`;
    }
    if (!btn) return;
    if (isDroneOn) {
      btn.textContent = "🔊 Stop Qarar Drone";
      btn.style.background = "#d4af37";
      btn.style.color = "#000000";
    } else {
      btn.textContent = "🔈 Start Qarar Drone";
      btn.style.background = "#232836";
      btn.style.color = "#e6e8f0";
    }
  }

  function getStepMs() {
    const slider = document.getElementById("maqamTempoSlider");
    const mult = slider
      ? parseFloat(slider.value)
      : parseFloat(localStorage.getItem("maqam_tempo_multiplier")) || 1.0;
    return Math.max(95, Math.round(300 / mult));
  }

  function runPhraseLoopIteration() {
    if (!isLoopingPhrase || typeof currentSong === "undefined" || !currentSong || !currentSong.motif) return;
    const motif = currentSong.motif;
    if (typeof window.playMotif === "function") {
      window.playMotif();
    }
    const stepMs = getStepMs();
    const totalCycleMs = motif.length * stepMs + Math.round(stepMs * 1.6);
    loopTimer = setTimeout(runPhraseLoopIteration, totalCycleMs);
  }

  function togglePhraseLoop() {
    isLoopingPhrase = !isLoopingPhrase;
    const btn = document.getElementById("maqamLoopPhraseBtn");
    if (isLoopingPhrase) {
      if (btn) {
        btn.textContent = "↻ Looping Phrase (On)";
        btn.style.background = "#3b82f6";
        btn.style.color = "#ffffff";
        btn.style.borderColor = "#3b82f6";
      }
      runPhraseLoopIteration();
    } else {
      if (loopTimer) {
        clearTimeout(loopTimer);
        loopTimer = null;
      }
      if (typeof window.stopMaqamPlayback === "function") {
        window.stopMaqamPlayback();
      }
      if (btn) {
        btn.textContent = "↻ Loop Opening Phrase";
        btn.style.background = "#232836";
        btn.style.color = "#e6e8f0";
        btn.style.borderColor = "#2a2f3d";
      }
    }
  }

  function stepNextNote() {
    if (typeof currentSong === "undefined" || !currentSong || !currentSong.motif || currentSong.motif.length === 0) return;
    const motif = currentSong.motif;
    if (stepIndex >= motif.length) stepIndex = 0;

    const note = motif[stepIndex];
    if (typeof window.getFreq === "function" && typeof window.playTone === "function") {
      window.playTone(window.getFreq(note), 0.75);
    }

    document.querySelectorAll("[data-note]").forEach((el) => {
      if (
        el.dataset.note === note ||
        (note.includes("b") && el.dataset.note && el.dataset.note.startsWith(note[0]))
      ) {
        el.classList.add("pressed");
        setTimeout(() => el.classList.remove("pressed"), 350);
      }
    });

    const badge = document.getElementById("maqamStepReadout");
    if (badge) {
      badge.textContent = `Step ${stepIndex + 1}/${motif.length}: ${note.replace("qb", "½♭")}`;
    }

    stepIndex = (stepIndex + 1) % motif.length;
  }

  function resetStepCounter() {
    stepIndex = 0;
    const badge = document.getElementById("maqamStepReadout");
    if (badge && typeof currentSong !== "undefined" && currentSong && currentSong.motif) {
      badge.textContent = `Step 0/${currentSong.motif.length}`;
    }
  }

  function installPracticeTools() {
    const workspace = document.querySelector(".workspace");
    const kbContainer = document.querySelector(".keyboard-container");
    if (!workspace || !kbContainer || document.getElementById("maqamPracticePanel")) return;

    const panel = document.createElement("div");
    panel.id = "maqamPracticePanel";
    panel.style.cssText =
      "background:#181b24;border:1px solid #2a2f3d;border-radius:10px;padding:12px 18px;margin-bottom:16px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;";

    // Left group: Qarar Drone
    const droneGroup = document.createElement("div");
    droneGroup.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:10px;";

    const droneBtn = document.createElement("button");
    droneBtn.id = "maqamDroneBtn";
    droneBtn.type = "button";
    droneBtn.textContent = "🔈 Start Qarar Drone";
    droneBtn.style.cssText =
      "background:#232836;color:#e6e8f0;border:1px solid #2a2f3d;padding:7px 13px;border-radius:6px;font-size:0.85rem;font-weight:600;cursor:pointer;";
    droneBtn.onclick = function () {
      if (isDroneOn) stopDrone();
      else startDrone();
    };

    const tonicLabel = document.createElement("span");
    tonicLabel.id = "maqamDroneTonicLabel";
    tonicLabel.style.cssText =
      "font-family:monospace;font-size:0.82rem;color:#f3d576;background:#12151e;border:1px solid #2a2f3d;padding:4px 8px;border-radius:5px;";
    tonicLabel.textContent = `Qarar: ${(typeof currentSong !== "undefined" && currentSong && currentSong.tonic) || "D4"}`;

    const droneVol = document.createElement("input");
    droneVol.type = "range";
    droneVol.min = "0.05";
    droneVol.max = "0.55";
    droneVol.step = "0.02";
    droneVol.value = droneVolume.toFixed(2);
    droneVol.title = "Adjust Qarar Drone volume";
    droneVol.style.cssText = "width:72px;accent-color:#d4af37;cursor:pointer;";
    droneVol.oninput = function () {
      droneVolume = parseFloat(this.value);
      localStorage.setItem("maqam_drone_volume", droneVolume.toFixed(2));
      if (droneNodes && droneCtx) {
        droneNodes.masterGain.gain.setTargetAtTime(droneVolume, droneCtx.currentTime, 0.05);
      }
    };

    droneGroup.appendChild(droneBtn);
    droneGroup.appendChild(tonicLabel);
    droneGroup.appendChild(droneVol);

    // Right group: Phrase Looper & Step-by-Step Trainer
    const phraseGroup = document.createElement("div");
    phraseGroup.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;";

    const loopBtn = document.createElement("button");
    loopBtn.id = "maqamLoopPhraseBtn";
    loopBtn.type = "button";
    loopBtn.textContent = "↻ Loop Opening Phrase";
    loopBtn.style.cssText =
      "background:#232836;color:#e6e8f0;border:1px solid #2a2f3d;padding:7px 13px;border-radius:6px;font-size:0.85rem;font-weight:600;cursor:pointer;";
    loopBtn.onclick = togglePhraseLoop;

    const stepBtn = document.createElement("button");
    stepBtn.type = "button";
    stepBtn.textContent = "⏭ Step Note";
    stepBtn.title = "Advance one note at a time through the opening melodic phrase";
    stepBtn.style.cssText =
      "background:#232836;color:#6ee7b7;border:1px solid #2a2f3d;padding:7px 12px;border-radius:6px;font-size:0.85rem;font-weight:600;cursor:pointer;";
    stepBtn.onclick = stepNextNote;

    const stepReadout = document.createElement("span");
    stepReadout.id = "maqamStepReadout";
    stepReadout.style.cssText =
      "font-family:monospace;font-size:0.8rem;color:#8b92a5;min-width:95px;text-align:right;";
    stepReadout.textContent =
      typeof currentSong !== "undefined" && currentSong && currentSong.motif
        ? `Step 0/${currentSong.motif.length}`
        : "Step 0/0";

    phraseGroup.appendChild(loopBtn);
    phraseGroup.appendChild(stepBtn);
    phraseGroup.appendChild(stepReadout);

    panel.appendChild(droneGroup);
    panel.appendChild(phraseGroup);

    workspace.insertBefore(panel, kbContainer);

    // Hook into selectSong so changing songs retunes the Qarar drone & resets step/loop cleanly
    if (typeof window.selectSong === "function") {
      const origSelectSong = window.selectSong;
      window.selectSong = function () {
        origSelectSong.apply(this, arguments);
        resetStepCounter();
        updateDroneUI();
        if (isDroneOn) {
          startDrone();
        }
        if (isLoopingPhrase) {
          if (loopTimer) clearTimeout(loopTimer);
          runPhraseLoopIteration();
        }
      };
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installPracticeTools);
  } else {
    installPracticeTools();
  }
})();
