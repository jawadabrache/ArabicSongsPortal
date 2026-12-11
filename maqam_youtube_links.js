/**
 * maqam_youtube_links.js
 * Drop-in YouTube Reference Button & Verified Direct-Video Registry Plugin
 * Automatically adds a "▶ Watch on YouTube" button to every song card across all 35 Artist Maqam Keyboard HTML files.
 * Uses verified direct YouTube watch URLs when registered and falls back cleanly to exact-match YouTube search links.
 */
(function () {
  if (window.__MAQAM_YOUTUBE_LOADED__) return;
  window.__MAQAM_YOUTUBE_LOADED__ = true;

  // Verified direct YouTube video IDs from live search results (expandable anytime via the Pin button)
  const DIRECT_VIDEO_IDS = {
    // Umm Kulthum
    "Enta Omri": "XPGHpBOt5sE",
    "Al-Atlal": "UevFQqsdoLs",
    "Alf Leila Wa Leila": "mQZoRwIZIwg",
    // Amr Diab
    "Tamally Ma'ak": "CbZcq6TWIXw",
    "Nour El-Ain (Habibi)": "KLJA-srM_yM",
    // Kazem Al Saher
    "Ana Wa Laila": "GNh7hpUZstU",
    // Abdelhadi Belkhayat
    "Ya Bent Ennas": "KLpyFKugvK0",
    // Abdelwahab Doukkali
    "Marsoul El Hob": "kjG2JC6G09g"
  };

  function getArtistName() {
    const h1 = document.querySelector("header h1");
    if (!h1) return "";
    const text = h1.textContent || "";
    return text.split("—")[0].trim();
  }

  function buildYouTubeTarget(song) {
    const artist = getArtistName();
    const arPart = song.ar ? ` ${song.ar}` : "";
    const query = `${artist} ${song.title}${arPart}`.trim();
    const searchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

    // 1. Check custom user-saved override first
    const customKey = `maqam_yt_${artist}_${song.title}`;
    const savedCustom = localStorage.getItem(customKey);
    if (savedCustom) {
      return {
        url: savedCustom,
        searchUrl: searchUrl,
        isDirect: true,
        label: "▶ Watch Saved YouTube Video"
      };
    }

    // 2. Check verified direct ID registry
    const directId = DIRECT_VIDEO_IDS[song.title];
    if (directId) {
      return {
        url: `https://www.youtube.com/watch?v=${directId}`,
        searchUrl: searchUrl,
        isDirect: true,
        label: "▶ Watch on YouTube"
      };
    }

    // 3. Fallback to exact English + Arabic YouTube query for all 885 songs
    return {
      url: searchUrl,
      searchUrl: searchUrl,
      isDirect: false,
      label: "▶ Find & Play on YouTube"
    };
  }

  function injectYouTubeButton() {
    const detailsEl = document.getElementById("songDetails");
    if (!detailsEl || typeof currentSong === "undefined" || !currentSong) return;
    if (detailsEl.querySelector(".maqam-yt-bar")) return;

    const target = buildYouTubeTarget(currentSong);
    const artist = getArtistName();
    const customKey = `maqam_yt_${artist}_${currentSong.title}`;

    const bar = document.createElement("div");
    bar.className = "maqam-yt-bar";
    bar.style.cssText =
      "display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;padding-top:12px;border-top:1px solid #2a2f3d;";

    const leftGroup = document.createElement("div");
    leftGroup.style.cssText = "display:flex;flex-wrap:wrap;align-items:center;gap:8px;";

    const watchBtn = document.createElement("a");
    watchBtn.href = target.url;
    watchBtn.target = "_blank";
    watchBtn.rel = "noopener noreferrer";
    watchBtn.textContent = target.label;
    watchBtn.style.cssText =
      "display:inline-flex;align-items:center;gap:6px;background:#dc2626;color:#ffffff;text-decoration:none;font-weight:600;font-size:0.84rem;padding:7px 14px;border-radius:6px;transition:0.15s;";
    watchBtn.onmouseover = () => (watchBtn.style.background = "#ef4444");
    watchBtn.onmouseout = () => (watchBtn.style.background = "#dc2626");

    leftGroup.appendChild(watchBtn);

    if (target.isDirect && target.searchUrl) {
      const altSearch = document.createElement("a");
      altSearch.href = target.searchUrl;
      altSearch.target = "_blank";
      altSearch.rel = "noopener noreferrer";
      altSearch.textContent = "Other Versions";
      altSearch.title = "Search alternate live or studio recordings on YouTube";
      altSearch.style.cssText =
        "display:inline-flex;align-items:center;background:#232836;color:#e6e8f0;border:1px solid #2a2f3d;text-decoration:none;font-size:0.8rem;padding:6px 11px;border-radius:6px;";
      leftGroup.appendChild(altSearch);
    }

    const pinBtn = document.createElement("button");
    pinBtn.type = "button";
    pinBtn.textContent = "🔗 Pin Custom YouTube URL";
    pinBtn.title = "Paste your favorite YouTube link for this song to save it permanently";
    pinBtn.style.cssText =
      "background:#12151e;color:#8b92a5;border:1px solid #2a2f3d;font-size:0.78rem;padding:6px 10px;border-radius:6px;cursor:pointer;";
    pinBtn.onclick = function () {
      const existing = localStorage.getItem(customKey) || "";
      const input = prompt(
        `Paste a direct YouTube URL for "${currentSong.title}" (leave blank to reset):`,
        existing
      );
      if (input === null) return;
      const trimmed = input.trim();
      if (trimmed) {
        localStorage.setItem(customKey, trimmed);
      } else {
        localStorage.removeItem(customKey);
      }
      bar.remove();
      injectYouTubeButton();
    };

    bar.appendChild(leftGroup);
    bar.appendChild(pinBtn);
    detailsEl.appendChild(bar);
  }

  function installYouTubeHook() {
    if (typeof window.renderDetails === "function") {
      const origRenderDetails = window.renderDetails;
      window.renderDetails = function () {
        origRenderDetails.apply(this, arguments);
        injectYouTubeButton();
      };
    }
    injectYouTubeButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installYouTubeHook);
  } else {
    installYouTubeHook();
  }
})();
