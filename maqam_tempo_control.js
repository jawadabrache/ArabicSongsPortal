/**
 * maqam_tempo_control.js
 * Drop-in Global Tempo & Playback Speed Controller Plugin for Arabic Maqam Keyboard HTML files.
 * Injects a Tempo slider + BPM readout into .controls and overrides playScale() / playMotif() / playSequence().
 */
(function () {
  if (window.__MAQAM_TEMPO_LOADED__) return;
  window.__MAQAM_TEMPO_LOADED__ = true;

  // Default 1.0x corresponds to ~185 BPM (320ms per eighth-note step)
  let tempoMultiplier = parseFloat(localStorage.getItem("maqam_tempo_multiplier")) || 1.0;
  let activeTimers = [];

  function clearScheduledPlayback() {
    activeTimers.forEach((id) => clearTimeout(id));
    activeTimers = [];
    document.querySelectorAll("[data-note].pressed").forEach((el) => {
      el.classList.remove("pressed");
    });
  }

  function playScaledSequence(seq, baseStepMs = 320) {
    if (!Array.isArray(seq) || seq.length === 0) return;
    clearScheduledPlayback();

    const stepMs = Math.max(85, Math.round(baseStepMs / tempoMultiplier));
    const noteDuration = Math.max(0.22, (stepMs / 1000) * 1.45);

    seq.forEach((note, i) => {
      const timerId = setTimeout(() => {
        if (typeof window.getFreq === "function" && typeof window.playTone === "function") {
          window.playTone(window.getFreq(note), noteDuration);
        }
        document.querySelectorAll("[data-note]").forEach((el) => {
          if (
            el.dataset.note === note ||
            (note.includes("b") && el.dataset.note && el.dataset.note.startsWith(note[0]))
          ) {
            el.classList.add("pressed");
            const releaseId = setTimeout(() => el.classList.remove("pressed"), Math.min(240, stepMs * 0.75));
            activeTimers.push(releaseId);
          }
        });
      }, i * stepMs);
      activeTimers.push(timerId);
    });
  }

  function formatTempoReadout(mult) {
    const bpm = Math.round(185 * mult);
    return `${mult.toFixed(2).replace(/\.00$/, ".0")}× (${bpm} BPM)`;
  }

  function installTempoControl() {
    // Override global sequence players cleanly
    window.playSequence = playScaledSequence;
    window.stopMaqamPlayback = clearScheduledPlayback;

    window.playScale = function () {
      if (typeof currentSong !== "undefined" && currentSong && currentSong.scale) {
        playScaledSequence(currentSong.scale, 320);
      }
    };

    window.playMotif = function () {
      if (typeof currentSong !== "undefined" && currentSong && currentSong.motif) {
        playScaledSequence(currentSong.motif, 300);
      }
    };

    const controlsEl = document.querySelector("header .controls") || document.querySelector(".controls");
    if (!controlsEl || document.getElementById("maqamTempoWrap")) return;

    const wrap = document.createElement("div");
    wrap.id = "maqamTempoWrap";
    wrap.style.cssText =
      "display:inline-flex;align-items:center;gap:8px;background:#232836;border:1px solid #2a2f3d;padding:5px 11px;border-radius:6px;font-size:0.84rem;color:#e6e8f0;";

    const label = document.createElement("span");
    label.textContent = "Tempo:";
    label.style.color = "#8b92a5";

    const slider = document.createElement("input");
    slider.type = "range";
    slider.id = "maqamTempoSlider";
    slider.min = "0.50";
    slider.max = "1.75";
    slider.step = "0.05";
    slider.value = tempoMultiplier.toFixed(2);
    slider.title = "Adjust playback speed (0.5x Slow Practice to 1.75x Fast)";
    slider.style.cssText = "width:95px;accent-color:#d4af37;cursor:pointer;";

    const readout = document.createElement("span");
    readout.id = "maqamTempoValue";
    readout.textContent = formatTempoReadout(tempoMultiplier);
    readout.style.cssText = "min-width:96px;font-family:monospace;color:#f3d576;font-weight:600;text-align:right;";

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.textContent = "1×";
    resetBtn.title = "Reset tempo to 1.0x";
    resetBtn.style.cssText =
      "padding:2px 7px;font-size:0.75rem;border-radius:4px;background:#181b24;color:#e6e8f0;border:1px solid #2a2f3d;cursor:pointer;";

    const stopBtn = document.createElement("button");
    stopBtn.type = "button";
    stopBtn.textContent = "■";
    stopBtn.title = "Stop currently playing scale or phrase";
    stopBtn.style.cssText =
      "padding:2px 7px;font-size:0.75rem;border-radius:4px;background:#181b24;color:#f87171;border:1px solid #2a2f3d;cursor:pointer;";

    slider.addEventListener("input", function () {
      tempoMultiplier = parseFloat(this.value);
      localStorage.setItem("maqam_tempo_multiplier", tempoMultiplier.toFixed(2));
      readout.textContent = formatTempoReadout(tempoMultiplier);
    });

    resetBtn.addEventListener("click", function () {
      tempoMultiplier = 1.0;
      slider.value = "1.00";
      localStorage.setItem("maqam_tempo_multiplier", "1.00");
      readout.textContent = formatTempoReadout(1.0);
    });

    stopBtn.addEventListener("click", clearScheduledPlayback);

    wrap.appendChild(label);
    wrap.appendChild(slider);
    wrap.appendChild(readout);
    wrap.appendChild(resetBtn);
    wrap.appendChild(stopBtn);

    controlsEl.insertBefore(wrap, controlsEl.firstChild);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installTempoControl);
  } else {
    installTempoControl();
  }
})();
