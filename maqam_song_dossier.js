/**
 * maqam_song_dossier.js
 * Drop-in Song Background, Maqam Ethos, Lyricist/Era Profiler & Liner-Notes Drawer Plugin
 * Automatically enriches #songDetails across all 35 Artist Maqam Keyboard HTML files.
 * Works 100% offline with built-in musicological profiles, curated historical stories, instant lyric/history links, and persistent custom notes.
 */
(function () {
  if (window.__MAQAM_DOSSIER_LOADED__) return;
  window.__MAQAM_DOSSIER_LOADED__ = true;

  // 1. Musicological & Emotional Ethos Profiles by Maqam Family
  const MAQAM_PROFILES = {
    bayati: {
      family: "Bayati Family (عائلة البياتي)",
      ethos: "Tender, intimate, and deeply expressive—balancing earthly warmth with soulful longing.",
      sayr: "Typically opens around the tonic (Qarar) and 3rd degree, pivots through the 4th degree (Ghammaz) into Jins Rast or Nahawand, and resolves gently downward.",
      rhythmHint: "Frequently paired with Maqsoum, Baladi, or Wahda Kabira."
    },
    rast: {
      family: "Rast Family (عائلة الراست)",
      ethos: "Noble, balanced, dignified, and uplifting—considered the foundational pillar of Arabic maqam.",
      sayr: "Ascends with pride from the tonic through the quarter-tone 3rd (Sika) to the 5th (Nawa), often modulating to Suznak (Hijaz on 5th) or Nahawand.",
      rhythmHint: "Thrives in Masmoudi Kabir, Maqsoum, and Andalusi/Moroccan Mizane."
    },
    nahawand: {
      family: "Nahawand Family (عائلة النهاوند)",
      ethos: "Romantic, dramatic, and poignant—resembling natural/harmonic minor with rich orchestral sweep.",
      sayr: "Establishes a expressive lower tetrachord and frequently modulates to Hijaz on the 5th degree or Kurd on the 4th.",
      rhythmHint: "Commonly set to Wahda, Maqsoum, or waltz/ballad orchestrations."
    },
    hijaz: {
      family: "Hijaz Family (عائلة الحجاز)",
      ethos: "Mystical, passionate, and desert-evocative—driven by its signature augmented second leap.",
      sayr: "Highlights the dramatic interval between the 2nd and 3rd degrees, resolving upward to the 4th (Ghammaz) with frequent shifts to Rast or Nahawand.",
      rhythmHint: "Iconic in Mawawil, Samai Thaqil, Sa'idi, and Andalusi san'at."
    },
    kurd: {
      family: "Kurd Family (عائلة الكرد)",
      ethos: "Lyrical, bittersweet, and modern—blending classical vulnerability with contemporary melodic flow.",
      sayr: "Moves smoothly through a half-step lower tetrachord without quarter-tones, often brightening into Ajam or Nahawand in the chorus.",
      rhythmHint: "Widely used in modern Arabic ballads, pop, and romantic tarab."
    },
    sikah: {
      family: "Sikah / Huzam Family (عائلة السيكاه والهزام)",
      ethos: "Wistful, ecstatic, and celebratory—anchored directly on a quarter-tone tonic.",
      sayr: "Begins on the microtonal 3rd degree (E½♭ or B½♭), leaping gracefully to the 5th and weaving through Hijaz or Rast upper tetrachords.",
      rhythmHint: "Beloved in Muwashshahat, Aleppo Qudud, and celebratory folk dances."
    },
    huzam: {
      family: "Sikah / Huzam Family (عائلة السيكاه والهزام)",
      ethos: "Joyful yet nostalgic—combining a microtonal Sikah base with an upper Hijaz tetrachord.",
      sayr: "Centers on E½♭–G–A♭–B, creating a shimmering contrast between quarter-tone poise and Hijaz intensity.",
      rhythmHint: "Classic in Samai, Qudud, and Golden Age Egyptian theater songs."
    },
    saba: {
      family: "Saba Family (عائلة الصبا)",
      ethos: "Deeply sorrowful, pleading, and cathartic—the quintessential maqam of heartbreak and lament.",
      sayr: "Built on a compressed diminished-4th tetrachord (D–E½♭–F–G♭), creating intense harmonic gravity before releasing into Hijaz or Ajam.",
      rhythmHint: "Often introduced by an unmetered Taqsim or Mawal before entering slow Wahda."
    },
    ajam: {
      family: "Ajam Family (عائلة العجم)",
      ethos: "Bright, triumphant, radiant, and resolute—projecting optimism, anthemic pride, or pure joy.",
      sayr: "Traces a bold major-like contour with characteristic Arabic ornamentation around the 3rd, 5th, and octave.",
      rhythmHint: "Featured in patriotic anthems, festive marches, and uplifting love songs."
    },
    nawa_athar: {
      family: "Nawa Athar / Nikriz Family (عائلة نوى أثر والنكريز)",
      ethos: "Theatrical, mysterious, and symphonic—featuring two dramatic augmented-second intervals.",
      sayr: "Combines a Nikriz lower tetrachord with a Hijaz upper tetrachord for high dramatic tension.",
      rhythmHint: "Favored by Mohammed Abdelwahab and Farid Al Atrash for grand orchestral overtures."
    },
    nikriz: {
      family: "Nawa Athar / Nikriz Family (عائلة نوى أثر والنكريز)",
      ethos: "Intricate, expressive, and cinematic—bridging classical modal depth with orchestral drama.",
      sayr: "Highlights the raised 4th degree alongside a flat 3rd, frequently pivoting to Nahawand or Hijaz.",
      rhythmHint: "Common in instrumental Longas, Samaiyat, and dramatic film songs."
    }
  };

  // 2. Curated Historical Backstories for Cornerstone Repertoire
  const CURATED_STORIES = {
    "Enta Omri": {
      lyricist: "Ahmed Shafik Kamel (أحمد شفيق كامل)",
      form: "Long-Form Orchestral Tarab (أغنية طويلة)",
      backstory: "Known as 'Liqa' Al-Sahab' (Meeting of the Clouds), this 1964 masterpiece marked the historic first collaboration between Umm Kulthum and composer Mohammed Abdelwahab, famously introducing electric guitar into the classical Arabic takht."
    },
    "Al-Atlal": {
      lyricist: "Ibrahim Nagi (إبراهيم ناجي)",
      form: "Classical Qasida (قصيدة فصحى)",
      backstory: "Composed by Riad Al Sunbati in 1966 from verses by romantic poet Ibrahim Nagi, 'The Ruins' stands as one of the pinnacle classical Arabic odes, celebrated for its sweeping vocal ascents and dramatic modal shifts."
    },
    "Alf Leila Wa Leila": {
      lyricist: "Morsi Gamil Aziz (مرسي جميل عزيز)",
      form: "Long-Form Orchestral Tarab (أغنية طويلة)",
      backstory: "Composed by Baligh Hamdi in 1969, its iconic orchestral overture blends symphonic strings, accordion, and qanun solo breaks before Umm Kulthum enters on a radiant Maqam Nahawand."
    },
    "Aatini Al Nay Wa Ghanni": {
      lyricist: "Gibran Khalil Gibran (جبران خليل جبران)",
      form: "Philosophical Qasida (قصيدة فلسفية)",
      backstory: "Adapted from Gibran's poem 'Al-Mawakib' (The Processions) and set to music by Najib Hankash, Fairuz's crystalline delivery turns the reed flute (Nay) into a symbol of eternal spiritual freedom."
    },
    "Li Beirut": {
      lyricist: "Joseph Harb (جوزيف حرب)",
      form: "Symphonic Elegy / Anthem (نشيد أوبرالي)",
      backstory: "Set by the Rahbani school over the Adagio movement of Joaquín Rodrigo's Concierto de Aranjuez, this deeply moving tribute to Beirut became an enduring symbol of resilience across the Arab world."
    },
    "Al-Rabie": {
      lyricist: "Mamoun El-Shenawy (مأمون الشناوي)",
      form: "Seasonal Tarab Suite (قصيدة غنائية)",
      backstory: "Composed and sung by Farid Al Atrash in 1949, 'Spring' showcases his virtuosic oud phrasing and multi-maqam storytelling across changing seasons and emotions."
    },
    "Ahwak": {
      lyricist: "Hussein El-Sayed (حسين السيد)",
      form: "Romantic Cinema Song (أغنية سينمائية)",
      backstory: "Composed by Mohammed Abdelwahab for the 1953 film 'Banat El-Yom', its intimate guitar-and-string opening helped define modern Egyptian romantic song."
    },
    "Qareat Al-Fingan": {
      lyricist: "Nizar Qabbani (نزار قباني)",
      form: "Dramatic Narrative Qasida (قصيدة درامية)",
      backstory: "Abdelhalim Hafez's final studio and concert triumph (1976), composed by Mohammed El-Mougi, dramatizes a fortune-teller's prophecy through sweeping modulations across Nahawand, Rast, and Saba."
    },
    "Ya Bent Ennas": {
      lyricist: "Ahmed Tayeb El Alj (أحمد الطيب العلج)",
      form: "Modern Moroccan Tarab (الأغنية المغربية العصرية)",
      backstory: "Composed by Abdeslam Amer, this cornerstone of Moroccan modern song pairs Ahmed Tayeb El Alj's poetic Moroccan Darija with Abdelhadi Belkhayat's rich baritone and lush orchestral strings."
    },
    "Marsoul El Hob": {
      lyricist: "Ali El Haddani (علي الحداني)",
      form: "Modern Moroccan Tarab (الأغنية المغربية العصرية)",
      backstory: "Composed and performed by Abdelwahab Doukkali, 'Messenger of Love' is revered across North Africa for its unforgettable oud-and-string dialogue and poetic finesse."
    },
    "Rahila": {
      lyricist: "Abderrahim El-Masmoudi (عبد الرحيم المسمودي)",
      form: "Moroccan Romantic Tarab (طرب مغربي)",
      backstory: "Composed by Abdeslam Amer for Mohammed El Hayani, 'Rahila' remains one of the most iconic ballads in Moroccan musical history, celebrated for its soaring emotional climax."
    },
    "Jrit W Jarit": {
      lyricist: "Ali El Haddani (علي الحداني)",
      form: "Moroccan Classical Ballad (الأغنية المغربية العصرية)",
      backstory: "Composed by Abdelkader Rachdi, Naima Samih's unmistakable raspy, deeply soulful timbre turned 'Jrit W Jarit' into a timeless anthem across the Maghreb and Middle East."
    },
    "Tamally Ma'ak": {
      lyricist: "Ahmed Ali Moussa (أحمد علي موسى)",
      form: "Mediterranean Latin-Arabic Pop (بوب شرقي)",
      backstory: "Released in 2000 with music by Sherif Tag and arrangement by Tarek Madkour, 'Always With You' fused Spanish acoustic guitar with Maqam Kurd, becoming one of the most covered Arabic songs worldwide."
    },
    "Ana Wa Laila": {
      lyricist: "Hassan Al-Marwani (حسن المرواني)",
      form: "Modern Classical Qasida (قصيدة فصحى حديثة)",
      backstory: "Composed and sung by Kazem Al Saher, this dramatic poetic monologue in Classical Arabic earned international acclaim and revitalized the sung Qasida for modern audiences."
    },
    "Zourouni Kol Sana Marra": {
      lyricist: "Younis Al-Qadi (يونس القاضي)",
      form: "Nahda Folk-Classical Air (طقطوقة نهضوية)",
      backstory: "Composed by Sayed Darwish in the early 20th century, this radiant melody in Maqam Ajam exemplifies the Egyptian musical renaissance (Al-Nahda) with direct, heartfelt simplicity."
    },
    "Fog El Nakhal": {
      lyricist: "Traditional Iraqi Folk (تراث عراقي)",
      form: "Baghdadi Maqam & Pasta (مقام عراقي وبستة)",
      backstory: "Immortalized by Nathem Al-Ghazali, this beloved Iraqi folk song in Maqam Hijaz bridges classical Baghdadi vocal improvisation with an infectious communal refrain."
    }
  };

  function getArtistName() {
    const h1 = document.querySelector("header h1");
    if (!h1) return "";
    return (h1.textContent || "").split("—")[0].trim();
  }

  function detectMaqamProfile(maqamStr) {
    const lower = (maqamStr || "").toLowerCase();
    for (const key of Object.keys(MAQAM_PROFILES)) {
      if (lower.includes(key.replace("_", " ")) || lower.includes(key)) {
        return MAQAM_PROFILES[key];
      }
    }
    return {
      family: `${maqamStr || "Classical"} Modal Tradition`,
      ethos: "Expressive modal framework balancing characteristic tetrachord intervals with lyrical ornamentation.",
      sayr: "Establishes the lower tetrachord around the tonic before pivoting through the 4th/5th Ghammaz into upper modal colors.",
      rhythmHint: "Adaptable across classical Arabic Iqa'at depending on tempo and lyrical phrasing."
    };
  }

  function detectEraContext(yearVal) {
    const y = parseInt(yearVal, 10);
    if (!y || isNaN(y)) return "Classic Arabic & Regional Repertoire";
    if (y < 1940) return `Nahda & Early Recording Era (${y}) — Acoustic takht intimacy, modal improvisation, and poetic clarity.`;
    if (y < 1960) return `Mid-Century Cinema & Radio Era (${y}) — Golden age of orchestral introductions, film musicals, and lyrical tarab.`;
    if (y < 1980) return `High Golden Age of Tarab & Modern Song (${y}) — Lush string sections, rich modal modulations, and landmark poetic collaborations.`;
    if (y < 2000) return `Late 20th-Century Synthesis (${y}) — Blending classic maqam phrasing with synthesizers, electric bass, and contemporary arrangements.`;
    return `Modern Pan-Arab & Mediterranean Era (${y}) — Studio-crafted arrangements pairing traditional maqam melodies with contemporary global rhythms.`;
  }

  function detectFormAndLyricist(song, curated) {
    if (curated) {
      return { lyricist: curated.lyricist, form: curated.form };
    }
    const notes = song.notes || "";
    let form = "Lyrical Arabic Song (أغنية طربية)";
    if (/qasida|poem|fusha|ode/i.test(notes)) form = "Classical Arabic Qasida (قصيدة فصحى)";
    else if (/muwashshah/i.test(notes)) form = "Muwashshah (موشح أندلسي / مشرقي)";
    else if (/mawal|mawwal|ataba|mijana/i.test(notes)) form = "Vocal Improvisation & Folk Air (موال / عتابا)";
    else if (/dawr|adwar/i.test(notes)) form = "Classical Dawr (دور غنائي)";
    else if (/folk|traditional|shaabi|wedding/i.test(notes)) form = "Folk & Traditional Repertoire (تراث شعبي)";
    else if (/patriot|anthem|national|beirut|lebanon|baghdad|morocco|egypt/i.test(notes)) form = "Patriotic & Cultural Anthem (نشيد وطني)";

    // Try extracting lyricist hints like "Lyrics by X" or "Poem by X"
    const match = notes.match(/(?:lyrics|poem|words|written)\s+by\s+([^.,;]+)/i);
    const lyricist = match ? match[1].trim() : "See liner notes / archive lookup below";
    return { lyricist, form };
  }

  function injectSongDossier() {
    const detailsEl = document.getElementById("songDetails");
    if (!detailsEl || typeof currentSong === "undefined" || !currentSong) return;
    if (detailsEl.querySelector(".maqam-dossier-wrap")) return;

    const artist = getArtistName();
    const curated = CURATED_STORIES[currentSong.title] || null;
    const profile = detectMaqamProfile(currentSong.maqam);
    const eraText = detectEraContext(currentSong.year);
    const meta = detectFormAndLyricist(currentSong, curated);

    const noteStorageKey = `maqam_liner_note_${artist}_${currentSong.title}`;
    const savedLinerNote = localStorage.getItem(noteStorageKey) || "";

    const arQueryPart = currentSong.ar ? ` ${currentSong.ar}` : "";
    const lyricsQuery = encodeURIComponent(`كلمات اغنية ${currentSong.ar || currentSong.title} ${artist}`);
    const meaningQuery = encodeURIComponent(`${artist} ${currentSong.title}${arQueryPart} lyrics english translation meaning`);
    const wikiQuery = encodeURIComponent(`${artist} ${currentSong.title} song wikipedia`);

    const wrap = document.createElement("div");
    wrap.className = "maqam-dossier-wrap";
    wrap.style.cssText =
      "margin-top:12px;padding-top:12px;border-top:1px solid #2a2f3d;display:flex;flex-direction:column;gap:10px;";

    // Header bar with toggle & quick reference links
    const headerBar = document.createElement("div");
    headerBar.style.cssText = "display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    const isExpandedDefault = localStorage.getItem("maqam_dossier_open") !== "false";
    toggleBtn.textContent = isExpandedDefault
      ? "📖 Hide Song Story, Lyrics & Maqam Context"
      : "📖 Show Song Story, Lyrics & Maqam Context";
    toggleBtn.style.cssText =
      "background:#232836;color:#f3d576;border:1px solid #2a2f3d;padding:6px 12px;border-radius:6px;font-size:0.83rem;font-weight:600;cursor:pointer;";

    const linkGroup = document.createElement("div");
    linkGroup.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";

    const refLinks = [
      { label: "📜 Arabic Lyrics (كلمات)", url: `https://www.google.com/search?q=${lyricsQuery}` },
      { label: "🌐 Translation & Meaning", url: `https://www.google.com/search?q=${meaningQuery}` },
      { label: "🏛️ Song History", url: `https://www.google.com/search?q=${wikiQuery}` }
    ];

    refLinks.forEach((item) => {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label;
      a.style.cssText =
        "background:#12151e;color:#e6e8f0;border:1px solid #2a2f3d;text-decoration:none;font-size:0.78rem;padding:5px 10px;border-radius:6px;transition:0.15s;";
      a.onmouseover = () => (a.style.borderColor = "#d4af37");
      a.onmouseout = () => (a.style.borderColor = "#2a2f3d");
      linkGroup.appendChild(a);
    });

    headerBar.appendChild(toggleBtn);
    headerBar.appendChild(linkGroup);

    // Collapsible Drawer Body
    const body = document.createElement("div");
    body.style.cssText = `display:${isExpandedDefault ? "grid" : "none"};grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;background:#12151e;border:1px solid #2a2f3d;border-radius:8px;padding:14px;font-size:0.84rem;line-height:1.55;`;

    // Left Column: Historical & Poetic Background
    const leftCol = document.createElement("div");
    leftCol.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    leftCol.innerHTML = `
      <div style="color:#f3d576;font-weight:700;font-size:0.86rem;">🏛️ Song Background & Poetic Form</div>
      <div><span style="color:#8b92a5;">Form:</span> <strong style="color:#e6e8f0;">${meta.form}</strong></div>
      <div><span style="color:#8b92a5;">Poet / Lyricist:</span> <span style="color:#e6e8f0;">${meta.lyricist}</span></div>
      <div><span style="color:#8b92a5;">Era Context:</span> <span style="color:#cbd5e1;">${eraText}</span></div>
      ${
        curated
          ? `<div style="margin-top:4px;padding:8px 10px;background:rgba(212,175,55,0.08);border-left:3px solid #d4af37;border-radius:4px;color:#e6e8f0;">${curated.backstory}</div>`
          : currentSong.notes
          ? `<div style="margin-top:4px;padding:8px 10px;background:#181b24;border-left:3px solid #3b82f6;border-radius:4px;color:#cbd5e1;">${currentSong.notes}</div>`
          : ""
      }
    `;

    // Right Column: Maqam Ethos & Melodic Path (Sayr)
    const rightCol = document.createElement("div");
    rightCol.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    rightCol.innerHTML = `
      <div style="color:#6ee7b7;font-weight:700;font-size:0.86rem;">🎼 Maqam Character & Sayr (${currentSong.maqam})</div>
      <div><span style="color:#8b92a5;">Modal Family:</span> <strong style="color:#e6e8f0;">${profile.family}</strong></div>
      <div><span style="color:#8b92a5;">Emotional Ethos:</span> <span style="color:#cbd5e1;">${profile.ethos}</span></div>
      <div><span style="color:#8b92a5;">Melodic Path (Sayr):</span> <span style="color:#cbd5e1;">${profile.sayr}</span></div>
      <div><span style="color:#8b92a5;">Typical Iqa'at:</span> <span style="color:#93c5fd;">${profile.rhythmHint}</span></div>
    `;

    // Full-width Bottom Section: Custom Liner Notes / Lyrics Pad
    const notesBox = document.createElement("div");
    notesBox.style.cssText =
      "grid-column:1 / -1;border-top:1px solid #2a2f3d;padding-top:10px;display:flex;flex-direction:column;gap:6px;";

    const notesHeader = document.createElement("div");
    notesHeader.style.cssText = "display:flex;justify-content:space-between;align-items:center;";
    notesHeader.innerHTML = `<span style="color:#8b92a5;font-size:0.8rem;font-weight:600;">✍️ Personal Liner Notes / Favorite Lyric Stanza (Auto-Saved)</span>`;

    const savedBadge = document.createElement("span");
    savedBadge.style.cssText = "font-size:0.75rem;color:#10b981;opacity:0;transition:opacity 0.25s;";
    savedBadge.textContent = "✓ Saved";
    notesHeader.appendChild(savedBadge);

    const textarea = document.createElement("textarea");
    textarea.rows = 2;
    textarea.placeholder =
      "Add Arabic verses, translation, modulation timestamps (e.g., 'Shifts to Hijaz at 02:40'), or personal performance notes...";
    textarea.value = savedLinerNote;
    textarea.style.cssText =
      "width:100%;background:#181b24;color:#e6e8f0;border:1px solid #2a2f3d;border-radius:6px;padding:8px 10px;font-family:inherit;font-size:0.82rem;resize:vertical;";

    textarea.addEventListener("input", function () {
      const val = this.value;
      if (val.trim()) {
        localStorage.setItem(noteStorageKey, val);
      } else {
        localStorage.removeItem(noteStorageKey);
      }
      savedBadge.style.opacity = "1";
      clearTimeout(textarea._saveTimeout);
      textarea._saveTimeout = setTimeout(() => {
        savedBadge.style.opacity = "0";
      }, 1200);
    });

    notesBox.appendChild(notesHeader);
    notesBox.appendChild(textarea);

    body.appendChild(leftCol);
    body.appendChild(rightCol);
    body.appendChild(notesBox);

    toggleBtn.onclick = function () {
      const currentlyOpen = body.style.display !== "none";
      if (currentlyOpen) {
        body.style.display = "none";
        toggleBtn.textContent = "📖 Show Song Story, Lyrics & Maqam Context";
        localStorage.setItem("maqam_dossier_open", "false");
      } else {
        body.style.display = "grid";
        toggleBtn.textContent = "📖 Hide Song Story, Lyrics & Maqam Context";
        localStorage.setItem("maqam_dossier_open", "true");
      }
    };

    wrap.appendChild(headerBar);
    wrap.appendChild(body);
    detailsEl.appendChild(wrap);
  }

  function installDossierHook() {
    if (typeof window.renderDetails === "function") {
      const origRenderDetails = window.renderDetails;
      window.renderDetails = function () {
        origRenderDetails.apply(this, arguments);
        injectSongDossier();
      };
    }
    injectSongDossier();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installDossierHook);
  } else {
    installDossierHook();
  }
})();
