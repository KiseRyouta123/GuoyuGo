// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Mesin Utama Aplikasi (app.js)
   Simpan di Acode dengan nama persis: app.js (sejajar dengan index.html)
   Fitur: Peta Section/Unit/Lesson, Kunci Pinyin & Bopomofo Adaptif (Section 2+),
          Mastery Engine 3 Syarat, Kosakata + SRS Leitner, Tab Bopomofo + Tulis,
          Laporan Evaluasi AI, Migrasi Progres v3 -> v4, & Auto-Fix Diagnostik.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY = "guoyugo_tw_state_v4";
  const LEGACY_KEY_V3 = "guoyugo_tw_state_v3";
  const SRS_INTERVAL_DAYS = [0, 1, 3, 7, 14, 30];
  const PATH_OFFSETS = [0, 1, 2, 1, 0, -1, -2, -1];

  // =========================================================================
  // 1. STATE & PENYIMPANAN LOKAL (AMAN & MIGRASI OTOMATIS DARI V3)
  // =========================================================================
  function createDefaultState() {
    return {
      version: 4,
      activeTab: "learn",
      activeSectionId: "sec1",
      activeBopoSubtab: "zhuyin",
      completedLessons: {},          // { lessonId: { count, bestAccuracy, lastAt } }
      unlockedSections: { sec1: true },
      sectionExamsPassed: {},        // { secId: { score, passedAt } }
      adaptiveUnlockedUnits: {},     // { unitId: true } -> khusus Section 2+
      srs: {},                       // { itemId: { box: 1..5, nextReview: ms, seen, wrong } }
      bopomofoMastery: {},           // { symId: 0..100 }
      customPhrases: [],             // [{ id, traditional, pinyin, zhuyin, meaning, note, createdAt }]
      stats: {
        sessionsCompleted: 0,
        firstTryCorrect: 0,
        firstTryTotal: 0,
        unitStats: {},               // { unitId: { correct, total } }
        phraseMistakes: {},          // { phraseId: count }
        bopoMistakes: {},            // { symId: count }
        adaptiveUnlockCount: 0
      },
      settings: {
        showPinyin: true,
        showZhuyin: true,
        darkMode: false,
        speechRate: 0.95
      }
    };
  }

  function safeParseJSON(raw) {
    try {
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function migrateFromV3(legacy, target) {
    if (!legacy || typeof legacy !== "object") return target;
    try {
      if (Array.isArray(legacy.completedLessons)) {
        legacy.completedLessons.forEach(function (id) {
          if (id) target.completedLessons[id] = { count: 1, bestAccuracy: 90, lastAt: Date.now() };
        });
      } else if (legacy.completedLessons && typeof legacy.completedLessons === "object") {
        Object.keys(legacy.completedLessons).forEach(function (id) {
          if (legacy.completedLessons[id]) {
            target.completedLessons[id] = { count: 1, bestAccuracy: 90, lastAt: Date.now() };
          }
        });
      }
      if (legacy.srs && typeof legacy.srs === "object") {
        Object.keys(legacy.srs).forEach(function (id) {
          const item = legacy.srs[id];
          if (item && typeof item === "object") {
            target.srs[id] = {
              box: clampNum(item.box || 1, 1, 5),
              nextReview: Number(item.nextReview || Date.now()),
              seen: Number(item.seen || 1),
              wrong: Number(item.wrong || 0)
            };
          }
        });
      }
      if (Array.isArray(legacy.customPhrases)) {
        target.customPhrases = legacy.customPhrases.filter(function (p) {
          return p && p.traditional && p.meaning;
        });
      }
      if (legacy.settings && typeof legacy.settings === "object") {
        if (typeof legacy.settings.showPinyin === "boolean") target.settings.showPinyin = legacy.settings.showPinyin;
        if (typeof legacy.settings.showZhuyin === "boolean") target.settings.showZhuyin = legacy.settings.showZhuyin;
        if (typeof legacy.settings.darkMode === "boolean") target.settings.darkMode = legacy.settings.darkMode;
      }
      if (typeof legacy.showPinyin === "boolean") target.settings.showPinyin = legacy.showPinyin;
    } catch (e) {
      logErr("Migrasi v3", e.message);
    }
    return target;
  }

  function sanitizeState(raw) {
    const base = createDefaultState();
    if (!raw || typeof raw !== "object") return base;
    const s = Object.assign({}, base, raw);
    s.version = 4;
    s.completedLessons = (raw.completedLessons && typeof raw.completedLessons === "object") ? raw.completedLessons : {};
    s.unlockedSections = Object.assign({ sec1: true }, raw.unlockedSections || {});
    s.sectionExamsPassed = (raw.sectionExamsPassed && typeof raw.sectionExamsPassed === "object") ? raw.sectionExamsPassed : {};
    s.adaptiveUnlockedUnits = (raw.adaptiveUnlockedUnits && typeof raw.adaptiveUnlockedUnits === "object") ? raw.adaptiveUnlockedUnits : {};
    s.srs = (raw.srs && typeof raw.srs === "object") ? raw.srs : {};
    s.bopomofoMastery = (raw.bopomofoMastery && typeof raw.bopomofoMastery === "object") ? raw.bopomofoMastery : {};
    s.customPhrases = Array.isArray(raw.customPhrases) ? raw.customPhrases : [];
    s.stats = Object.assign({}, base.stats, raw.stats || {});
    s.stats.unitStats = (s.stats.unitStats && typeof s.stats.unitStats === "object") ? s.stats.unitStats : {};
    s.stats.phraseMistakes = (s.stats.phraseMistakes && typeof s.stats.phraseMistakes === "object") ? s.stats.phraseMistakes : {};
    s.stats.bopoMistakes = (s.stats.bopoMistakes && typeof s.stats.bopoMistakes === "object") ? s.stats.bopoMistakes : {};
    s.settings = Object.assign({}, base.settings, raw.settings || {});
    s.settings.speechRate = clampNum(Number(s.settings.speechRate || 0.95), 0.6, 1.25);
    return s;
  }

  function loadState() {
    try {
      const savedV4 = localStorage.getItem(STORAGE_KEY);
      if (savedV4) {
        return sanitizeState(safeParseJSON(savedV4));
      }
      const savedV3 = localStorage.getItem(LEGACY_KEY_V3);
      if (savedV3) {
        const migrated = migrateFromV3(safeParseJSON(savedV3), createDefaultState());
        localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
        return sanitizeState(migrated);
      }
    } catch (e) {
      logErr("Load Storage", e.message);
    }
    return createDefaultState();
  }

  let state = loadState();
  let vocabSearchQuery = "";
  let vocabFilter = "all";
  let activeSession = null;
  let activeWriterCtrl = null;
  let cachedVoices = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      logErr("Save Storage", e.message);
    }
  }

  // =========================================================================
  // 2. UTILITAS DASAR, ESCAPING & AUDIO ZH-TW
  // =========================================================================
  function clampNum(v, min, max) {
    return Math.max(min, Math.min(max, isNaN(v) ? min : v));
  }

  function logErr(type, msg, detail) {
    if (typeof window.guoyugoLog === "function") {
      window.guoyugoLog(type, msg, detail || "");
    }
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeChinese(str) {
    return String(str || "")
      .trim()
      .replace(/[\s，。？！、；：""''（）().,?!~～\-·]/g, "");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function showToast(msg) {
    const wrap = document.getElementById("toast-container");
    if (!wrap) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.2s ease";
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 220);
    }, 2300);
  }

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return [];
    cachedVoices = window.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    if (typeof window.speechSynthesis.onvoiceschanged !== "undefined") {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickTaiwanVoice() {
    const voices = cachedVoices.length ? cachedVoices : refreshVoices();
    if (!voices.length) return null;
    const exactTW = voices.find(function (v) {
      return /zh[-_]tw/i.test(v.lang);
    });
    if (exactTW) return exactTW;
    const anyTWName = voices.find(function (v) {
      return /taiwan|國語|繁體/i.test(v.name || "");
    });
    if (anyTWName) return anyTWName;
    const anyZH = voices.find(function (v) {
      return /^zh/i.test(v.lang);
    });
    return anyZH || null;
  }

  function speakTW(text, slow) {
    const clean = String(text || "").trim();
    if (!clean) return;
    if (!("speechSynthesis" in window)) {
      showToast("Audio tidak didukung di browser ini.");
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(clean);
      utt.lang = "zh-TW";
      const voice = pickTaiwanVoice();
      if (voice) utt.voice = voice;
      utt.rate = slow ? 0.62 : state.settings.speechRate;
      utt.pitch = 1;
      window.speechSynthesis.speak(utt);
    } catch (e) {
      logErr("TTS Audio", e.message);
      showToast("Gagal memutar audio zh-TW.");
    }
  }

  // =========================================================================
  // 3. AGREGASI DATA MODULAR (SECTIONS, UNITS, VOCAB, BOPOMOFO)
  // =========================================================================
  function getSections() {
    const raw = Array.isArray(window.GUOYUGO_SECTIONS) ? window.GUOYUGO_SECTIONS : [];
    const map = {};
    raw.forEach(function (sec) {
      if (sec && sec.id) map[sec.id] = sec;
    });
    const list = Object.keys(map).map(function (k) { return map[k]; });
    list.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    if (!list.length) {
      return [{
        id: "sec1",
        order: 1,
        title: "Section 1: Fondasi Taiwan",
        subtitle: "Sapaan harian, percakapan bertahan hidup, dan pola kalimat inti.",
        difficulty: 1,
        lockAids: false,
        minAccuracy: 80,
        minBopomofoPct: 60,
        examPassPct: 80,
        plannedUnits: 10
      }];
    }
    return list;
  }

  function getUnits(sectionId) {
    const raw = Array.isArray(window.GUOYUGO_UNITS) ? window.GUOYUGO_UNITS : [];
    const seen = {};
    const list = [];
    raw.forEach(function (u) {
      if (u && u.id && !seen[u.id]) {
        seen[u.id] = true;
        list.push(u);
      }
    });
    list.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    if (!sectionId) return list;
    return list.filter(function (u) {
      return (u.sectionId || "sec1") === sectionId;
    });
  }

  function getSectionById(secId) {
    return getSections().find(function (s) { return s.id === secId; }) || getSections()[0];
  }

  function getUnitById(unitId) {
    return getUnits().find(function (u) { return u.id === unitId; }) || null;
  }

  function getAllVocabAndPhrases() {
    const items = [];
    const seen = {};
    getUnits().forEach(function (u) {
      if (Array.isArray(u.vocab)) {
        u.vocab.forEach(function (v) {
          if (!v || !v.id || seen[v.id]) return;
          seen[v.id] = true;
          items.push(Object.assign({}, v, {
            kind: "vocab",
            unitId: u.id,
            unitOrder: u.order || 1,
            unitTitle: u.title
          }));
        });
      }
      if (Array.isArray(u.lessons)) {
        u.lessons.forEach(function (ls) {
          if (!Array.isArray(ls.phrases)) return;
          ls.phrases.forEach(function (p) {
            if (!p || !p.id || seen[p.id]) return;
            seen[p.id] = true;
            items.push(Object.assign({}, p, {
              kind: "phrase",
              unitId: u.id,
              unitOrder: u.order || 1,
              unitTitle: u.title,
              lessonId: ls.id
            }));
          });
        });
      }
    });
    state.customPhrases.forEach(function (cp) {
      if (!cp || !cp.id || seen[cp.id]) return;
      seen[cp.id] = true;
      items.push(Object.assign({}, cp, {
        kind: "custom",
        unitId: "custom",
        unitOrder: 999,
        unitTitle: "Frasa Kustom"
      }));
    });
    return items;
  }

  function getBopomofoGroups() {
    const data = window.GUOYUGO_BOPOMOFO;
    return (data && Array.isArray(data.groups)) ? data.groups : [];
  }

  function getAllBopomofoItems() {
    const out = [];
    getBopomofoGroups().forEach(function (g) {
      if (Array.isArray(g.items)) {
        g.items.forEach(function (it) {
          out.push(Object.assign({}, it, { groupId: g.id, tab: g.tab }));
        });
      }
    });
    return out;
  }

  function getCoreBopomofoItems() {
    return getAllBopomofoItems().filter(function (it) { return !!it.isCore; });
  }

  function getCoreBopomofoPercent() {
    const core = getCoreBopomofoItems();
    if (!core.length) return 0;
    let total = 0;
    core.forEach(function (it) {
      total += clampNum(Number(state.bopomofoMastery[it.id] || 0), 0, 100);
    });
    return Math.round(total / core.length);
  }

  // =========================================================================
  // 4. MASTERY ENGINE (3 SYARAT GABUNGAN) & KUNCI ADAPTIF SECTION 2+
  // =========================================================================
  function isUnitAidsLocked(unit) {
    if (!unit) return false;
    const sec = getSectionById(unit.sectionId || "sec1");
    if (!sec || !sec.lockAids) return false;
    return !state.adaptiveUnlockedUnits[unit.id];
  }

  function getSectionAccuracy(secId) {
    const units = getUnits(secId);
    let correct = 0;
    let total = 0;
    units.forEach(function (u) {
      const us = state.stats.unitStats[u.id];
      if (us) {
        correct += Number(us.correct || 0);
        total += Number(us.total || 0);
      }
    });
    if (total === 0) {
      if (state.stats.firstTryTotal > 0) {
        return Math.round((state.stats.firstTryCorrect / state.stats.firstTryTotal) * 100);
      }
      return 0;
    }
    return Math.round((correct / total) * 100);
  }

  function getSectionCompletion(secId) {
    const units = getUnits(secId);
    let totalLessons = 0;
    let doneLessons = 0;
    units.forEach(function (u) {
      (u.lessons || []).forEach(function (ls) {
        totalLessons++;
        if (state.completedLessons[ls.id]) doneLessons++;
      });
    });
    return {
      done: doneLessons,
      total: totalLessons,
      pct: totalLessons ? Math.round((doneLessons / totalLessons) * 100) : 0
    };
  }

  function evaluateSectionMastery(secId) {
    const sec = getSectionById(secId);
    const comp = getSectionCompletion(secId);
    const acc = getSectionAccuracy(secId);
    const bopoPct = getCoreBopomofoPercent();
    const minAcc = sec.minAccuracy || 80;
    const minBopo = sec.minBopomofoPct || 60;
    const examInfo = state.sectionExamsPassed[secId] || null;
    const lessonsOk = comp.total > 0 && comp.done >= comp.total;
    const accOk = acc >= minAcc;
    const bopoOk = bopoPct >= minBopo;
    const examOk = !!examInfo;
    const canTakeExam = lessonsOk && accOk && bopoOk;
    const readyForNext = lessonsOk && accOk && bopoOk && examOk;

    return {
      sec: sec,
      comp: comp,
      acc: acc,
      minAcc: minAcc,
      bopoPct: bopoPct,
      minBopo: minBopo,
      examInfo: examInfo,
      lessonsOk: lessonsOk,
      accOk: accOk,
      bopoOk: bopoOk,
      examOk: examOk,
      canTakeExam: canTakeExam,
      readyForNext: readyForNext
    };
  }

  function syncSectionUnlocks() {
    const sections = getSections();
    if (!sections.length) return;
    state.unlockedSections[sections[0].id] = true;
    for (let i = 0; i < sections.length - 1; i++) {
      const check = evaluateSectionMastery(sections[i].id);
      if (check.readyForNext) {
        state.unlockedSections[sections[i + 1].id] = true;
      }
    }
  }

  // =========================================================================
  // 5. RENDER INLINE RUBY (PINYIN & BOPOMOFO SEJAJAR PER KARAKTER)
  // =========================================================================
  function splitSyllablesFallback(text, pinyinStr, zhuyinStr) {
    const chars = Array.from(String(text || ""));
    const pyParts = String(pinyinStr || "").trim().split(/\s+/).filter(Boolean);
    const zyParts = String(zhuyinStr || "").trim().split(/\s+/).filter(Boolean);
    const dict = window.GUOYUGO_TOKEN_READINGS || {};
    let pIdx = 0;
    let zIdx = 0;
    const pyArr = [];
    const zyArr = [];

    chars.forEach(function (ch) {
      if (/[\u4e00-\u9fff]/.test(ch)) {
        const entry = dict[ch];
        pyArr.push(pyParts[pIdx] || (entry ? entry.py : ""));
        zyArr.push(zyParts[zIdx] || (entry ? entry.zy : ""));
        pIdx++;
        zIdx++;
      } else {
        pyArr.push("");
        zyArr.push("");
      }
    });
    return { chars: chars, pyArr: pyArr, zyArr: zyArr };
  }

  function renderRubyHtml(item, opts) {
    const options = opts || {};
    const text = String(item.traditional || item.text || "");
    const chars = Array.from(text);
    const showPy = options.forceHideAids ? false : (options.showPinyin !== undefined ? options.showPinyin : state.settings.showPinyin);
    const showZy = options.forceHideAids ? false : (options.showZhuyin !== undefined ? options.showZhuyin : state.settings.showZhuyin);
    const sizeCls = options.size === "lg" ? " is-lg" : (options.size === "sm" ? " is-sm" : "");
    const alignCls = options.left ? " is-left" : "";

    let pyArr = Array.isArray(item.pinyinChars) && item.pinyinChars.length === chars.length ? item.pinyinChars : null;
    let zyArr = Array.isArray(item.zhuyinChars) && item.zhuyinChars.length === chars.length ? item.zhuyinChars : null;
    if (!pyArr || !zyArr) {
      const fb = splitSyllablesFallback(text, item.pinyin, item.zhuyin);
      if (!pyArr) pyArr = fb.pyArr;
      if (!zyArr) zyArr = fb.zyArr;
    }

    const tokensHtml = chars.map(function (ch, idx) {
      const py = pyArr[idx] || "";
      const zy = zyArr[idx] || "";
      const pySpan = showPy ? '<span class="ruby-py">' + escapeHtml(py) + "</span>" : "";
      const zySpan = showZy ? '<span class="ruby-zy">' + escapeHtml(zy) + "</span>" : "";
      return (
        '<span class="ruby-token">' +
        pySpan +
        '<span class="ruby-hanzi' + sizeCls + '">' + escapeHtml(ch) + "</span>" +
        zySpan +
        "</span>"
      );
    }).join("");

    return '<div class="ruby-line' + alignCls + '">' + tokensHtml + "</div>";
  }

  function renderPlainTokenChip(tokenStr, forceHideAids) {
    const chars = Array.from(String(tokenStr || ""));
    const dict = window.GUOYUGO_TOKEN_READINGS || {};
    const pyArr = chars.map(function (ch) { return dict[ch] ? dict[ch].py : ""; });
    const zyArr = chars.map(function (ch) { return dict[ch] ? dict[ch].zy : ""; });
    return renderRubyHtml({
      traditional: tokenStr,
      pinyinChars: pyArr,
      zhuyinChars: zyArr
    }, { size: "sm", forceHideAids: forceHideAids });
  }

  // =========================================================================
  // 6. RENDER HEADER & NAVIGASI 4 TAB
  // =========================================================================
  function applyTheme() {
    document.body.classList.toggle("theme-dark", !!state.settings.darkMode);
  }

  function renderHeader() {
    syncSectionUnlocks();
    const sec = getSectionById(state.activeSectionId);
    const contextEl = document.getElementById("header-context");
    const masteryEl = document.getElementById("header-mastery-text");
    const aidBtn = document.getElementById("btn-header-aid");
    const aidIcon = document.getElementById("header-aid-icon");

    if (contextEl && sec) {
      const tabNames = {
        learn: sec.title.split(":")[0] + (sec.lockAids ? " • Adaptif" : " • Dasar"),
        vocab: "Bank Kosakata & SRS",
        bopomofo: "Aksara & Tulis ㄅㄆㄇㄈ",
        settings: "Pengaturan & Evaluasi"
      };
      contextEl.textContent = tabNames[state.activeTab] || sec.title;
    }

    if (masteryEl) {
      const comp = getSectionCompletion(state.activeSectionId);
      const bopo = getCoreBopomofoPercent();
      masteryEl.textContent = state.activeTab === "bopomofo" ? ("ㄅ " + bopo + "%") : (comp.pct + "%");
    }

    if (aidBtn && aidIcon) {
      const anyOn = state.settings.showPinyin || state.settings.showZhuyin;
      aidBtn.classList.toggle("is-off", !anyOn);
      if (state.settings.showPinyin && state.settings.showZhuyin) {
        aidIcon.textContent = "拼注";
      } else if (state.settings.showPinyin) {
        aidIcon.textContent = "拼";
      } else if (state.settings.showZhuyin) {
        aidIcon.textContent = "注";
      } else {
        aidIcon.textContent = "字";
      }
    }
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    saveState();

    document.querySelectorAll(".tab-view").forEach(function (secEl) {
      const match = secEl.getAttribute("data-view") === tabName;
      secEl.classList.toggle("is-active", match);
      secEl.hidden = !match;
    });

    document.querySelectorAll("#bottom-nav .nav-item").forEach(function (btn) {
      const match = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", match);
      if (match) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    renderHeader();
    renderCurrentTab();
  }

  function renderCurrentTab() {
    if (state.activeTab === "learn") renderLearnView();
    else if (state.activeTab === "vocab") renderVocabView();
    else if (state.activeTab === "bopomofo") renderBopomofoView();
    else if (state.activeTab === "settings") renderSettingsView();
  }

  // =========================================================================
  // 7. TAB 1: PETA BELAJAR KALIMAT (SECTION -> UNIT -> LESSON PATH)
  // =========================================================================
  function getFlatLessonOrder(secId) {
    const out = [];
    getUnits(secId).forEach(function (u) {
      (u.lessons || []).forEach(function (ls) {
        out.push({ unit: u, lesson: ls });
      });
    });
    return out;
  }

  function renderLearnView() {
    const container = document.getElementById("view-learn");
    if (!container) return;

    const sections = getSections();
    if (!sections.some(function (s) { return s.id === state.activeSectionId; })) {
      state.activeSectionId = sections[0].id;
    }

    const activeSec = getSectionById(state.activeSectionId);
    const isSecUnlocked = !!state.unlockedSections[activeSec.id];
    const units = getUnits(activeSec.id);
    const evalRes = evaluateSectionMastery(activeSec.id);
    const flat = getFlatLessonOrder(activeSec.id);

    // Tentukan lesson pertama yang belum selesai sebagai "current"
    let firstIncompleteIdx = flat.findIndex(function (entry) {
      return !state.completedLessons[entry.lesson.id];
    });
    if (firstIncompleteIdx === -1) firstIncompleteIdx = flat.length;

    let html = "";

    // Pemilih Section
    html += '<div class="section-switcher">';
    sections.forEach(function (sec) {
      const unlocked = !!state.unlockedSections[sec.id];
      const activeCls = sec.id === activeSec.id ? " is-active" : "";
      const lockCls = !unlocked ? " is-locked" : "";
      html +=
        '<button type="button" class="sec-pill' + activeCls + lockCls + '" data-action="select-section" data-sec="' + escapeHtml(sec.id) + '">' +
        (unlocked ? "" : "🔒 ") + escapeHtml(sec.title.split(":")[0]) +
        "</button>";
    });
    html += "</div>";

    // Kartu Ringkasan Section
    html +=
      '<div class="section-hero">' +
      '<div class="section-hero-top">' +
      '<div>' +
      '<div class="section-kicker">LEVEL ' + (activeSec.difficulty || 1) + (activeSec.lockAids ? " • KUNCI BANTUAN ADAPTIF" : " • BANTUAN BEBAS") + "</div>" +
      "<h2>" + escapeHtml(activeSec.title) + "</h2>" +
      "</div>" +
      '<button type="button" class="btn btn-sm btn-outline" data-action="open-mastery-modal">Syarat Naik</button>' +
      "</div>" +
      "<p>" + escapeHtml(activeSec.subtitle || "") + "</p>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + evalRes.comp.pct + '%"></div></div>' +
      '<div class="node-sub" style="text-align:left;margin-top:6px;">' +
      evalRes.comp.done + "/" + evalRes.comp.total + " Lesson selesai • Akurasi: " + evalRes.acc + "% • Bopomofo Inti: " + evalRes.bopoPct + "%" +
      (activeSec.plannedUnits ? " • Target Section: " + activeSec.plannedUnits + " Unit" : "") +
      "</div>" +
      "</div>";

    if (!isSecUnlocked) {
      const prevIdx = sections.findIndex(function (s) { return s.id === activeSec.id; }) - 1;
      const prevSec = prevIdx >= 0 ? sections[prevIdx] : sections[0];
      html +=
        '<div class="section-gate">' +
        '<span class="gate-kicker">🔒 Section Terkunci</span>' +
        '<h3 class="gate-title">' + escapeHtml(activeSec.title) + "</h3>" +
        '<p class="gate-desc">Selesaikan semua syarat di <strong>' + escapeHtml(prevSec.title) + "</strong> terlebih dahulu agar Section ini terbuka otomatis.</p>" +
        '<button type="button" class="btn btn-primary" data-action="select-section" data-sec="' + escapeHtml(prevSec.id) + '">Kembali ke ' + escapeHtml(prevSec.title.split(":")[0]) + "</button>" +
        "</div>";
      container.innerHTML = html;
      return;
    }

    if (!units.length) {
      html +=
        '<div class="future-card">' +
        '<div class="future-icon">國</div>' +
        '<h3 class="card-title">Materi Section Ini Siap Ditambahkan</h3>' +
        '<p class="card-sub">Unggah file materi baru (misalnya <code>materi-sec2-unit1.js</code>) dan sambungkan 1 baris di <code>index.html</code> untuk mengisi unit di Section ini.</p>' +
        "</div>";
      container.innerHTML = html;
      return;
    }

    // Daftar Unit + Winding Path Nodes
    let flatCursor = 0;
    units.forEach(function (unit) {
      const theme = unit.color || "emerald";
      const unitAidLocked = isUnitAidsLocked(unit);
      const unitLessons = unit.lessons || [];
      const unitStartIdx = flatCursor;
      const unitAllLocked = unitLessons.length > 0 && unitStartIdx > firstIncompleteIdx;

      html += '<div class="unit-block">';
      html +=
        '<div class="unit-banner theme-' + escapeHtml(theme) + '">' +
        '<div class="unit-banner-main">' +
        '<div class="unit-kicker">' + escapeHtml(activeSec.title.split(":")[0]) + ", UNIT " + escapeHtml(unit.order) + "</div>" +
        '<h3 class="unit-title">' + escapeHtml(unit.title.replace(/^Unit\s+\d+:\s*/i, "")) + "</h3>" +
        '<p class="unit-subtitle">' + escapeHtml(unit.subtitle || "") + "</p>" +
        (activeSec.lockAids
          ? '<span class="unit-aid-tag">' + (unitAidLocked ? "🔒 Pinyin & Bopomofo Terkunci (Adaptif)" : "🔓 Bantuan Terbuka untuk Unit Ini") + "</span>"
          : "") +
        "</div>" +
        '<button type="button" class="unit-guidebook-btn" data-action="open-guidebook" data-unit="' + escapeHtml(unit.id) + '" aria-label="Buka Guidebook Unit">' +
        '<span style="font-size:20px;">📖</span><span>Panduan</span>' +
        "</button>" +
        "</div>";

      // Jika seluruh unit masih terkunci, tawarkan tombol Jump Here? ala Duolingo
      if (unitAllLocked) {
        html +=
          '<div class="jump-unit-wrap">' +
          '<button type="button" class="btn btn-sm btn-outline" data-action="jump-unit" data-unit="' + escapeHtml(unit.id) + '">⚡ Loncat ke Unit ' + escapeHtml(unit.order) + " (Jump Here?)</button>" +
          "</div>";
      }

      html += '<div class="path-track">';
      unitLessons.forEach(function (ls, lIdx) {
        const globalIdx = flatCursor++;
        const doneObj = state.completedLessons[ls.id];
        const isDone = !!doneObj;
        const isCurrent = globalIdx === firstIncompleteIdx;
        const isLocked = globalIdx > firstIncompleteIdx && !isDone;
        const offsetVal = PATH_OFFSETS[lIdx % PATH_OFFSETS.length];
        const offsetCls = offsetVal < 0 ? ("path-offset-neg" + Math.abs(offsetVal)) : ("path-offset-" + offsetVal);
        const stateCls = isDone ? "is-completed" : (isCurrent ? "is-current" : "is-locked");
        const icon = isDone ? "★" : (isLocked ? "🔒" : "▶");

        html += '<div class="path-row ' + offsetCls + '">';
        html +=
          '<button type="button" class="node-btn ' + stateCls + '" data-action="start-lesson" data-unit="' + escapeHtml(unit.id) + '" data-lesson="' + escapeHtml(ls.id) + '"' +
          (isLocked ? " disabled" : "") + ">" +
          (isCurrent ? '<span class="node-pill-start">MULAI</span>' : "") +
          "<span>" + icon + "</span>" +
          "</button>";
        html += '<div class="node-caption">' + escapeHtml(ls.title) + "</div>";
        html += '<div class="node-sub">' + (ls.phrases ? ls.phrases.length : 0) + " frasa" + (doneObj ? " • Terbaik " + (doneObj.bestAccuracy || 100) + "%" : "") + "</div>";
        html += "</div>";
      });
      html += "</div>";
      html += "</div>";
    });

    // Gerbang Naik Section (Mastery Engine + Ujian Akhir Section)
    const nextSecIdx = sections.findIndex(function (s) { return s.id === activeSec.id; }) + 1;
    const nextSec = nextSecIdx < sections.length ? sections[nextSecIdx] : null;
    html +=
      '<div class="section-gate">' +
      '<span class="gate-kicker">' + (evalRes.readyForNext ? "✅ SIAP NAIK LEVEL" : "🎯 GERBANG AKHIR " + escapeHtml(activeSec.title.split(":")[0])) + "</span>" +
      '<h3 class="gate-title">' + (nextSec ? escapeHtml(nextSec.title) : "Ujian Kelulusan Section") + "</h3>" +
      '<p class="gate-desc">' + (nextSec ? escapeHtml(nextSec.subtitle) : "Uji seluruh materi Taiwan yang sudah kamu pelajari.") + "</p>" +
      '<div class="req-list">' +
      renderReqRow("Semua Lesson Terbuka Selesai", evalRes.comp.done + "/" + evalRes.comp.total, evalRes.lessonsOk) +
      renderReqRow("Akurasi Rata-rata ≥ " + evalRes.minAcc + "%", evalRes.acc + "%", evalRes.accOk) +
      renderReqRow("Penguasaan 37 Zhuyin ≥ " + evalRes.minBopo + "%", evalRes.bopoPct + "%", evalRes.bopoOk) +
      renderReqRow("Lulus Ujian Akhir Section (≥ " + (activeSec.examPassPct || 80) + "%)", evalRes.examOk ? ("Lulus (" + evalRes.examInfo.score + "%)") : "Belum", evalRes.examOk) +
      "</div>";

    if (evalRes.readyForNext && nextSec) {
      html += '<button type="button" class="btn btn-primary btn-block" data-action="select-section" data-sec="' + escapeHtml(nextSec.id) + '">Lanjut ke ' + escapeHtml(nextSec.title.split(":")[0]) + " →</button>";
    } else {
      html +=
        '<button type="button" class="btn ' + (evalRes.canTakeExam ? "btn-primary" : "btn-outline") + ' btn-block" data-action="start-section-exam" data-sec="' + escapeHtml(activeSec.id) + '">' +
        (evalRes.canTakeExam ? "🏆 Mulai Ujian Akhir Section" : "📝 Coba Ujian Akhir Section (Penuhi 3 Syarat di Atas)") +
        "</button>";
    }
    html += "</div>";

    container.innerHTML = html;
  }

  function renderReqRow(label, statusText, isOk) {
    return (
      '<div class="req-row">' +
      "<span>" + (isOk ? "✅ " : "⏳ ") + escapeHtml(label) + "</span>" +
      '<span class="req-badge ' + (isOk ? "is-ok" : "is-wait") + '">' + escapeHtml(statusText) + "</span>" +
      "</div>"
    );
  }

  // =========================================================================
  // 8. TAB 2: KOSAKATA, SRS LEITNER & TAMBAH FRASA KUSTOM
  // =========================================================================
  function getDueSrsItems(allItems) {
    const now = Date.now();
    return allItems.filter(function (it) {
      const rec = state.srs[it.id];
      return rec && rec.nextReview <= now;
    });
  }

  function renderVocabView() {
    const container = document.getElementById("view-vocab");
    if (!container) return;

    const allItems = getAllVocabAndPhrases();
    const dueItems = getDueSrsItems(allItems);
    const masteredCount = allItems.filter(function (it) {
      const rec = state.srs[it.id];
      return rec && rec.box >= 4;
    }).length;
    const units = getUnits();

    const q = vocabSearchQuery.trim().toLowerCase();
    const filtered = allItems.filter(function (it) {
      if (vocabFilter === "due") {
        const rec = state.srs[it.id];
        if (!rec || rec.nextReview > Date.now()) return false;
      } else if (vocabFilter === "vocab") {
        if (it.kind !== "vocab") return false;
      } else if (vocabFilter === "custom") {
        if (it.kind !== "custom") return false;
      } else if (vocabFilter.indexOf("unit:") === 0) {
        if (it.unitId !== vocabFilter.slice(5)) return false;
      }
      if (!q) return true;
      return (
        String(it.traditional || "").toLowerCase().indexOf(q) !== -1 ||
        String(it.pinyin || "").toLowerCase().indexOf(q) !== -1 ||
        String(it.zhuyin || "").toLowerCase().indexOf(q) !== -1 ||
        String(it.meaning || "").toLowerCase().indexOf(q) !== -1
      );
    });

    let html = "";
    html +=
      '<div class="srs-stats-grid">' +
      '<div class="stat-box"><span class="stat-val">' + dueItems.length + '</span><span class="stat-lbl">Jatuh Tempo SRS</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + allItems.length + '</span><span class="stat-lbl">Total Item</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + masteredCount + '</span><span class="stat-lbl">Dikuasai (Box 4–5)</span></div>' +
      "</div>";

    html +=
      '<div class="action-row">' +
      '<button type="button" class="btn btn-primary" data-action="start-vocab-srs">🔁 Latihan SRS' + (dueItems.length ? " (" + dueItems.length + ")" : "") + "</button>" +
      '<button type="button" class="btn btn-outline" data-action="open-add-phrase">＋ Tambah Frasa</button>' +
      "</div>";

    html +=
      '<input id="vocab-search-input" type="search" class="search-input" placeholder="Cari 繁體字, Pinyin, Bopomofo, atau arti..." value="' + escapeHtml(vocabSearchQuery) + '" />';

    html += '<div class="chip-row">';
    const chips = [
      { id: "all", label: "Semua (" + allItems.length + ")" },
      { id: "vocab", label: "Kosakata Inti" },
      { id: "due", label: "Jatuh Tempo (" + dueItems.length + ")" },
      { id: "custom", label: "Kustom (" + state.customPhrases.length + ")" }
    ];
    units.forEach(function (u) {
      chips.push({ id: "unit:" + u.id, label: "Unit " + u.order });
    });
    chips.forEach(function (c) {
      html +=
        '<button type="button" class="filter-chip' + (vocabFilter === c.id ? " is-active" : "") + '" data-action="vocab-filter" data-filter="' + escapeHtml(c.id) + '">' +
        escapeHtml(c.label) +
        "</button>";
    });
    html += "</div>";

    if (!filtered.length) {
      html +=
        '<div class="card" style="text-align:center;">' +
        '<p class="card-title">Tidak ada kosakata yang cocok</p>' +
        '<p class="card-sub">Coba ubah filter atau tambahkan frasa harian baru lewat tombol "＋ Tambah Frasa".</p>' +
        "</div>";
    } else {
      html += '<div class="vocab-list">';
      filtered.slice(0, 120).forEach(function (it) {
        const rec = state.srs[it.id];
        const isDue = rec && rec.nextReview <= Date.now();
        html +=
          '<div class="vocab-card">' +
          '<div class="vocab-top">' +
          '<div style="min-width:0;">' +
          renderRubyHtml(it, { left: true, size: "sm" }) +
          "</div>" +
          '<button type="button" class="audio-mini-btn" data-action="speak" data-text="' + escapeHtml(it.traditional) + '" aria-label="Dengarkan audio">🔊</button>' +
          "</div>" +
          '<div class="vocab-meaning">' + escapeHtml(it.meaning) + "</div>" +
          (it.note ? '<div class="vocab-note">' + escapeHtml(it.note) + "</div>" : "") +
          '<div class="vocab-meta-row">' +
          '<span class="mini-tag">' + (it.kind === "vocab" ? "Kosakata" : (it.kind === "custom" ? "Kustom" : "Kalimat")) + "</span>" +
          '<span class="mini-tag">' + escapeHtml(it.unitTitle ? it.unitTitle.split(":")[0] : "") + "</span>" +
          (rec ? '<span class="mini-tag ' + (isDue ? "is-due" : "is-srs") + '">SRS Box ' + rec.box + (isDue ? " • Review" : "") + "</span>" : "") +
          (it.kind === "custom" ? '<button type="button" class="mini-tag" style="color:var(--err);" data-action="delete-custom" data-id="' + escapeHtml(it.id) + '">Hapus</button>' : "") +
          "</div>" +
          "</div>";
      });
      html += "</div>";
    }

    container.innerHTML = html;
    const searchEl = document.getElementById("vocab-search-input");
    if (searchEl) {
      searchEl.addEventListener("input", function (e) {
        vocabSearchQuery = e.target.value;
        renderVocabView();
        const re = document.getElementById("vocab-search-input");
        if (re) {
          re.focus();
          re.setSelectionRange(re.value.length, re.value.length);
        }
      });
    }
  }

  // =========================================================================
  // 9. TAB 3: BOPOMOFO (ZHUYIN, NADA, KOMBO, SLOT HANZI + LATIHAN TULIS)
  // =========================================================================
  function renderBopomofoView() {
    const container = document.getElementById("view-bopomofo");
    if (!container) return;

    const sub = state.activeBopoSubtab || "zhuyin";
    const subtabs = [
      { id: "zhuyin", label: "ZHUYIN" },
      { id: "tones", label: "NADA" },
      { id: "combo", label: "KOMBO" },
      { id: "hanzi", label: "HANZI" }
    ];

    let html = '<div class="subtabs-bar">';
    subtabs.forEach(function (st) {
      html +=
        '<button type="button" class="subtab-btn' + (sub === st.id ? " is-active" : "") + '" data-action="bopo-subtab" data-subtab="' + st.id + '">' +
        st.label +
        "</button>";
    });
    html += "</div>";

    if (sub === "hanzi") {
      html +=
        '<div class="future-card">' +
        '<div class="future-icon">繁體</div>' +
        '<h3 class="card-title">Slot Belajar Hanzi Tradisional</h3>' +
        '<p class="card-sub">Kerangka sub-tab Hanzi sudah siap untuk pembaruan berikutnya. Fokuskan dulu penguasaan 37 simbol Zhuyin, Nada, dan Kombinasi agar baca-tulis Mandarin Taiwan makin mantap.</p>' +
        '<div style="margin-top:16px;">' +
        '<button type="button" class="btn btn-sky" data-action="bopo-subtab" data-subtab="zhuyin">Kembali ke Zhuyin (ㄅㄆㄇㄈ)</button>' +
        "</div>" +
        "</div>";
      container.innerHTML = html;
      return;
    }

    const groups = getBopomofoGroups().filter(function (g) { return g.tab === sub; });
    if (!groups.length) {
      html +=
        '<div class="future-card">' +
        '<div class="future-icon">ㄅㄆ</div>' +
        '<h3 class="card-title">Data Bopomofo Belum Dimuat</h3>' +
        '<p class="card-sub">Pastikan file <code>bopomofo-data.js</code> sudah diunggah sejajar dengan <code>index.html</code>.</p>' +
        "</div>";
      container.innerHTML = html;
      return;
    }

    const introMeta = {
      zhuyin: {
        title: "Ayo Belajar Bopomofo (注音)!",
        desc: "Kenali bunyi dan cara menulis 37 simbol fonetik resmi Taiwan. Ketuk kartu mana saja untuk dengar audio & latihan tulis langsung."
      },
      tones: {
        title: "5 Nada Mandarin Taiwan (聲調)",
        desc: "Nada menentukan arti kata. Kuasai bentuk simbol nada sekaligus posisi ketiknya di keyboard Bopomofo HP."
      },
      combo: {
        title: "Kombinasi Suku Kata Populer",
        desc: "Latih gabungan 2–3 simbol Zhuyin yang paling sering dipakai dalam percakapan sehari-hari di Taiwan."
      }
    }[sub];

    const corePct = getCoreBopomofoPercent();
    html +=
      '<div class="bopo-intro">' +
      "<h2>" + escapeHtml(introMeta.title) + "</h2>" +
      "<p>" + escapeHtml(introMeta.desc) + (sub === "zhuyin" ? " <strong>Progres 37 simbol: " + corePct + "%</strong>." : "") + "</p>" +
      '<div class="bopo-cta-stack">' +
      '<button type="button" class="btn btn-outline btn-block" data-action="open-bopo-tips">💡 TIPS BACA & KEYBOARD TAIWAN</button>' +
      '<button type="button" class="btn btn-sky btn-block" data-action="start-bopo-mixed" data-subtab="' + sub + '">✍️ PELAJARI HURUF (CAMPURAN + TULIS)</button>' +
      "</div>" +
      "</div>";

    groups.forEach(function (grp) {
      const colsCls = grp.cols === 3 ? " cols-3" : (grp.cols === 5 ? " cols-5" : "");
      html += '<div class="bopo-group">';
      html += '<h3 class="bopo-group-title">' + escapeHtml(grp.title) + "</h3>";
      if (grp.subtitle) html += '<p class="bopo-group-sub">' + escapeHtml(grp.subtitle) + "</p>";
      html += '<div class="bopo-grid' + colsCls + '">';
      (grp.items || []).forEach(function (it) {
        const pct = clampNum(Number(state.bopomofoMastery[it.id] || 0), 0, 100);
        const symCls = it.symbol && Array.from(it.symbol).length > 1 ? " is-combo" : "";
        html +=
          '<button type="button" class="bopo-tile' + (pct >= 100 ? " is-mastered" : "") + '" data-action="open-bopo-detail" data-id="' + escapeHtml(it.id) + '">' +
          '<span class="bopo-sym' + symCls + '">' + escapeHtml(it.symbol) + "</span>" +
          '<span class="bopo-py">' + escapeHtml(it.pinyin) + "</span>" +
          '<span class="bopo-bar"><span class="bopo-bar-fill" style="width:' + pct + '%"></span></span>' +
          "</button>";
      });
      html += "</div></div>";
    });

    container.innerHTML = html;
  }

  // =========================================================================
  // 10. TAB 4: PENGATURAN, MASTERY ENGINE, LAPORAN EVALUASI AI & CADANGAN
  // =========================================================================
  function buildAiEvaluationReport() {
    const sections = getSections();
    const activeSec = getSectionById(state.activeSectionId);
    const evalRes = evaluateSectionMastery(activeSec.id);
    const allItems = getAllVocabAndPhrases();
    const itemMap = {};
    allItems.forEach(function (it) { itemMap[it.id] = it; });

    const bopoMap = {};
    getAllBopomofoItems().forEach(function (it) { bopoMap[it.id] = it; });

    const topPhraseMistakes = Object.keys(state.stats.phraseMistakes)
      .map(function (id) { return { id: id, count: state.stats.phraseMistakes[id] }; })
      .filter(function (x) { return x.count > 0; })
      .sort(function (a, b) { return b.count - a.count; })
      .slice(0, 6)
      .map(function (x) {
        const p = itemMap[x.id];
        return p ? ("- " + p.traditional + " (" + (p.pinyin || "") + ") — salah " + x.count + "x") : ("- " + x.id + " (" + x.count + "x)");
      });

    const topBopoMistakes = Object.keys(state.stats.bopoMistakes)
      .map(function (id) { return { id: id, count: state.stats.bopoMistakes[id] }; })
      .filter(function (x) { return x.count > 0; })
      .sort(function (a, b) { return b.count - a.count; })
      .slice(0, 6)
      .map(function (x) {
        const b = bopoMap[x.id];
        return b ? ("- " + b.symbol + " (" + b.pinyin + ") — salah " + x.count + "x") : ("- " + x.id + " (" + x.count + "x)");
      });

    const overallAcc = state.stats.firstTryTotal > 0
      ? Math.round((state.stats.firstTryCorrect / state.stats.firstTryTotal) * 100)
      : 0;

    const lines = [
      "=== LAPORAN EVALUASI GUÓYǓGO (MANDARIN TAIWAN) ===",
      "Tanggal: " + new Date().toLocaleDateString("id-ID"),
      "Section Aktif: " + activeSec.title,
      "Progres Section Aktif: " + evalRes.comp.done + "/" + evalRes.comp.total + " Lesson (" + evalRes.comp.pct + "%)",
      "Akurasi Percobaan Pertama (Global): " + overallAcc + "% (" + state.stats.firstTryCorrect + "/" + state.stats.firstTryTotal + ")",
      "Akurasi Section Aktif: " + evalRes.acc + "% (Syarat ≥ " + evalRes.minAcc + "%)",
      "Penguasaan 37 Simbol Zhuyin: " + evalRes.bopoPct + "% (Syarat ≥ " + evalRes.minBopo + "%)",
      "Ujian Akhir Section: " + (evalRes.examOk ? ("LULUS (" + evalRes.examInfo.score + "%)") : "Belum Lulus"),
      "Status Kesiapan Naik Section: " + (evalRes.readyForNext ? "SIAP NAIK" : "BELUM MEMENUHI SEMUA SYARAT"),
      "Bantuan Pinyin/Bopomofo Terbuka Adaptif (Section 2+): " + (state.stats.adaptiveUnlockCount || 0) + " kali",
      "Total Sesi Selesai: " + (state.stats.sessionsCompleted || 0),
      "Frasa Paling Sering Salah:",
      topPhraseMistakes.length ? topPhraseMistakes.join("\n") : "- Belum ada catatan kesalahan frasa.",
      "Simbol Bopomofo Paling Sering Salah:",
      topBopoMistakes.length ? topBopoMistakes.join("\n") : "- Belum ada catatan kesalahan Bopomofo.",
      "Section Terbuka: " + sections.filter(function (s) { return state.unlockedSections[s.id]; }).map(function (s) { return s.id; }).join(", "),
      "",
      "Tolong nilai kesiapan saya, analisis pola kesalahan di atas, dan sarankan latihan remedial singkat!"
    ];
    return lines.join("\n");
  }

  function renderSettingsView() {
    const container = document.getElementById("view-settings");
    if (!container) return;

    const reportText = buildAiEvaluationReport();
    const evalRes = evaluateSectionMastery(state.activeSectionId);

    let html = "";

    // Kartu Jembatan Evaluasi AI
    html +=
      '<div class="card">' +
      '<h3 class="card-title">🤖 Jembatan Evaluasi AI</h3>' +
      '<p class="card-sub">Salin ringkasan progres, akurasi, dan pola salahmu lalu tempel ke chat Gemini untuk mendapatkan analisis mendalam & latihan remedial.</p>' +
      '<pre class="report-pre">' + escapeHtml(reportText) + "</pre>" +
      '<button type="button" class="btn btn-primary btn-block" data-action="copy-ai-report">📋 Salin Laporan Evaluasi AI</button>' +
      "</div>";

    // Kartu Mastery Engine Ringkas
    html +=
      '<div class="card">' +
      '<h3 class="card-title">🎯 Status Mastery Engine</h3>' +
      '<p class="card-sub">Keputusan naik Section ditentukan otomatis dari 3 syarat gabungan di ' + escapeHtml(evalRes.sec.title) + ".</p>" +
      '<div class="req-list">' +
      renderReqRow("Akurasi ≥ " + evalRes.minAcc + "%", evalRes.acc + "%", evalRes.accOk) +
      renderReqRow("Penguasaan 37 Zhuyin ≥ " + evalRes.minBopo + "%", evalRes.bopoPct + "%", evalRes.bopoOk) +
      renderReqRow("Ujian Akhir Section", evalRes.examOk ? ("Lulus " + evalRes.examInfo.score + "%") : "Belum", evalRes.examOk) +
      "</div>" +
      "</div>";

    // Kartu Tampilan & Audio
    html +=
      '<div class="card">' +
      '<h3 class="card-title">⚙️ Tampilan, Bantuan Baca & Audio</h3>' +
      renderSettingSwitch("toggle-pinyin", "Tampilkan Pinyin Sejajar", "Otomatis terkunci di awal unit pada Section 2+ (adaptif).", state.settings.showPinyin) +
      renderSettingSwitch("toggle-zhuyin", "Tampilkan Bopomofo (ㄅㄆㄇㄈ)", "Ikut terkunci bersama Pinyin pada Section 2+ sampai batas salah tercapai.", state.settings.showZhuyin) +
      renderSettingSwitch("toggle-dark", "Mode Gelap", "Lebih nyaman dipakai belajar malam hari.", state.settings.darkMode) +
      '<div class="setting-row">' +
      '<div><div class="setting-title">Kecepatan Audio Taiwan (zh-TW)</div><div class="setting-desc">Saat ini: ' + state.settings.speechRate.toFixed(2) + "x</div></div>" +
      '<div style="display:flex;gap:6px;">' +
      '<button type="button" class="btn btn-sm ' + (state.settings.speechRate <= 0.8 ? "btn-primary" : "btn-outline") + '" data-action="set-rate" data-rate="0.78">0.8x</button>' +
      '<button type="button" class="btn btn-sm ' + (state.settings.speechRate > 0.8 && state.settings.speechRate <= 1.0 ? "btn-primary" : "btn-outline") + '" data-action="set-rate" data-rate="0.95">1.0x</button>' +
      '<button type="button" class="btn btn-sm ' + (state.settings.speechRate > 1.0 ? "btn-primary" : "btn-outline") + '" data-action="set-rate" data-rate="1.12">1.1x</button>' +
      "</div>" +
      "</div>" +
      "</div>";

    // Kartu Cadangan Data & Diagnostik
    html +=
      '<div class="card">' +
      '<h3 class="card-title">💾 Cadangan Progres (JSON) & Perawatan</h3>' +
      '<p class="card-sub">Data disimpan lokal di perangkat ini. Selalu buat cadangan sebelum ganti HP atau menghapus aplikasi.</p>' +
      '<div class="action-row" style="margin-top:12px;margin-bottom:8px;">' +
      '<button type="button" class="btn btn-outline" data-action="export-json">⬇️ Export JSON</button>' +
      '<button type="button" class="btn btn-outline" data-action="import-json-trigger">⬆️ Import JSON</button>' +
      "</div>" +
      '<input id="import-json-file" type="file" accept="application/json,.json" hidden />' +
      '<div class="action-row" style="margin-bottom:0;">' +
      '<button type="button" class="btn btn-ghost" data-action="open-debug">🔧 Diagnostik & Auto-Fix</button>' +
      '<button type="button" class="btn btn-ghost" style="color:var(--err);" data-action="reset-progress">🗑️ Reset Progres</button>' +
      "</div>" +
      "</div>";

    container.innerHTML = html;

    const fileInp = document.getElementById("import-json-file");
    if (fileInp) {
      fileInp.addEventListener("change", handleImportFile);
    }
  }

  function renderSettingSwitch(action, title, desc, isOn) {
    return (
      '<div class="setting-row">' +
      '<div><div class="setting-title">' + escapeHtml(title) + '</div><div class="setting-desc">' + escapeHtml(desc) + "</div></div>" +
      '<button type="button" class="switch-btn' + (isOn ? " is-on" : "") + '" data-action="' + action + '" role="switch" aria-checked="' + (isOn ? "true" : "false") + '"></button>' +
      "</div>"
    );
  }

  // =========================================================================
  // 11. MESIN SESI KUIS, RETRY QUEUE, JUMP HERE, UJIAN SECTION & TULIS BOPOMOFO
  // =========================================================================
  function buildDistractors(pool, excludeId, field, count) {
    const uniq = {};
    const out = [];
    shuffle(pool).forEach(function (item) {
      if (!item || item.id === excludeId) return;
      const val = item[field];
      if (!val || uniq[val]) return;
      uniq[val] = true;
      out.push(item);
    });
    return out.slice(0, count);
  }

  function buildLessonQuestions(unit, lesson, mode) {
    const phrases = (lesson && Array.isArray(lesson.phrases)) ? lesson.phrases : [];
    const allPool = getAllVocabAndPhrases();
    const qs = [];

    phrases.forEach(function (p, idx) {
      const m = idx % 4;
      if (m === 0) {
        const wrong = buildDistractors(allPool, p.id, "meaning", 3);
        const choices = shuffle([p].concat(wrong)).map(function (c) {
          return { value: c.id, label: c.meaning, isCorrect: c.id === p.id };
        });
        qs.push({
          uid: p.id + "_listen_" + idx,
          type: "listen_mc",
          phrase: p,
          unitId: unit.id,
          choices: choices,
          prompt: "Dengarkan audio Mandarin Taiwan ini, lalu pilih artinya:"
        });
      } else if (m === 1) {
        const wrong = buildDistractors(allPool, p.id, "meaning", 3);
        const choices = shuffle([p].concat(wrong)).map(function (c) {
          return { value: c.id, label: c.meaning, isCorrect: c.id === p.id };
        });
        qs.push({
          uid: p.id + "_read_" + idx,
          type: "hanzi_mc",
          phrase: p,
          unitId: unit.id,
          choices: choices,
          prompt: "Apa arti frasa Taiwan berikut?"
        });
      } else if (m === 2 && Array.isArray(p.tokens) && p.tokens.length >= 2) {
        const extraTokens = [];
        shuffle(allPool).forEach(function (other) {
          if (other.id !== p.id && Array.isArray(other.tokens)) {
            other.tokens.forEach(function (tk) {
              if (p.tokens.indexOf(tk) === -1 && extraTokens.indexOf(tk) === -1 && extraTokens.length < 3) {
                extraTokens.push(tk);
              }
            });
          }
        });
        qs.push({
          uid: p.id + "_build_" + idx,
          type: "build_sentence",
          phrase: p,
          unitId: unit.id,
          answerTokens: p.tokens.slice(),
          bankTokens: shuffle(p.tokens.concat(extraTokens)),
          prompt: "Susun kalimat Mandarin Taiwan untuk arti berikut:"
        });
      } else {
        qs.push({
          uid: p.id + "_type_" + idx,
          type: "type_hanzi",
          phrase: p,
          unitId: unit.id,
          prompt: "Ketik kalimat ini memakai keyboard Bopomofo / 繁體字:"
        });
      }
    });

    if (mode === "jump") return shuffle(qs).slice(0, Math.min(6, qs.length));
    return qs;
  }

  function startLessonSession(unitId, lessonId) {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const lesson = (unit.lessons || []).find(function (l) { return l.id === lessonId; });
    if (!lesson) return;
    const qs = buildLessonQuestions(unit, lesson, "lesson");
    if (!qs.length) {
      showToast("Lesson ini belum memiliki frasa.");
      return;
    }
    const sec = getSectionById(unit.sectionId || "sec1");
    openQuizSession({
      mode: "lesson",
      title: lesson.title,
      sectionId: sec.id,
      unitId: unit.id,
      lessonId: lesson.id,
      adaptiveSection: !!sec.lockAids,
      aidsLocked: isUnitAidsLocked(unit),
      sessionShowAids: true,
      questions: qs,
      retryEnabled: true
    });
  }

  function startJumpUnitSession(unitId) {
    const unit = getUnitById(unitId);
    if (!unit) return;
    const pool = [];
    (unit.lessons || []).forEach(function (ls) {
      (ls.phrases || []).forEach(function (p) { pool.push(p); });
    });
    const pseudoLesson = { id: unit.id + "_jump", title: "Tes Loncat Unit " + unit.order, phrases: shuffle(pool).slice(0, 6) };
    const qs = buildLessonQuestions(unit, pseudoLesson, "jump");
    const sec = getSectionById(unit.sectionId || "sec1");
    openQuizSession({
      mode: "jump",
      title: "Jump Here? — Unit " + unit.order,
      sectionId: sec.id,
      unitId: unit.id,
      adaptiveSection: !!sec.lockAids,
      aidsLocked: isUnitAidsLocked(unit),
      sessionShowAids: false,
      questions: qs,
      retryEnabled: false,
      passPct: 80
    });
  }

  function startSectionExamSession(secId) {
    const sec = getSectionById(secId);
    const units = getUnits(secId);
    const allPhrases = [];
    units.forEach(function (u) {
      (u.lessons || []).forEach(function (ls) {
        (ls.phrases || []).forEach(function (p) {
          allPhrases.push({ unit: u, phrase: p });
        });
      });
    });
    if (!allPhrases.length) {
      showToast("Belum ada materi untuk diujikan di Section ini.");
      return;
    }
    const picked = shuffle(allPhrases).slice(0, Math.min(10, allPhrases.length));
    const pseudoUnit = units[0];
    const pseudoLesson = {
      id: secId + "_exam",
      title: "Ujian Akhir " + sec.title,
      phrases: picked.map(function (x) { return x.phrase; })
    };
    const qs = buildLessonQuestions(pseudoUnit, pseudoLesson, "exam");
    openQuizSession({
      mode: "section_exam",
      title: "Ujian Akhir " + sec.title.split(":")[0],
      sectionId: sec.id,
      unitId: null,
      adaptiveSection: false,
      aidsLocked: !!sec.lockAids,
      sessionShowAids: !sec.lockAids,
      questions: qs,
      retryEnabled: false,
      passPct: sec.examPassPct || 80
    });
  }

  function startVocabSrsSession() {
    const allItems = getAllVocabAndPhrases();
    if (!allItems.length) {
      showToast("Belum ada kosakata untuk dilatih.");
      return;
    }
    let targets = getDueSrsItems(allItems);
    if (targets.length < 6) {
      const rest = shuffle(allItems.filter(function (it) {
        return targets.indexOf(it) === -1;
      }));
      targets = targets.concat(rest.slice(0, Math.max(0, 8 - targets.length)));
    } else {
      targets = targets.slice(0, 10);
    }

    const qs = targets.map(function (item, idx) {
      const wrong = buildDistractors(allItems, item.id, "meaning", 3);
      const choices = shuffle([item].concat(wrong)).map(function (c) {
        return { value: c.id, label: c.meaning, isCorrect: c.id === item.id };
      });
      return {
        uid: "srs_" + item.id + "_" + idx,
        type: idx % 2 === 0 ? "listen_mc" : "hanzi_mc",
        phrase: item,
        unitId: item.unitId || null,
        choices: choices,
        prompt: idx % 2 === 0 ? "Review SRS — Dengarkan dan pilih artinya:" : "Review SRS — Pilih arti yang paling tepat:"
      };
    });

    openQuizSession({
      mode: "vocab_srs",
      title: "Latihan Kosakata & SRS",
      adaptiveSection: false,
      aidsLocked: false,
      sessionShowAids: true,
      questions: qs,
      retryEnabled: true
    });
  }

  function startBopomofoMixedSession(subtab) {
    const allTabItems = getAllBopomofoItems().filter(function (it) { return it.tab === subtab; });
    if (!allTabItems.length) {
      showToast("Data Bopomofo untuk tab ini belum tersedia.");
      return;
    }
    // Prioritaskan karakter dengan penguasaan paling rendah
    const sorted = allTabItems.slice().sort(function (a, b) {
      return Number(state.bopomofoMastery[a.id] || 0) - Number(state.bopomofoMastery[b.id] || 0);
    });
    const focus = sorted.slice(0, Math.min(5, sorted.length));
    const qs = [];

    focus.forEach(function (sym, idx) {
      // 1. Tebak audio -> simbol
      const wrongSym = buildDistractors(allTabItems, sym.id, "symbol", 3);
      qs.push({
        uid: "bopo_listen_" + sym.id + "_" + idx,
        type: "bopo_listen",
        bopo: sym,
        choices: shuffle([sym].concat(wrongSym)).map(function (c) {
          return { value: c.id, label: c.symbol, sub: "", isCorrect: c.id === sym.id };
        }),
        prompt: "Dengarkan bunyinya, lalu pilih simbol yang tepat:"
      });

      // 2. Tebak simbol -> Pinyin/bunyi
      const wrongPy = buildDistractors(allTabItems, sym.id, "pinyin", 3);
      qs.push({
        uid: "bopo_match_" + sym.id + "_" + idx,
        type: "bopo_match",
        bopo: sym,
        choices: shuffle([sym].concat(wrongPy)).map(function (c) {
          return { value: c.id, label: c.pinyin, sub: c.soundHint || "", isCorrect: c.id === sym.id };
        }),
        prompt: "Bagaimana bunyi atau padanan Pinyin simbol ini?"
      });

      // 3. Latihan menulis terpandu jika punya data goresan
      if (Array.isArray(sym.strokes) && sym.strokes.length > 0 && window.GUOYUGO_WRITER) {
        const curMastery = Number(state.bopomofoMastery[sym.id] || 0);
        const autoStage = curMastery >= 70 ? 3 : (curMastery >= 35 ? 2 : 1);
        qs.push({
          uid: "bopo_write_" + sym.id + "_" + idx,
          type: "bopo_write",
          bopo: sym,
          stage: autoStage,
          prompt: "Latihan menulis " + sym.symbol + " (" + sym.pinyin + ") sesuai urutan goresan:"
        });
      }
    });

    openQuizSession({
      mode: "bopomofo_mixed",
      title: "Pelajari Huruf Bopomofo",
      adaptiveSection: false,
      aidsLocked: false,
      sessionShowAids: true,
      questions: qs,
      retryEnabled: true
    });
  }

  function startSingleBopomofoWriteSession(symId) {
    const sym = getAllBopomofoItems().find(function (it) { return it.id === symId; });
    if (!sym || !Array.isArray(sym.strokes) || !sym.strokes.length) {
      showToast("Simbol kombinasi belum memiliki mode tulis terpisah — latih lewat huruf tunggalnya.");
      return;
    }
    if (!window.GUOYUGO_WRITER) {
      showToast("File bopomofo-write.js belum dimuat.");
      return;
    }
    const qs = [1, 2, 3].map(function (st) {
      return {
        uid: "single_write_" + sym.id + "_s" + st,
        type: "bopo_write",
        bopo: sym,
        stage: st,
        prompt: st === 1
          ? "Tahap 1/3 — Tebalkan penuh mengikuti panah & titik bernomor"
          : (st === 2
            ? "Tahap 2/3 — Bantuan tipis (hanya titik awal; salah 2x bayangan muncul)"
            : "Tahap 3/3 — Tulis dari ingatan tanpa bayangan!")
      };
    });

    openQuizSession({
      mode: "bopomofo_write_single",
      title: "Menulis " + sym.symbol + " (" + sym.pinyin + ")",
      adaptiveSection: false,
      aidsLocked: false,
      sessionShowAids: true,
      questions: qs,
      retryEnabled: false
    });
  }

  function openQuizSession(config) {
    destroyActiveWriter();
    activeSession = Object.assign({
      queue: config.questions.slice(),
      initialTotal: config.questions.length,
      completedCount: 0,
      firstTrySeen: {},
      firstTryCorrect: 0,
      firstTryTotal: 0,
      sameQuestionMistakes: {},
      totalMistakes: 0,
      selectedChoice: null,
      builtTokens: [],
      typedValue: "",
      writerDone: false,
      checked: false,
      lastCorrect: false
    }, config);

    const overlay = document.getElementById("quiz-overlay");
    if (overlay) overlay.hidden = false;
    renderCurrentQuizQuestion();
  }

  function closeQuizSession() {
    destroyActiveWriter();
    if ("speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
    activeSession = null;
    const overlay = document.getElementById("quiz-overlay");
    if (overlay) overlay.hidden = true;
    renderHeader();
    renderCurrentTab();
  }

  function destroyActiveWriter() {
    if (activeWriterCtrl && typeof activeWriterCtrl.destroy === "function") {
      try { activeWriterCtrl.destroy(); } catch (_) {}
    }
    activeWriterCtrl = null;
  }

  function renderQuizAidBar() {
    const bar = document.getElementById("quiz-aid-bar");
    if (!bar || !activeSession) return;
    const q = activeSession.queue[0];
    const isSentenceQ = q && (q.type === "listen_mc" || q.type === "hanzi_mc" || q.type === "build_sentence" || q.type === "type_hanzi");
    if (!isSentenceQ) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    if (activeSession.aidsLocked) {
      bar.innerHTML =
        '<span class="aid-status-locked">🔒 Pinyin & Bopomofo terkunci (Section 2+). Terbuka otomatis jika sering salah.</span>' +
        '<span class="mini-tag">Salah: ' + activeSession.totalMistakes + "/4</span>";
    } else {
      bar.innerHTML =
        '<span class="aid-status-unlocked">' + (activeSession.adaptiveSection ? "🔓 Bantuan terbuka untuk unit ini" : "💡 Bantuan Baca") + "</span>" +
        '<button type="button" class="btn btn-sm btn-outline" data-action="quiz-toggle-aid">' +
        (activeSession.sessionShowAids ? "Sembunyikan Pinyin & ㄅㄆ" : "Tampilkan Pinyin & ㄅㄆ") +
        "</button>";
    }
  }

  function renderCurrentQuizQuestion() {
    destroyActiveWriter();
    if (!activeSession) return;
    if (!activeSession.queue.length) {
      renderQuizResult();
      return;
    }

    const q = activeSession.queue[0];
    const pct = Math.min(100, Math.round((activeSession.completedCount / Math.max(1, activeSession.initialTotal)) * 100));
    const fill = document.getElementById("quiz-progress-fill");
    const meta = document.getElementById("quiz-meta-pill");
    const body = document.getElementById("quiz-body");
    const footer = document.getElementById("quiz-footer");

    if (fill) fill.style.width = pct + "%";
    if (meta) meta.textContent = Math.min(activeSession.completedCount + 1, activeSession.initialTotal) + "/" + activeSession.initialTotal;

    renderQuizAidBar();

    const forceHideAids = activeSession.aidsLocked || !activeSession.sessionShowAids;
    let bodyHtml = "";

    const tagMap = {
      listen_mc: "🎧 Dengarkan Audio Taiwan",
      hanzi_mc: "📖 Baca & Pahami",
      build_sentence: "🧩 Susun Kalimat",
      type_hanzi: "⌨️ Ketik Bopomofo / 繁體字",
      bopo_listen: "🎧 Tebak Simbol Bopomofo",
      bopo_match: "🔤 Padanan Bunyi",
      bopo_write: "✍️ Latihan Menulis Terpandu"
    };

    bodyHtml += '<span class="q-type-tag">' + (tagMap[q.type] || "Latihan") + "</span>";
    bodyHtml += '<h3 class="q-prompt">' + escapeHtml(q.prompt) + "</h3>";

    if (q.type === "listen_mc") {
      bodyHtml +=
        '<div class="q-card">' +
        '<div class="q-audio-row">' +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.phrase.traditional) + '">🔊 Normal</button>' +
        '<button type="button" class="q-audio-btn is-slow" data-action="speak-slow" data-text="' + escapeHtml(q.phrase.traditional) + '">🐢 Lambat</button>' +
        "</div>" +
        (activeSession.checked ? renderRubyHtml(q.phrase, { size: "sm", forceHideAids: false }) : '<div class="card-sub">Ketuk tombol audio untuk mendengar pelafalan Taiwan</div>') +
        "</div>";
      bodyHtml += renderChoicesHtml(q.choices);
    } else if (q.type === "hanzi_mc") {
      bodyHtml +=
        '<div class="q-card">' +
        renderRubyHtml(q.phrase, { size: "lg", forceHideAids: forceHideAids }) +
        '<div class="q-audio-row">' +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.phrase.traditional) + '">🔊 Putar</button>' +
        '<button type="button" class="q-audio-btn is-slow" data-action="speak-slow" data-text="' + escapeHtml(q.phrase.traditional) + '">🐢 Lambat</button>' +
        "</div>" +
        "</div>";
      bodyHtml += renderChoicesHtml(q.choices);
    } else if (q.type === "build_sentence") {
      bodyHtml +=
        '<div class="q-card">' +
        '<div class="q-sub-meaning">"' + escapeHtml(q.phrase.meaning) + '"</div>' +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.phrase.traditional) + '">🔊 Dengar Contoh</button>' +
        "</div>";

      bodyHtml += '<div class="answer-slots" id="answer-slots">';
      if (!activeSession.builtTokens.length) {
        bodyHtml += '<span class="card-sub">Ketuk potongan kata di bawah untuk menyusun kalimat...</span>';
      } else {
        activeSession.builtTokens.forEach(function (entry, idx) {
          bodyHtml +=
            '<button type="button" class="word-chip" data-action="remove-token" data-idx="' + idx + '">' +
            renderPlainTokenChip(entry.token, forceHideAids) +
            "</button>";
        });
      }
      bodyHtml += "</div>";

      const usedIndices = activeSession.builtTokens.map(function (e) { return e.bankIdx; });
      bodyHtml += '<div class="word-bank">';
      q.bankTokens.forEach(function (tk, idx) {
        const used = usedIndices.indexOf(idx) !== -1;
        bodyHtml +=
          '<button type="button" class="word-chip' + (used ? " is-used" : "") + '" data-action="add-token" data-idx="' + idx + '">' +
          renderPlainTokenChip(tk, forceHideAids) +
          "</button>";
      });
      bodyHtml += "</div>";
    } else if (q.type === "type_hanzi") {
      bodyHtml +=
        '<div class="q-card">' +
        '<div class="q-sub-meaning">"' + escapeHtml(q.phrase.meaning) + '"</div>' +
        '<div class="q-audio-row">' +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.phrase.traditional) + '">🔊 Normal</button>' +
        '<button type="button" class="q-audio-btn is-slow" data-action="speak-slow" data-text="' + escapeHtml(q.phrase.traditional) + '">🐢 Lambat</button>' +
        "</div>" +
        (!forceHideAids
          ? '<div class="q-hint-pill">' + escapeHtml(q.phrase.pinyin || "") + "<br/>" + escapeHtml(q.phrase.zhuyin || "") + "</div>"
          : '<div class="card-sub">Ketik langsung dari ingatan atau audio</div>') +
        "</div>";

      bodyHtml +=
        '<input id="quiz-type-input" type="text" class="type-input" autocomplete="off" autocorrect="off" placeholder="Ketik dengan keyboard ㄅㄆㄇㄈ..." value="' +
        escapeHtml(activeSession.typedValue) + '"' + (activeSession.checked ? " disabled" : "") + " />";
    } else if (q.type === "bopo_listen") {
      bodyHtml +=
        '<div class="q-card">' +
        '<div class="q-audio-row">' +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.bopo.speakText || q.bopo.symbol) + '">🔊 Dengarkan Bunyi</button>' +
        '<button type="button" class="q-audio-btn is-slow" data-action="speak-slow" data-text="' + escapeHtml(q.bopo.speakText || q.bopo.symbol) + '">🐢 Pelan</button>' +
        "</div>" +
        '<div class="card-sub">' + escapeHtml(q.bopo.soundHint || "") + "</div>" +
        "</div>";
      bodyHtml += renderChoicesHtml(q.choices, true);
    } else if (q.type === "bopo_match") {
      bodyHtml +=
        '<div class="q-card">' +
        '<div class="tc-font" style="font-size:56px;font-weight:900;line-height:1.1;">' + escapeHtml(q.bopo.symbol) + "</div>" +
        '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(q.bopo.speakText || q.bopo.symbol) + '">🔊 Dengar Bunyi</button>' +
        "</div>";
      bodyHtml += renderChoicesHtml(q.choices, false);
    } else if (q.type === "bopo_write") {
      bodyHtml +=
        '<div class="writer-wrap">' +
        '<div class="writer-stage-pills">' +
        '<span class="stage-pill' + (q.stage === 1 ? " is-active" : "") + '">1. Tebalkan</span>' +
        '<span class="stage-pill' + (q.stage === 2 ? " is-active" : "") + '">2. Titik Awal</span>' +
        '<span class="stage-pill' + (q.stage === 3 ? " is-active" : "") + '">3. Ingatan</span>' +
        "</div>" +
        '<div class="q-audio-row">' +
        '<span class="mini-tag" style="font-size:13px;">Target: <strong class="tc-font">' + escapeHtml(q.bopo.symbol) + "</strong> (" + escapeHtml(q.bopo.pinyin) + ")</span>" +
        '<button type="button" class="btn btn-sm btn-outline" data-action="speak" data-text="' + escapeHtml(q.bopo.speakText || q.bopo.symbol) + '">🔊 Suara</button>' +
        "</div>" +
        '<div id="writer-mount" style="width:100%;display:flex;flex-direction:column;align-items:center;gap:10px;"></div>' +
        "</div>";
    }

    body.innerHTML = bodyHtml;

    // Bind input mengetik
    const typeInp = document.getElementById("quiz-type-input");
    if (typeInp) {
      typeInp.addEventListener("input", function (e) {
        activeSession.typedValue = e.target.value;
        renderQuizFooter();
      });
      typeInp.addEventListener("keydown", function (e) {
        if (e.key === "Enter" && !activeSession.checked && activeSession.typedValue.trim()) {
          checkCurrentAnswer();
        }
      });
    }

    // Mount kanvas tulis Bopomofo
    if (q.type === "bopo_write") {
      const mountEl = document.getElementById("writer-mount");
      if (mountEl && window.GUOYUGO_WRITER) {
        activeWriterCtrl = window.GUOYUGO_WRITER.mount(mountEl, q.bopo, {
          stage: q.stage || 1,
          onMistake: function () {
            state.stats.bopoMistakes[q.bopo.id] = (state.stats.bopoMistakes[q.bopo.id] || 0) + 1;
            saveState();
          },
          onComplete: function (res) {
            activeSession.writerDone = true;
            activeSession.checked = true;
            activeSession.lastCorrect = true;
            recordFirstTry(q, res && res.mistakes === 0);
            bumpBopomofoMastery(q.bopo.id, q.stage === 3 ? 40 : (q.stage === 2 ? 35 : 25));
            speakTW(q.bopo.speakText || q.bopo.symbol, false);
            renderQuizFooter();
          }
        });
      }
    }

    // Auto-putar audio lembut pada soal mendengarkan
    if (!activeSession.checked && (q.type === "listen_mc" || q.type === "bopo_listen")) {
      const txt = q.type === "listen_mc" ? q.phrase.traditional : (q.bopo.speakText || q.bopo.symbol);
      setTimeout(function () { speakTW(txt, false); }, 180);
    }

    renderQuizFooter();
  }

  function renderChoicesHtml(choices, bigSymbol) {
    let h = '<div class="choice-list">';
    choices.forEach(function (c) {
      let cls = "choice-btn";
      if (activeSession.checked) {
        if (c.isCorrect) cls += " is-correct";
        else if (activeSession.selectedChoice === c.value) cls += " is-wrong";
      } else if (activeSession.selectedChoice === c.value) {
        cls += " is-selected";
      }
      h +=
        '<button type="button" class="' + cls + '" data-action="select-choice" data-val="' + escapeHtml(c.value) + '"' +
        (activeSession.checked ? " disabled" : "") + ">" +
        '<span class="' + (bigSymbol ? "tc-font" : "") + '" style="' + (bigSymbol ? "font-size:26px;font-weight:900;text-align:center;" : "") + '">' +
        escapeHtml(c.label) +
        "</span>" +
        (c.sub ? '<span class="card-sub">' + escapeHtml(c.sub) + "</span>" : "") +
        "</button>";
    });
    h += "</div>";
    return h;
  }

  function renderQuizFooter() {
    const footer = document.getElementById("quiz-footer");
    if (!footer || !activeSession) return;
    const q = activeSession.queue[0];
    if (!q) {
      footer.innerHTML = "";
      return;
    }

    let html = "";
    if (activeSession.checked) {
      const ok = activeSession.lastCorrect;
      let answerInfo = "";
      if (q.phrase) {
        answerInfo = q.phrase.traditional + " (" + (q.phrase.pinyin || "") + ") — " + q.phrase.meaning;
      } else if (q.bopo) {
        answerInfo = q.bopo.symbol + " (" + q.bopo.pinyin + ")" + (q.bopo.example ? " • Contoh: " + q.bopo.example.traditional + " (" + q.bopo.example.meaning + ")" : "");
      }
      html +=
        '<div class="feedback-banner ' + (ok ? "is-correct" : "is-wrong") + '">' +
        '<div class="feedback-title">' + (ok ? "✅ Mantap! Jawaban Benar" : "❌ Belum Tepat — Coba Ingat Ini") + "</div>" +
        '<div class="feedback-detail">' + escapeHtml(answerInfo) + "</div>" +
        "</div>";
      html += '<button type="button" class="btn ' + (ok ? "btn-primary" : "btn-danger") + ' btn-block" data-action="quiz-next">LANJUT →</button>';
    } else if (q.type === "bopo_write") {
      html += '<div class="card-sub" style="text-align:center;">Tarik garis sesuai titik bernomor di dalam kotak sampai semua goresan selesai.</div>';
    } else {
      const ready =
        (q.type === "build_sentence" && activeSession.builtTokens.length > 0) ||
        (q.type === "type_hanzi" && activeSession.typedValue.trim().length > 0) ||
        ((q.type === "listen_mc" || q.type === "hanzi_mc" || q.type === "bopo_listen" || q.type === "bopo_match") && activeSession.selectedChoice !== null);
      html +=
        '<button type="button" class="btn btn-primary btn-block" data-action="quiz-check"' + (ready ? "" : " disabled") + ">PERIKSA JAWABAN</button>";
    }

    footer.innerHTML = html;
  }

  function recordFirstTry(q, isCorrect) {
    if (!activeSession || activeSession.firstTrySeen[q.uid]) return;
    activeSession.firstTrySeen[q.uid] = true;
    activeSession.firstTryTotal++;
    state.stats.firstTryTotal++;
    if (isCorrect) {
      activeSession.firstTryCorrect++;
      state.stats.firstTryCorrect++;
    }
    if (q.unitId) {
      if (!state.stats.unitStats[q.unitId]) state.stats.unitStats[q.unitId] = { correct: 0, total: 0 };
      state.stats.unitStats[q.unitId].total++;
      if (isCorrect) state.stats.unitStats[q.unitId].correct++;
    }
    saveState();
  }

  function updateSrsItem(itemId, isCorrect) {
    if (!itemId) return;
    const prev = state.srs[itemId] || { box: 1, nextReview: Date.now(), seen: 0, wrong: 0 };
    const nextBox = isCorrect ? clampNum(prev.box + 1, 1, 5) : 1;
    const days = SRS_INTERVAL_DAYS[nextBox] || 1;
    state.srs[itemId] = {
      box: nextBox,
      nextReview: Date.now() + days * 24 * 60 * 60 * 1000,
      seen: prev.seen + 1,
      wrong: prev.wrong + (isCorrect ? 0 : 1)
    };
  }

  function bumpBopomofoMastery(symId, delta) {
    if (!symId) return;
    const cur = Number(state.bopomofoMastery[symId] || 0);
    state.bopomofoMastery[symId] = clampNum(cur + delta, 0, 100);
    saveState();
  }

  function checkAdaptiveUnlock(q) {
    if (!activeSession || !activeSession.adaptiveSection || !activeSession.aidsLocked || !activeSession.unitId) return;
    const sameCount = activeSession.sameQuestionMistakes[q.uid] || 0;
    if (sameCount >= 2 || activeSession.totalMistakes >= 4) {
      activeSession.aidsLocked = false;
      activeSession.sessionShowAids = true;
      state.adaptiveUnlockedUnits[activeSession.unitId] = true;
      state.stats.adaptiveUnlockCount = (state.stats.adaptiveUnlockCount || 0) + 1;
      saveState();
      showToast("🔓 Bantuan Pinyin & Bopomofo otomatis dibuka untuk unit ini!");
      renderQuizAidBar();
    }
  }

  function checkCurrentAnswer() {
    if (!activeSession || activeSession.checked) return;
    const q = activeSession.queue[0];
    if (!q) return;

    let isCorrect = false;
    if (q.type === "listen_mc" || q.type === "hanzi_mc" || q.type === "bopo_listen" || q.type === "bopo_match") {
      const chosen = q.choices.find(function (c) { return c.value === activeSession.selectedChoice; });
      isCorrect = !!(chosen && chosen.isCorrect);
    } else if (q.type === "build_sentence") {
      const userStr = activeSession.builtTokens.map(function (e) { return e.token; }).join("");
      isCorrect = normalizeChinese(userStr) === normalizeChinese(q.answerTokens.join(""));
    } else if (q.type === "type_hanzi") {
      isCorrect = normalizeChinese(activeSession.typedValue) === normalizeChinese(q.phrase.traditional);
    }

    activeSession.checked = true;
    activeSession.lastCorrect = isCorrect;
    recordFirstTry(q, isCorrect);

    if (q.phrase) {
      updateSrsItem(q.phrase.id, isCorrect);
      if (!isCorrect) {
        state.stats.phraseMistakes[q.phrase.id] = (state.stats.phraseMistakes[q.phrase.id] || 0) + 1;
      }
      speakTW(q.phrase.traditional, false);
    }
    if (q.bopo) {
      if (isCorrect) bumpBopomofoMastery(q.bopo.id, 15);
      else state.stats.bopoMistakes[q.bopo.id] = (state.stats.bopoMistakes[q.bopo.id] || 0) + 1;
      speakTW(q.bopo.speakText || q.bopo.symbol, false);
    }

    if (!isCorrect) {
      activeSession.totalMistakes++;
      activeSession.sameQuestionMistakes[q.uid] = (activeSession.sameQuestionMistakes[q.uid] || 0) + 1;
      checkAdaptiveUnlock(q);
    }

    saveState();
    renderCurrentQuizQuestion();
  }

  function advanceQuizQueue() {
    if (!activeSession) return;
    const current = activeSession.queue.shift();
    if (!activeSession.lastCorrect && activeSession.retryEnabled && current) {
      // Retry Queue: selipkan kembali soal yang salah 2 posisi ke belakang
      const insertAt = Math.min(2, activeSession.queue.length);
      activeSession.queue.splice(insertAt, 0, current);
    } else {
      activeSession.completedCount++;
    }
    activeSession.selectedChoice = null;
    activeSession.builtTokens = [];
    activeSession.typedValue = "";
    activeSession.writerDone = false;
    activeSession.checked = false;
    activeSession.lastCorrect = false;
    renderCurrentQuizQuestion();
  }

  function renderQuizResult() {
    const body = document.getElementById("quiz-body");
    const footer = document.getElementById("quiz-footer");
    const fill = document.getElementById("quiz-progress-fill");
    const aidBar = document.getElementById("quiz-aid-bar");
    if (fill) fill.style.width = "100%";
    if (aidBar) aidBar.hidden = true;

    const acc = activeSession.firstTryTotal > 0
      ? Math.round((activeSession.firstTryCorrect / activeSession.firstTryTotal) * 100)
      : 100;

    state.stats.sessionsCompleted = (state.stats.sessionsCompleted || 0) + 1;
    let headline = "Sesi Selesai!";
    let icon = "🎉";
    let subMsg = "Progres tersimpan lokal di perangkatmu.";

    if (activeSession.mode === "lesson" && activeSession.lessonId) {
      const prev = state.completedLessons[activeSession.lessonId];
      state.completedLessons[activeSession.lessonId] = {
        count: (prev ? prev.count : 0) + 1,
        bestAccuracy: Math.max(prev ? (prev.bestAccuracy || 0) : 0, acc),
        lastAt: Date.now()
      };
      headline = "Lesson Tuntas!";
      subMsg = "Lesson berikutnya di jalur belajar sudah terbuka.";
    } else if (activeSession.mode === "jump" && activeSession.unitId) {
      const pass = acc >= (activeSession.passPct || 80);
      if (pass) {
        const units = getUnits(activeSession.sectionId);
        const targetIdx = units.findIndex(function (u) { return u.id === activeSession.unitId; });
        for (let i = 0; i < targetIdx; i++) {
          (units[i].lessons || []).forEach(function (ls) {
            if (!state.completedLessons[ls.id]) {
              state.completedLessons[ls.id] = { count: 1, bestAccuracy: acc, lastAt: Date.now() };
            }
          });
        }
        headline = "Berhasil Loncat Unit!";
        icon = "⚡";
        subMsg = "Unit " + (units[targetIdx] ? units[targetIdx].order : "") + " sekarang terbuka dan siap kamu pelajari.";
      } else {
        headline = "Belum Lolos Tes Loncat";
        icon = "💪";
        subMsg = "Butuh akurasi minimal " + (activeSession.passPct || 80) + "%. Coba lagi atau selesaikan unit sebelumnya dulu.";
      }
    } else if (activeSession.mode === "section_exam" && activeSession.sectionId) {
      const pass = acc >= (activeSession.passPct || 80);
      if (pass) {
        state.sectionExamsPassed[activeSession.sectionId] = { score: acc, passedAt: Date.now() };
        syncSectionUnlocks();
        headline = "Lulus Ujian Akhir Section!";
        icon = "🏆";
        const evalRes = evaluateSectionMastery(activeSession.sectionId);
        subMsg = evalRes.readyForNext
          ? "Semua 3 syarat terpenuhi — Section berikutnya otomatis terbuka!"
          : "Ujian lulus! Pastikan syarat akurasi & penguasaan 37 Zhuyin juga sudah hijau untuk membuka Section berikutnya.";
      } else {
        headline = "Ujian Belum Lulus";
        icon = "📚";
        subMsg = "Minimal " + (activeSession.passPct || 80) + "% untuk lulus ujian Section. Ulangi review SRS & coba lagi!";
      }
    } else if (activeSession.mode === "bopomofo_write_single" || activeSession.mode === "bopomofo_mixed") {
      headline = "Latihan Bopomofo Selesai!";
      icon = "✍️";
      subMsg = "Bilah penguasaan simbol Zhuyin-mu telah diperbarui.";
    }

    syncSectionUnlocks();
    saveState();

    body.innerHTML =
      '<div class="result-screen">' +
      '<div class="result-icon">' + icon + "</div>" +
      '<h2 class="q-prompt">' + escapeHtml(headline) + "</h2>" +
      '<p class="card-sub">' + escapeHtml(subMsg) + "</p>" +
      '<div class="result-stats">' +
      '<div class="stat-box"><span class="stat-val">' + acc + '%</span><span class="stat-lbl">Akurasi Awal</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + activeSession.initialTotal + '</span><span class="stat-lbl">Total Soal</span></div>' +
      '<div class="stat-box"><span class="stat-val">' + activeSession.totalMistakes + '</span><span class="stat-lbl">Salah</span></div>' +
      "</div>" +
      "</div>";

    footer.innerHTML = '<button type="button" class="btn btn-primary btn-block" data-action="close-quiz">KEMBALI KE APLIKASI</button>';
  }

  // =========================================================================
  // 12. MODAL: GUIDEBOOK, DETAIL BOPOMOFO, TIPS, TAMBAH FRASA, MASTERY, DEBUG
  // =========================================================================
  function openModal(title, bodyHtml, footerHtml) {
    const overlay = document.getElementById("modal-overlay");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    const footerEl = document.getElementById("modal-footer");
    if (!overlay || !titleEl || !bodyEl || !footerEl) return;

    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    if (footerHtml) {
      footerEl.innerHTML = footerHtml;
      footerEl.hidden = false;
    } else {
      footerEl.innerHTML = "";
      footerEl.hidden = true;
    }
    overlay.hidden = false;
  }

  function closeModal() {
    const overlay = document.getElementById("modal-overlay");
    if (overlay) overlay.hidden = true;
  }

  function openGuidebookModal(unitId) {
    const u = getUnitById(unitId);
    if (!u) return;
    const gb = u.guidebook || {};
    let html = "";
    if (gb.summary) html += '<p class="card-sub" style="color:var(--text);">' + escapeHtml(gb.summary) + "</p>";
    if (Array.isArray(gb.tips) && gb.tips.length) {
      html += '<div class="card"><h4 class="card-title">💡 Catatan Penting Taiwan</h4><ul style="margin:6px 0 0;padding-left:18px;font-size:13.5px;">';
      gb.tips.forEach(function (t) { html += '<li style="margin-bottom:4px;">' + escapeHtml(t) + "</li>"; });
      html += "</ul></div>";
    }
    if (Array.isArray(gb.patterns) && gb.patterns.length) {
      html += '<h4 class="card-title" style="margin-top:4px;">📌 Frasa Kunci Unit ' + escapeHtml(u.order) + "</h4>";
      gb.patterns.forEach(function (p) {
        html +=
          '<div class="guide-phrase">' +
          '<div>' +
          renderRubyHtml(p, { left: true, size: "sm", showPinyin: true, showZhuyin: true }) +
          '<div class="vocab-meaning" style="margin-top:4px;">' + escapeHtml(p.meaning) + "</div>" +
          "</div>" +
          '<button type="button" class="audio-mini-btn" data-action="speak" data-text="' + escapeHtml(p.traditional) + '">🔊</button>' +
          "</div>";
      });
    }
    openModal("📖 Panduan " + u.title, html);
  }

  function openBopoDetailModal(symId) {
    const it = getAllBopomofoItems().find(function (x) { return x.id === symId; });
    if (!it) return;
    const pct = clampNum(Number(state.bopomofoMastery[it.id] || 0), 0, 100);
    const hasStrokes = Array.isArray(it.strokes) && it.strokes.length > 0;

    let html =
      '<div class="q-card">' +
      '<div class="tc-font" style="font-size:64px;font-weight:900;line-height:1;">' + escapeHtml(it.symbol) + "</div>" +
      '<div style="font-size:18px;font-weight:800;color:var(--sky-dark);">' + escapeHtml(it.pinyin) + "</div>" +
      '<div class="q-audio-row">' +
      '<button type="button" class="q-audio-btn" data-action="speak" data-text="' + escapeHtml(it.speakText || it.symbol) + '">🔊 Bunyi Normal</button>' +
      '<button type="button" class="q-audio-btn is-slow" data-action="speak-slow" data-text="' + escapeHtml(it.speakText || it.symbol) + '">🐢 Pelan</button>' +
      "</div>" +
      '<div class="progress-track" style="max-width:220px;"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="card-sub">Penguasaan: ' + pct + "% • " + (hasStrokes ? (it.strokes.length + " goresan") : "Kombinasi suku kata") + "</div>" +
      "</div>";

    if (it.soundHint) {
      html += '<div class="card"><div class="setting-title">🗣️ Cara Pengucapan</div><p class="card-sub" style="margin-top:4px;">' + escapeHtml(it.soundHint) + "</p></div>";
    }
    if (it.keyboardTip) {
      html += '<div class="card"><div class="setting-title">⌨️ Tips Keyboard Bopomofo HP</div><p class="card-sub" style="margin-top:4px;">' + escapeHtml(it.keyboardTip) + "</p></div>";
    }
    if (it.example) {
      html +=
        '<div class="guide-phrase">' +
        '<div><div class="setting-desc">Contoh Kata Taiwan</div>' +
        renderRubyHtml(it.example, { left: true, size: "sm", showPinyin: true, showZhuyin: true }) +
        '<div class="vocab-meaning" style="margin-top:3px;">' + escapeHtml(it.example.meaning) + "</div></div>" +
        '<button type="button" class="audio-mini-btn" data-action="speak" data-text="' + escapeHtml(it.example.traditional) + '">🔊</button>' +
        "</div>";
    }

    const footer = hasStrokes
      ? '<button type="button" class="btn btn-sky btn-block" data-action="start-bopo-write-single" data-id="' + escapeHtml(it.id) + '">✍️ Latihan Menulis 3 Tahap</button>'
      : '<button type="button" class="btn btn-outline btn-block" data-action="close-modal">Tutup</button>';

    openModal("Detail " + it.symbol + " (" + it.pinyin + ")", html, footer);
  }

  function openBopoTipsModal() {
    const tips = (window.GUOYUGO_BOPOMOFO && Array.isArray(window.GUOYUGO_BOPOMOFO.tips))
      ? window.GUOYUGO_BOPOMOFO.tips
      : [];
    let html = tips.map(function (t) {
      return '<div class="card"><div class="setting-title">' + escapeHtml(t.title) + '</div><p class="card-sub" style="margin-top:4px;">' + escapeHtml(t.body) + "</p></div>";
    }).join("");
    if (!html) html = '<p class="card-sub">Tips belum tersedia.</p>';
    openModal("💡 Tips Bopomofo & Keyboard Taiwan", html);
  }

  function openAddPhraseModal() {
    const html =
      '<form id="add-phrase-form" style="display:flex;flex-direction:column;gap:10px;">' +
      '<div class="form-group"><label class="form-label">Huruf Tradisional (繁體字) *</label><input name="traditional" class="form-input tc-font" required placeholder="Contoh: 沒關係" /></div>' +
      '<div class="form-group"><label class="form-label">Pinyin (pisahkan spasi tiap karakter)</label><input name="pinyin" class="form-input" placeholder="Contoh: méi guān xi" /></div>' +
      '<div class="form-group"><label class="form-label">Bopomofo / Zhuyin (opsional)</label><input name="zhuyin" class="form-input tc-font" placeholder="Contoh: ㄇㄟˊ ㄍㄨㄢ ㄒㄧ" /></div>' +
      '<div class="form-group"><label class="form-label">Arti Bahasa Indonesia *</label><input name="meaning" class="form-input" required placeholder="Contoh: Tidak apa-apa" /></div>' +
      '<div class="form-group"><label class="form-label">Catatan (opsional)</label><input name="note" class="form-input" placeholder="Misal: dari chat sama cece" /></div>' +
      "</form>";
    const footer = '<button type="button" class="btn btn-primary btn-block" data-action="submit-add-phrase">Simpan ke Kosakata & SRS</button>';
    openModal("＋ Tambah Frasa Kustom", html, footer);
  }

  function openMasteryModal() {
    const evalRes = evaluateSectionMastery(state.activeSectionId);
    const html =
      '<p class="card-sub">Untuk naik ke Section berikutnya secara otomatis, penuhi seluruh syarat gabungan di bawah ini:</p>' +
      '<div class="req-list">' +
      renderReqRow("Selesaikan semua Lesson terbuka", evalRes.comp.done + "/" + evalRes.comp.total, evalRes.lessonsOk) +
      renderReqRow("Akurasi rata-rata ≥ " + evalRes.minAcc + "%", evalRes.acc + "%", evalRes.accOk) +
      renderReqRow("Penguasaan 37 simbol Zhuyin ≥ " + evalRes.minBopo + "%", evalRes.bopoPct + "%", evalRes.bopoOk) +
      renderReqRow("Lulus Ujian Akhir Section", evalRes.examOk ? ("Lulus " + evalRes.examInfo.score + "%") : "Belum", evalRes.examOk) +
      "</div>" +
      '<p class="card-sub">Mulai <strong>Section 2 ke atas</strong>, bantuan Pinyin & Bopomofo otomatis dikunci di awal unit dan hanya terbuka otomatis jika kamu sering salah pada unit tersebut.</p>';
    openModal("🎯 Mastery Engine — " + evalRes.sec.title.split(":")[0], html);
  }

  function openDebugModal() {
    const voices = refreshVoices();
    const twVoice = pickTaiwanVoice();
    const logs = window.GUOYUGO_LOGS || [];
    const missing = window.GUOYUGO_MISSING_FILES || [];

    let html =
      '<div class="card">' +
      '<div class="setting-title">Status Modul & Perangkat</div>' +
      '<p class="card-sub" style="margin-top:6px;">' +
      "• Section dimuat: <strong>" + getSections().length + "</strong><br/>" +
      "• Unit dimuat: <strong>" + getUnits().length + "</strong><br/>" +
      "• Simbol Bopomofo: <strong>" + getAllBopomofoItems().length + "</strong><br/>" +
      "• Kanvas Tulis: <strong>" + (window.GUOYUGO_WRITER ? "Aktif" : "Belum dimuat") + "</strong><br/>" +
      "• Suara zh-TW: <strong>" + (twVoice ? escapeHtml(twVoice.name + " (" + twVoice.lang + ")") : "Default sistem (" + voices.length + " suara)") + "</strong><br/>" +
      "• File gagal dimuat: <strong>" + (missing.length ? escapeHtml(missing.join(", ")) : "Tidak ada") + "</strong>" +
      "</p></div>";

    html += '<div class="setting-title">Log Error Terbaru (' + logs.length + ")</div>";
    if (!logs.length) {
      html += '<div class="log-item">✅ Tidak ada error tercatat. Semua berjalan normal!</div>';
    } else {
      logs.slice().reverse().slice(0, 12).forEach(function (l) {
        html +=
          '<div class="log-item">' +
          '<div class="log-time">' + escapeHtml(l.time) + " • " + escapeHtml(l.type) + "</div>" +
          "<div><strong>" + escapeHtml(l.message) + "</strong>" + (l.detail ? " — " + escapeHtml(l.detail) : "") + "</div>" +
          "</div>";
      });
    }

    const footer =
      '<button type="button" class="btn btn-primary" style="flex:1;" data-action="run-autofix">🔧 Auto-Fix Aman</button>' +
      '<button type="button" class="btn btn-outline" style="flex:1;" data-action="clear-sw-cache">🔄 Segarkan Cache</button>';
    openModal("🔧 Diagnostik & Perbaikan Mandiri", html, footer);
  }

  function runAutoFix() {
    try {
      state = sanitizeState(state);
      syncSectionUnlocks();
      saveState();
      window.GUOYUGO_LOGS = [];
      const badge = document.getElementById("debug-error-badge");
      if (badge) badge.hidden = true;
      closeModal();
      renderHeader();
      renderCurrentTab();
      showToast("✅ Auto-Fix selesai! Struktur data diperiksa & dirapikan.");
    } catch (e) {
      logErr("Auto-Fix", e.message);
      showToast("Gagal menjalankan Auto-Fix: " + e.message);
    }
  }

  function clearSwCacheAndReload() {
    if ("caches" in window) {
      caches.keys().then(function (keys) {
        return Promise.all(keys.map(function (k) { return caches.delete(k); }));
      }).then(function () {
        showToast("Cache dibersihkan. Memuat ulang...");
        setTimeout(function () { window.location.reload(); }, 600);
      }).catch(function () {
        window.location.reload();
      });
    } else {
      window.location.reload();
    }
  }

  // =========================================================================
  // 13. EXPORT / IMPORT JSON & CLIPBOARD
  // =========================================================================
  function exportJsonBackup() {
    try {
      const payload = JSON.stringify(state, null, 2);
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "guoyugo-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast("Cadangan JSON berhasil diunduh.");
    } catch (e) {
      logErr("Export JSON", e.message);
      showToast("Gagal mengekspor JSON.");
    }
  }

  function handleImportFile(event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function () {
      const parsed = safeParseJSON(reader.result);
      if (!parsed || typeof parsed !== "object") {
        showToast("File JSON tidak valid.");
        return;
      }
      if (parsed.version === 4) {
        state = sanitizeState(parsed);
      } else {
        state = sanitizeState(migrateFromV3(parsed, createDefaultState()));
      }
      syncSectionUnlocks();
      saveState();
      applyTheme();
      renderHeader();
      renderCurrentTab();
      showToast("✅ Progres berhasil dipulihkan dari JSON!");
    };
    reader.readAsText(file);
    event.target.value = "";
  }

  function copyAiReport() {
    const text = buildAiEvaluationReport();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("📋 Laporan Evaluasi AI tersalin! Tinggal tempel di chat.");
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("📋 Laporan tersalin!");
    } catch (_) {
      showToast("Gagal menyalin otomatis. Salin manual dari kotak laporan.");
    }
    document.body.removeChild(ta);
  }

  // =========================================================================
  // 14. EVENT DELEGATION TUNGGAL & BOOTSTRAPPING
  // =========================================================================
  function handleActionClick(btn) {
    const action = btn.getAttribute("data-action");
    if (!action) return;

    switch (action) {
      case "select-section":
        state.activeSectionId = btn.getAttribute("data-sec") || "sec1";
        saveState();
        renderHeader();
        renderLearnView();
        break;
      case "open-guidebook":
        openGuidebookModal(btn.getAttribute("data-unit"));
        break;
      case "open-mastery-modal":
        openMasteryModal();
        break;
      case "start-lesson":
        startLessonSession(btn.getAttribute("data-unit"), btn.getAttribute("data-lesson"));
        break;
      case "jump-unit":
        startJumpUnitSession(btn.getAttribute("data-unit"));
        break;
      case "start-section-exam":
        startSectionExamSession(btn.getAttribute("data-sec"));
        break;
      case "speak":
        speakTW(btn.getAttribute("data-text"), false);
        break;
      case "speak-slow":
        speakTW(btn.getAttribute("data-text"), true);
        break;
      case "vocab-filter":
        vocabFilter = btn.getAttribute("data-filter") || "all";
        renderVocabView();
        break;
      case "start-vocab-srs":
        startVocabSrsSession();
        break;
      case "open-add-phrase":
        openAddPhraseModal();
        break;
      case "submit-add-phrase": {
        const form = document.getElementById("add-phrase-form");
        if (!form) break;
        const fd = new FormData(form);
        const trad = String(fd.get("traditional") || "").trim();
        const meaning = String(fd.get("meaning") || "").trim();
        if (!trad || !meaning) {
          showToast("Huruf Tradisional dan Arti wajib diisi.");
          break;
        }
        const id = "custom_" + Date.now();
        state.customPhrases.unshift({
          id: id,
          traditional: trad,
          pinyin: String(fd.get("pinyin") || "").trim(),
          zhuyin: String(fd.get("zhuyin") || "").trim(),
          meaning: meaning,
          note: String(fd.get("note") || "").trim(),
          createdAt: Date.now()
        });
        state.srs[id] = { box: 1, nextReview: Date.now(), seen: 0, wrong: 0 };
        saveState();
        closeModal();
        renderVocabView();
        showToast("✅ Frasa kustom disimpan & masuk antrean SRS!");
        break;
      }
      case "delete-custom": {
        const delId = btn.getAttribute("data-id");
        state.customPhrases = state.customPhrases.filter(function (p) { return p.id !== delId; });
        delete state.srs[delId];
        saveState();
        renderVocabView();
        showToast("Frasa kustom dihapus.");
        break;
      }
      case "bopo-subtab":
        state.activeBopoSubtab = btn.getAttribute("data-subtab") || "zhuyin";
        saveState();
        renderBopomofoView();
        break;
      case "open-bopo-tips":
        openBopoTipsModal();
        break;
      case "open-bopo-detail":
        openBopoDetailModal(btn.getAttribute("data-id"));
        break;
      case "start-bopo-mixed":
        startBopomofoMixedSession(btn.getAttribute("data-subtab") || "zhuyin");
        break;
      case "start-bopo-write-single":
        closeModal();
        startSingleBopomofoWriteSession(btn.getAttribute("data-id"));
        break;
      case "select-choice":
        if (!activeSession || activeSession.checked) break;
        activeSession.selectedChoice = btn.getAttribute("data-val");
        renderCurrentQuizQuestion();
        break;
      case "add-token": {
        if (!activeSession || activeSession.checked) break;
        const q = activeSession.queue[0];
        const bIdx = Number(btn.getAttribute("data-idx"));
        if (q && q.bankTokens && q.bankTokens[bIdx] !== undefined) {
          activeSession.builtTokens.push({ bankIdx: bIdx, token: q.bankTokens[bIdx] });
          renderCurrentQuizQuestion();
        }
        break;
      }
      case "remove-token": {
        if (!activeSession || activeSession.checked) break;
        const rIdx = Number(btn.getAttribute("data-idx"));
        activeSession.builtTokens.splice(rIdx, 1);
        renderCurrentQuizQuestion();
        break;
      }
      case "quiz-toggle-aid":
        if (!activeSession || activeSession.aidsLocked) break;
        activeSession.sessionShowAids = !activeSession.sessionShowAids;
        renderCurrentQuizQuestion();
        break;
      case "quiz-check":
        checkCurrentAnswer();
        break;
      case "quiz-next":
        advanceQuizQueue();
        break;
      case "close-quiz":
        closeQuizSession();
        break;
      case "close-modal":
        closeModal();
        break;
      case "toggle-pinyin":
        state.settings.showPinyin = !state.settings.showPinyin;
        saveState();
        renderHeader();
        renderSettingsView();
        break;
      case "toggle-zhuyin":
        state.settings.showZhuyin = !state.settings.showZhuyin;
        saveState();
        renderHeader();
        renderSettingsView();
        break;
      case "toggle-dark":
        state.settings.darkMode = !state.settings.darkMode;
        saveState();
        applyTheme();
        renderSettingsView();
        break;
      case "set-rate":
        state.settings.speechRate = clampNum(Number(btn.getAttribute("data-rate") || 0.95), 0.6, 1.25);
        saveState();
        renderSettingsView();
        speakTW("你好，歡迎來到台灣", false);
        break;
      case "copy-ai-report":
        copyAiReport();
        break;
      case "export-json":
        exportJsonBackup();
        break;
      case "import-json-trigger": {
        const inp = document.getElementById("import-json-file");
        if (inp) inp.click();
        break;
      }
      case "open-debug":
        openDebugModal();
        break;
      case "run-autofix":
        runAutoFix();
        break;
      case "clear-sw-cache":
        clearSwCacheAndReload();
        break;
      case "reset-progress":
        if (window.confirm("Yakin reset seluruh progres belajar di perangkat ini? Pastikan sudah Export JSON dulu.")) {
          state = createDefaultState();
          saveState();
          applyTheme();
          renderHeader();
          renderCurrentTab();
          showToast("Progres telah direset.");
        }
        break;
    }
  }

  function bindGlobalEvents() {
    document.addEventListener("click", function (e) {
      const navBtn = e.target.closest("#bottom-nav .nav-item");
      if (navBtn) {
        switchTab(navBtn.getAttribute("data-tab") || "learn");
        return;
      }
      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        handleActionClick(actionBtn);
        return;
      }
      if (e.target.id === "modal-overlay") {
        closeModal();
      }
    });

    const headerMastery = document.getElementById("btn-header-mastery");
    if (headerMastery) headerMastery.addEventListener("click", openMasteryModal);

    const headerAid = document.getElementById("btn-header-aid");
    if (headerAid) {
      headerAid.addEventListener("click", function () {
        const bothOn = state.settings.showPinyin && state.settings.showZhuyin;
        state.settings.showPinyin = !bothOn;
        state.settings.showZhuyin = !bothOn;
        saveState();
        renderHeader();
        renderCurrentTab();
        showToast(state.settings.showPinyin ? "Pinyin & Bopomofo ditampilkan" : "Pinyin & Bopomofo disembunyikan");
      });
    }

    const debugBtn = document.getElementById("btn-debug-open");
    if (debugBtn) debugBtn.addEventListener("click", openDebugModal);

    const quizClose = document.getElementById("quiz-close-btn");
    if (quizClose) {
      quizClose.addEventListener("click", function () {
        if (!activeSession || !activeSession.queue.length || window.confirm("Keluar dari sesi latihan sekarang?")) {
          closeQuizSession();
        }
      });
    }

    const modalClose = document.getElementById("modal-close-btn");
    if (modalClose) modalClose.addEventListener("click", closeModal);
  }

  function boot() {
    try {
      applyTheme();
      syncSectionUnlocks();
      bindGlobalEvents();
      switchTab(state.activeTab || "learn");
      window.GUOYUGO_BOOTED = true;
    } catch (e) {
      logErr("Boot Error", e.message, e.stack || "");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
