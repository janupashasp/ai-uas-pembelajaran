/* ==========================================================================
   MII212401 Kecerdasan Artifisial - Aplikasi Utama (Routing, State, KaTeX, Lightbox)
   Zero em-dash, accessible keyboard navigation, localStorage persistence.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    theme: "ka_uas_theme",
    completed: "ka_uas_completed_subtopics",
    quiz: "ka_uas_quiz_answers",
    notes: "ka_uas_practice_notes"
  };

  const state = {
    view: "modules",
    activeWeek: 8,
    formulaCategory: "Semua",
    formulaQuery: "",
    quizWeekFilter: "all",
    quizRetryWrongOnly: false,
    completedSubtopics: loadJson(STORAGE_KEYS.completed, []),
    quizAnswers: loadJson(STORAGE_KEYS.quiz, {}),
    practiceNotes: loadJson(STORAGE_KEYS.notes, {}),
    lastFocusedElement: null
  };

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // Abaikan jika storage dibatasi browser
    }
  }

  function renderMath(targetEl) {
    if (!targetEl) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(targetEl, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        // Fallback teks LaTeX tetap terbaca jika render gagal
      }
    }
  }

  // ---------- Confetti & Celebration Feedback ----------
  let toastTimer = null;

  function showCelebrationToast(message) {
    let toast = document.getElementById("ka-celebration-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "ka-celebration-toast";
      toast.className = "celebration-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.remove("is-visible");
    // Trigger reflow to restart animation on rapid clicks
    void toast.offsetWidth;
    toast.classList.add("is-visible");

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function launchConfetti(originRect, count = 55) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const originX = originRect ? originRect.left + originRect.width / 2 : window.innerWidth / 2;
    const originY = originRect ? Math.min(Math.max(originRect.top + originRect.height / 2, 80), window.innerHeight - 80) : window.innerHeight * 0.35;
    const colors = ["#DC3545", "#FB7185", "#059669", "#F59E0B", "#3B82F6", "#EC4899"];

    const particles = Array.from({ length: count }, () => {
      const angle = (Math.random() * Math.PI * 1.4) - Math.PI * 1.2;
      const speed = 4.5 + Math.random() * 8.5;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed + (Math.random() - 0.5) * 4,
        vy: Math.sin(angle) * speed - 2.5,
        size: 5 + Math.random() * 5,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        shape: Math.random() > 0.35 ? "rect" : "circle"
      };
    });

    const startTime = performance.now();
    const duration = 1400;

    function tick(now) {
      const elapsed = now - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28; // gravity
        p.vx *= 0.985;
        p.rotation += p.vRot;
        if (elapsed > duration * 0.6) {
          p.alpha = Math.max(0, 1 - (elapsed - duration * 0.6) / (duration * 0.4));
        }
        if (p.alpha > 0.02 && p.y < canvas.height + 20) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          if (p.shape === "rect") {
            ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      }

      if (alive && elapsed < duration + 100) {
        requestAnimationFrame(tick);
      } else {
        canvas.remove();
      }
    }

    requestAnimationFrame(tick);
  }

  function triggerCelebration(message, originRect, count = 55) {
    showCelebrationToast(message);
    launchConfetti(originRect, count);
  }

  // ---------- Theme Toggle ----------
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme) || "light";
    applyTheme(saved);

    const toggleBtn = document.getElementById("theme-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme") || "light";
        const next = cur === "light" ? "dark" : "light";
        applyTheme(next);
        localStorage.setItem(STORAGE_KEYS.theme, next);
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("theme-toggle");
    const label = document.getElementById("theme-label");
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
    if (label) {
      label.textContent = theme === "dark" ? "Mode Terang" : "Mode Gelap";
    }
  }

  // ---------- Mobile Drawer ----------
  function initDrawer() {
    const openBtn = document.getElementById("mobile-drawer-btn");
    const closeBtn = document.getElementById("close-drawer-btn");
    const backdrop = document.getElementById("drawer-backdrop");

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
  }

  function openDrawer() {
    const drawer = document.getElementById("sidebar-drawer");
    const openBtn = document.getElementById("mobile-drawer-btn");
    const backdrop = document.getElementById("drawer-backdrop");
    if (drawer) drawer.classList.add("is-open");
    if (backdrop) backdrop.hidden = false;
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    const drawer = document.getElementById("sidebar-drawer");
    const openBtn = document.getElementById("mobile-drawer-btn");
    const backdrop = document.getElementById("drawer-backdrop");
    if (drawer) drawer.classList.remove("is-open");
    if (backdrop) backdrop.hidden = true;
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
  }

  // ---------- Lightbox ----------
  function initLightbox() {
    const modal = document.getElementById("lightbox-modal");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal) return;

    modal.querySelectorAll('[data-close-lightbox="true"]').forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });
    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!modal.hidden) {
          closeLightbox();
        } else {
          const drawer = document.getElementById("sidebar-drawer");
          if (drawer && drawer.classList.contains("is-open")) {
            closeDrawer();
          }
        }
      }
    });
  }

  function openLightbox(src, caption, triggerEl) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");
    if (!modal || !img || !cap) return;

    state.lastFocusedElement = triggerEl || document.activeElement;
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    modal.hidden = false;
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    if (!modal) return;
    modal.hidden = true;
    if (img) img.src = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function bindSlideButtons(rootEl) {
    rootEl.querySelectorAll(".slide-thumb-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-src");
        const cap = btn.getAttribute("data-caption");
        openLightbox(src, cap, btn);
      });
    });

    rootEl.querySelectorAll(".slide-thumb-img").forEach((img) => {
      img.addEventListener("error", () => {
        const wrap = img.closest(".slide-thumb-btn");
        if (wrap) {
          wrap.innerHTML = `<span class="slide-error-note">Gambar slide gagal dimuat (${img.getAttribute("alt") || "Slide"}). Pastikan server lokal aktif.</span>`;
        }
      });
    });
  }

  // ---------- Progress & Sidebar ----------
  function getTotalSubtopics() {
    return (window.KA_MODULES || []).reduce((acc, m) => acc + m.subtopics.length, 0);
  }

  function updateGlobalProgress() {
    const total = getTotalSubtopics();
    const done = state.completedSubtopics.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    const el = document.getElementById("global-progress-text");
    if (el) {
      el.textContent = `${done}/${total} Topik (${pct}%)`;
    }
  }

  function renderSidebarModules() {
    const navList = document.getElementById("module-nav-list");
    if (!navList) return;

    const modules = window.KA_MODULES || [];
    navList.innerHTML = modules
      .map((m) => {
        const doneCount = m.subtopics.filter((st) => state.completedSubtopics.includes(st.id)).length;
        const isCurrent = state.view === "modules" && state.activeWeek === m.week;
        return `
          <button type="button" class="module-nav-btn ${isCurrent ? "is-current" : ""}" data-week="${m.week}">
            <span><strong>M${m.week}:</strong> ${m.title}</span>
            <span class="module-nav-meta">${doneCount}/${m.subtopics.length}</span>
          </button>
        `;
      })
      .join("");

    navList.querySelectorAll(".module-nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeWeek = Number(btn.getAttribute("data-week"));
        switchView("modules");
        closeDrawer();
      });
    });
  }

  // ---------- Navigation ----------
  function initNavigation() {
    document.querySelectorAll("[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const view = btn.getAttribute("data-view");
        switchView(view);
      });
    });
  }

  function switchView(view) {
    state.view = view;
    document.querySelectorAll("[data-view]").forEach((btn) => {
      const match = btn.getAttribute("data-view") === view;
      btn.classList.toggle("is-active", match);
      if (match) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
    renderSidebarModules();
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ---------- Helpers ----------
  function renderTableHtml(table) {
    if (!table) return "";
    return `
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>${table.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
          </thead>
          <tbody>
            ${table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderSlidesGrid(slides) {
    if (!slides || slides.length === 0) return "";
    return `
      <div class="slides-grid">
        ${slides
          .map(
            (s) => `
          <button type="button" class="slide-thumb-btn" data-src="assets/slides/${s.id}.png" data-caption="${s.caption}" aria-label="Perbesar ${s.caption}">
            <img class="slide-thumb-img" src="assets/slides/${s.id}.png" alt="${s.caption}" width="1800" height="1350" loading="lazy" />
            <span class="slide-thumb-cap">${s.caption}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;
  }

  // ---------- Module Slide PDF Registry (Minggu 8-14) ----------
  const MODULE_SLIDE_PDFS = {
    8: { file: "assets/ppt/week-08-expert-system.pdf", originalName: "AI - 8. Expert System.pdf", title: "Expert System", size: "1.3 MB" },
    9: { file: "assets/ppt/week-09-fuzzy-system.pdf", originalName: "AI - 9. Fuzzy System.pdf", title: "Fuzzy System", size: "2.5 MB" },
    10: { file: "assets/ppt/week-10-nlp.pdf", originalName: "AI - 10. NLP.pdf", title: "Introduction to NLP", size: "1.9 MB" },
    11: { file: "assets/ppt/week-11-machine-learning-1.pdf", originalName: "AI - 11. Machine Learning (1).pdf", title: "Machine Learning (1)", size: "5.2 MB" },
    12: { file: "assets/ppt/week-12-machine-learning-2.pdf", originalName: "AI - 12. Machine Learninig (2).pdf", title: "Machine Learning (2)", size: "3.1 MB" },
    13: { file: "assets/ppt/week-13-pattern-recognition.pdf", originalName: "AI - 13. Pattern Recognition.pdf", title: "Pattern Recognition", size: "2.7 MB" },
    14: { file: "assets/ppt/week-14-ethics-ai-research-trend.pdf", originalName: "AI - 14 Ethics AI and Research Trend.pdf", title: "Ethics AI and Research Trend", size: "1.2 MB" }
  };

  function renderModulePdfStrip(activeWeek) {
    const cur = MODULE_SLIDE_PDFS[activeWeek];
    if (!cur) return "";
    const allItemsHtml = Object.entries(MODULE_SLIDE_PDFS)
      .map(([wk, item]) => {
        const isCurrent = Number(wk) === activeWeek;
        return `
          <div class="ppt-list-row ${isCurrent ? "is-current" : ""}">
            <div class="ppt-list-info">
              <span class="badge ${isCurrent ? "badge-accent" : "badge-neutral"}">M${wk}</span>
              <span class="ppt-list-title">${item.title}</span>
              <span class="ppt-list-meta">${item.size}</span>
            </div>
            <div class="ppt-list-actions">
              <button type="button" class="btn btn-ghost ppt-btn-sm"
                data-preview-pdf="${item.file}"
                data-preview-title="Slide Kuliah Minggu ${wk}: ${item.title}"
                data-preview-meta="${item.originalName} · ${item.size}"
                data-preview-name="${item.originalName}">Lihat</button>
              <a class="btn btn-ghost ppt-btn-sm" href="${item.file}" download="${item.originalName}">Unduh</a>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <section class="ppt-resource-card" aria-label="Slide kuliah PDF Minggu ${activeWeek}">
        <div class="ppt-resource-main">
          <div class="ppt-resource-left">
            <span class="ppt-file-badge" aria-hidden="true">PDF</span>
            <div class="ppt-resource-text">
              <div id="module-pdf-title" class="ppt-resource-title">Slide Kuliah Minggu ${activeWeek}: ${cur.title}</div>
              <div id="module-pdf-meta" class="ppt-resource-meta">${cur.originalName} · ${cur.size}</div>
            </div>
          </div>
          <div class="ppt-resource-actions">
            <button type="button" class="btn btn-primary ppt-btn" id="toggle-module-pdf-btn"
              data-preview-pdf="${cur.file}"
              data-preview-title="Slide Kuliah Minggu ${activeWeek}: ${cur.title}"
              data-preview-meta="${cur.originalName} · ${cur.size}"
              data-preview-name="${cur.originalName}"
              aria-expanded="false">Lihat Slide</button>
            <a id="module-pdf-open-tab" class="btn btn-ghost ppt-btn" href="${cur.file}" target="_blank" rel="noopener">Tab Baru</a>
            <a id="module-pdf-download" class="btn btn-ghost ppt-btn" href="${cur.file}" download="${cur.originalName}">Unduh</a>
          </div>
        </div>

        <div id="module-pdf-viewer" class="ppt-viewer-panel" hidden>
          <div class="ppt-viewer-frame-wrap">
            <iframe id="module-pdf-iframe" class="ppt-viewer-iframe" title="Preview Slide Kuliah PDF" loading="lazy"></iframe>
          </div>
        </div>

        <details class="ppt-all-details">
          <summary class="ppt-all-summary">
            <span>Semua Slide Kuliah (Minggu 8 - 14)</span>
            <span class="uas-worked-chevron" aria-hidden="true">▼</span>
          </summary>
          <div class="ppt-all-list">${allItemsHtml}</div>
        </details>
      </section>
    `;
  }

  // ---------- View 1: Modules ----------
  function renderModulesView(root) {
    const modules = window.KA_MODULES || [];
    const mod = modules.find((m) => m.week === state.activeWeek) || modules[0];
    if (!mod) {
      root.innerHTML = `<div class="empty-state">Data modul tidak tersedia.</div>`;
      return;
    }

    const doneInMod = mod.subtopics.filter((st) => state.completedSubtopics.includes(st.id)).length;

    const errataHtml = mod.errata
      ? `
      <div class="callout callout-warning" role="note">
        <strong>${mod.errata.title}</strong>
        <ul class="bullet-list">${mod.errata.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </div>
    `
      : "";

    const subtopicsHtml = mod.subtopics
      .map((st) => {
        const isDone = state.completedSubtopics.includes(st.id);
        return `
        <article class="card subtopic-card">
          <div class="subtopic-head">
            <h3>${st.title}</h3>
            <label class="done-checkbox-label">
              <input type="checkbox" class="subtopic-check" data-st-id="${st.id}" ${isDone ? "checked" : ""} />
              <span>Sudah Paham</span>
            </label>
          </div>
          <ul class="bullet-list">
            ${st.bullets.map((b) => `<li>${b}</li>`).join("")}
          </ul>
          ${renderTableHtml(st.table)}
          <div class="callout callout-trap">
            <strong>Jebakan UAS:</strong> ${st.trap}
          </div>
          ${renderSlidesGrid(st.slides)}
        </article>
      `;
      })
      .join("");

    const simHtml = mod.simulatorId
      ? `
      <section class="card">
        <div class="card-header">
          <h2>Simulator Interaktif: ${mod.title}</h2>
          <span class="badge badge-accent">Praktik Langsung</span>
        </div>
        <div id="module-sim-mount"></div>
      </section>
    `
      : "";

    const modIdx = modules.findIndex((m) => m.week === mod.week);
    const prevMod = modIdx > 0 ? modules[modIdx - 1] : null;
    const nextMod = modIdx < modules.length - 1 ? modules[modIdx + 1] : null;

    root.innerHTML = `
      <section class="view-header">
        <div>
          <span class="badge badge-accent">Minggu ${mod.week}</span>
          <span class="badge badge-neutral">${mod.examWeight}</span>
          <h1>${mod.title}</h1>
          <p class="view-subtitle">${mod.subtitle}</p>
        </div>
        <div class="progress-pill">Selesai: <strong>${doneInMod}/${mod.subtopics.length}</strong></div>
      </section>

      ${renderModulePdfStrip(mod.week)}

      <section class="card">
        <h2>Ringkasan Inti Modul</h2>
        <ul class="bullet-list">${mod.overviewBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
      </section>

      ${errataHtml}
      ${simHtml}
      ${subtopicsHtml}

      <nav class="module-pager" aria-label="Navigasi antar modul">
        ${prevMod ? `<button type="button" class="btn btn-ghost" data-goto-week="${prevMod.week}">Sebelumnya: Minggu ${prevMod.week}</button>` : `<span></span>`}
        ${nextMod ? `<button type="button" class="btn btn-primary" data-goto-week="${nextMod.week}">Berikutnya: Minggu ${nextMod.week} (${nextMod.title})</button>` : `<button type="button" class="btn btn-primary" id="goto-uas-btn">Lanjut ke Pembahasan UAS</button>`}
      </nav>
    `;

    if (mod.simulatorId) {
      const mountEl = document.getElementById("module-sim-mount");
      if (mountEl && typeof window.mountSimulator === "function") {
        window.mountSimulator(mountEl, mod.simulatorId);
      }
    }

    root.querySelectorAll(".subtopic-check").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-st-id");
        const rect = cb.getBoundingClientRect();
        if (cb.checked) {
          if (!state.completedSubtopics.includes(id)) state.completedSubtopics.push(id);
        } else {
          state.completedSubtopics = state.completedSubtopics.filter((x) => x !== id);
        }
        saveJson(STORAGE_KEYS.completed, state.completedSubtopics);
        updateGlobalProgress();
        renderSidebarModules();

        const newDoneInMod = mod.subtopics.filter((st) => state.completedSubtopics.includes(st.id)).length;
        const modPill = root.querySelector(".view-header .progress-pill strong");
        if (modPill) modPill.textContent = `${newDoneInMod}/${mod.subtopics.length}`;

        if (cb.checked) {
          if (newDoneInMod === mod.subtopics.length) {
            triggerCelebration(`🏆 Mantap! Semua topik Minggu ${mod.week} sudah paham!`, rect, 85);
          } else {
            triggerCelebration("🎉 Keren! Topik ditandai Sudah Paham!", rect, 50);
          }
        }
      });
    });

    root.querySelectorAll("[data-goto-week]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeWeek = Number(btn.getAttribute("data-goto-week"));
        renderSidebarModules();
        renderCurrentView();
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    });

    const gotoUas = document.getElementById("goto-uas-btn");
    if (gotoUas) gotoUas.addEventListener("click", () => switchView("uas"));

    const pdfViewer = document.getElementById("module-pdf-viewer");
    const pdfIframe = document.getElementById("module-pdf-iframe");
    const pdfTitleEl = document.getElementById("module-pdf-title");
    const pdfMetaEl = document.getElementById("module-pdf-meta");
    const pdfTabLink = document.getElementById("module-pdf-open-tab");
    const pdfDlLink = document.getElementById("module-pdf-download");
    const mainToggleBtn = document.getElementById("toggle-module-pdf-btn");

    function closePdfViewer() {
      if (!pdfViewer) return;
      pdfViewer.hidden = true;
      if (mainToggleBtn) {
        mainToggleBtn.textContent = "Lihat Slide";
        mainToggleBtn.setAttribute("aria-expanded", "false");
      }
    }

    function openPdfViewer(file, title, meta, downloadName) {
      if (!pdfViewer || !pdfIframe) return;
      const targetSrc = `${file}#view=FitH`;
      if (pdfIframe.getAttribute("src") !== targetSrc) {
        pdfIframe.setAttribute("src", targetSrc);
      }
      if (pdfTitleEl) pdfTitleEl.textContent = title;
      if (pdfMetaEl && meta) pdfMetaEl.textContent = meta;
      if (pdfTabLink) pdfTabLink.setAttribute("href", file);
      if (pdfDlLink) {
        pdfDlLink.setAttribute("href", file);
        pdfDlLink.setAttribute("download", downloadName);
      }
      pdfViewer.hidden = false;
      if (mainToggleBtn) {
        mainToggleBtn.textContent = "Tutup Slide";
        mainToggleBtn.setAttribute("aria-expanded", "true");
        mainToggleBtn.setAttribute("data-preview-pdf", file);
        mainToggleBtn.setAttribute("data-preview-title", title);
        if (meta) mainToggleBtn.setAttribute("data-preview-meta", meta);
        mainToggleBtn.setAttribute("data-preview-name", downloadName);
      }
      pdfViewer.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    root.querySelectorAll("[data-preview-pdf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const file = btn.getAttribute("data-preview-pdf");
        const title = btn.getAttribute("data-preview-title") || "Slide Kuliah PDF";
        const meta = btn.getAttribute("data-preview-meta") || "";
        const name = btn.getAttribute("data-preview-name") || "slide.pdf";
        if (btn === mainToggleBtn && pdfViewer && !pdfViewer.hidden) {
          closePdfViewer();
        } else {
          openPdfViewer(file, title, meta, name);
        }
      });
    });

    bindSlideButtons(root);
    renderMath(root);
  }

  // ---------- View 2: Formulas & Memory Cards ----------
  function renderFormulasView(root) {
    const formulas = window.KA_FORMULAS || [];
    const categories = ["Semua", ...new Set(formulas.map((f) => f.category))];

    const filtered = formulas.filter((f) => {
      const catOk = state.formulaCategory === "Semua" || f.category === state.formulaCategory;
      const q = state.formulaQuery.trim().toLowerCase();
      const qOk =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.legend.toLowerCase().includes(q) ||
        f.shortcut.toLowerCase().includes(q);
      return catOk && qOk;
    });

    const cardsHtml =
      filtered.length > 0
        ? filtered
            .map(
              (f) => `
          <article class="card formula-card">
            <div class="formula-head">
              <div>
                <span class="badge badge-accent">${f.category}</span>
                <span class="badge badge-neutral">${f.moduleRef}</span>
                <h3>${f.title}</h3>
              </div>
            </div>
            <div class="formula-math-box">${f.latex}</div>
            <p class="formula-legend">${f.legend}</p>
            <div class="callout callout-tip"><strong>Trik Ujian:</strong> ${f.shortcut}</div>
          </article>
        `
            )
            .join("")
        : `<div class="empty-state"><p>Tidak ada rumus yang cocok dengan pencarian "<strong>${state.formulaQuery}</strong>".</p><button type="button" class="btn btn-ghost" id="reset-formula-filter">Reset Filter</button></div>`;

    const memCardsHtml = (window.KA_MEMORY_CARDS || [])
      .map(
        (mc) => `
      <section class="card">
        <h3>${mc.title}</h3>
        ${renderTableHtml({ headers: mc.headers, rows: mc.rows })}
      </section>
    `
      )
      .join("");

    root.innerHTML = `
      <section class="view-header">
        <div>
          <span class="badge badge-accent">Menu Wajib Baca Sebelum Ujian</span>
          <h1>Rumus & Konsep Wajib Hafal (Close-Book)</h1>
          <p class="view-subtitle">Seluruh 17 rumus inti dengan keterangan arti simbol dalam kurung serta tabel hafalan cepat tanpa kalkulator.</p>
        </div>
      </section>

      <section class="card filter-bar">
        <div class="chip-row" role="group" aria-label="Filter kategori rumus">
          ${categories
            .map(
              (cat) => `
            <button type="button" class="btn ${state.formulaCategory === cat ? "btn-primary" : "btn-ghost"}" data-fcat="${cat}">${cat}</button>
          `
            )
            .join("")}
        </div>
        <div class="search-wrap">
          <label for="formula-search" class="sr-only">Cari rumus atau simbol</label>
          <input id="formula-search" type="search" class="text-input" placeholder="Cari rumus (misal: Gini, Catalan, K-Means, Sugeno)..." value="${state.formulaQuery}" />
        </div>
      </section>

      <div class="stack-list">${cardsHtml}</div>

      <section class="view-subhead">
        <h2>Tabel Hafalan Cepat Close-Book</h2>
      </section>
      <div class="stack-list">${memCardsHtml}</div>
    `;

    root.querySelectorAll("[data-fcat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.formulaCategory = btn.getAttribute("data-fcat");
        renderCurrentView();
      });
    });

    const searchInput = document.getElementById("formula-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.formulaQuery = e.target.value;
        renderCurrentView();
        const nextInput = document.getElementById("formula-search");
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
        }
      });
    }

    const resetBtn = document.getElementById("reset-formula-filter");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.formulaCategory = "Semua";
        state.formulaQuery = "";
        renderCurrentView();
      });
    }

    renderMath(root);
  }

  // ---------- View 3: UAS Solutions ----------
  function renderUasQ1PrimaryContent() {
    return `
      <div class="uas-q1-image-wrap">
        <button type="button" class="slide-thumb-btn uas-q1-image-btn"
          data-src="assets/slides/uas-2025-q1.png"
          data-caption="Soal 1 UAS 2025/2026 - Expert System (Hobbes & Tweety)"
          aria-label="Perbesar Foto Soal 1">
          <img class="slide-thumb-img uas-q1-image" src="assets/slides/uas-2025-q1.png"
            alt="Soal 1 UAS 2025/2026 - Expert System (Hobbes & Tweety)"
            width="1235" height="762" loading="lazy" />
        </button>
      </div>

      <details class="uas-worked-details">
        <summary class="uas-worked-summary">
          <span>Pembahasan Soal 1 (Backward &amp; Forward Chaining)</span>
          <span class="uas-worked-chevron" aria-hidden="true">▼</span>
        </summary>
        <div class="uas-worked-body">
          <!-- Bagian 1a: Backward Chaining -->
          <div class="uas-worked-section">
            <h4>a. Backward Chaining (Goal-Driven)</h4>
            <p class="uas-worked-meta"><strong>Goal:</strong> Membuktikan apakah <code>Hobbes is a tiger</code>.</p>
            <ol class="uas-worked-ol">
              <li><strong>Cek Goal: <code>Hobbes is a tiger</code></strong> - Belum ada di WM. Cari rule dengan bagian <code>THEN</code> cocok -&gt; <strong>R4</strong> (<code>?x = Hobbes</code>). Buat subgoal: <code>Hobbes has black stripes</code> AND <code>Hobbes is a carnivore</code>.</li>
              <li><strong>Cek Subgoal 1: <code>Hobbes has black stripes</code></strong> - Ada di WM (<strong>A1</strong>) -&gt; <strong>TERBUKTI (TRUE)</strong>.</li>
              <li><strong>Cek Subgoal 2: <code>Hobbes is a carnivore</code></strong> - Belum ada di WM. Cocok dengan <strong>R3</strong> (<code>?x = Hobbes</code>). Buat subgoal: <code>Hobbes eats meat</code> AND <code>Hobbes is a mammal</code>.</li>
              <li><strong>Cek Subgoal 2.1: <code>Hobbes eats meat</code></strong> - Ada di WM (<strong>A2</strong>) -&gt; <strong>TERBUKTI (TRUE)</strong>.</li>
              <li><strong>Cek Subgoal 2.2: <code>Hobbes is a mammal</code></strong> - Belum ada di WM. Cocok dengan <strong>R1</strong> (<code>?x = Hobbes</code>). Buat subgoal: <code>Hobbes gives milk</code>.</li>
              <li><strong>Cek Subgoal 2.2.1: <code>Hobbes gives milk</code></strong> - Ada di WM (<strong>A4</strong>) -&gt; <strong>TERBUKTI (TRUE)</strong>.</li>
              <li><strong>Backtracking &amp; Update Working Memory (WM):</strong>
                <ul class="bullet-list">
                  <li>Karena <code>Hobbes gives milk</code> (A4) benar, <strong>R1 terpenuhi</strong> -&gt; <em>Update WM #1:</em> tambahkan <strong>A6:</strong> <code>Hobbes is a mammal</code>.</li>
                  <li>Karena <code>Hobbes eats meat</code> (A2) dan <code>Hobbes is a mammal</code> (A6) benar, <strong>R3 terpenuhi</strong> -&gt; <em>Update WM #2:</em> tambahkan <strong>A7:</strong> <code>Hobbes is a carnivore</code>.</li>
                  <li>Karena <code>Hobbes has black stripes</code> (A1) dan <code>Hobbes is a carnivore</code> (A7) benar, <strong>R4 terpenuhi</strong> -&gt; <em>Update WM #3:</em> tambahkan <strong>A8:</strong> <code>Hobbes is a tiger</code>.</li>
                </ul>
              </li>
            </ol>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Tahap</th>
                    <th>Rule yang Terpenuhi</th>
                    <th>Fakta Baru (Update WM)</th>
                    <th>Isi Working Memory (WM)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Awal</td>
                    <td>-</td>
                    <td>-</td>
                    <td><code>{A1, A2, A3, A4, A5}</code></td>
                  </tr>
                  <tr>
                    <td>Update #1</td>
                    <td><strong>R1</strong> (<code>?x = Hobbes</code>)</td>
                    <td><strong>A6:</strong> <code>Hobbes is a mammal</code></td>
                    <td><code>{A1, A2, A3, A4, A5, A6}</code></td>
                  </tr>
                  <tr>
                    <td>Update #2</td>
                    <td><strong>R3</strong> (<code>?x = Hobbes</code>)</td>
                    <td><strong>A7:</strong> <code>Hobbes is a carnivore</code></td>
                    <td><code>{A1, A2, A3, A4, A5, A6, A7}</code></td>
                  </tr>
                  <tr>
                    <td>Update #3</td>
                    <td><strong>R4</strong> (<code>?x = Hobbes</code>)</td>
                    <td><strong>A8:</strong> <code>Hobbes is a tiger</code></td>
                    <td><code>{A1, A2, A3, A4, A5, A6, A7, A8}</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="uas-tree-wrap">
              <div class="uas-tree-title">Pohon Backward Chaining</div>
              <svg viewBox="0 0 680 338" class="uas-tree-svg" role="img" aria-label="Pohon Backward Chaining Soal 1">
                <defs>
                  <marker id="uas-arrow-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--text-muted)" />
                  </marker>
                </defs>
                <line x1="285" y1="52" x2="135" y2="104" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-b)" />
                <line x1="285" y1="52" x2="435" y2="104" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-b)" />
                <path d="M 218 75 Q 285 95 352 75" fill="none" stroke="var(--core-blue)" stroke-width="1.5" stroke-dasharray="3 2" />
                <rect x="213" y="65" width="144" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="285" y="79" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R4 · AND (?x=Hobbes)</text>

                <line x1="435" y1="148" x2="310" y2="200" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-b)" />
                <line x1="435" y1="148" x2="560" y2="200" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-b)" />
                <path d="M 378 172 Q 435 190 492 172" fill="none" stroke="var(--core-blue)" stroke-width="1.5" stroke-dasharray="3 2" />
                <rect x="363" y="161" width="144" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="435" y="175" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R3 · AND (?x=Hobbes)</text>

                <line x1="560" y1="244" x2="560" y2="286" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-b)" />
                <rect x="500" y="255" width="120" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="560" y="269" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R1 (?x=Hobbes)</text>

                <rect x="175" y="8" width="220" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.75" />
                <text x="285" y="27" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Hobbes is a tiger</text>
                <text x="285" y="43" text-anchor="middle" font-size="12" fill="var(--core-blue)">Goal · Update WM #3 (A8)</text>

                <rect x="25" y="104" width="220" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="135" y="123" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes has black stripes</text>
                <text x="135" y="139" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">✓ A1 (WM Awal)</text>

                <rect x="325" y="104" width="220" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="435" y="123" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes is a carnivore</text>
                <text x="435" y="139" text-anchor="middle" font-size="12" fill="var(--core-blue)">Update WM #2 (A7)</text>

                <rect x="205" y="200" width="210" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="310" y="219" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes eats meat</text>
                <text x="310" y="235" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">✓ A2 (WM Awal)</text>

                <rect x="455" y="200" width="210" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="560" y="219" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes is a mammal</text>
                <text x="560" y="235" text-anchor="middle" font-size="12" fill="var(--core-blue)">Update WM #1 (A6)</text>

                <rect x="455" y="286" width="210" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="560" y="305" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes gives milk</text>
                <text x="560" y="321" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">✓ A4 (WM Awal)</text>
              </svg>
            </div>
            <p class="uas-worked-conclusion"><strong>Kesimpulan (a):</strong> Ya, terbukti bahwa Hobbes adalah seekor harimau (<code>Hobbes is a tiger</code> = TRUE).</p>
          </div>

          <!-- Bagian 1b: Forward Chaining -->
          <div class="uas-worked-section">
            <h4>b. Forward Chaining (Data-Driven)</h4>
            <div class="uas-cycle-note" role="note">
              <strong>Apa itu Siklus?</strong> Forward Chaining berjalan dalam perulangan <strong>Match -&gt; Act</strong>. Setiap <strong>1 siklus</strong> mengeksekusi <strong>1 rule</strong> yang premisnya sudah terpenuhi untuk menghasilkan <strong>1 fakta baru</strong> ke Working Memory (WM) sebagai syarat bagi siklus berikutnya. <strong>Siklus terakhir (Siklus 4)</strong> adalah tahap pengecekan berhenti (<em>terminasi</em>) saat sudah tidak ada lagi rule yang bisa dieksekusi.
            </div>
            <ul class="bullet-list">
              <li><strong>Keadaan Awal:</strong> WM = <code>{A1, A2, A3, A4, A5}</code>.</li>
              <li><strong>Siklus 1:</strong>
                <ul class="bullet-list">
                  <li>Cek <strong>R1</strong> (<code>?x gives milk</code> -&gt; <code>?x is a mammal</code>): cocok dengan <strong>A4</strong> (<code>Hobbes gives milk</code>, <code>?x = Hobbes</code>). Konklusi belum ada di WM -&gt; <strong>Fire R1</strong>.</li>
                  <li><em>Update WM #1:</em> tambahkan <strong>A6:</strong> <code>Hobbes is a mammal</code>.</li>
                  <li><em>(Cek R2: <code>Tweety has feathers</code> (A3) ✓, <code>Tweety flies</code> (A5) ✓, tetapi <code>Tweety lays eggs</code> ✗ tidak ada di WM -&gt; tidak bisa fire).</em></li>
                </ul>
              </li>
              <li><strong>Siklus 2:</strong> WM = <code>{A1, A2, A3, A4, A5, A6}</code>.
                <ul class="bullet-list">
                  <li>Cek <strong>R1</strong>: sudah dieksekusi untuk Hobbes, tidak ada fakta <code>gives milk</code> lain. Cek <strong>R2</strong>: tetap gagal (kurang <code>Tweety lays eggs</code>).</li>
                  <li>Cek <strong>R3</strong> (<code>?x eats meat</code> AND <code>?x is a mammal</code> -&gt; <code>?x is a carnivore</code>): cocok dengan <strong>A2</strong> dan <strong>A6</strong> (<code>?x = Hobbes</code>) -&gt; <strong>Fire R3</strong>.</li>
                  <li><em>Update WM #2:</em> tambahkan <strong>A7:</strong> <code>Hobbes is a carnivore</code>.</li>
                </ul>
              </li>
              <li><strong>Siklus 3:</strong> WM = <code>{A1, A2, A3, A4, A5, A6, A7}</code>.
                <ul class="bullet-list">
                  <li>Cek <strong>R1, R2, R3</strong>: tidak ada fakta baru yang bisa diturunkan.</li>
                  <li>Cek <strong>R4</strong> (<code>?x has black stripes</code> AND <code>?x is a carnivore</code> -&gt; <code>?x is a tiger</code>): cocok dengan <strong>A1</strong> dan <strong>A7</strong> (<code>?x = Hobbes</code>) -&gt; <strong>Fire R4</strong>.</li>
                  <li><em>Update WM #3:</em> tambahkan <strong>A8:</strong> <code>Hobbes is a tiger</code>.</li>
                </ul>
              </li>
              <li><strong>Siklus 4 (Pengecekan Berhenti / Terminasi):</strong> WM = <code>{A1, A2, A3, A4, A5, A6, A7, A8}</code>.
                <ul class="bullet-list">
                  <li><strong>R1, R3, R4:</strong> semua kemungkinan sudah diturunkan.</li>
                  <li><strong>R2:</strong> tetap gagal karena syarat <code>Tweety lays eggs</code> tidak ada di WM (sehingga <code>Tweety is a bird</code> tidak dapat diturunkan).</li>
                  <li>Tidak ada lagi rule yang bisa dieksekusi -&gt; <strong>STOP</strong>.</li>
                </ul>
              </li>
            </ul>

            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Siklus</th>
                    <th>Rule yang Dieksekusi</th>
                    <th>Premis yang Cocok</th>
                    <th>Fakta Baru (Update WM)</th>
                    <th>Isi Working Memory (WM)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Awal</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td><code>{A1, A2, A3, A4, A5}</code></td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td><strong>R1</strong> (<code>?x = Hobbes</code>)</td>
                    <td>A4</td>
                    <td><strong>A6:</strong> <code>Hobbes is a mammal</code></td>
                    <td><code>{A1-A5, A6}</code></td>
                  </tr>
                  <tr>
                    <td>2</td>
                    <td><strong>R3</strong> (<code>?x = Hobbes</code>)</td>
                    <td>A2, A6</td>
                    <td><strong>A7:</strong> <code>Hobbes is a carnivore</code></td>
                    <td><code>{A1-A6, A7}</code></td>
                  </tr>
                  <tr>
                    <td>3</td>
                    <td><strong>R4</strong> (<code>?x = Hobbes</code>)</td>
                    <td>A1, A7</td>
                    <td><strong>A8:</strong> <code>Hobbes is a tiger</code></td>
                    <td><code>{A1-A7, A8}</code></td>
                  </tr>
                  <tr>
                    <td>4</td>
                    <td><em>(Tidak ada)</em></td>
                    <td>-</td>
                    <td><em>(Berhenti / Stop)</em></td>
                    <td><code>{A1, A2, A3, A4, A5, A6, A7, A8}</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="uas-tree-wrap">
              <div class="uas-tree-title">Pohon Forward Chaining</div>
              <svg viewBox="0 0 680 338" class="uas-tree-svg" role="img" aria-label="Pohon Forward Chaining Soal 1">
                <defs>
                  <marker id="uas-arrow-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--core-blue)" />
                  </marker>
                </defs>
                <line x1="560" y1="52" x2="560" y2="94" stroke="var(--core-blue)" stroke-width="1.5" marker-end="url(#uas-arrow-f)" />
                <rect x="500" y="62" width="120" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="560" y="76" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R1 (?x=Hobbes)</text>

                <line x1="310" y1="140" x2="425" y2="191" stroke="var(--core-blue)" stroke-width="1.5" marker-end="url(#uas-arrow-f)" />
                <line x1="560" y1="140" x2="445" y2="191" stroke="var(--core-blue)" stroke-width="1.5" marker-end="url(#uas-arrow-f)" />
                <rect x="375" y="153" width="120" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="435" y="167" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R3 (?x=Hobbes)</text>

                <line x1="135" y1="236" x2="275" y2="286" stroke="var(--core-blue)" stroke-width="1.5" marker-end="url(#uas-arrow-f)" />
                <line x1="435" y1="236" x2="295" y2="286" stroke="var(--core-blue)" stroke-width="1.5" marker-end="url(#uas-arrow-f)" />
                <rect x="225" y="249" width="120" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="285" y="263" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">R4 (?x=Hobbes)</text>

                <rect x="455" y="8" width="210" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="560" y="27" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes gives milk</text>
                <text x="560" y="43" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">A4 (WM Awal)</text>

                <rect x="205" y="96" width="210" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="310" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes eats meat</text>
                <text x="310" y="131" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">A2 (WM Awal)</text>

                <rect x="455" y="96" width="210" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="560" y="115" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes is a mammal</text>
                <text x="560" y="131" text-anchor="middle" font-size="12" fill="var(--core-blue)">Siklus 1 · A6 (WM #1)</text>

                <rect x="25" y="192" width="220" height="44" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="135" y="211" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes has black stripes</text>
                <text x="135" y="227" text-anchor="middle" font-size="12" fill="var(--semantic-pass)">A1 (WM Awal)</text>

                <rect x="325" y="192" width="220" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="435" y="211" text-anchor="middle" font-size="13" font-weight="600" fill="var(--text-primary)">Hobbes is a carnivore</text>
                <text x="435" y="227" text-anchor="middle" font-size="12" fill="var(--core-blue)">Siklus 2 · A7 (WM #2)</text>

                <rect x="175" y="288" width="220" height="44" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.75" />
                <text x="285" y="307" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Hobbes is a tiger</text>
                <text x="285" y="323" text-anchor="middle" font-size="12" fill="var(--core-blue)">Siklus 3 · A8 (WM #3)</text>

                <rect x="445" y="288" width="220" height="44" rx="8" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="1.25" stroke-dasharray="4 3" />
                <text x="555" y="307" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">Tweety (A3, A5): R2 gagal</text>
                <text x="555" y="323" text-anchor="middle" font-size="12" fill="var(--text-muted)">Kurang "Tweety lays eggs"</text>
              </svg>
            </div>
            <p class="uas-worked-conclusion"><strong>Kesimpulan (b):</strong> Semua assertion baru yang dapat diturunkan adalah <code>A6: Hobbes is a mammal</code>, <code>A7: Hobbes is a carnivore</code>, dan <code>A8: Hobbes is a tiger</code>. <em>(Catatan: <code>Tweety is a bird</code> tidak dapat diturunkan karena <code>Tweety lays eggs</code> tidak tersedia di WM).</em></p>
          </div>
        </div>
      </details>
    `;
  }

  function renderUasQ2PrimaryContent() {
    return `
      <div class="uas-q1-image-wrap">
        <button type="button" class="slide-thumb-btn uas-q1-image-btn"
          data-src="assets/slides/uas-2025-q2.png"
          data-caption="Soal 2 UAS 2025/2026 - Expert System Design & Knowledge Acquisition"
          aria-label="Perbesar Foto Soal 2">
          <img class="slide-thumb-img uas-q1-image" src="assets/slides/uas-2025-q2.png"
            alt="Soal 2 UAS 2025/2026 - Expert System Design & Knowledge Acquisition"
            width="1235" height="130" loading="lazy" />
        </button>
      </div>

      <details class="uas-worked-details">
        <summary class="uas-worked-summary">
          <span>Pembahasan Soal 2 (Fase Desain ES &amp; Bottleneck Knowledge Acquisition)</span>
          <span class="uas-worked-chevron" aria-hidden="true">▼</span>
        </summary>
        <div class="uas-worked-body">
          <div class="uas-worked-section">
            <h4>a. Fase-fase Perancangan Sistem Pakar (Phases of Designing an Expert System)</h4>
            <p class="uas-worked-meta">Pengembangan Sistem Pakar bersifat iteratif dan umumnya terdiri dari <strong>6 fase utama</strong>:</p>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Fase</th>
                    <th>Fokus Utama</th>
                    <th>Output Kunci</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1. Problem Identification / Assessment</strong></td>
                    <td>Menentukan ruang lingkup masalah, kelayakan (apakah cocok memakai ES), tujuan sistem, serta sumber daya dan pakar yang dibutuhkan.</td>
                    <td>Spesifikasi masalah &amp; studi kelayakan.</td>
                  </tr>
                  <tr>
                    <td><strong>2. Knowledge Acquisition</strong></td>
                    <td>Menggali pengetahuan (fakta, aturan, heuristik) dari pakar manusia, buku teks, maupun kasus historis oleh <em>Knowledge Engineer</em>.</td>
                    <td>Dokumentasi pengetahuan domain terstruktur.</td>
                  </tr>
                  <tr>
                    <td><strong>3. Knowledge Representation &amp; Design</strong></td>
                    <td>Memilih skema representasi (misal <code>IF-THEN</code> production rules, frame, semantic network) serta strategi inferensi (Forward/Backward Chaining).</td>
                    <td>Rancangan Knowledge Base &amp; Inference Engine.</td>
                  </tr>
                  <tr>
                    <td><strong>4. Implementation / Prototyping</strong></td>
                    <td>Mengkodekan aturan dan fakta ke dalam bahasa/shell ES (seperti CLIPS, PROLOG, atau LISP) serta membangun antarmuka pengguna dan fasilitas penjelasan.</td>
                    <td>Prototipe awal Sistem Pakar yang dapat dijalankan.</td>
                  </tr>
                  <tr>
                    <td><strong>5. Testing, Verification &amp; Validation</strong></td>
                    <td><strong>Verifikasi</strong> (memastikan aturan bebas konflik/loop) dan <strong>Validasi</strong> (menguji akurasi keputusan sistem dibandingkan pakar pada kasus uji).</td>
                    <td>Sistem Pakar teruji &amp; laporan evaluasi.</td>
                  </tr>
                  <tr>
                    <td><strong>6. Deployment &amp; Maintenance</strong></td>
                    <td>Integrasi ke lingkungan operasional, pelatihan pengguna, serta pembaruan Knowledge Base saat muncul pengetahuan baru.</td>
                    <td>Sistem produksi aktif &amp; pemeliharaan berkala.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="uas-worked-conclusion"><strong>Inti (a):</strong> Desain ES dimulai dari identifikasi masalah, akuisisi pengetahuan, representasi &amp; desain inferensi, implementasi prototipe, verifikasi/validasi, hingga deployment &amp; maintenance secara iteratif.</p>
          </div>

          <div class="uas-worked-section">
            <h4>b. Mengapa Knowledge Acquisition Disebut sebagai "Bottleneck" Sistem Pakar?</h4>
            <div class="uas-cycle-note" role="note">
              <strong>Konsep Bottleneck:</strong> <em>Knowledge Acquisition</em> adalah tahap yang paling memakan waktu, biaya, dan paling rentan kesalahan sehingga memperlambat keseluruhan proses pembangunan Sistem Pakar.
            </div>
            <ol class="uas-worked-ol">
              <li><strong>Pengetahuan Pakar Bersifat Tacit (Implisit):</strong> Pakar sering mengambil keputusan berdasarkan intuisi dan pengalaman bertahun-tahun sehingga sulit menjelaskan langkah logisnya secara eksplisit dalam bentuk aturan <code>IF-THEN</code>.</li>
              <li><strong>Kesenjangan Komunikasi (Communication Gap):</strong> <em>Domain Expert</em> memahami bidangnya tetapi tidak paham struktur AI, sedangkan <em>Knowledge Engineer</em> paham struktur AI tetapi bukan ahli domain tersebut.</li>
              <li><strong>Keterbatasan Waktu &amp; Akses Pakar:</strong> Pakar sejati biasanya sangat sibuk dan bernilai tinggi, sehingga jadwal wawancara dan validasi pengetahuan terbatas.</li>
              <li><strong>Inkonsistensi &amp; Konflik Antar Pakar:</strong> Jika melibatkan lebih dari satu pakar, sering muncul perbedaan pendapat, pengecualian kasus, atau terminologi yang tidak seragam.</li>
              <li><strong>Proses Sangat Iteratif:</strong> Aturan yang sudah ditulis sering harus direvisi berulang kali saat ditemukan kasus tepi (<em>edge cases</em>) baru.</li>
            </ol>
            <p class="uas-worked-conclusion"><strong>Inti (b):</strong> Knowledge acquisition disebut <em>bottleneck</em> karena mentransfer pengetahuan implisit manusia ke bentuk aturan formal yang konsisten dan lengkap merupakan tahap tersulit dan paling lambat dalam pembangunan ES.</p>
          </div>
        </div>
      </details>
    `;
  }

  function renderUasQ3PrimaryContent() {
    return `
      <div class="uas-q1-image-wrap">
        <button type="button" class="slide-thumb-btn uas-q1-image-btn"
          data-src="assets/slides/uas-2025-q3.png"
          data-caption="Soal 3 UAS 2025/2026 - NLP Ambiguity & Syntactic Tasks"
          aria-label="Perbesar Foto Soal 3">
          <img class="slide-thumb-img uas-q1-image" src="assets/slides/uas-2025-q3.png"
            alt="Soal 3 UAS 2025/2026 - NLP Ambiguity & Syntactic Tasks"
            width="1235" height="236" loading="lazy" />
        </button>
      </div>

      <details class="uas-worked-details">
        <summary class="uas-worked-summary">
          <span>Pembahasan Soal 3 (Ambiguitas NLP &amp; Peran Analisis Sintaksis)</span>
          <span class="uas-worked-chevron" aria-hidden="true">▼</span>
        </summary>
        <div class="uas-worked-body">
          <div class="uas-worked-section">
            <h4>a. Mengapa Bahasa Alami Sulit Dipahami &amp; Dampak Ambiguitas pada Komputer</h4>
            <p class="uas-worked-meta">Bahasa alami manusia berkembang secara organik, bergantung pada konteks budaya/situasi, dan sering tidak eksplisit. Komputer bekerja secara formal/deterministik, sehingga <strong>satu kalimat dapat menghasilkan banyak interpretasi yang sama-sama valid secara tata bahasa</strong>.</p>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Jenis Ambiguitas</th>
                    <th>Contoh Kalimat</th>
                    <th>Dampak pada Interpretasi Komputer</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Lexical Ambiguity</strong></td>
                    <td><em>"I went to the <strong>bank</strong>."</em> / <em>"Ular itu <strong>bisa</strong> berenang."</em></td>
                    <td>Satu kata punya banyak makna (<em>bank</em> = lembaga keuangan vs tepi sungai; <em>bisa</em> = racun vs mampu). Komputer salah memilih arti jika tidak membaca konteks.</td>
                  </tr>
                  <tr>
                    <td><strong>Syntactic (Structural) Ambiguity</strong></td>
                    <td><em>"I saw the man <strong>with the telescope</strong>."</em></td>
                    <td>Menghasilkan lebih dari 1 <em>parse tree</em>: melihat memakai teleskop (menempel ke VP <em>saw</em>) vs pria yang memegang teleskop (menempel ke NP <em>the man</em>).</td>
                  </tr>
                  <tr>
                    <td><strong>Semantic Ambiguity</strong></td>
                    <td><em>"Every student read a book."</em></td>
                    <td>Makna kuantifikasi ganda: apakah semua mahasiswa membaca 1 buku yang sama, atau masing-masing membaca buku yang berbeda?</td>
                  </tr>
                  <tr>
                    <td><strong>Pragmatic / Discourse Ambiguity</strong></td>
                    <td><em>"Panas sekali di ruangan ini."</em> / <em>"Budi memukul Andi karena <strong>ia</strong> marah."</em></td>
                    <td>Makna tersirat (minta menyalakan AC/buka jendela) dan rujukan kata ganti (<em>ia</em> = Budi atau Andi?) membutuhkan pengetahuan dunia nyata.</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="uas-cycle-note" role="note">
              <strong>Rumus Jumlah Parse Tree (Bilangan Catalan):</strong>
              $$C_n = \\frac{(2n)!}{(n+1)! \\cdot n!}$$
              <em>(di mana $n$ adalah jumlah Prepositional Phrase yang menempel berantai, dan $C_n$ adalah jumlah kemungkinan struktur parse tree yang berbeda; contoh: $n=2 \\rightarrow C_2 = 5$, $n=3 \\rightarrow C_3 = 14$).</em>
            </div>
            <p class="uas-worked-conclusion"><strong>Inti (a):</strong> Ambiguitas menyebabkan ledakan kemungkinan interpretasi (misal pada PP attachment mengikuti Bilangan Catalan) dan membuat sistem NLP seperti <em>machine translation</em>, <em>QA</em>, atau <em>sentiment analysis</em> rentan salah makna jika tidak melakukan disambiguasi konteks.</p>
          </div>

          <div class="uas-worked-section">
            <h4>b. Bagaimana Tugas Sintaksis Membantu Analisis Semantik Lebih Dalam</h4>
            <div class="uas-cycle-note" role="note">
              <strong>Alur Pipeline NLP:</strong> <code>Teks Mentah</code> -&gt; <strong>Word Segmentation</strong> -&gt; <strong>POS Tagging</strong> -&gt; <strong>Syntactic Parsing</strong> -&gt; <strong>Semantic Analysis</strong>. Setiap tahap menyusun struktur formal sehingga tahap semantik tahu <em>"siapa melakukan apa terhadap siapa"</em>.
            </div>
            <ol class="uas-worked-ol">
              <li><strong>Word Segmentation (Tokenization):</strong> Memecah aliran karakter/kalimat menjadi unit kata (token) yang valid (krusial untuk bahasa tanpa spasi seperti Mandarin/Jepang, atau memisahkan tanda baca dan kontraksi seperti <em>"don't"</em>). Tanpa batas kata yang benar, makna leksikal tidak dapat dicari.</li>
              <li><strong>POS Tagging (Part-of-Speech Tagging):</strong> Memberi label kelas kata (Noun, Verb, Adjective, dll.) pada tiap token. Ini langsung membantu <em>disambiguasi leksikal</em> (misal <em>"book"</em> sebagai <code>VERB</code> = memesan vs <code>NOUN</code> = buku) sebelum masuk ke analisis makna.</li>
              <li><strong>Syntactic Parsing (Constituency / Dependency Parsing):</strong> Membangun struktur hierarki atau hubungan ketergantungan antar kata (Subjek, Predikat/Verb, Objek, Modifier). Struktur ini menjadi kerangka langsung bagi analisis semantik untuk memetakan <strong>peran semantik (Semantic Role Labeling)</strong>, resolusi negasi, dan representasi logika kalimat.</li>
            </ol>
            <p class="uas-worked-conclusion"><strong>Inti (b):</strong> Word segmentation menentukan unit makna dasar, POS tagging menyaring ambiguitas kelas kata, dan syntactic parsing memetakan relasi struktural antar kata sehingga analisis semantik dapat menyusun makna kalimat secara akurat.</p>
          </div>
        </div>
      </details>
    `;
  }

  function renderUasQ4PrimaryContent() {
    return `
      <div class="uas-q1-image-wrap">
        <button type="button" class="slide-thumb-btn uas-q1-image-btn"
          data-src="assets/slides/uas-2025-q4.png"
          data-caption="Soal 4 UAS 2025/2026 - Decision Tree (Hiking Habits)"
          aria-label="Perbesar Foto Soal 4">
          <img class="slide-thumb-img uas-q1-image" src="assets/slides/uas-2025-q4.png"
            alt="Soal 4 UAS 2025/2026 - Decision Tree (Hiking Habits)"
            width="1235" height="587" loading="lazy" />
        </button>
      </div>

      <details class="uas-worked-details">
        <summary class="uas-worked-summary">
          <span>Pembahasan Soal 4 (Decision Tree dengan Gini Index)</span>
          <span class="uas-worked-chevron" aria-hidden="true">▼</span>
        </summary>
        <div class="uas-worked-body">
          <div class="uas-worked-section">
            <h4>Langkah 1: Rumus Gini Index, Hitung Root &amp; Pilih Split Level 1</h4>
            <div class="uas-cycle-note" role="note">
              <strong>Rumus yang Digunakan (CART - Gini Index):</strong><br>
              1. <strong>Gini Impurity suatu node:</strong> $$\\text{Gini}(D) = 1 - \\sum_{i=1}^{c} p_i^2$$
              <em>(di mana $p_i$ adalah proporsi data kelas ke-$i$ di node $D$, dan $c$ adalah jumlah kelas target; $\\text{Gini} = 0$ berarti node sudah murni/homogen).</em><br>
              2. <strong>Weighted Gini untuk split atribut $A$:</strong> $$\\text{Gini}_A(D) = \\sum_{j=1}^{v} \\frac{|D_j|}{|D|} \\cdot \\text{Gini}(D_j)$$
              <em>(di mana $|D_j|$ adalah jumlah data pada cabang ke-$j$, $|D|$ adalah total data node induk, dan $v$ adalah jumlah cabang atribut $A$; pilih atribut dengan nilai $\\text{Gini}_A(D)$ <strong>paling kecil</strong>).</em>
            </div>
            <p class="uas-worked-meta">Total data $N = 11$ baris dengan target <code>Go Hiking?</code>: <strong>4 Yes (Y)</strong> dan <strong>7 No (N)</strong>.</p>
            <p class="uas-worked-meta">$$\\text{Gini}(D) = 1 - \\left(\\left(\\frac{4}{11}\\right)^2 + \\left(\\frac{7}{11}\\right)^2\\right) = 1 - \\frac{16 + 49}{121} = \\frac{56}{121} \\approx 0.4628$$ <em>(di mana $\\frac{4}{11}$ proporsi kelas Yes dan $\\frac{7}{11}$ proporsi kelas No).</em></p>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Atribut Kandidat</th>
                    <th>Penjabaran Gini Tiap Cabang</th>
                    <th>Weighted Gini</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Weekend?</strong></td>
                    <td>
                      <code>N</code> (3: 0Y, 3N): $1 - \\left(0^2 + \\left(\\frac{3}{3}\\right)^2\\right) = 0$<br>
                      <code>Y</code> (8: 4Y, 4N): $1 - \\left(\\left(\\frac{4}{8}\\right)^2 + \\left(\\frac{4}{8}\\right)^2\\right) = 1 - (0.25 + 0.25) = 0.5$
                    </td>
                    <td>$\\frac{3}{11}(0) + \\frac{8}{11}(0.5) = \\frac{4}{11} \\approx \\mathbf{0.3636}$</td>
                    <td><strong>Terpilih (Root)</strong></td>
                  </tr>
                  <tr>
                    <td><strong>Weather</strong></td>
                    <td>
                      <code>S</code> (6: 3Y, 3N): $1 - \\left(\\left(\\frac{3}{6}\\right)^2 + \\left(\\frac{3}{6}\\right)^2\\right) = 1 - 0.5 = 0.5$<br>
                      <code>R</code> (5: 1Y, 4N): $1 - \\left(\\left(\\frac{1}{5}\\right)^2 + \\left(\\frac{4}{5}\\right)^2\\right) = 1 - \\frac{17}{25} = \\frac{8}{25} = 0.32$
                    </td>
                    <td>$\\frac{6}{11}(0.5) + \\frac{5}{11}(0.32) = \\frac{23}{55} \\approx 0.4182$</td>
                    <td>Lebih besar</td>
                  </tr>
                  <tr>
                    <td><strong>Company?</strong></td>
                    <td>
                      <code>Y</code> (7: 3Y, 4N): $1 - \\left(\\left(\\frac{3}{7}\\right)^2 + \\left(\\frac{4}{7}\\right)^2\\right) = 1 - \\frac{25}{49} = \\frac{24}{49} \\approx 0.4898$<br>
                      <code>N</code> (4: 1Y, 3N): $1 - \\left(\\left(\\frac{1}{4}\\right)^2 + \\left(\\frac{3}{4}\\right)^2\\right) = 1 - \\frac{10}{16} = \\frac{6}{16} = 0.375$
                    </td>
                    <td>$\\frac{7}{11}\\left(\\frac{24}{49}\\right) + \\frac{4}{11}\\left(\\frac{6}{16}\\right) = \\frac{24}{77} + \\frac{3}{22} \\approx 0.4481$</td>
                    <td>Lebih besar</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="uas-worked-meta">Karena <code>Weekend? = N</code> sudah murni (0Y, 3N, Gini = 0), cabang ini langsung menjadi <strong>Leaf: No</strong>.</p>
          </div>

          <div class="uas-worked-section">
            <h4>Langkah 2: Evaluasi Split Level 2 pada Cabang <code>Weekend? = Y</code> ($N = 8$: 4Y, 4N)</h4>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Atribut Tersisa</th>
                    <th>Penjabaran Gini Tiap Cabang</th>
                    <th>Weighted Gini</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Weather</strong></td>
                    <td>
                      <code>S</code> (4: 3Y, 1N): $1 - \\left(\\left(\\frac{3}{4}\\right)^2 + \\left(\\frac{1}{4}\\right)^2\\right) = 1 - \\frac{10}{16} = \\frac{6}{16} = 0.375$<br>
                      <code>R</code> (4: 1Y, 3N): $1 - \\left(\\left(\\frac{1}{4}\\right)^2 + \\left(\\frac{3}{4}\\right)^2\\right) = 1 - \\frac{10}{16} = \\frac{6}{16} = 0.375$
                    </td>
                    <td>$\\frac{4}{8}(0.375) + \\frac{4}{8}(0.375) = \\mathbf{0.3750}$</td>
                    <td><strong>Terpilih (Level 2)</strong></td>
                  </tr>
                  <tr>
                    <td><strong>Company?</strong></td>
                    <td>
                      <code>Y</code> (5: 3Y, 2N): $1 - \\left(\\left(\\frac{3}{5}\\right)^2 + \\left(\\frac{2}{5}\\right)^2\\right) = 1 - \\frac{13}{25} = \\frac{12}{25} = 0.48$<br>
                      <code>N</code> (3: 1Y, 2N): $1 - \\left(\\left(\\frac{1}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^2\\right) = 1 - \\frac{5}{9} = \\frac{4}{9} \\approx 0.4444$
                    </td>
                    <td>$\\frac{5}{8}(0.48) + \\frac{3}{8}\\left(\\frac{4}{9}\\right) = \\frac{7}{15} \\approx 0.4667$</td>
                    <td>Lebih besar</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div class="uas-worked-section">
            <h4>Langkah 3: Split Level 3 (Atribut Tersisa <code>Company?</code>) &amp; Pohon Keputusan</h4>
            <ul class="bullet-list">
              <li><strong>Cabang <code>Weekend=Y, Weather=S</code> (4 baris: 3Y, 1N):</strong><br>
                - <code>Company=Y</code> (2Y, 0N): $\\text{Gini} = 1 - (1^2 + 0^2) = 0$ -&gt; <strong>Leaf: Yes</strong> (murni).<br>
                - <code>Company=N</code> (1Y, 1N): $\\text{Gini} = 1 - (0.5^2 + 0.5^2) = 0.5$ -&gt; seri 50:50, mayoritas parent = <strong>Yes (Tie)</strong>.
              </li>
              <li><strong>Cabang <code>Weekend=Y, Weather=R</code> (4 baris: 1Y, 3N):</strong><br>
                - <code>Company=N</code> (0Y, 1N): $\\text{Gini} = 1 - (0^2 + 1^2) = 0$ -&gt; <strong>Leaf: No</strong> (murni).<br>
                - <code>Company=Y</code> (1Y, 2N): $\\text{Gini} = 1 - \\left(\\left(\\frac{1}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^2\\right) = \\frac{4}{9} \\approx 0.4444$ -&gt; mayoritas <strong>Leaf: No</strong>.
              </li>
            </ul>

            <div class="uas-tree-wrap">
              <div class="uas-tree-title">Pohon Decision Tree (Hiking Habits - Gini Index)</div>
              <svg viewBox="0 0 680 326" class="uas-tree-svg" role="img" aria-label="Decision Tree Hiking Habits Soal 4">
                <defs>
                  <marker id="uas-arrow-dt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--text-muted)" />
                  </marker>
                </defs>
                <!-- Root -> N / Y -->
                <line x1="280" y1="50" x2="115" y2="104" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <line x1="280" y1="50" x2="430" y2="104" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <rect x="150" y="65" width="76" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="188" y="79" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">No (3)</text>
                <rect x="330" y="65" width="76" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="368" y="79" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Yes (8)</text>

                <!-- Weather -> S / R -->
                <line x1="430" y1="146" x2="275" y2="196" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <line x1="430" y1="146" x2="555" y2="196" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <rect x="302" y="160" width="84" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="344" y="174" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Sunny (4)</text>
                <rect x="462" y="160" width="84" height="20" rx="10" fill="var(--bg-card)" stroke="var(--border)" stroke-width="1" />
                <text x="504" y="174" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-primary)">Rainy (4)</text>

                <!-- Company under Sunny -->
                <line x1="275" y1="238" x2="185" y2="278" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <line x1="275" y1="238" x2="355" y2="278" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <text x="210" y="261" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">Y</text>
                <text x="330" y="261" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">N</text>

                <!-- Company under Rainy -->
                <line x1="555" y1="238" x2="485" y2="278" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <line x1="555" y1="238" x2="620" y2="278" stroke="var(--text-muted)" stroke-width="1.5" marker-end="url(#uas-arrow-dt)" />
                <text x="505" y="261" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">Y</text>
                <text x="602" y="261" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">N</text>

                <!-- Nodes -->
                <rect x="195" y="8" width="170" height="42" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.75" />
                <text x="280" y="26" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Weekend?</text>
                <text x="280" y="42" text-anchor="middle" font-size="12" fill="var(--core-blue)">Gini = 0.3636</text>

                <rect x="35" y="104" width="160" height="42" rx="8" fill="var(--semantic-fail-bg)" stroke="var(--semantic-fail)" stroke-width="1.5" />
                <text x="115" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Leaf: No</text>
                <text x="115" y="138" text-anchor="middle" font-size="12" fill="var(--semantic-fail)">0Y, 3N (Gini = 0)</text>

                <rect x="345" y="104" width="170" height="42" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="430" y="122" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Weather</text>
                <text x="430" y="138" text-anchor="middle" font-size="12" fill="var(--core-blue)">Gini = 0.3750</text>

                <rect x="200" y="196" width="150" height="42" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="275" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Company?</text>
                <text x="275" y="230" text-anchor="middle" font-size="12" fill="var(--core-blue)">3Y, 1N</text>

                <rect x="480" y="196" width="150" height="42" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" />
                <text x="555" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="var(--text-primary)">Company?</text>
                <text x="555" y="230" text-anchor="middle" font-size="12" fill="var(--core-blue)">1Y, 3N</text>

                <!-- Leaves -->
                <rect x="115" y="278" width="135" height="40" rx="8" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" />
                <text x="182" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Leaf: Yes</text>
                <text x="182" y="310" text-anchor="middle" font-size="11" fill="var(--semantic-pass)">2Y, 0N (murni)</text>

                <rect x="285" y="278" width="135" height="40" rx="8" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="1.5" />
                <text x="352" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Leaf: Yes (Tie)</text>
                <text x="352" y="310" text-anchor="middle" font-size="11" fill="var(--text-muted)">1Y, 1N (Gini=0.5)</text>

                <rect x="430" y="278" width="115" height="40" rx="8" fill="var(--semantic-fail-bg)" stroke="var(--semantic-fail)" stroke-width="1.5" />
                <text x="487" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Leaf: No</text>
                <text x="487" y="310" text-anchor="middle" font-size="11" fill="var(--semantic-fail)">1Y, 2N</text>

                <rect x="560" y="278" width="110" height="40" rx="8" fill="var(--semantic-fail-bg)" stroke="var(--semantic-fail)" stroke-width="1.5" />
                <text x="615" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="var(--text-primary)">Leaf: No</text>
                <text x="615" y="310" text-anchor="middle" font-size="11" fill="var(--semantic-fail)">0Y, 1N</text>
              </svg>
            </div>
            <p class="uas-worked-conclusion"><strong>Kesimpulan:</strong> Root = <code>Weekend?</code> (Gini 0.3636), Level 2 pada <code>Weekend=Y</code> = <code>Weather</code> (Gini 0.3750), dan Level 3 = <code>Company?</code>. Orang cenderung <strong>Go Hiking = Yes</strong> saat <code>Weekend=Y</code> dan <code>Weather=Sunny</code> (terutama jika <code>Company=Y</code>).</p>
          </div>
        </div>
      </details>
    `;
  }

  function renderUasQ5PrimaryContent() {
    return `
      <div class="uas-q1-image-wrap">
        <button type="button" class="slide-thumb-btn uas-q1-image-btn"
          data-src="assets/slides/uas-2025-q5.png"
          data-caption="Soal 5 UAS 2025/2026 - K-Means Clustering (k = 2)"
          aria-label="Perbesar Foto Soal 5">
          <img class="slide-thumb-img uas-q1-image" src="assets/slides/uas-2025-q5.png"
            alt="Soal 5 UAS 2025/2026 - K-Means Clustering (k = 2)"
            width="1235" height="536" loading="lazy" />
        </button>
      </div>

      <details class="uas-worked-details">
        <summary class="uas-worked-summary">
          <span>Pembahasan Soal 5 (K-Means Clustering $k=2$, Centroid Awal Obs 2 &amp; 5)</span>
          <span class="uas-worked-chevron" aria-hidden="true">▼</span>
        </summary>
        <div class="uas-worked-body">
          <div class="uas-worked-section">
            <h4>Iterasi 1: Rumus, Assignment Step &amp; Update Centroid</h4>
            <div class="uas-cycle-note" role="note">
              <strong>Inisialisasi &amp; Rumus K-Means:</strong><br>
              - Centroid awal: $\\mu_1^{(0)} = \\text{Obs } 2 = (1, 3)$ dan $\\mu_2^{(0)} = \\text{Obs } 5 = (6, 2)$.<br>
              - <strong>Kuadrat Jarak Euclidean:</strong> $$d^2(\\mathbf{x}, \\boldsymbol{\\mu}) = (X_1 - \\mu_x)^2 + (X_2 - \\mu_y)^2$$
              <em>(di mana $(X_1, X_2)$ adalah koordinat titik observasi dan $(\\mu_x, \\mu_y)$ adalah koordinat centroid klaster; memakai $d^2$ tanpa akar kuadrat memberi urutan jarak terdekat yang sama dan lebih cepat dihitung manual).</em><br>
              - <strong>Update Centroid Baru:</strong> $$\\boldsymbol{\\mu}_k = \\left(\\frac{1}{|C_k|}\\sum_{i \\in C_k} X_{i1},\\; \\frac{1}{|C_k|}\\sum_{i \\in C_k} X_{i2}\\right)$$
              <em>(di mana $|C_k|$ adalah jumlah anggota klaster $C_k$, serta $X_{i1}, X_{i2}$ adalah koordinat tiap anggota di klaster $C_k$).</em>
            </div>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Obs</th>
                    <th>Koordinat $(X_1, X_2)$</th>
                    <th>$d^2$ ke $\\mu_1^{(0)}(1,3)$</th>
                    <th>$d^2$ ke $\\mu_2^{(0)}(6,2)$</th>
                    <th>Klaster (Iterasi 1)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1</strong></td>
                    <td>$(1, 4)$</td>
                    <td>$(1-1)^2 + (4-3)^2 = \\mathbf{1}$</td>
                    <td>$(1-6)^2 + (4-2)^2 = 29$</td>
                    <td><strong>$C_1$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>2</strong></td>
                    <td>$(1, 3)$</td>
                    <td>$(1-1)^2 + (3-3)^2 = \\mathbf{0}$</td>
                    <td>$(1-6)^2 + (3-2)^2 = 26$</td>
                    <td><strong>$C_1$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>3</strong></td>
                    <td>$(0, 4)$</td>
                    <td>$(0-1)^2 + (4-3)^2 = \\mathbf{2}$</td>
                    <td>$(0-6)^2 + (4-2)^2 = 40$</td>
                    <td><strong>$C_1$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>4</strong></td>
                    <td>$(5, 1)$</td>
                    <td>$(5-1)^2 + (1-3)^2 = 20$</td>
                    <td>$(5-6)^2 + (1-2)^2 = \\mathbf{2}$</td>
                    <td><strong>$C_2$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>5</strong></td>
                    <td>$(6, 2)$</td>
                    <td>$(6-1)^2 + (2-3)^2 = 26$</td>
                    <td>$(6-6)^2 + (2-2)^2 = \\mathbf{0}$</td>
                    <td><strong>$C_2$</strong></td>
                  </tr>
                  <tr>
                    <td><strong>6</strong></td>
                    <td>$(4, 0)$</td>
                    <td>$(4-1)^2 + (0-3)^2 = 18$</td>
                    <td>$(4-6)^2 + (0-2)^2 = \\mathbf{8}$</td>
                    <td><strong>$C_2$</strong></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <ul class="bullet-list">
              <li><strong>Update Centroid Baru:</strong><br>
                - $C_1 = \\{\\text{Obs } 1, 2, 3\\} \\rightarrow \\mu_1^{(1)} = \\left(\\frac{1+1+0}{3}, \\frac{4+3+4}{3}\\right) = \\left(\\frac{2}{3}, \\frac{11}{3}\\right) \\approx (0.67, 3.67)$<br>
                - $C_2 = \\{\\text{Obs } 4, 5, 6\\} \\rightarrow \\mu_2^{(1)} = \\left(\\frac{5+6+4}{3}, \\frac{1+2+0}{3}\\right) = (5, 1)$
              </li>
            </ul>
          </div>

          <div class="uas-worked-section">
            <h4>Iterasi 2: Cek Konvergensi &amp; Visualisasi Klaster</h4>
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Obs</th>
                    <th>$d^2$ ke $\\mu_1^{(1)}(0.67, 3.67)$</th>
                    <th>$d^2$ ke $\\mu_2^{(1)}(5, 1)$</th>
                    <th>Klaster (Iterasi 2)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>1</strong> $(1,4)$</td>
                    <td>$\\mathbf{0.22}$</td>
                    <td>$25$</td>
                    <td><strong>$C_1$</strong> (tetap)</td>
                  </tr>
                  <tr>
                    <td><strong>2</strong> $(1,3)$</td>
                    <td>$\\mathbf{0.56}$</td>
                    <td>$20$</td>
                    <td><strong>$C_1$</strong> (tetap)</td>
                  </tr>
                  <tr>
                    <td><strong>3</strong> $(0,4)$</td>
                    <td>$\\mathbf{0.56}$</td>
                    <td>$34$</td>
                    <td><strong>$C_1$</strong> (tetap)</td>
                  </tr>
                  <tr>
                    <td><strong>4</strong> $(5,1)$</td>
                    <td>$25.89$</td>
                    <td>$\\mathbf{0}$</td>
                    <td><strong>$C_2$</strong> (tetap)</td>
                  </tr>
                  <tr>
                    <td><strong>5</strong> $(6,2)$</td>
                    <td>$31.22$</td>
                    <td>$\\mathbf{2}$</td>
                    <td><strong>$C_2$</strong> (tetap)</td>
                  </tr>
                  <tr>
                    <td><strong>6</strong> $(4,0)$</td>
                    <td>$24.56$</td>
                    <td>$\\mathbf{2}$</td>
                    <td><strong>$C_2$</strong> (tetap)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="uas-tree-wrap">
              <div class="uas-tree-title">Visualisasi Hasil K-Means Clustering (2D Scatter Plot)</div>
              <svg viewBox="0 0 560 280" class="uas-tree-svg" role="img" aria-label="Plot K-Means Clustering Soal 5">
                <!-- Axes -->
                <line x1="60" y1="235" x2="510" y2="235" stroke="var(--text-muted)" stroke-width="1.5" />
                <line x1="60" y1="25" x2="60" y2="235" stroke="var(--text-muted)" stroke-width="1.5" />
                <text x="285" y="268" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)">X1</text>
                <text x="24" y="130" text-anchor="middle" font-size="12" font-weight="600" fill="var(--text-muted)" transform="rotate(-90 24 130)">X2</text>

                <!-- Grid ticks X: 0..6 (x = 80 + v*68), Y: 0..4 (y = 220 - v*45) -->
                <g font-size="11" fill="var(--text-muted)" text-anchor="middle">
                  <text x="80" y="251">0</text><text x="148" y="251">1</text><text x="216" y="251">2</text>
                  <text x="284" y="251">3</text><text x="352" y="251">4</text><text x="420" y="251">5</text><text x="488" y="251">6</text>
                </g>
                <g font-size="11" fill="var(--text-muted)" text-anchor="end">
                  <text x="50" y="224">0</text><text x="50" y="179">1</text><text x="50" y="134">2</text>
                  <text x="50" y="89">3</text><text x="50" y="44">4</text>
                </g>

                <!-- Cluster regions -->
                <ellipse cx="122" cy="58" rx="64" ry="44" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.85" />
                <text x="195" y="42" font-size="12" font-weight="700" fill="var(--core-blue)">Cluster C1 {1, 2, 3}</text>

                <ellipse cx="420" cy="175" rx="88" ry="56" fill="var(--semantic-pass-bg)" stroke="var(--semantic-pass)" stroke-width="1.5" stroke-dasharray="5 3" opacity="0.85" />
                <text x="382" y="112" font-size="12" font-weight="700" fill="var(--semantic-pass)">Cluster C2 {4, 5, 6}</text>

                <!-- Points C1 -->
                <circle cx="148" cy="40" r="5" fill="var(--core-blue)" />
                <text x="157" y="44" font-size="11" font-weight="600" fill="var(--text-primary)">1(1,4)</text>
                <circle cx="148" cy="85" r="5" fill="var(--core-blue)" />
                <text x="157" y="89" font-size="11" font-weight="600" fill="var(--text-primary)">2(1,3)</text>
                <circle cx="80" cy="40" r="5" fill="var(--core-blue)" />
                <text x="76" y="28" font-size="11" font-weight="600" fill="var(--text-primary)">3(0,4)</text>

                <!-- Centroid C1: (0.67, 3.67) -> x=125.5, y=54.8 -->
                <rect x="119" y="49" width="12" height="12" transform="rotate(45 125 55)" fill="var(--accent-amber)" stroke="var(--text-primary)" stroke-width="1.2" />
                <text x="72" y="72" font-size="11" font-weight="700" fill="var(--accent-amber)">μ1(0.67, 3.67)</text>

                <!-- Points C2 -->
                <circle cx="420" cy="175" r="5" fill="var(--semantic-pass)" />
                <text x="429" y="179" font-size="11" font-weight="600" fill="var(--text-primary)">4(5,1)</text>
                <circle cx="488" cy="130" r="5" fill="var(--semantic-pass)" />
                <text x="454" y="122" font-size="11" font-weight="600" fill="var(--text-primary)">5(6,2)</text>
                <circle cx="352" cy="220" r="5" fill="var(--semantic-pass)" />
                <text x="361" y="224" font-size="11" font-weight="600" fill="var(--text-primary)">6(4,0)</text>

                <!-- Centroid C2: (5, 1) -> x=420, y=175 -->
                <rect x="414" y="169" width="12" height="12" transform="rotate(45 420 175)" fill="var(--accent-amber)" stroke="var(--text-primary)" stroke-width="1.2" />
                <text x="424" y="198" font-size="11" font-weight="700" fill="var(--accent-amber)">μ2(5, 1)</text>
              </svg>
            </div>
            <div class="uas-cycle-note" role="note">
              <strong>Rumus Evaluasi WCSS (Within-Cluster Sum of Squares):</strong>
              $$\\text{WCSS} = \\sum_{k=1}^{K} \\sum_{\\mathbf{x} \\in C_k} d^2(\\mathbf{x}, \\boldsymbol{\\mu}_k)$$
              <em>(di mana $K$ adalah jumlah klaster dan $d^2(\\mathbf{x}, \\boldsymbol{\\mu}_k)$ adalah kuadrat jarak tiap anggota ke centroid klasternya; nilai WCSS makin kecil berarti klaster makin rapat).</em>
            </div>
            <p class="uas-worked-conclusion"><strong>Kesimpulan:</strong> Konvergen pada Iterasi 2 dengan <strong>$C_1 = \\{1, 2, 3\\}$</strong> ($\\mu_1 = (2/3, 11/3)$) dan <strong>$C_2 = \\{4, 5, 6\\}$</strong> ($\\mu_2 = (5, 1)$), serta $\\text{WCSS} = \\frac{4}{3} + 4 = \\frac{16}{3} \\approx 5.33$.</p>
          </div>
        </div>
      </details>
    `;
  }

  function getUasPrimaryContent(qId) {
    if (qId === "uas-q1") return renderUasQ1PrimaryContent();
    if (qId === "uas-q2") return renderUasQ2PrimaryContent();
    if (qId === "uas-q3") return renderUasQ3PrimaryContent();
    if (qId === "uas-q4") return renderUasQ4PrimaryContent();
    if (qId === "uas-q5") return renderUasQ5PrimaryContent();
    return "";
  }

  function renderUasView(root) {
    const papersHtml = (window.KA_UAS_PAPERS || [])
      .map(
        (p) => `
      <button type="button" class="slide-thumb-btn" data-src="assets/slides/${p.id}.png" data-caption="${p.caption}" aria-label="Perbesar ${p.caption}">
        <img class="slide-thumb-img" src="assets/slides/${p.id}.png" alt="${p.caption}" width="1488" height="2105" loading="lazy" />
        <span class="slide-thumb-cap">${p.caption}</span>
      </button>
    `
      )
      .join("");

    const solutionsHtml = (window.KA_UAS_SOLUTIONS || [])
      .map((q) => {
        const primaryContent = getUasPrimaryContent(q.id);
        if (primaryContent) {
          return `
      <article class="card" data-uas-card="${q.id}">
        <div class="card-header">
          <div>
            <span class="badge badge-accent">${q.number}</span>
            <span class="badge badge-neutral">Minggu ${q.moduleWeek}</span>
            <h2>${q.topic}</h2>
          </div>
        </div>

        <div class="uas-card-tabs" role="tablist" aria-label="Mode tampilan ${q.number}">
          <button type="button" class="uas-card-tab is-active" role="tab" aria-selected="true"
            data-uas-tab="soal" data-uas-card-ref="${q.id}">Soal</button>
          <button type="button" class="uas-card-tab" role="tab" aria-selected="false"
            data-uas-tab="panduan" data-uas-card-ref="${q.id}">Panduan</button>
          ${q.simulatorId ? `<button type="button" class="uas-card-tab" role="tab" aria-selected="false"
            data-uas-tab="simulator" data-uas-card-ref="${q.id}" data-tab-sim="${q.simulatorId}">Buka Simulator</button>` : ""}
        </div>

        <div class="uas-tab-panel" data-uas-panel="soal" role="tabpanel">
          ${primaryContent}
        </div>

        <div class="uas-tab-panel" data-uas-panel="panduan" role="tabpanel" hidden>
          <ul class="bullet-list">${q.questionBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
          <div class="solution-box">
            <h3>Langkah Penyelesaian Terverifikasi</h3>
            <ul class="bullet-list">${q.steps.map((s) => `<li>${s}</li>`).join("")}</ul>
          </div>
          <div class="callout callout-tip">
            <strong>Rubrik Poin Penuh Ujian:</strong>
            <ul class="bullet-list">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="uas-tab-panel" data-uas-panel="simulator" id="uas-sim-${q.id}" role="tabpanel" hidden></div>
      </article>
    `;
        }

        return `
      <article class="card">
        <div class="card-header">
          <div>
            <span class="badge badge-accent">${q.number}</span>
            <span class="badge badge-neutral">Minggu ${q.moduleWeek}</span>
            <h2>${q.topic}</h2>
          </div>
          ${q.simulatorId ? `<button type="button" class="btn btn-ghost" data-open-sim="${q.simulatorId}" data-sim-target="uas-sim-${q.id}">Buka Simulator</button>` : ""}
        </div>
        <ul class="bullet-list">${q.questionBullets.map((b) => `<li>${b}</li>`).join("")}</ul>
        <div id="uas-sim-${q.id}" class="sim-inline-slot" hidden></div>
        <div class="solution-box">
          <h3>Langkah Penyelesaian Terverifikasi</h3>
          <ul class="bullet-list">${q.steps.map((s) => `<li>${s}</li>`).join("")}</ul>
        </div>
        <div class="callout callout-tip">
          <strong>Rubrik Poin Penuh Ujian:</strong>
          <ul class="bullet-list">${q.rubric.map((r) => `<li>${r}</li>`).join("")}</ul>
        </div>
      </article>
    `;
      })
      .join("");

    root.innerHTML = `
      <section class="view-header">
        <div>
          <span class="badge badge-accent">UAS Gasal TA 2025/2026</span>
          <h1>Pembahasan Lengkap Soal UAS</h1>
          <p class="view-subtitle">Bedah tuntas seluruh 5 soal UAS tahun lalu lengkap dengan foto naskah asli, langkah hitung tanpa kalkulator, dan rubrik penilaian.</p>
        </div>
      </section>

      <section class="card">
        <h2>Naskah Asli Soal UAS 2025/2026 (Klik untuk Zoom)</h2>
        <div class="slides-grid uas-paper-grid">${papersHtml}</div>
      </section>

      <div class="stack-list">${solutionsHtml}</div>
    `;

    root.querySelectorAll("[data-uas-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabName = btn.getAttribute("data-uas-tab");
        const card = btn.closest("[data-uas-card]");
        if (!card) return;
        card.querySelectorAll("[data-uas-tab]").forEach((t) => {
          const active = t.getAttribute("data-uas-tab") === tabName;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        card.querySelectorAll("[data-uas-panel]").forEach((panel) => {
          const match = panel.getAttribute("data-uas-panel") === tabName;
          panel.hidden = !match;
          if (match && tabName === "simulator" && !panel.dataset.mounted && typeof window.mountSimulator === "function") {
            const simId = btn.getAttribute("data-tab-sim");
            if (simId) {
              window.mountSimulator(panel, simId);
              panel.dataset.mounted = "true";
            }
          }
        });
      });
    });

    root.querySelectorAll("[data-open-sim]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const simId = btn.getAttribute("data-open-sim");
        const targetId = btn.getAttribute("data-sim-target");
        const slot = document.getElementById(targetId);
        if (!slot) return;
        const isHidden = slot.hidden;
        slot.hidden = !isHidden;
        btn.textContent = isHidden ? "Tutup Simulator" : "Buka Simulator";
        if (isHidden && !slot.dataset.mounted && typeof window.mountSimulator === "function") {
          window.mountSimulator(slot, simId);
          slot.dataset.mounted = "true";
        }
      });
    });

    root.querySelectorAll("[data-copy-target]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-copy-target"));
        if (!target) return;
        const text = target.textContent || "";
        const done = () => {
          const prev = btn.textContent;
          btn.textContent = "Tersalin!";
          setTimeout(() => {
            btn.textContent = prev;
          }, 1500);
        };
        if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
          navigator.clipboard.writeText(text).then(done).catch(() => {
            const ta = document.createElement("textarea");
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            document.body.removeChild(ta);
            done();
          });
        } else {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          done();
        }
      });
    });

    bindSlideButtons(root);
    renderMath(root);
  }

  // ---------- View 4: Practice Cases ----------
  function renderPracticeView(root) {
    const cases = window.KA_PRACTICE_CASES || [];
    root.innerHTML = `
      <section class="view-header">
        <div>
          <span class="badge badge-accent">Latihan Kasus & Hitungan Mirip UAS</span>
          <h1>8 Latihan Soal Kembaran UAS</h1>
          <p class="view-subtitle">Latih penalaran langkah demi langkah menggunakan kertas coretan, bantuan 3 tingkat hint, dan cek kunci jawaban lengkap.</p>
        </div>
      </section>

      <div class="stack-list">
        ${cases
          .map((pc) => {
            const noteVal = state.practiceNotes[pc.id] || "";
            return `
            <article class="card practice-card" data-pc-id="${pc.id}">
              <div class="card-header">
                <div>
                  <span class="badge badge-accent">${pc.badge}</span>
                  <span class="badge badge-neutral">${pc.moduleRef}</span>
                  <h2>${pc.title}</h2>
                </div>
              </div>
              <ul class="bullet-list">${pc.promptBullets.map((b) => `<li>${b}</li>`).join("")}</ul>

              <div class="scratchpad-wrap">
                <label for="note-${pc.id}" class="scratchpad-label">Catatan / Coretan Jawabanmu:</label>
                <textarea id="note-${pc.id}" class="text-input scratchpad-area" rows="3" data-note-id="${pc.id}" placeholder="Tulis langkah hitung atau jawaban analisismu di sini...">${noteVal}</textarea>
              </div>

              <div class="practice-actions">
                <button type="button" class="btn btn-ghost" data-hint-btn="${pc.id}" data-hint-idx="0">Tampilkan Hint (0/${pc.hints.length})</button>
                <button type="button" class="btn btn-primary" data-sol-btn="${pc.id}">Lihat Kunci & Pembahasan</button>
              </div>

              <div id="hints-${pc.id}" class="hints-box" hidden></div>
              <div id="sol-${pc.id}" class="solution-box" hidden>
                <h3>Pembahasan Kunci</h3>
                <ul class="bullet-list">${pc.solutionBullets.map((s) => `<li>${s}</li>`).join("")}</ul>
              </div>
            </article>
          `;
          })
          .join("")}
      </div>
    `;

    root.querySelectorAll("[data-note-id]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const id = ta.getAttribute("data-note-id");
        state.practiceNotes[id] = ta.value;
        saveJson(STORAGE_KEYS.notes, state.practiceNotes);
      });
    });

    root.querySelectorAll("[data-hint-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-hint-btn");
        const pc = cases.find((c) => c.id === id);
        if (!pc) return;
        let idx = Number(btn.getAttribute("data-hint-idx")) + 1;
        if (idx > pc.hints.length) idx = pc.hints.length;
        btn.setAttribute("data-hint-idx", String(idx));
        btn.textContent = idx < pc.hints.length ? `Tambah Hint (${idx}/${pc.hints.length})` : `Semua Hint Terbuka (${idx}/${pc.hints.length})`;
        const box = document.getElementById(`hints-${id}`);
        if (box) {
          box.hidden = false;
          box.innerHTML = `<ul class="bullet-list">${pc.hints.slice(0, idx).map((h) => `<li>${h}</li>`).join("")}</ul>`;
        }
      });
    });

    root.querySelectorAll("[data-sol-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-sol-btn");
        const sol = document.getElementById(`sol-${id}`);
        if (!sol) return;
        sol.hidden = !sol.hidden;
        btn.textContent = sol.hidden ? "Lihat Kunci & Pembahasan" : "Sembunyikan Pembahasan";
        if (!sol.hidden) renderMath(sol);
      });
    });

    renderMath(root);
  }

  // ---------- View 5: Quiz 35 Questions ----------
  function renderQuizView(root) {
    const allQ = window.KA_QUIZ_QUESTIONS || [];
    const answeredCount = Object.keys(state.quizAnswers).length;
    const correctCount = allQ.filter((q) => state.quizAnswers[q.id] === q.answerIndex).length;
    const wrongCount = allQ.filter((q) => state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.answerIndex).length;

    const filtered = allQ.filter((q) => {
      const weekOk = state.quizWeekFilter === "all" || q.week === Number(state.quizWeekFilter);
      if (!weekOk) return false;
      if (state.quizRetryWrongOnly) {
        return state.quizAnswers[q.id] !== undefined && state.quizAnswers[q.id] !== q.answerIndex;
      }
      return true;
    });

    const listHtml =
      filtered.length > 0
        ? filtered
            .map((q, idx) => {
              const userAns = state.quizAnswers[q.id];
              const isAnswered = userAns !== undefined;
              const isCorrect = userAns === q.answerIndex;
              return `
              <article class="card quiz-card">
                <div class="card-header">
                  <span class="badge badge-neutral">Minggu ${q.week}</span>
                  <span class="badge badge-accent">Soal #${idx + 1}</span>
                </div>
                <p class="quiz-question">${q.question}</p>
                <div class="quiz-options" role="radiogroup" aria-label="Pilihan jawaban soal ${idx + 1}">
                  ${q.options
                    .map((opt, optIdx) => {
                      let cls = "quiz-opt-btn";
                      if (isAnswered) {
                        if (optIdx === q.answerIndex) cls += " is-correct";
                        else if (optIdx === userAns) cls += " is-wrong";
                      }
                      return `
                        <button type="button" class="${cls}" data-qid="${q.id}" data-opt="${optIdx}" ${isAnswered ? "disabled" : ""}>
                          <span class="opt-letter">${String.fromCharCode(65 + optIdx)}.</span>
                          <span>${opt}</span>
                        </button>
                      `;
                    })
                    .join("")}
                </div>
                ${
                  isAnswered
                    ? `
                  <div class="callout ${isCorrect ? "callout-tip" : "callout-warning"}">
                    <strong>${isCorrect ? "Benar!" : "Kurang Tepat."}</strong> ${q.explanation}
                    <div class="quiz-feedback-footer">
                      <span class="quiz-ref">Referensi: ${q.slideRef}</span>
                      ${!isCorrect ? `<button type="button" class="btn btn-ghost quiz-retry-btn" data-retry-qid="${q.id}">Coba Ulang</button>` : ""}
                    </div>
                  </div>
                `
                    : ""
                }
              </article>
            `;
            })
            .join("")
        : `
          <div class="empty-state">
            <p>${state.quizRetryWrongOnly ? "Belum ada soal yang salah pada filter ini! Semua jawabanmu benar atau belum dijawab." : "Tidak ada soal pada filter ini."}</p>
            <button type="button" class="btn btn-primary" id="show-all-quiz-btn">Tampilkan Semua Soal</button>
          </div>
        `;

    root.innerHTML = `
      <section class="view-header">
        <div>
          <span class="badge badge-accent">Simulasi Close-Book</span>
          <h1>Kuis Cepat 35 Soal (5 Soal per Modul)</h1>
          <p class="view-subtitle">Uji penguasaan istilah teknis, hitungan cepat, dan jebakan konseptual sebelum ujian dimulai.</p>
        </div>
        <div class="progress-pill">Skor: <strong>${correctCount}/${allQ.length}</strong> (Dijawab: ${answeredCount})</div>
      </section>

      <section class="card filter-bar">
        <div class="quiz-toolbar">
          <div class="chip-row">
            <button type="button" class="btn ${state.quizWeekFilter === "all" && !state.quizRetryWrongOnly ? "btn-primary" : "btn-ghost"}" data-qweek="all">Semua (35)</button>
            ${[8, 9, 10, 11, 12, 13, 14]
              .map((w) => `<button type="button" class="btn ${state.quizWeekFilter === String(w) ? "btn-primary" : "btn-ghost"}" data-qweek="${w}">M${w}</button>`)
              .join("")}
          </div>
          <div class="quiz-action-btns">
            <button type="button" class="btn ${state.quizRetryWrongOnly ? "btn-primary" : "btn-ghost"}" id="toggle-wrong-btn">Latih Ulang Salah (${wrongCount})</button>
            <button type="button" class="btn btn-ghost" id="reset-quiz-btn">Reset Kuis</button>
          </div>
        </div>
      </section>

      <div class="stack-list">${listHtml}</div>
    `;

    root.querySelectorAll(".quiz-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qid");
        const opt = Number(btn.getAttribute("data-opt"));
        const rect = btn.getBoundingClientRect();
        const qObj = allQ.find((item) => item.id === qid);
        const isCorrect = qObj && opt === qObj.answerIndex;
        state.quizAnswers[qid] = opt;
        saveJson(STORAGE_KEYS.quiz, state.quizAnswers);
        renderCurrentView();
        if (isCorrect) {
          triggerCelebration("🎉 Benar! Mantap, lanjutkan!", rect, 60);
        }
      });
    });

    root.querySelectorAll("[data-retry-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-retry-qid");
        delete state.quizAnswers[qid];
        saveJson(STORAGE_KEYS.quiz, state.quizAnswers);
        renderCurrentView();
      });
    });

    root.querySelectorAll("[data-qweek]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.quizWeekFilter = btn.getAttribute("data-qweek");
        state.quizRetryWrongOnly = false;
        renderCurrentView();
      });
    });

    const wrongBtn = document.getElementById("toggle-wrong-btn");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", () => {
        state.quizRetryWrongOnly = !state.quizRetryWrongOnly;
        renderCurrentView();
      });
    }

    const resetBtn = document.getElementById("reset-quiz-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.quizAnswers = {};
        state.quizRetryWrongOnly = false;
        saveJson(STORAGE_KEYS.quiz, state.quizAnswers);
        renderCurrentView();
      });
    }

    const showAllBtn = document.getElementById("show-all-quiz-btn");
    if (showAllBtn) {
      showAllBtn.addEventListener("click", () => {
        state.quizRetryWrongOnly = false;
        state.quizWeekFilter = "all";
        renderCurrentView();
      });
    }
  }

  function renderCurrentView() {
    const root = document.getElementById("view-root");
    if (!root) return;

    if (state.view === "modules") renderModulesView(root);
    else if (state.view === "formulas") renderFormulasView(root);
    else if (state.view === "uas") renderUasView(root);
    else if (state.view === "practice") renderPracticeView(root);
    else if (state.view === "quiz") renderQuizView(root);
  }

  function boot() {
    initTheme();
    initDrawer();
    initLightbox();
    initNavigation();
    updateGlobalProgress();
    renderSidebarModules();
    renderCurrentView();

    const loadingEl = document.getElementById("app-loading");
    const rootEl = document.getElementById("view-root");
    if (loadingEl) loadingEl.hidden = true;
    if (rootEl) rootEl.hidden = false;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
