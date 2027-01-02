// @ts-nocheck
/* ==========================================================================
   GuóyǔGo — Mesin Kanvas Latihan Menulis Bopomofo 3 Tahap (bopomofo-write.js)
   Simpan di Acode dengan nama persis: bopomofo-write.js (sejajar index.html)
   Fitur: Panduan 3 tahap (Tebalkan / Titik Awal / Ingatan), validasi urutan &
          arah tarikan jari ramah layar HP, demo animasi goresan, & auto-snap.
   ========================================================================== */

(function () {
  "use strict";

  // =========================================================================
  // UTILITAS GEOMETRI (KOORDINAT NORMAL 0..100)
  // =========================================================================
  function dist(a, b) {
    const dx = a[0] - b[0];
    const dy = a[1] - b[1];
    return Math.hypot(dx, dy);
  }

  function polylineLength(pts) {
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += dist(pts[i - 1], pts[i]);
    }
    return total;
  }

  function resamplePolyline(pts, count) {
    if (!pts || !pts.length) return [];
    if (pts.length === 1) {
      const single = [];
      for (let i = 0; i < count; i++) single.push([pts[0][0], pts[0][1]]);
      return single;
    }

    const totalLen = polylineLength(pts);
    if (totalLen < 0.001) {
      const out = [];
      for (let i = 0; i < count; i++) out.push([pts[0][0], pts[0][1]]);
      return out;
    }

    const step = totalLen / (count - 1);
    const res = [[pts[0][0], pts[0][1]]];
    let acc = 0;
    let prev = pts[0];

    for (let i = 1; i < pts.length; i++) {
      let cur = pts[i];
      let segLen = dist(prev, cur);
      while (acc + segLen >= step && res.length < count) {
        const remain = step - acc;
        const t = segLen > 0 ? remain / segLen : 0;
        const nx = prev[0] + (cur[0] - prev[0]) * t;
        const ny = prev[1] + (cur[1] - prev[1]) * t;
        const np = [nx, ny];
        res.push(np);
        prev = np;
        segLen = dist(prev, cur);
        acc = 0;
      }
      acc += segLen;
      prev = cur;
    }

    while (res.length < count) {
      const last = pts[pts.length - 1];
      res.push([last[0], last[1]]);
    }
    return res;
  }

  function pointToSegmentDist(p, a, b) {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const lenSq = dx * dx + dy * dy;
    if (lenSq < 0.0001) return dist(p, a);
    let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / lenSq;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
  }

  function pointToPolylineDist(p, poly) {
    if (poly.length === 1) return dist(p, poly[0]);
    let best = Infinity;
    for (let i = 1; i < poly.length; i++) {
      const d = pointToSegmentDist(p, poly[i - 1], poly[i]);
      if (d < best) best = d;
    }
    return best;
  }

  function averagePairDist(aPts, bPts) {
    const n = Math.min(aPts.length, bPts.length);
    if (!n) return Infinity;
    let sum = 0;
    for (let i = 0; i < n; i++) sum += dist(aPts[i], bPts[i]);
    return sum / n;
  }

  function validateStroke(userPts, refPts) {
    if (!userPts || !userPts.length || !refPts || !refPts.length) {
      return { ok: false, reason: "Goresan terlalu pendek. Coba tarik lebih jelas." };
    }

    const refLen = polylineLength(refPts);
    const userLen = polylineLength(userPts);
    const refStart = refPts[0];
    const refEnd = refPts[refPts.length - 1];
    const userStart = userPts[0];
    const userEnd = userPts[userPts.length - 1];

    // Kasus khusus goresan titik pendek (mis. nada ringan ˙)
    if (refLen < 20) {
      const mid = [(refStart[0] + refEnd[0]) / 2, (refStart[1] + refEnd[1]) / 2];
      const uMid = userPts[Math.floor(userPts.length / 2)];
      if (dist(uMid, mid) <= 26 && userLen <= 46) {
        return { ok: true };
      }
      return { ok: false, reason: "Buat titik pendek tepat di posisi panduan." };
    }

    if (userPts.length < 3 || userLen < Math.max(10, refLen * 0.42)) {
      return { ok: false, reason: "Tarikan terlalu pendek — ikuti garis sampai ujung." };
    }

    if (userLen > refLen * 2.25) {
      return { ok: false, reason: "Garis terlalu panjang atau berputar. Coba tarik sekali jalan." };
    }

    const startDist = dist(userStart, refStart);
    const endDist = dist(userEnd, refEnd);
    const reverseStartDist = dist(userStart, refEnd);
    const reverseEndDist = dist(userEnd, refStart);

    // Deteksi khusus arah terbalik
    if (startDist > 26 && reverseStartDist < 24 && reverseEndDist < 28) {
      return { ok: false, reason: "Arah terbalik! Mulai dari titik bernomor dan ikuti arah panah." };
    }

    if (startDist > 30) {
      return { ok: false, reason: "Mulai tarikan tepat dari titik awal goresan." };
    }

    if (endDist > 32) {
      return { ok: false, reason: "Akhiri tarikan lebih dekat ke ujung goresan." };
    }

    const SAMPLES = 24;
    const uRes = resamplePolyline(userPts, SAMPLES);
    const rRes = resamplePolyline(refPts, SAMPLES);
    const rRev = rRes.slice().reverse();

    // Cek koridor dari garis user ke garis referensi (presisi)
    let sumUserToRef = 0;
    let maxUserToRef = 0;
    for (let i = 0; i < uRes.length; i++) {
      const d = pointToPolylineDist(uRes[i], refPts);
      sumUserToRef += d;
      if (d > maxUserToRef) maxUserToRef = d;
    }
    const avgUserToRef = sumUserToRef / uRes.length;

    // Cek cakupan dari garis referensi ke garis user (tidak boleh memotong sudut terlalu jauh)
    let sumRefToUser = 0;
    for (let i = 0; i < rRes.length; i++) {
      sumRefToUser += pointToPolylineDist(rRes[i], userPts);
    }
    const avgRefToUser = sumRefToUser / rRes.length;

    const fwdDist = averagePairDist(uRes, rRes);
    const revDist = averagePairDist(uRes, rRev);

    if (dist(refStart, refEnd) > 15 && revDist < fwdDist * 0.88) {
      return { ok: false, reason: "Arah tarikan terbalik. Ikuti panah dari titik awal." };
    }

    if (avgUserToRef > 17 || maxUserToRef > 36 || avgRefToUser > 19 || fwdDist > 26) {
      return { ok: false, reason: "Jalur agak melenceng — ikuti bentuk belokan hurufnya." };
    }

    return { ok: true };
  }

  // =========================================================================
  // MESIN KANVAS & RENDERING
  // =========================================================================
  function mountWriter(container, item, options) {
    const opts = options || {};
    const stage = Number(opts.stage || 1);
    const strokes = (item && Array.isArray(item.strokes)) ? item.strokes : [];

    if (!container || !strokes.length) {
      if (container) {
        container.innerHTML = '<div class="writer-feedback">Data goresan untuk simbol ini belum tersedia.</div>';
      }
      return { destroy: function () {} };
    }

    container.innerHTML =
      '<div class="writer-canvas-box" data-writer-box>' +
      '<canvas class="writer-canvas" data-writer-canvas></canvas>' +
      "</div>" +
      '<div class="writer-feedback" data-writer-feedback></div>' +
      '<div class="writer-controls">' +
      '<button type="button" class="btn btn-sm btn-outline" data-writer-demo>▶ Demo Urutan</button>' +
      '<button type="button" class="btn btn-sm btn-outline" data-writer-hint>💡 Intip Goresan</button>' +
      '<button type="button" class="btn btn-sm btn-ghost" data-writer-reset>↺ Ulangi</button>' +
      "</div>";

    const boxEl = container.querySelector("[data-writer-box]");
    const canvas = container.querySelector("[data-writer-canvas]");
    const feedbackEl = container.querySelector("[data-writer-feedback]");
    const demoBtn = container.querySelector("[data-writer-demo]");
    const hintBtn = container.querySelector("[data-writer-hint]");
    const resetBtn = container.querySelector("[data-writer-reset]");
    const ctx = canvas.getContext("2d");

    let currentIdx = 0;
    let isDrawing = false;
    let activePointerId = null;
    let userPoints = [];
    let consecutiveMistakes = 0;
    let totalMistakes = 0;
    let revealHint = false;
    let finished = false;
    let destroyed = false;
    let demoRaf = null;
    let demoState = null;
    let hintTimer = null;
    let shakeTimer = null;

    let cssSize = 280;
    let dpr = 1;

    function getPalette() {
      const dark = document.body.classList.contains("theme-dark");
      return {
        grid: dark ? "rgba(148, 163, 184, 0.22)" : "rgba(148, 163, 184, 0.36)",
        ghost: dark ? "rgba(148, 163, 184, 0.22)" : "rgba(148, 163, 184, 0.32)",
        activeGuide: dark ? "rgba(56, 189, 248, 0.72)" : "rgba(2, 132, 199, 0.65)",
        doneStroke: dark ? "#34d399" : "#059669",
        userInk: dark ? "#f8fafc" : "#0f172a",
        demoStroke: "#f59e0b",
        dotBg: "#0284c7",
        dotText: "#ffffff"
      };
    }

    function toCanvasXY(pt) {
      return [(pt[0] / 100) * cssSize, (pt[1] / 100) * cssSize];
    }

    function resizeCanvas() {
      if (destroyed) return;
      const rect = boxEl.getBoundingClientRect();
      cssSize = Math.max(220, Math.min(300, Math.round(rect.width || 280)));
      dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(cssSize * dpr);
      canvas.height = Math.round(cssSize * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawAll();
    }

    function setFeedback(msg, tone) {
      if (!feedbackEl) return;
      feedbackEl.textContent = msg;
      feedbackEl.classList.remove("is-ok", "is-err");
      if (tone === "ok") feedbackEl.classList.add("is-ok");
      else if (tone === "err") feedbackEl.classList.add("is-err");
    }

    function drawStrokePath(pts, color, width, dashed) {
      if (!pts || !pts.length) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (dashed) ctx.setLineDash([7, 7]);

      if (pts.length === 1) {
        const p = toCanvasXY(pts[0]);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p[0], p[1], width / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        const p0 = toCanvasXY(pts[0]);
        ctx.moveTo(p0[0], p0[1]);
        for (let i = 1; i < pts.length; i++) {
          const pi = toCanvasXY(pts[i]);
          ctx.lineTo(pi[0], pi[1]);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawDirectionArrow(pts, color) {
      if (!pts || pts.length < 2) return;
      const p0 = toCanvasXY(pts[0]);
      const p1 = toCanvasXY(pts[1]);
      const segLen = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
      if (segLen < 8) return;

      const ratio = Math.min(0.42, 34 / segLen);
      const ax = p0[0] + (p1[0] - p0[0]) * ratio;
      const ay = p0[1] + (p1[1] - p0[1]) * ratio;
      const angle = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]);
      const head = 9;

      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";

      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(ax - head * Math.cos(angle - Math.PI / 6), ay - head * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(ax - head * Math.cos(angle + Math.PI / 6), ay - head * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function drawStartBadge(pt, numberText, pal) {
      const p = toCanvasXY(pt);
      ctx.save();
      ctx.fillStyle = pal.dotBg;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = pal.dotText;
      ctx.font = "800 11px Inter, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(String(numberText), p[0], p[1] + 0.5);
      ctx.restore();
    }

    function drawGrid(pal) {
      const pad = cssSize * 0.1;
      const mid = cssSize / 2;
      ctx.save();
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([5, 5]);

      ctx.strokeRect(pad, pad, cssSize - pad * 2, cssSize - pad * 2);

      ctx.beginPath();
      ctx.moveTo(mid, pad);
      ctx.lineTo(mid, cssSize - pad);
      ctx.moveTo(pad, mid);
      ctx.lineTo(cssSize - pad, mid);
      ctx.stroke();
      ctx.restore();
    }

    function drawAll() {
      if (destroyed) return;
      const pal = getPalette();
      const strokeW = Math.max(12, cssSize * 0.056);

      ctx.clearRect(0, 0, cssSize, cssSize);
      drawGrid(pal);

      // 1. Bayangan seluruh huruf (Tahap 1, atau saat mode Intip/Hint aktif, atau saat Demo)
      const showFullGhost = stage === 1 || revealHint || !!demoState;
      if (showFullGhost) {
        for (let i = 0; i < strokes.length; i++) {
          drawStrokePath(strokes[i], pal.ghost, strokeW, false);
        }
      }

      // 2. Goresan yang sudah lulus (dirapikan otomatis / auto-snap)
      for (let i = 0; i < currentIdx; i++) {
        drawStrokePath(strokes[i], pal.doneStroke, strokeW, false);
      }

      // 3. Panduan goresan aktif saat ini
      if (!finished && !demoState && currentIdx < strokes.length) {
        const curStroke = strokes[currentIdx];
        const showActiveLine = stage === 1 || revealHint;
        const showStartDot = stage === 1 || stage === 2 || revealHint;

        if (showActiveLine) {
          drawStrokePath(curStroke, pal.activeGuide, 4, true);
          drawDirectionArrow(curStroke, pal.activeGuide);
        }
        if (showStartDot) {
          drawStartBadge(curStroke[0], currentIdx + 1, pal);
        }
      }

      // 4. Animasi Demo Urutan Goresan
      if (demoState) {
        for (let s = 0; s < demoState.strokeIdx; s++) {
          drawStrokePath(strokes[s], pal.demoStroke, strokeW * 0.88, false);
        }
        const activeDemoPts = demoState.sampled[demoState.strokeIdx];
        if (activeDemoPts && activeDemoPts.length) {
          const upto = Math.max(1, Math.min(activeDemoPts.length, Math.floor(demoState.progress * activeDemoPts.length)));
          const slice = activeDemoPts.slice(0, upto);
          drawStrokePath(slice, pal.demoStroke, strokeW * 0.9, false);
          const tip = toCanvasXY(slice[slice.length - 1]);
          ctx.save();
          ctx.fillStyle = "#dc2626";
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // 5. Tinta aktif yang sedang ditarik jari pengguna
      if (userPoints.length > 0) {
        drawStrokePath(userPoints, pal.userInk, strokeW * 0.85, false);
      }
    }

    // =======================================================================
    // ANIMASI DEMO & BANTUAN INTIP
    // =======================================================================
    function stopDemo() {
      if (demoRaf) {
        cancelAnimationFrame(demoRaf);
        demoRaf = null;
      }
      demoState = null;
    }

    function playDemo() {
      if (destroyed) return;
      stopDemo();
      const sampled = strokes.map(function (st) {
        return resamplePolyline(st, 36);
      });
      demoState = { strokeIdx: 0, progress: 0, sampled: sampled };
      setFeedback("Memutar demo urutan goresan (" + strokes.length + " goresan)...", "");

      let lastTs = performance.now();
      function step(now) {
        if (destroyed || !demoState) return;
        const dt = Math.min(0.05, (now - lastTs) / 1000);
        lastTs = now;
        demoState.progress += dt * 1.45;
        if (demoState.progress >= 1) {
          demoState.strokeIdx++;
          demoState.progress = 0;
          if (demoState.strokeIdx >= strokes.length) {
            stopDemo();
            drawAll();
            updateReadyPrompt();
            return;
          }
        }
        drawAll();
        demoRaf = requestAnimationFrame(step);
      }
      demoRaf = requestAnimationFrame(step);
    }

    function flashHint(durationMs) {
      if (destroyed || finished) return;
      revealHint = true;
      drawAll();
      if (hintTimer) clearTimeout(hintTimer);
      hintTimer = setTimeout(function () {
        if (stage !== 1 && consecutiveMistakes < 2) {
          revealHint = false;
          drawAll();
        }
      }, durationMs || 2600);
    }

    function triggerShake() {
      if (!boxEl) return;
      boxEl.classList.remove("is-shake");
      void boxEl.offsetWidth;
      boxEl.classList.add("is-shake");
      if (shakeTimer) clearTimeout(shakeTimer);
      shakeTimer = setTimeout(function () {
        if (boxEl) boxEl.classList.remove("is-shake");
      }, 360);
    }

    function updateReadyPrompt() {
      if (finished) return;
      const num = currentIdx + 1;
      const tot = strokes.length;
      if (stage === 1) {
        setFeedback("Goresan " + num + "/" + tot + " — Tebalkan mulai dari titik " + num + ".", "");
      } else if (stage === 2) {
        setFeedback("Goresan " + num + "/" + tot + " — Mulai dari titik " + num + " (salah 2× bayangan muncul).", "");
      } else {
        setFeedback("Goresan " + num + "/" + tot + " — Tulis dari ingatanmu!", "");
      }
    }

    // =======================================================================
    // INPUT SENTUH / POINTER (ANTI-SCROLL DI HP)
    // =======================================================================
    function getNormalizedPoint(event) {
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      return [Math.max(0, Math.min(100, x)), Math.max(0, Math.min(100, y))];
    }

    function onPointerDown(e) {
      if (finished || destroyed) return;
      if (demoState) stopDemo();
      e.preventDefault();
      isDrawing = true;
      activePointerId = e.pointerId;
      userPoints = [getNormalizedPoint(e)];
      if (canvas.setPointerCapture) {
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      }
      drawAll();
    }

    function onPointerMove(e) {
      if (!isDrawing || finished || destroyed) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      e.preventDefault();
      const pt = getNormalizedPoint(e);
      const prev = userPoints[userPoints.length - 1];
      if (!prev || dist(prev, pt) >= 1.2) {
        userPoints.push(pt);
        drawAll();
      }
    }

    function onPointerUp(e) {
      if (!isDrawing || finished || destroyed) return;
      if (activePointerId !== null && e.pointerId !== activePointerId) return;
      e.preventDefault();
      isDrawing = false;
      activePointerId = null;

      const refStroke = strokes[currentIdx];
      const check = validateStroke(userPoints, refStroke);
      userPoints = [];

      if (check.ok) {
        currentIdx++;
        consecutiveMistakes = 0;
        revealHint = false;

        if (currentIdx >= strokes.length) {
          finished = true;
          boxEl.classList.add("is-done");
          drawAll();
          setFeedback("✅ Keren! Semua " + strokes.length + " goresan " + item.symbol + " benar!", "ok");
          if (typeof opts.onComplete === "function") {
            opts.onComplete({ mistakes: totalMistakes, stage: stage });
          }
        } else {
          drawAll();
          setFeedback("✅ Goresan " + currentIdx + " pas! Lanjut goresan " + (currentIdx + 1) + "/" + strokes.length + ".", "ok");
        }
      } else {
        totalMistakes++;
        consecutiveMistakes++;
        triggerShake();
        if (typeof opts.onMistake === "function") {
          opts.onMistake({ strokeIdx: currentIdx, reason: check.reason });
        }
        if (consecutiveMistakes >= 2 && stage >= 2) {
          revealHint = true;
          setFeedback(check.reason + " (Bantuan bayangan dimunculkan)", "err");
        } else {
          setFeedback(check.reason, "err");
        }
        drawAll();
      }
    }

    function preventTouchScroll(e) {
      e.preventDefault();
    }

    function onResetClick() {
      if (finished || destroyed) return;
      stopDemo();
      currentIdx = 0;
      consecutiveMistakes = 0;
      revealHint = false;
      userPoints = [];
      boxEl.classList.remove("is-done");
      drawAll();
      updateReadyPrompt();
    }

    function onHintClick() {
      if (finished || destroyed) return;
      stopDemo();
      flashHint(3200);
      setFeedback("💡 Ikuti garis putus-putus & panah untuk goresan " + (currentIdx + 1) + ".", "");
    }

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.addEventListener("touchstart", preventTouchScroll, { passive: false });
    canvas.addEventListener("touchmove", preventTouchScroll, { passive: false });

    demoBtn.addEventListener("click", playDemo);
    hintBtn.addEventListener("click", onHintClick);
    resetBtn.addEventListener("click", onResetClick);
    window.addEventListener("resize", resizeCanvas);

    resizeCanvas();
    updateReadyPrompt();

    return {
      playDemo: playDemo,
      destroy: function () {
        destroyed = true;
        stopDemo();
        if (hintTimer) clearTimeout(hintTimer);
        if (shakeTimer) clearTimeout(shakeTimer);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        canvas.removeEventListener("touchstart", preventTouchScroll);
        canvas.removeEventListener("touchmove", preventTouchScroll);
        demoBtn.removeEventListener("click", playDemo);
        hintBtn.removeEventListener("click", onHintClick);
        resetBtn.removeEventListener("click", onResetClick);
        window.removeEventListener("resize", resizeCanvas);
      }
    };
  }

  window.GUOYUGO_WRITER = {
    mount: mountWriter
  };
})();
