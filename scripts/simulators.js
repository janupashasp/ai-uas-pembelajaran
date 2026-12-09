/* ==========================================================================
   MII212401 Kecerdasan Artifisial - 5 Simulator Interaktif SVG/DOM
   1. chaining (Week 8)  2. fuzzy (Week 9)  3. nlp (Week 10)
   4. dtree (Week 11)    5. kmeans (Week 12)
   Zero em-dash, accessible controls, Light & Dark theme friendly.
   ========================================================================== */

(function () {
  "use strict";

  function mountChaining(container) {
    let mode = "forward";
    let step = 0;

    const forwardSteps = [
      { wm: ["Demam", "Batuk"], rule: "-", note: "Inisialisasi: Fakta awal dimasukkan ke Working Memory (WM)." },
      { wm: ["Demam", "Batuk", "Infeksi_Saluran"], rule: "R1: IF Demam AND Batuk THEN Infeksi_Saluran", note: "R1 cocok dengan fakta di WM. Konklusi 'Infeksi_Saluran' ditambahkan." },
      { wm: ["Demam", "Batuk", "Infeksi_Saluran", "Perlu_Istirahat"], rule: "R2: IF Infeksi_Saluran THEN Perlu_Istirahat", note: "R2 kini terpenuhi. Konklusi 'Perlu_Istirahat' ditambahkan." },
      { wm: ["Demam", "Batuk", "Infeksi_Saluran", "Perlu_Istirahat", "Resep_Obat"], rule: "R3: IF Infeksi_Saluran AND Demam THEN Resep_Obat", note: "R3 terpenuhi. Tidak ada rule baru tersisa (Refraction aktif). Selesai!" }
    ];

    const backwardSteps = [
      { wm: ["Demam", "Batuk"], rule: "Goal: Resep_Obat", note: "Mulai dari Goal target 'Resep_Obat'. Cari rule dengan THEN Resep_Obat." },
      { wm: ["Demam", "Batuk"], rule: "Cek R3 (Sub-goal: Infeksi_Saluran, Demam)", note: "R3 menghasilkan Resep_Obat. 'Demam' ada di fakta awal; 'Infeksi_Saluran' jadi sub-goal." },
      { wm: ["Demam", "Batuk"], rule: "Cek R1 (Sub-goal: Demam, Batuk)", note: "R1 menghasilkan Infeksi_Saluran. Kedua premis (Demam, Batuk) terbukti di fakta awal!" },
      { wm: ["Demam", "Batuk", "Infeksi_Saluran", "Resep_Obat"], rule: "Goal Terbukti!", note: "Seluruh sub-goal terpenuhi dari bawah ke atas. Hipotesis 'Resep_Obat' = BENAR." }
    ];

    function render() {
      const list = mode === "forward" ? forwardSteps : backwardSteps;
      const cur = list[step];
      const hasInf = cur.wm.includes("Infeksi_Saluran");
      const hasRest = cur.wm.includes("Perlu_Istirahat");
      const hasResep = cur.wm.includes("Resep_Obat");

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-controls">
            <div class="sim-btn-group" role="group" aria-label="Mode Chaining">
              <button type="button" class="btn ${mode === "forward" ? "btn-primary" : "btn-ghost"}" data-action="mode" data-val="forward">Forward Chaining</button>
              <button type="button" class="btn ${mode === "backward" ? "btn-primary" : "btn-ghost"}" data-action="mode" data-val="backward">Backward Chaining</button>
            </div>
            <div class="sim-btn-group">
              <button type="button" class="btn btn-ghost" data-action="prev" ${step === 0 ? "disabled" : ""}>Langkah Sebelumnya</button>
              <button type="button" class="btn btn-primary" data-action="next" ${step === list.length - 1 ? "disabled" : ""}>Langkah Berikutnya (${step + 1}/${list.length})</button>
            </div>
          </div>
          <div class="sim-stage">
            <div class="sim-svg-wrap">
              <svg viewBox="0 0 520 210" width="100%" height="210" role="img" aria-label="Graf Inferensi Expert System">
                <defs>
                  <marker id="arrow-ch" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"></path>
                  </marker>
                </defs>
                <line x1="115" y1="55" x2="195" y2="95" stroke="var(--border)" stroke-width="2" marker-end="url(#arrow-ch)" />
                <line x1="115" y1="145" x2="195" y2="105" stroke="var(--border)" stroke-width="2" marker-end="url(#arrow-ch)" />
                <line x1="325" y1="90" x2="385" y2="55" stroke="var(--border)" stroke-width="2" marker-end="url(#arrow-ch)" />
                <line x1="325" y1="110" x2="385" y2="145" stroke="var(--border)" stroke-width="2" marker-end="url(#arrow-ch)" />
                <rect x="15" y="35" width="100" height="40" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="2" />
                <text x="65" y="60" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="600">Demam</text>
                <rect x="15" y="125" width="100" height="40" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="2" />
                <text x="65" y="150" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="600">Batuk</text>
                <rect x="195" y="80" width="130" height="42" rx="8" fill="${hasInf ? "var(--bg-callout)" : "var(--bg-surface)"}" stroke="${hasInf ? "var(--core-blue)" : "var(--border)"}" stroke-width="2" />
                <text x="260" y="106" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">Infeksi_Saluran</text>
                <rect x="385" y="35" width="120" height="40" rx="8" fill="${hasRest ? "var(--bg-callout)" : "var(--bg-surface)"}" stroke="${hasRest ? "var(--core-blue)" : "var(--border)"}" stroke-width="2" />
                <text x="445" y="60" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">Perlu_Istirahat</text>
                <rect x="385" y="125" width="120" height="40" rx="8" fill="${hasResep ? "var(--bg-callout)" : "var(--bg-surface)"}" stroke="${hasResep ? "var(--core-blue)" : "var(--border)"}" stroke-width="2" />
                <text x="445" y="150" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">Resep_Obat</text>
              </svg>
            </div>
            <div class="sim-log-panel">
              <p><strong>Aturan / Fokus Aktif:</strong><br><code>${cur.rule}</code></p>
              <p><strong>Working Memory:</strong><br><code>{${cur.wm.join(", ")}}</code></p>
              <p><strong>Penjelasan Langkah:</strong><br>${cur.note}</p>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("button[data-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.getAttribute("data-action");
          if (act === "mode") {
            mode = btn.getAttribute("data-val");
            step = 0;
          } else if (act === "prev" && step > 0) {
            step -= 1;
          } else if (act === "next" && step < list.length - 1) {
            step += 1;
          }
          render();
        });
      });
    }

    render();
  }

  function mountFuzzy(container) {
    let temp = 27;

    function tri(x, a, b, c) {
      if (x <= a || x >= c) return 0;
      if (x <= b) return (x - a) / (b - a);
      return (c - x) / (c - b);
    }

    function leftShoulder(x, b, c) {
      if (x <= b) return 1;
      if (x >= c) return 0;
      return (c - x) / (c - b);
    }

    function rightShoulder(x, a, b) {
      if (x <= a) return 0;
      if (x >= b) return 1;
      return (x - a) / (b - a);
    }

    function render() {
      const muDingin = leftShoulder(temp, 18, 25);
      const muHangat = tri(temp, 20, 26, 32);
      const muPanas = rightShoulder(temp, 27, 34);

      const sumAlpha = muDingin + muHangat + muPanas;
      const sugeno = sumAlpha > 0 ? (muDingin * 20 + muHangat * 50 + muPanas * 90) / sumAlpha : 0;

      // Diskrit COG Mamdani dengan 5 titik sampel (20, 35, 50, 70, 90)
      const samples = [20, 35, 50, 70, 90];
      let num = 0;
      let den = 0;
      samples.forEach((z) => {
        const h1 = Math.min(muDingin, leftShoulder(z, 20, 40));
        const h2 = Math.min(muHangat, tri(z, 30, 50, 70));
        const h3 = Math.min(muPanas, rightShoulder(z, 60, 85));
        const h = Math.max(h1, h2, h3);
        num += h * z;
        den += h;
      });
      const mamdani = den > 0 ? num / den : 0;

      const xPx = 30 + ((temp - 10) / 30) * 440;

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-controls">
            <label for="fuzzy-temp-slider" style="font-weight:600;">
              Input Suhu Crisp: <span style="color:var(--core-blue);">${temp}°C</span>
            </label>
            <input id="fuzzy-temp-slider" type="range" min="10" max="40" step="1" value="${temp}" style="width:240px;cursor:pointer;" />
          </div>
          <div class="sim-stage">
            <div class="sim-svg-wrap">
              <svg viewBox="0 0 500 200" width="100%" height="200" role="img" aria-label="Grafik Fungsi Keanggotaan Fuzzy">
                <line x1="30" y1="165" x2="470" y2="165" stroke="var(--border)" stroke-width="2" />
                <line x1="30" y1="25" x2="30" y2="165" stroke="var(--border)" stroke-width="2" />
                <!-- Dingin: 10..18=1, 25=0 -->
                <polyline points="30,35 147,35 250,165" fill="none" stroke="#0284c7" stroke-width="2.5" />
                <text x="80" y="28" fill="#0284c7" font-size="12" font-weight="600">Dingin</text>
                <!-- Hangat: 20=0, 26=1, 32=0 -->
                <polyline points="177,165 265,35 353,165" fill="none" stroke="#d97706" stroke-width="2.5" />
                <text x="265" y="28" text-anchor="middle" fill="#d97706" font-size="12" font-weight="600">Hangat</text>
                <!-- Panas: 27=0, 34..40=1 -->
                <polyline points="279,165 382,35 470,35" fill="none" stroke="#dc2626" stroke-width="2.5" />
                <text x="415" y="28" fill="#dc2626" font-size="12" font-weight="600">Panas</text>
                <!-- Garis Input x -->
                <line x1="${xPx}" y1="20" x2="${xPx}" y2="165" stroke="var(--core-blue)" stroke-width="2" stroke-dasharray="5,4" />
                <circle cx="${xPx}" cy="${165 - muDingin * 130}" r="4.5" fill="#0284c7" />
                <circle cx="${xPx}" cy="${165 - muHangat * 130}" r="4.5" fill="#d97706" />
                <circle cx="${xPx}" cy="${165 - muPanas * 130}" r="4.5" fill="#dc2626" />
                <text x="30" y="185" fill="var(--text-muted)" font-size="11">10°C</text>
                <text x="250" y="185" text-anchor="middle" fill="var(--text-muted)" font-size="11">25°C</text>
                <text x="470" y="185" text-anchor="end" fill="var(--text-muted)" font-size="11">40°C</text>
              </svg>
            </div>
            <div class="sim-log-panel">
              <p><strong>Derajat Keanggotaan (Fuzzification):</strong><br>
              &mu;(Dingin) = <code>${muDingin.toFixed(2)}</code> | &mu;(Hangat) = <code>${muHangat.toFixed(2)}</code> | &mu;(Panas) = <code>${muPanas.toFixed(2)}</code></p>
              <p><strong>Aturan Kecepatan Kipas (20%, 50%, 90%):</strong><br>
              Sugeno (Weighted Avg): <code>${sugeno.toFixed(1)}%</code><br>
              Mamdani (COG Diskrit): <code>${mamdani.toFixed(1)}%</code></p>
            </div>
          </div>
        </div>
      `;

      const slider = container.querySelector("#fuzzy-temp-slider");
      slider.addEventListener("input", (e) => {
        temp = Number(e.target.value);
        render();
        const nextSlider = container.querySelector("#fuzzy-temp-slider");
        if (nextSlider) nextSlider.focus();
      });
    }

    render();
  }

  function mountNLP(container) {
    let ppCount = 1;
    let attach = "vp";

    const catalanMap = { 1: 2, 2: 5, 3: 14 };

    function render() {
      const totalTrees = catalanMap[ppCount];
      const meaning =
        attach === "vp"
          ? "PP menempel ke Verb Phrase (VP): 'Saya melihat menggunakan teleskop'."
          : "PP menempel ke Noun Phrase (NP): 'Pria itu yang membawa teleskop'.";

      const ppLine =
        attach === "vp"
          ? `<line x1="300" y1="75" x2="410" y2="130" stroke="var(--core-blue)" stroke-width="2.5" />`
          : `<line x1="340" y1="130" x2="410" y2="170" stroke="var(--core-blue)" stroke-width="2.5" />`;

      const ppBoxY = attach === "vp" ? 130 : 168;

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-controls">
            <div class="sim-btn-group" role="group" aria-label="Jumlah Prepositional Phrase">
              <button type="button" class="btn ${ppCount === 1 ? "btn-primary" : "btn-ghost"}" data-pp="1">1 PP (C1 = 2)</button>
              <button type="button" class="btn ${ppCount === 2 ? "btn-primary" : "btn-ghost"}" data-pp="2">2 PP (C2 = 5)</button>
              <button type="button" class="btn ${ppCount === 3 ? "btn-primary" : "btn-ghost"}" data-pp="3">3 PP (C3 = 14)</button>
            </div>
            <div class="sim-btn-group" role="group" aria-label="Pilihan Parse Tree">
              <button type="button" class="btn ${attach === "vp" ? "btn-primary" : "btn-ghost"}" data-att="vp">Tempel ke Verb (VP)</button>
              <button type="button" class="btn ${attach === "np" ? "btn-primary" : "btn-ghost"}" data-att="np">Tempel ke Noun (NP)</button>
            </div>
          </div>
          <div class="sim-stage">
            <div class="sim-svg-wrap">
              <svg viewBox="0 0 500 215" width="100%" height="215" role="img" aria-label="Parse Tree PP Attachment">
                <line x1="220" y1="35" x2="110" y2="75" stroke="var(--border)" stroke-width="2" />
                <line x1="220" y1="35" x2="300" y2="75" stroke="var(--border)" stroke-width="2" />
                <line x1="300" y1="75" x2="230" y2="130" stroke="var(--border)" stroke-width="2" />
                <line x1="300" y1="75" x2="340" y2="130" stroke="var(--border)" stroke-width="2" />
                ${ppLine}
                <rect x="195" y="12" width="50" height="26" rx="6" fill="var(--bg-surface)" stroke="var(--border)" />
                <text x="220" y="30" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">S</text>
                <rect x="75" y="75" width="70" height="28" rx="6" fill="var(--bg-surface)" stroke="var(--border)" />
                <text x="110" y="94" text-anchor="middle" fill="var(--text-primary)" font-size="12">NP (I)</text>
                <rect x="265" y="55" width="70" height="28" rx="6" fill="${attach === "vp" ? "var(--bg-callout)" : "var(--bg-surface)"}" stroke="${attach === "vp" ? "var(--core-blue)" : "var(--border)"}" />
                <text x="300" y="74" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">VP</text>
                <text x="230" y="148" text-anchor="middle" fill="var(--text-secondary)" font-size="12">V (saw)</text>
                <rect x="295" y="116" width="90" height="28" rx="6" fill="${attach === "np" ? "var(--bg-callout)" : "var(--bg-surface)"}" stroke="${attach === "np" ? "var(--core-blue)" : "var(--border)"}" />
                <text x="340" y="135" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="600">NP (the man)</text>
                <rect x="365" y="${ppBoxY - 14}" width="120" height="28" rx="6" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="2" />
                <text x="425" y="${ppBoxY + 4}" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">PP (with telescope)</text>
              </svg>
            </div>
            <div class="sim-log-panel">
              <p><strong>Bilangan Catalan ($n = ${ppCount}$ PP):</strong><br>Total variasi struktur Parse Tree = <code>${totalTrees} pohon</code>.</p>
              <p><strong>Interpretasi Makna Terpilih:</strong><br>${meaning}</p>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("button[data-pp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ppCount = Number(btn.getAttribute("data-pp"));
          render();
        });
      });
      container.querySelectorAll("button[data-att]").forEach((btn) => {
        btn.addEventListener("click", () => {
          attach = btn.getAttribute("data-att");
          render();
        });
      });
    }

    render();
  }

  function mountDTree(container) {
    let selectedAttr = "weekend";

    const candidates = {
      weekend: {
        label: "Weekend?",
        branches: [
          { name: "No (N)", count: "3 baris (0 Yes, 3 No)", gini: "0.000 (Murni!)" },
          { name: "Yes (Y)", count: "8 baris (4 Yes, 4 No)", gini: "0.500" }
        ],
        weighted: "4/11 = 0.3636",
        best: true
      },
      weather: {
        label: "Weather",
        branches: [
          { name: "Sunny (S)", count: "5 baris (3 Yes, 2 No)", gini: "0.480" },
          { name: "Rainy (R)", count: "6 baris (1 Yes, 5 No)", gini: "0.278" }
        ],
        weighted: "0.4182",
        best: false
      },
      company: {
        label: "Company?",
        branches: [
          { name: "Yes (Y)", count: "7 baris (3 Yes, 4 No)", gini: "0.490" },
          { name: "No (N)", count: "4 baris (1 Yes, 3 No)", gini: "0.375" }
        ],
        weighted: "0.4481",
        best: false
      }
    };

    function render() {
      const c = candidates[selectedAttr];
      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-controls">
            <span style="font-weight:600;">Uji Kandidat Root Split (Dataset UAS Q4, N=11):</span>
            <div class="sim-btn-group">
              <button type="button" class="btn ${selectedAttr === "weekend" ? "btn-primary" : "btn-ghost"}" data-attr="weekend">Weekend? (0.3636)</button>
              <button type="button" class="btn ${selectedAttr === "weather" ? "btn-primary" : "btn-ghost"}" data-attr="weather">Weather (0.4182)</button>
              <button type="button" class="btn ${selectedAttr === "company" ? "btn-primary" : "btn-ghost"}" data-attr="company">Company? (0.4481)</button>
            </div>
          </div>
          <div class="sim-stage">
            <div class="sim-svg-wrap">
              <svg viewBox="0 0 480 185" width="100%" height="185" role="img" aria-label="Evaluasi Split Decision Tree">
                <line x1="240" y1="52" x2="120" y2="115" stroke="var(--border)" stroke-width="2" />
                <line x1="240" y1="52" x2="360" y2="115" stroke="var(--border)" stroke-width="2" />
                <rect x="175" y="16" width="130" height="36" rx="8" fill="var(--bg-callout)" stroke="var(--core-blue)" stroke-width="2" />
                <text x="240" y="39" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="700">${c.label}</text>
                <rect x="35" y="115" width="170" height="48" rx="8" fill="var(--bg-surface)" stroke="${c.best ? "var(--core-blue)" : "var(--border)"}" stroke-width="2" />
                <text x="120" y="135" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">${c.branches[0].name}</text>
                <text x="120" y="153" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Gini: ${c.branches[0].gini}</text>
                <rect x="275" y="115" width="170" height="48" rx="8" fill="var(--bg-surface)" stroke="var(--border)" stroke-width="2" />
                <text x="360" y="135" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="600">${c.branches[1].name}</text>
                <text x="360" y="153" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Gini: ${c.branches[1].gini}</text>
              </svg>
            </div>
            <div class="sim-log-panel">
              <p><strong>Gini Root Awal:</strong> <code>56/121 = 0.4628</code></p>
              <p><strong>Cabang 1:</strong> ${c.branches[0].count}<br><strong>Cabang 2:</strong> ${c.branches[1].count}</p>
              <p><strong>Weighted Gini (${c.label}):</strong> <code>${c.weighted}</code> ${c.best ? "-> <strong>TERBAIK (Paling Kecil)!</strong>" : "-> Kalah dari Weekend?"}</p>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("button[data-attr]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedAttr = btn.getAttribute("data-attr");
          render();
        });
      });
    }

    render();
  }

  function mountKMeans(container) {
    let step = 0;

    const points = [
      { id: "O1", x: 1, y: 4 },
      { id: "O2", x: 1, y: 3 },
      { id: "O3", x: 0, y: 4 },
      { id: "O4", x: 5, y: 1 },
      { id: "O5", x: 6, y: 2 },
      { id: "O6", x: 4, y: 0 }
    ];

    const stages = [
      {
        title: "Iterasi 0: Inisialisasi",
        c1: [1, 3],
        c2: [6, 2],
        assign: [0, 0, 0, 0, 0, 0],
        note: "Centroid awal dipilih dari data: mu1=(1,3) dan mu2=(6,2)."
      },
      {
        title: "Iterasi 1: Assignment Step",
        c1: [1, 3],
        c2: [6, 2],
        assign: [1, 1, 1, 2, 2, 2],
        note: "Bandingkan d^2 ke mu1 & mu2: O1, O2, O3 masuk C1; O4, O5, O6 masuk C2."
      },
      {
        title: "Iterasi 1: Update Centroid",
        c1: [0.67, 3.67],
        c2: [5, 1],
        assign: [1, 1, 1, 2, 2, 2],
        note: "Rata-rata koordinat baru: mu1=(2/3, 11/3) dan mu2=(5, 1)."
      },
      {
        title: "Iterasi 2: Cek Konvergensi",
        c1: [0.67, 3.67],
        c2: [5, 1],
        assign: [1, 1, 1, 2, 2, 2],
        note: "Tidak ada titik yang berpindah klaster! Konvergen dengan WCSS = 16/3 = 5.33."
      }
    ];

    function sx(x) {
      return 50 + (x / 7) * 380;
    }
    function sy(y) {
      return 180 - (y / 5) * 145;
    }

    function render() {
      const st = stages[step];
      const dots = points
        .map((p, idx) => {
          const cl = st.assign[idx];
          const color = cl === 1 ? "#0284c7" : cl === 2 ? "#d97706" : "var(--text-muted)";
          return `
            <circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="6" fill="${color}" stroke="#ffffff" stroke-width="1.5" />
            <text x="${sx(p.x) + 9}" y="${sy(p.y) + 4}" fill="var(--text-primary)" font-size="11" font-weight="600">${p.id}(${p.x},${p.y})</text>
          `;
        })
        .join("");

      container.innerHTML = `
        <div class="sim-box">
          <div class="sim-controls">
            <strong>${st.title}</strong>
            <div class="sim-btn-group">
              <button type="button" class="btn btn-ghost" data-kact="prev" ${step === 0 ? "disabled" : ""}>Mundur</button>
              <button type="button" class="btn btn-primary" data-kact="next" ${step === stages.length - 1 ? "disabled" : ""}>Maju (${step + 1}/${stages.length})</button>
            </div>
          </div>
          <div class="sim-stage">
            <div class="sim-svg-wrap">
              <svg viewBox="0 0 470 210" width="100%" height="210" role="img" aria-label="Plot 2D K-Means UAS Soal 5">
                <line x1="40" y1="180" x2="445" y2="180" stroke="var(--border)" stroke-width="2" />
                <line x1="50" y1="20" x2="50" y2="190" stroke="var(--border)" stroke-width="2" />
                ${dots}
                <polygon points="${sx(st.c1[0])},${sy(st.c1[1]) - 8} ${sx(st.c1[0]) + 8},${sy(st.c1[1]) + 7} ${sx(st.c1[0]) - 8},${sy(st.c1[1]) + 7}" fill="#0284c7" stroke="#111827" stroke-width="1.5" />
                <text x="${sx(st.c1[0])}" y="${sy(st.c1[1]) - 12}" text-anchor="middle" fill="#0284c7" font-size="11" font-weight="700">mu1</text>
                <polygon points="${sx(st.c2[0])},${sy(st.c2[1]) - 8} ${sx(st.c2[0]) + 8},${sy(st.c2[1]) + 7} ${sx(st.c2[0]) - 8},${sy(st.c2[1]) + 7}" fill="#d97706" stroke="#111827" stroke-width="1.5" />
                <text x="${sx(st.c2[0])}" y="${sy(st.c2[1]) - 12}" text-anchor="middle" fill="#d97706" font-size="11" font-weight="700">mu2</text>
              </svg>
            </div>
            <div class="sim-log-panel">
              <p><strong>Posisi Centroid:</strong><br>
              &mu;1 = <code>(${st.c1[0]}, ${st.c1[1]})</code><br>
              &mu;2 = <code>(${st.c2[0]}, ${st.c2[1]})</code></p>
              <p><strong>Status Iterasi:</strong><br>${st.note}</p>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("button[data-kact]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.getAttribute("data-kact");
          if (act === "prev" && step > 0) step -= 1;
          if (act === "next" && step < stages.length - 1) step += 1;
          render();
        });
      });
    }

    render();
  }

  window.mountSimulator = function (container, simId) {
    if (!container) return;
    if (simId === "chaining") mountChaining(container);
    else if (simId === "fuzzy") mountFuzzy(container);
    else if (simId === "nlp") mountNLP(container);
    else if (simId === "dtree") mountDTree(container);
    else if (simId === "kmeans") mountKMeans(container);
  };
})();
