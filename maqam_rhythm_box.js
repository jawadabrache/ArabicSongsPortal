/**
 * maqam_rhythm_box.js
 * Drop-in Synthesized Arabic Iqa'at (Rhythm & Percussion) Drum Machine Plugin
 * Automatically injects a percussion bar above the keyboard across all 35 Artist Maqam Keyboard HTML files.
 * Synthesizes authentic Doum, Tek, Sak, and Jingle (Riqq) sounds via Web Audio API and syncs live with #maqamTempoSlider.
 */
(function () {
  if (window.__MAQAM_RHYTHM_LOADED__) return;
  window.__MAQAM_RHYTHM_LOADED__ = true;

  const IQAAT = [
    {
      id: "maqsoum",
      name: "Maqsoum (مقسوم — 4/4)",
      meter: "4/4",
      steps: 8,
      pattern: ["D", "T", "-", "T", "D", "-", "T", "-"],
      desc: "Classic Egyptian & pan-Arab 4/4 rhythm: Doum Tek . Tek Doum . Tek ."
    },
    {
      id: "baladi",
      name: "Baladi / Masmoudi Saghir (بلدي — 4/4)",
      meter: "4/4",
      steps: 8,
      pattern: ["D", "D", "-", "T", "D", "-", "T", "-"],
      desc: "Earthy folk & shaabi 4/4 rhythm: Doum Doum . Tek Doum . Tek ."
    },
    {
      id: "wahda",
      name: "Wahda Kabira (وحدة كبيرة — 4/4)",
      meter: "4/4",
      steps: 8,
      pattern: ["D", "-", "-", "T", "S", "-", "T", "-"],
      desc: "Lyrical tarab & vocal accompaniment rhythm: Doum . . Tek Sak . Tek ."
    },
    {
      id: "saidi",
      name: "Sa'idi (صعيدي — 4/4)",
      meter: "4/4",
      steps: 8,
      pattern: ["D", "T", "-", "D", "D", "-", "T", "-"],
      desc: "Energetic Upper-Egyptian festive 4/4 rhythm: Doum Tek . Doum Doum . Tek ."
    },
    {
      id: "masmoudi_kabir",
      name: "Masmoudi Kabir (مصمودي كبير — 8/4)",
      meter: "8/4",
      steps: 16,
      pattern: ["D", "-", "D", "-", "-", "-", "T", "-", "D", "-", "-", "-", "T", "-", "S", "-"],
      desc: "Majestic classical muwashshah & long-form tarab 8/4 cycle"
    },
    {
      id: "samai_thaqil",
      name: "Samai Thaqil (سماعي ثقيل — 10/8)",
      meter: "10/8",
      steps: 10,
      pattern: ["D", "-", "-", "T", "-", "D", "D", "T", "-", "-"],
      desc: "Classical 10/8 instrumental & muwashshah cycle (3 + 2 + 2 + 3)"
    },
    {
      id: "maghrebi_6_8",
      name: "Moroccan Chaabi / Andalusi Mizane (ميزان مغربي — 6/8)",
      meter: "6/8",
      steps: 6,
      pattern: ["D", "-", "T", "D", "S", "T"],
      desc: "Driving 6/8 Maghrebi groove: Doum . Tek Doum Sak Tek"
    },
    {
      id: "chiftetelli",
      name: "Chiftetelli / Wahda W Nos (شفتتللي — 8/4)",
      meter: "8/4",
      steps: 16,
      pattern: ["D", "-", "-", "T", "-", "-", "T", "-", "D", "-", "D", "-", "T", "-", "-", "-"],
      desc: "Sensual taqasim & slow cabaret-tarab 8/4 accompaniment"
    },
    {
      id: "ayoub",
      name: "Ayoub / Zar (أيوب — 2/4)",
      meter: "2/4",
      steps: 4,
      pattern: ["D", "-", "D", "T"],
      desc: "Hypnotic accelerating 2/4 trance & finale rhythm: Doum . Doum Tek"
    }
  ];

  let drumCtx = null;
  let noiseBuffer = null;
  let isPlaying = false;
  let currentStep = 0;
  let timerId = null;
  let drumVolume = parseFloat(localStorage.getItem("maqam_drum_volume")) || 0.55;
  let selectedIqaId = localStorage.getItem("maqam_selected_iqa") || "maqsoum";

  function ensureDrumAudio() {
    if (!drumCtx) {
      drumCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (drumCtx.state === "suspended") {
      drumCtx.resume();
    }
    if (!noiseBuffer) {
      const len = Math.floor(drumCtx.sampleRate * 0.35);
      noiseBuffer = drumCtx.createBuffer(1, len, drumCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    return drumCtx;
  }

  function triggerDrumHit(type) {
    if (type === "-" || drumVolume <= 0.01) return;
    const ctx = ensureDrumAudio();
    const now = ctx.currentTime;
    const gainMaster = ctx.createGain();
    gainMaster.gain.setValueAtTime(drumVolume, now);
    gainMaster.connect(ctx.destination);

    if (type === "D") {
      // DOUM: Deep resonant goblet-drum bass strike with pitch drop
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(148, now);
      osc.frequency.exponentialRampToValueAtTime(56, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(48, now + 0.34);

      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.95, now + 0.006);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      osc.connect(g);
      g.connect(gainMaster);
      osc.start(now);
      osc.stop(now + 0.38);

      // Subtle skin transient click
      const click = ctx.createOscillator();
      const clickG = ctx.createGain();
      click.type = "triangle";
      click.frequency.setValueAtTime(340, now);
      click.frequency.exponentialRampToValueAtTime(90, now + 0.03);
      clickG.gain.setValueAtTime(0.32, now);
      clickG.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      click.connect(clickG);
      clickG.connect(gainMaster);
      click.start(now);
      click.stop(now + 0.04);

    } else if (type === "T") {
      // TEK: Crisp high-rim darbuka & riqq jingle snap
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(2400, now);
      filter.Q.setValueAtTime(2.4, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.68, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(gainMaster);
      noise.start(now);
      noise.stop(now + 0.12);

      // Rim ping
      const ping = ctx.createOscillator();
      const pGain = ctx.createGain();
      ping.type = "triangle";
      ping.frequency.setValueAtTime(620, now);
      ping.frequency.exponentialRampToValueAtTime(390, now + 0.055);
      pGain.gain.setValueAtTime(0.38, now);
      pGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
      ping.connect(pGain);
      pGain.connect(gainMaster);
      ping.start(now);
      ping.stop(now + 0.07);

    } else if (type === "S") {
      // SAK: Dry muted palm slap
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1450, now);
      filter.Q.setValueAtTime(3.2, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.75, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(gainMaster);
      noise.start(now);
      noise.stop(now + 0.075);
    }
  }

  function getStepDurationMs() {
    // Sync directly with maqam_tempo_control.js if present
    const slider = document.getElementById("maqamTempoSlider");
    const mult = slider ? parseFloat(slider.value) : (parseFloat(localStorage.getItem("maqam_tempo_multiplier")) || 1.0);
    // Base eighth-note step = 280ms at 1.0x (~107 BPM quarter-note groove)
    return Math.max(95, Math.round(280 / mult));
  }

  function getActiveIqa() {
    return IQAAT.find((i) => i.id === selectedIqaId) || IQAAT[0];
  }

  function updateBeatLEDs(activeIdx) {
    const leds = document.querySelectorAll(".iqa-beat-led");
    leds.forEach((led, idx) => {
      if (idx === activeIdx) {
        led.style.transform = "scale(1.14)";
        led.style.boxShadow = "0 0 10px rgba(212, 175, 55, 0.75)";
        led.style.borderColor = "#f3d576";
      } else {
        led.style.transform = "scale(1)";
        led.style.boxShadow = "none";
        led.style.borderColor = "#2a2f3d";
      }
    });
  }

  function tickRhythm() {
    if (!isPlaying) return;
    const iqa = getActiveIqa();
    const stepIdx = currentStep % iqa.pattern.length;
    const hit = iqa.pattern[stepIdx];

    triggerDrumHit(hit);
    updateBeatLEDs(stepIdx);

    currentStep = (stepIdx + 1) % iqa.pattern.length;
    timerId = setTimeout(tickRhythm, getStepDurationMs());
  }

  function startRhythm() {
    if (isPlaying) return;
    ensureDrumAudio();
    isPlaying = true;
    currentStep = 0;
    const btn = document.getElementById("iqaToggleBtn");
    if (btn) {
      btn.textContent = "■ Stop Iqa'";
      btn.style.background = "#dc2626";
      btn.style.color = "#ffffff";
    }
    tickRhythm();
  }

  function stopRhythm() {
    isPlaying = false;
    if (timerId) {
      clearTimeout(timerId);
      timerId = null;
    }
    updateBeatLEDs(-1);
    const btn = document.getElementById("iqaToggleBtn");
    if (btn) {
      btn.textContent = "▶ Start Iqa'";
      btn.style.background = "#10b981";
      btn.style.color = "#000000";
    }
  }

  function renderBeatStrip() {
    const strip = document.getElementById("iqaBeatStrip");
    const descEl = document.getElementById("iqaDescText");
    if (!strip) return;

    const iqa = getActiveIqa();
    if (descEl) descEl.textContent = iqa.desc;
    strip.innerHTML = "";

    iqa.pattern.forEach((symbol, idx) => {
      const cell = document.createElement("div");
      cell.className = "iqa-beat-led";
      const isDoum = symbol === "D";
      const isTek = symbol === "T";
      const isSak = symbol === "S";

      const bg = isDoum
        ? "rgba(212, 175, 55, 0.22)"
        : isTek
        ? "rgba(16, 185, 129, 0.20)"
        : isSak
        ? "rgba(59, 130, 246, 0.22)"
        : "#12151e";

      const fg = isDoum
        ? "#f3d576"
        : isTek
        ? "#6ee7b7"
        : isSak
        ? "#93c5fd"
        : "#64748b";

      cell.style.cssText = `min-width:34px;height:30px;border-radius:6px;border:1px solid #2a2f3d;background:${bg};color:${fg};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:0.78rem;transition:0.08s;cursor:pointer;`;
      cell.textContent = symbol === "-" ? "•" : symbol;
      cell.title = isDoum ? "Doum (Bass)" : isTek ? "Tek (Rim)" : isSak ? "Sak (Slap)" : "Rest";
      cell.onclick = () => triggerDrumHit(symbol);
      strip.appendChild(cell);
    });
  }

  function installRhythmBox() {
    const workspace = document.querySelector(".workspace");
    const kbContainer = document.querySelector(".keyboard-container");
    if (!workspace || !kbContainer || document.getElementById("maqamRhythmPanel")) return;

    const panel = document.createElement("div");
    panel.id = "maqamRhythmPanel";
    panel.style.cssText =
      "background:#181b24;border:1px solid #2a2f3d;border-radius:10px;padding:14px 18px;margin-bottom:16px;display:flex;flex-direction:column;gap:10px;";

    const topRow = document.createElement("div");
    topRow.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;";

    const leftControls = document.createElement("div");
    leftControls.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:10px;";

    const title = document.createElement("span");
    title.textContent = "🥁 Arabic Iqa'at (Rhythm):";
    title.style.cssText = "font-weight:600;color:#f3d576;font-size:0.9rem;";

    const select = document.createElement("select");
    select.id = "iqaSelect";
    select.style.cssText =
      "background:#232836;color:#e6e8f0;border:1px solid #2a2f3d;padding:6px 12px;border-radius:6px;font-size:0.86rem;cursor:pointer;";
    IQAAT.forEach((iqa) => {
      const opt = document.createElement("option");
      opt.value = iqa.id;
      opt.textContent = iqa.name;
      if (iqa.id === selectedIqaId) opt.selected = true;
      select.appendChild(opt);
    });

    select.addEventListener("change", function () {
      selectedIqaId = this.value;
      localStorage.setItem("maqam_selected_iqa", selectedIqaId);
      currentStep = 0;
      renderBeatStrip();
    });

    const toggleBtn = document.createElement("button");
    toggleBtn.id = "iqaToggleBtn";
    toggleBtn.type = "button";
    toggleBtn.textContent = "▶ Start Iqa'";
    toggleBtn.style.cssText =
      "background:#10b981;color:#000000;border:none;font-weight:700;padding:7px 14px;border-radius:6px;font-size:0.86rem;cursor:pointer;";
    toggleBtn.onclick = function () {
      if (isPlaying) stopRhythm();
      else startRhythm();
    };

    const volWrap = document.createElement("div");
    volWrap.style.cssText = "display:inline-flex;align-items:center;gap:6px;font-size:0.8rem;color:#8b92a5;";
    const volLabel = document.createElement("span");
    volLabel.textContent = "Drum Vol:";
    const volSlider = document.createElement("input");
    volSlider.type = "range";
    volSlider.min = "0.05";
    volSlider.max = "1.00";
    volSlider.step = "0.05";
    volSlider.value = drumVolume.toFixed(2);
    volSlider.style.cssText = "width:78px;accent-color:#10b981;cursor:pointer;";
    volSlider.oninput = function () {
      drumVolume = parseFloat(this.value);
      localStorage.setItem("maqam_drum_volume", drumVolume.toFixed(2));
    };
    volWrap.appendChild(volLabel);
    volWrap.appendChild(volSlider);

    leftControls.appendChild(title);
    leftControls.appendChild(select);
    leftControls.appendChild(toggleBtn);
    leftControls.appendChild(volWrap);

    const beatStrip = document.createElement("div");
    beatStrip.id = "iqaBeatStrip";
    beatStrip.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;align-items:center;";

    topRow.appendChild(leftControls);
    topRow.appendChild(beatStrip);

    const descRow = document.createElement("div");
    descRow.id = "iqaDescText";
    descRow.style.cssText = "font-size:0.8rem;color:#8b92a5;";

    panel.appendChild(topRow);
    panel.appendChild(descRow);

    workspace.insertBefore(panel, kbContainer);
    renderBeatStrip();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installRhythmBox);
  } else {
    installRhythmBox();
  }
})();
