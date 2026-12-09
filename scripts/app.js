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
        if (cb.checked) {
          if (!state.completedSubtopics.includes(id)) state.completedSubtopics.push(id);
        } else {
          state.completedSubtopics = state.completedSubtopics.filter((x) => x !== id);
        }
        saveJson(STORAGE_KEYS.completed, state.completedSubtopics);
        updateGlobalProgress();
        renderSidebarModules();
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
      .map(
        (q) => `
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
    `
      )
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
                    <br><span class="quiz-ref">Referensi: ${q.slideRef}</span>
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
        state.quizAnswers[qid] = opt;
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
