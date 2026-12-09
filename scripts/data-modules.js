/* ==========================================================================
   MII212401 Kecerdasan Artifisial - Data 7 Modul Kuliah (Minggu 8 - 14)
   Format: Poin-poin terstruktur, tanpa paragraf panjang, tanpa em-dash.
   Semua rumus LaTeX diikuti keterangan simbol dalam kurung: (di mana ...).
   ========================================================================== */

window.KA_MODULES = [
  {
    id: "week-08",
    week: 8,
    title: "Expert System",
    subtitle: "Arsitektur Sistem Pakar, Forward vs Backward Chaining, & Conflict Resolution",
    examWeight: "Kunci UAS Soal 1 (Studi Kasus Chaining)",
    simulatorId: "chaining",
    overviewBullets: [
      "<strong>Definisi:</strong> Program AI yang meniru proses penalaran pakar manusia pada domain sempit menggunakan <strong>Knowledge Base</strong> (basis pengetahuan) dan <strong>Inference Engine</strong> (mesin inferensi).",
      "<strong>Pemisahan Modul:</strong> Pengetahuan disimpan terpisah dari kode kontrol sehingga aturan (<code>IF-THEN</code>) dapat ditambah atau diubah tanpa menulis ulang mesin inferensi.",
      "<strong>Target UAS:</strong> Menguasai perbedaan arsitektur komponen, alur <em>Forward</em> vs <em>Backward Chaining</em>, serta strategi resolusi konflik."
    ],
    subtopics: [
      {
        id: "w08-t1",
        title: "1. Komponen & Arsitektur Sistem Pakar",
        bullets: [
          "<strong>Knowledge Base (KB):</strong> Menyimpan fakta statis domain dan aturan produksi berbentuk <code>IF &lt;kondisi/premis&gt; THEN &lt;aksi/konklusi&gt;</code>.",
          "<strong>Working Memory (WM):</strong> Memori kerja dinamis berisi fakta sementara yang diketahui saat sesi konsultasi berlangsung (fakta awal + fakta hasil inferensi).",
          "<strong>Inference Engine (IE):</strong> Otak sistem yang mencocokkan fakta di WM terhadap aturan di KB menggunakan siklus <em>Match - Resolve - Execute</em>.",
          "<strong>Explanation Facility:</strong> Menjawab pertanyaan pengguna: <em>Why?</em> (mengapa sistem menanyakan fakta ini) dan <em>How?</em> (bagaimana kesimpulan diperoleh).",
          "<strong>Knowledge Acquisition Facility:</strong> Antarmuka bagi <em>Knowledge Engineer</em> atau pakar untuk memasukkan dan memvalidasi aturan baru.",
          "<strong>User Interface:</strong> Jembatan komunikasi antara pengguna awam dengan sistem melalui dialog tanya-jawab atau formulir."
        ],
        table: {
          headers: ["Komponen", "Fungsi Utama", "Sifat Data"],
          rows: [
            ["Knowledge Base", "Menyimpan aturan IF-THEN & fakta domain", "Statis (jangka panjang)"],
            ["Working Memory", "Menyimpan fakta kasus aktif saat sesi berjalan", "Dinamis (sementara)"],
            ["Inference Engine", "Mencocokkan premis & mengeksekusi aturan", "Algoritmik (kontrol)"],
            ["Explanation Facility", "Menjelaskan jejak penalaran (Why / How)", "Transparansi"]
          ]
        },
        trap: "Jangan tertukar antara Knowledge Base (aturan jangka panjang) dan Working Memory (fakta sesi aktif yang terus bertambah selama inferensi).",
        slides: [
          { id: "w08-s06", caption: "Slide 6: Arsitektur lengkap Expert System dan interaksi antar komponen." },
          { id: "w08-s08", caption: "Slide 8: Peran Knowledge Engineer, Domain Expert, dan End User." },
          { id: "w08-s09", caption: "Slide 9: Struktur Production Rules (IF-THEN) dalam Knowledge Base." },
          { id: "w08-s12", caption: "Slide 12: Siklus eksekusi Inference Engine (Match - Resolve - Act)." }
        ]
      },
      {
        id: "w08-t2",
        title: "2. Forward Chaining vs Backward Chaining",
        bullets: [
          "<strong>Forward Chaining (Data-Driven):</strong> Mulai dari fakta awal di Working Memory, mencari aturan yang seluruh premisnya terpenuhi, lalu menambahkan konklusi ke WM hingga goal tercapai atau tidak ada aturan baru yang bisa ditembakkan.",
          "<strong>Karakteristik Forward Chaining:</strong> Cocok untuk sistem monitoring, konfigurasi, atau kondisi di mana banyak fakta tersedia di awal dan banyak kemungkinan kesimpulan.",
          "<strong>Backward Chaining (Goal-Driven):</strong> Mulai dari satu hipotesis/goal di puncak, mencari aturan yang konklusinya menghasilkan goal tersebut, lalu memeriksa premisnya secara rekursif sebagai sub-goal.",
          "<strong>Karakteristik Backward Chaining:</strong> Cocok untuk diagnosis medis atau troubleshooting karena hanya menanyakan fakta yang relevan dengan hipotesis yang sedang diuji.",
          "<strong>Aturan Penilaian UAS:</strong> Saat diminta menelusuri jejak chaining, selalu tuliskan urutan nomor aturan (<code>R1, R2, ...</code>), isi Working Memory per langkah, dan konklusi akhir."
        ],
        table: {
          headers: ["Aspek", "Forward Chaining", "Backward Chaining"],
          rows: [
            ["Titik Awal", "Fakta awal di Working Memory", "Hipotesis / Goal target"],
            ["Arah Penalaran", "Bottom-up (Data -> Konklusi)", "Top-down (Goal -> Fakta pendukung)"],
            ["Kapan Dipakai", "Monitoring, sintesis, banyak fakta awal", "Diagnosis, pertanyaan terarah, sedikit goal"],
            ["Efisiensi Tanya", "Bisa memicu banyak fakta tidak relevan", "Hanya bertanya fakta yang mendukung goal"]
          ]
        },
        trap: "Pada Backward Chaining, jika sub-goal tidak ada di fakta awal dan tidak ada aturan yang menghasilkannya, barulah sistem bertanya ke pengguna (atau gagal jika close-world).",
        slides: [
          { id: "w08-s18", caption: "Slide 18: Ilustrasi alur Forward Chaining (Data-Driven)." },
          { id: "w08-s19", caption: "Slide 19: Contoh penelusuran langkah Forward Chaining pada basis aturan." },
          { id: "w08-s21", caption: "Slide 21: Ilustrasi alur Backward Chaining (Goal-Driven)." },
          { id: "w08-s26", caption: "Slide 26: Perbandingan langsung Forward vs Backward Chaining." }
        ]
      },
      {
        id: "w08-t3",
        title: "3. Conflict Resolution & Certainty Factor",
        bullets: [
          "<strong>Conflict Set:</strong> Kumpulan aturan yang seluruh premisnya bernilai benar pada siklus yang sama sehingga siap dieksekusi bersamaan.",
          "<strong>Refraction:</strong> Aturan yang sudah pernah dieksekusi dengan fakta yang sama tidak boleh dieksekusi ulang agar tidak terjadi infinite loop.",
          "<strong>Recency:</strong> Memprioritaskan aturan yang premisnya cocok dengan fakta paling baru masuk ke Working Memory.",
          "<strong>Specificity:</strong> Memprioritaskan aturan dengan jumlah kondisi (premis) paling banyak atau paling spesifik.",
          "<strong>Rule Ordering (First-Match):</strong> Memilih aturan dengan nomor urut paling atas pada Knowledge Base (sering dipakai sebagai standar deterministik di soal ujian).",
          "<strong>Certainty Factor (CF):</strong> Mengukur tingkat keyakinan pakar terhadap fakta atau aturan pada rentang $[-1, +1]$ (di mana $-1$ berarti pasti salah, $0$ berarti tidak tahu, dan $+1$ berarti pasti benar).",
          "<strong>Rumus Kombinasi CF Sejajar:</strong> $$CF_{combine}(CF_1, CF_2) = CF_1 + CF_2 \\cdot (1 - CF_1)$$ (di mana $CF_1, CF_2 > 0$ adalah nilai keyakinan dua aturan independen yang mendukung hipotesis sama)."
        ],
        trap: "Dalam soal UAS, jika lebih dari satu aturan masuk Conflict Set dan tidak disebutkan strategi khusus, gunakan Rule Ordering (nomor aturan terkecil) serta ingat aturan Refraction (jangan tembak aturan yang sama dua kali).",
        slides: [
          { id: "w08-s31", caption: "Slide 31: Strategi Conflict Resolution (Refraction, Recency, Specificity)." },
          { id: "w08-s32", caption: "Slide 32: Contoh penanganan ketidakpastian dengan Certainty Factor." },
          { id: "w08-s40", caption: "Slide 40: Kelebihan dan keterbatasan Expert System klasik." }
        ]
      }
    ]
  },
  {
    id: "week-09",
    week: 9,
    title: "Fuzzy System",
    subtitle: "Himpunan Fuzzy, Fungsi Keanggotaan, Inferensi Mamdani vs Sugeno, & Defuzzifikasi",
    examWeight: "Kunci UAS Hitungan & Konsep Fuzzy",
    simulatorId: "fuzzy",
    overviewBullets: [
      "<strong>Motivasi Fuzzy Logic:</strong> Logika klasik (crisp) hanya mengenal nilai <code>0</code> atau <code>1</code>, sedangkan logika fuzzy memetakan derajat keanggotaan kontinu pada interval $[0, 1]$.",
      "<strong>Empat Tahap Utama (FIS):</strong> <em>Fuzzification</em> -> <em>Rule Evaluation</em> -> <em>Aggregation</em> -> <em>Defuzzification</em>.",
      "<strong>Fokus Ujian:</strong> Menghitung derajat keanggotaan $\\mu(x)$ dari kurva segitiga/trapesium, menerapkan operator <code>AND (min)</code> / <code>OR (max)</code>, serta membandingkan Mamdani (COG) vs Sugeno (Weighted Average)."
    ],
    subtopics: [
      {
        id: "w09-t1",
        title: "1. Himpunan Fuzzy & Fungsi Keanggotaan",
        bullets: [
          "<strong>Crisp Set vs Fuzzy Set:</strong> Pada himpunan crisp, elemen hanya berstatus anggota ($1$) atau bukan anggota ($0$). Pada himpunan fuzzy $A$, setiap elemen $x$ memiliki derajat keanggotaan $\\mu_A(x) \\in [0, 1]$ (di mana $\\mu_A(x)$ adalah derajat keanggotaan $x$ pada himpunan $A$).",
          "<strong>Linguistic Variable:</strong> Variabel yang nilainya berupa kata/kalimat, misalnya <em>Suhu</em> dengan himpunan nilai <code>{Dingin, Hangat, Panas}</code>.",
          "<strong>Fungsi Segitiga (Triangular):</strong> Ditentukan oleh 3 parameter $(a, b, c)$ dengan puncak di $b$ bernilai $1$: $$\\mu(x) = \\max\\left(0,\\; \\min\\left(\\frac{x - a}{b - a},\\; \\frac{c - x}{c - b}\\right)\\right)$$ (di mana $x$ adalah nilai input crisp, $a$ adalah batas kiri bernilai 0, $b$ adalah titik puncak bernilai 1, dan $c$ adalah batas kanan bernilai 0).",
          "<strong>Fungsi Trapesium (Trapezoidal):</strong> Ditentukan oleh 4 parameter $(a, b, c, d)$ dengan area datar bernilai $1$ pada interval $[b, c]$: $$\\mu(x) = \\max\\left(0,\\; \\min\\left(\\frac{x - a}{b - a},\\; 1,\\; \\frac{d - x}{d - c}\\right)\\right)$$ (di mana $a, d$ adalah kaki luar bernilai 0, dan $b, c$ adalah bahu datar bernilai 1).",
          "<strong>Operator Logika Fuzzy:</strong> Irisan (<code>AND</code>) menggunakan $\\min(\\mu_A(x), \\mu_B(y))$, gabungan (<code>OR</code>) menggunakan $\\max(\\mu_A(x), \\mu_B(y))$, dan komplemen (<code>NOT</code>) menggunakan $1 - \\mu_A(x)$ (di mana $\\mu_A, \\mu_B$ adalah derajat keanggotaan masing-masing premis)."
        ],
        trap: "Saat membaca grafik segitiga atau bahu trapesium, perhatikan apakah titik berada di lereng naik $(x-a)/(b-a)$ atau lereng turun $(c-x)/(c-b)$ agar tanda pembilang tidak terbalik.",
        slides: [
          { id: "w09-s07", caption: "Slide 7: Perbandingan Crisp Set vs Fuzzy Set pada batas nilai." },
          { id: "w09-s10", caption: "Slide 10: Terminologi Core, Support, dan Boundary himpunan fuzzy." },
          { id: "w09-s13", caption: "Slide 13: Bentuk fungsi keanggotaan Triangular, Trapezoidal, dan Gaussian." },
          { id: "w09-s15", caption: "Slide 15: Operasi himpunan fuzzy (Intersection/AND, Union/OR, Complement/NOT)." }
        ]
      },
      {
        id: "w09-t2",
        title: "2. Tahapan Fuzzy Inference System (FIS)",
        bullets: [
          "<strong>1. Fuzzification:</strong> Mengubah input angka nyata (crisp) menjadi derajat keanggotaan pada setiap himpunan linguistik.",
          "<strong>2. Rule Evaluation (Implication):</strong> Menghitung <em>firing strength</em> ($\\alpha$-predikat) tiap aturan. Jika premis memakai <code>AND</code>, ambil nilai minimum dari derajat keanggotaan premisnya.",
          "<strong>3. Aggregation (Komposisi Aturan):</strong> Menggabungkan seluruh himpunan output hasil pemotongan tiap aturan menjadi satu kurva fuzzy gabungan menggunakan operator <code>MAX</code>.",
          "<strong>4. Defuzzification:</strong> Mengubah kurva fuzzy gabungan kembali menjadi satu angka crisp sebagai keputusan akhir sistem."
        ],
        trap: "Firing strength bernilai 0 berarti aturan tersebut tidak aktif (tidak berkontribusi pada bentuk kurva agregasi output).",
        slides: [
          { id: "w09-s19", caption: "Slide 19: Diagram alir 4 tahap Fuzzy Inference System." },
          { id: "w09-s23", caption: "Slide 23: Proses Fuzzification dan pembacaan nilai keanggotaan." },
          { id: "w09-s25", caption: "Slide 25: Implikasi Mamdani (Clipping / Min) dan Agregasi Max." }
        ]
      },
      {
        id: "w09-t3",
        title: "3. Metode Mamdani vs Sugeno & Defuzzifikasi",
        bullets: [
          "<strong>Metode Mamdani:</strong> Konsekuen (<code>THEN</code>) berupa himpunan fuzzy. Output tiap aturan dipotong setinggi $\\alpha_i$ (metode clipping), diagregasi dengan <code>MAX</code>, lalu didefuzzifikasi.",
          "<strong>Defuzzifikasi Centroid / Center of Gravity (COG) Diskrit:</strong> $$z^* = \\frac{\\sum_{i} \\mu(z_i) \\cdot z_i}{\\sum_{i} \\mu(z_i)}$$ (di mana $z^*$ adalah output crisp, $z_i$ adalah titik sampel pada sumbu output, dan $\\mu(z_i)$ adalah tinggi kurva agregasi pada titik $z_i$).",
          "<strong>Metode Sugeno (TSK):</strong> Konsekuen (<code>THEN</code>) berupa konstanta (orde-0, $z = k$) atau fungsi linear (orde-1, $z = px + qy + r$), sehingga tidak membutuhkan proses agregasi kurva.",
          "<strong>Defuzzifikasi Sugeno (Weighted Average):</strong> $$z^* = \\frac{\\sum_{i=1}^{R} \\alpha_i \\cdot z_i}{\\sum_{i=1}^{R} \\alpha_i}$$ (di mana $R$ adalah jumlah aturan, $\\alpha_i$ adalah firing strength aturan ke-$i$, dan $z_i$ adalah nilai output konstanta/linear aturan ke-$i$).",
          "<strong>Perbandingan Praktis:</strong> Mamdani lebih intuitif dan mudah dipahami manusia; Sugeno jauh lebih efisien secara komputasi dan cocok untuk sistem kendali matematis."
        ],
        table: {
          headers: ["Aspek", "Mamdani", "Sugeno (TSK)"],
          rows: [
            ["Bentuk Konsekuen (THEN)", "Himpunan Fuzzy (kurva)", "Konstanta atau Persamaan Linear"],
            ["Agregasi", "Gabungan kurva (Max)", "Tidak ada agregasi kurva"],
            ["Defuzzifikasi Utama", "Centroid (COG) / MOM / Bisector", "Weighted Average (Rata-rata terbobot)"],
            ["Kecepatan Komputasi", "Lebih lambat (integral/diskrit)", "Sangat cepat (aritmatika langsung)"]
          ]
        },
        trap: "Pada Sugeno, penyebut rumus Weighted Average adalah jumlah seluruh $\\alpha_i$, bukan jumlah aturan $R$.",
        slides: [
          { id: "w09-s38", caption: "Slide 38: Contoh lengkap perhitungan Fuzzy Mamdani dan Centroid." },
          { id: "w09-s39", caption: "Slide 39: Visualisasi berbagai metode defuzzifikasi (COG, Bisector, MOM)." },
          { id: "w09-s46", caption: "Slide 46: Struktur aturan dan perhitungan Fuzzy Sugeno Orde-0 & Orde-1." },
          { id: "w09-s50", caption: "Slide 50: Ringkasan perbandingan Mamdani vs Sugeno." }
        ]
      }
    ]
  },
  {
    id: "week-10",
    week: 10,
    title: "Intro to NLP",
    subtitle: "5 Level Analisis Bahasa, Ambiguitas, Bag-of-Words, TF-IDF, & Sintaks/N-Gram",
    examWeight: "Kunci UAS Soal 2 & 3 (NLP & Ambiguitas)",
    simulatorId: "nlp",
    overviewBullets: [
      "<strong>Fokus Kuliah:</strong> Memahami mengapa bahasa manusia sulit diproses komputer (ambiguitas) dan bagaimana teks direpresentasikan menjadi angka.",
      "<strong>5 Level Analisis:</strong> <em>Morphology</em> -> <em>Syntax</em> -> <em>Semantics</em> -> <em>Pragmatics</em> -> <em>Discourse</em>.",
      "<strong>Kunci UAS 2025:</strong> Membedakan level analisis bahasa, menghitung ambiguitas sintaksis (bilangan Catalan untuk <em>Prepositional Phrase Attachment</em>), serta memahami TF-IDF dan N-Gram."
    ],
    subtopics: [
      {
        id: "w10-t1",
        title: "1. Pipeline & 5 Level Analisis NLP",
        bullets: [
          "<strong>Morphology (Morfologi):</strong> Analisis struktur internal kata (akar kata, imbuhan/afiks). Contoh proses: <em>Stemming</em> (memotong imbuhan secara heuristik, misal <code>studies -> studi</code>) dan <em>Lemmatization</em> (mengembalikan ke kata dasar kamus, misal <code>better -> good</code>).",
          "<strong>Syntax (Sintaksis):</strong> Analisis tata bahasa dan struktur frasa/kalimat (<em>POS Tagging</em> seperti Noun/Verb, dan <em>Parsing</em> pohon sintaksis).",
          "<strong>Semantics (Semantik):</strong> Analisis makna kata dan hubungan makna antar kata dalam satu kalimat terisolasi (termasuk <em>Word Sense Disambiguation</em>).",
          "<strong>Pragmatics (Pragmatik):</strong> Analisis makna berdasarkan konteks situasi, niat pembicara, atau pengetahuan dunia nyata (misal kalimat sarkasme atau permintaan tidak langsung: <em>'Ruangan ini dingin ya'</em> bermakna tolong matikan AC).",
          "<strong>Discourse (Wacana):</strong> Analisis hubungan antar-kalimat yang membentuk kesatuan teks, seperti <em>Coreference Resolution</em> (mengetahui kata ganti <code>'ia'</code> merujuk ke tokoh mana pada kalimat sebelumnya)."
        ],
        trap: "Soal sering menukar Pragmatics dengan Semantics: ingat, Semantics = makna harfiah kalimat berdiri sendiri; Pragmatics = makna bergantung konteks/maksud pembicara; Discourse = keterkaitan lintas kalimat.",
        slides: [
          { id: "w10-s11", caption: "Slide 11: Spektrum 5 level analisis bahasa dalam NLP." },
          { id: "w10-s26", caption: "Slide 26: Perbedaan Preprocessing, Tokenization, Stemming, dan Lemmatization." },
          { id: "w10-s27", caption: "Slide 27: Contoh POS Tagging dan Constituency Parse Tree." },
          { id: "w10-s28", caption: "Slide 28: Ilustrasi tantangan Semantic, Pragmatic, dan Discourse." }
        ]
      },
      {
        id: "w10-t2",
        title: "2. Ambiguitas Bahasa & Bilangan Catalan",
        bullets: [
          "<strong>Lexical Ambiguity:</strong> Satu kata memiliki lebih dari satu arti atau kelas kata (misal <code>'bisa'</code> berarti racun ular atau mampu; <code>'bank'</code> berarti lembaga keuangan atau tepi sungai).",
          "<strong>Syntactic (Structural) Ambiguity:</strong> Satu kalimat dapat dibentuk menjadi lebih dari satu pohon parse (<em>Parse Tree</em>) yang sah, sering muncul akibat penempelan frasa preposisi (<em>PP Attachment</em>).",
          "<strong>Contoh Klasik Slide:</strong> <em>'I saw the man with the telescope'</em> (Apakah saya melihat menggunakan teleskop, atau pria itu yang membawa teleskop?).",
          "<strong>Semantic Ambiguity:</strong> Struktur sintaksis jelas, tetapi makna logika/rujukan tetap ganda (misal <em>'Every man loves a woman'</em>: satu wanita yang sama atau masing-masing berbeda).",
          "<strong>Rumus Bilangan Catalan (Jumlah Pohon Parse untuk $n$ PP Berantai):</strong> $$C_n = \\frac{1}{n+1} \\binom{2n}{n} = \\frac{(2n)!}{(n+1)! \\cdot n!}$$ (di mana $n$ adalah jumlah Prepositional Phrase tambahan berurutan, dan $C_n$ adalah jumlah pohon sintaksis berbeda yang mungkin terbentuk; catatan: untuk $n$ PP, terdapat $n+1$ titik tempel yang menghasilkan $C_{n+1}$ jika menghitung total struktur biner penuh, namun konvensi slide NLP UGM memakai $C_n$ untuk jumlah PP $k=n$, cek tabel slide)."
        ],
        table: {
          headers: ["Jumlah PP ($n$)", "Formula $C_n$", "Jumlah Pohon Parse"],
          rows: [
            ["1 PP", "C_1 = 2! / (2! 1!)", "2 pohon (nempel di Verb atau Noun)"],
            ["2 PP", "C_2 = 4! / (3! 2!)", "5 pohon berbeda"],
            ["3 PP", "C_3 = 6! / (4! 3!)", "14 pohon berbeda"],
            ["4 PP", "C_4 = 8! / (5! 4!)", "42 pohon berbeda"]
          ]
        },
        trap: "Hafalkan deret Catalan untuk PP Attachment di slide: 1 PP = 2, 2 PP = 5, 3 PP = 14, 4 PP = 42. Jangan salah mengira 2 PP hanya menghasilkan 4 pohon!",
        slides: [
          { id: "w10-s32", caption: "Slide 32: Jenis-jenis ambiguitas (Lexical, Syntactic, Semantic)." },
          { id: "w10-s38", caption: "Slide 38: Contoh Parse Tree ganda pada Prepositional Phrase Attachment." }
        ]
      },
      {
        id: "w10-t3",
        title: "3. Representasi Teks: BoW, TF-IDF, & N-Gram",
        bullets: [
          "<strong>Bag-of-Words (BoW):</strong> Merepresentasikan dokumen sebagai vektor frekuensi kemunculan kata dengan mengabaikan urutan kata.",
          "<strong>TF-IDF (Term Frequency - Inverse Document Frequency):</strong> Memberi bobot tinggi pada kata yang sering muncul di dokumen tertentu tetapi jarang muncul di seluruh korpus.",
          "<strong>Rumus TF-IDF:</strong> $$\\text{TF-IDF}(t, d, D) = \\text{TF}(t, d) \\times \\log\\left(\\frac{N}{\\text{DF}(t)}\\right)$$ (di mana $t$ adalah term/kata, $d$ adalah dokumen target, $N$ adalah jumlah total dokumen dalam korpus $D$, dan $\\text{DF}(t)$ adalah jumlah dokumen yang mengandung kata $t$).",
          "<strong>N-Gram Language Model:</strong> Memprediksi probabilitas kata berikutnya berdasarkan $N-1$ kata sebelumnya (Markov assumption). Unigram ($N=1$), Bigram ($N=2$), Trigram ($N=3$).",
          "<strong>Word Embeddings (Word2Vec / GloVe):</strong> Vektor padat (<em>dense vector</em>) berdimensi rendah yang menangkap kemiripan makna semantik antar kata (berbeda dengan BoW/One-Hot yang <em>sparse</em>)."
        ],
        trap: "Kelemahan utama Bag-of-Words adalah hilangnya informasi urutan kata dan konteks sintaksis (kalimat 'anjing menggigit orang' dan 'orang menggigit anjing' punya vektor BoW identik).",
        slides: [
          { id: "w10-s57", caption: "Slide 57: Konsep Bag-of-Words dan Sparse Vector Representation." },
          { id: "w10-s59", caption: "Slide 59: Perhitungan bobot TF-IDF pada dokumen." },
          { id: "w10-s94", caption: "Slide 94: Model N-Gram (Unigram, Bigram, Trigram) dalam NLP." },
          { id: "w10-s95", caption: "Slide 95: Transisi dari representasi klasik ke Word Embeddings." }
        ]
      }
    ]
  },
  {
    id: "week-11",
    week: 11,
    title: "Machine Learning 1",
    subtitle: "Supervised Learning, K-NN, Decision Tree (Gini & Entropy), & Evaluasi Model",
    examWeight: "Kunci UAS Soal 4 (Decision Tree Gini)",
    simulatorId: "dtree",
    overviewBullets: [
      "<strong>Fokus Kuliah:</strong> Paradigma <em>Supervised Learning</em> (Classification vs Regression), algoritma berbasis jarak (<em>K-NN</em>), pohon keputusan (<em>Decision Tree</em>), dan metrik evaluasi.",
      "<strong>Kunci UAS 2025 Soal 4:</strong> Membangun Decision Tree dari dataset tabel menggunakan kriteria <strong>Gini Index</strong> langkah demi langkah tanpa kalkulator.",
      "<strong>Catatan Penting Slide:</strong> Terdapat salah ketik aritmatika pada Slide 84-87 PPT asli (dijelaskan di kotak Errata di bawah)."
    ],
    errata: {
      title: "Peringatan Errata Slide 84-87 (PPT Kuliah Week 11)",
      bullets: [
        "Rumus dasar di Slide 83 benar: $\\text{Gini}(D) = 1 - \\sum p_i^2$, dan contoh Slide 89 benar: $1 - ((1/3)^2 + (2/3)^2) = 0.444$.",
        "Namun pada Slide 84-87, terdapat typo perhitungan manual di PPT: contoh pada Slide 85 atribut <code>temperature</code> cabang <code>hot</code> (<code>2 Yes, 2 No</code>) tertulis <code>0.25</code> padahal seharusnya $1 - (0.5^2 + 0.5^2) = 0.5$, dan total weighted Gini tertulis <code>0.9</code> padahal seharusnya $0.44$.",
        "<strong>Aturan Ujian:</strong> Selalu gunakan rumus matematis yang benar ($1 - \\sum p_i^2$), bukan angka typo di slide contoh!"
      ]
    },
    subtopics: [
      {
        id: "w11-t1",
        title: "1. Supervised Learning & K-Nearest Neighbors (K-NN)",
        bullets: [
          "<strong>Classification vs Regression:</strong> Klasifikasi memprediksi label kategori diskrit (misal: <code>Ya/Tidak</code>, <code>Spam/Ham</code>), sedangkan Regresi memprediksi nilai numerik kontinu (misal: harga rumah).",
          "<strong>Overfitting vs Underfitting:</strong> <em>Overfitting</em> terjadi saat model menghafal noise data latih (akurasi latih sangat tinggi, akurasi uji rendah; <em>high variance</em>). <em>Underfitting</em> terjadi saat model terlalu sederhana (akurasi latih dan uji sama-sama rendah; <em>high bias</em>).",
          "<strong>K-Nearest Neighbors (K-NN):</strong> Algoritma <em>lazy learner</em> (tidak ada fase training eksplisit) yang mengklasifikasikan data baru berdasarkan suara mayoritas dari $K$ tetangga terdekat.",
          "<strong>Rumus Jarak Euclidean:</strong> $$d(\\mathbf{x}, \\mathbf{y}) = \\sqrt{\\sum_{i=1}^{m} (x_i - y_i)^2}$$ (di mana $m$ adalah jumlah fitur, $x_i$ dan $y_i$ adalah nilai fitur ke-$i$ dua titik data).",
          "<strong>Pemilihan Nilai $K$:</strong> $K$ terlalu kecil (misal $K=1$) rentan noise/overfitting; $K$ terlalu besar menyebabkan batas keputusan terlalu kabur/underfitting. Gunakan $K$ ganjil untuk klasifikasi biner guna menghindari seri."
        ],
        trap: "K-NN sangat sensitif terhadap skala fitur! Fitur dengan rentang besar (misal gaji jutaan) akan mendominasi jarak atas fitur kecil (misal usia), sehingga wajib dilakukan Feature Scaling (Normalisasi/Standardisasi).",
        slides: [
          { id: "w11-s31", caption: "Slide 31: Pembagian dataset Training, Validation, dan Test serta Overfitting." },
          { id: "w11-s34", caption: "Slide 34: Prinsip kerja K-Nearest Neighbors (K-NN) dan pengaruh nilai K." },
          { id: "w11-s40", caption: "Slide 40: Rumus jarak Euclidean dan Manhattan pada K-NN." }
        ]
      },
      {
        id: "w11-t2",
        title: "2. Decision Tree: Gini Index & Entropy",
        bullets: [
          "<strong>Tujuan Decision Tree:</strong> Memilih atribut pemisah (<em>split</em>) terbaik pada setiap node sehingga menghasilkan subset anak yang paling murni (<em>pure</em>).",
          "<strong>Rumus Gini Index (CART):</strong> $$\\text{Gini}(D) = 1 - \\sum_{i=1}^{C} p_i^2$$ (di mana $C$ adalah jumlah kelas target, dan $p_i$ adalah proporsi sampel kelas ke-$i$ dalam dataset $D$). Nilai Gini $= 0$ berarti murni sempurna (semua sampel satu kelas).",
          "<strong>Rumus Weighted Gini untuk Split Atribut $A$:</strong> $$\\text{Gini}_A(D) = \\sum_{j=1}^{v} \\frac{|D_j|}{|D|} \\cdot \\text{Gini}(D_j)$$ (di mana $v$ adalah jumlah cabang nilai atribut $A$, $|D_j|$ adalah jumlah sampel pada cabang ke-$j$, dan $|D|$ total sampel di node induk).",
          "<strong>Kriteria Pemilihan Split:</strong> Untuk Gini, pilih atribut dengan nilai <strong>Weighted Gini terkecil</strong> (atau <em>Gini Gain</em> terbesar).",
          "<strong>Rumus Entropy & Information Gain (ID3/C4.5):</strong> $$\\text{Entropy}(D) = -\\sum_{i=1}^{C} p_i \\log_2(p_i)$$ (di mana $p_i$ adalah probabilitas kelas ke-$i$, dan pilih atribut dengan <em>Information Gain</em> terbesar)."
        ],
        trap: "Trik Tanpa Kalkulator di UAS: Untuk memilih atribut terbaik, cukup bandingkan pecahan tereduksi atau nilai $\\text{Gini}_A(D)$ paling kecil. Jika sebuah cabang sudah murni (semua Yes atau semua No), $\\text{Gini} = 0$ langsung menjadi Leaf Node dan tidak perlu di-split lagi!",
        slides: [
          { id: "w11-s71", caption: "Slide 71: Struktur Decision Tree (Root, Internal Node, Leaf Node)." },
          { id: "w11-s74", caption: "Slide 74: Konsep Entropy dan Information Gain." },
          { id: "w11-s82", caption: "Slide 82: Pengenalan Gini Impurity pada algoritma CART." },
          { id: "w11-s83", caption: "Slide 83: Formula matematis Gini Index yang benar." },
          { id: "w11-s89", caption: "Slide 89: Contoh perhitungan Gini sub-node pada cabang pohon." }
        ]
      },
      {
        id: "w11-t3",
        title: "3. Evaluasi Klasifikasi & Confusion Matrix",
        bullets: [
          "<strong>Confusion Matrix:</strong> Tabel $2 \\times 2$ berisi <code>TP</code> (True Positive), <code>TN</code> (True Negative), <code>FP</code> (False Positive / Type I Error), dan <code>FN</code> (False Negative / Type II Error).",
          "<strong>Accuracy:</strong> $$\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}$$ (di mana pembilang adalah total prediksi benar dan penyebut adalah seluruh sampel; tidak akurat jika data imbalanced).",
          "<strong>Precision:</strong> $$\\text{Precision} = \\frac{TP}{TP + FP}$$ (di mana pembilang adalah prediksi positif yang benar, cocok saat biaya False Positive mahal, misal filter spam).",
          "<strong>Recall (Sensitivity):</strong> $$\\text{Recall} = \\frac{TP}{TP + FN}$$ (di mana penyebut adalah seluruh aktual positif, wajib tinggi saat biaya False Negative fatal, misal deteksi penyakit kanker).",
          "<strong>F1-Score:</strong> $$F_1 = 2 \\cdot \\frac{\\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}$$ (di mana $F_1$ adalah rata-rata harmonik Precision dan Recall untuk data tidak seimbang)."
        ],
        trap: "Jangan terpaku pada Accuracy jika dataset tidak seimbang (imbalanced). Misal 99% data negatif: model yang selalu menebak negatif akan punya Accuracy 99%, tetapi Recall = 0%.",
        slides: [
          { id: "w11-s92", caption: "Slide 92: Tabel Confusion Matrix (TP, TN, FP, FN)." },
          { id: "w11-s94", caption: "Slide 94: Rumus Accuracy, Precision, Recall, dan F1-Score." }
        ]
      }
    ]
  },
  {
    id: "week-12",
    week: 12,
    title: "Machine Learning 2",
    subtitle: "Unsupervised Learning, K-Means Clustering, Distance Metrics, DBSCAN, & Hierarchical",
    examWeight: "Kunci UAS Soal 5 (K-Means 2D)",
    simulatorId: "kmeans",
    overviewBullets: [
      "<strong>Fokus Kuliah:</strong> <em>Unsupervised Learning</em> (menemukan pola tersembunyi dari data tanpa label target), khususnya klasterisasi.",
      "<strong>Kunci UAS 2025 Soal 5:</strong> Simulasi algoritma <strong>K-Means</strong> 2D secara manual per iterasi (menghitung jarak ke centroid, menetapkan klaster, memperbarui koordinat centroid, dan mengecek konvergensi).",
      "<strong>Algoritma Lain:</strong> Hierarchical Clustering (Agglomerative/Divisive & Dendrogram) serta DBSCAN (berbasis kepadatan, tahan outlier)."
    ],
    subtopics: [
      {
        id: "w12-t1",
        title: "1. Algoritma K-Means & WCSS",
        bullets: [
          "<strong>Tujuan K-Means:</strong> Membagi $n$ titik data menjadi $K$ klaster sehingga meminimalkan variasi intra-klaster (<em>Within-Cluster Sum of Squares / WCSS</em>).",
          "<strong>Langkah Algoritma K-Means:</strong> (1) Inisialisasi $K$ centroid awal; (2) <em>Assignment Step</em>: masukkan tiap titik ke centroid terdekat; (3) <em>Update Step</em>: hitung rata-rata koordinat baru tiap klaster sebagai centroid baru; (4) Ulangi langkah 2-3 hingga tidak ada titik yang berpindah klaster (konvergen).",
          "<strong>Rumus Update Centroid:</strong> $$\\boldsymbol{\\mu}_k = \\frac{1}{|C_k|} \\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i$$ (di mana $\\boldsymbol{\\mu}_k$ adalah vektor centroid klaster ke-$k$, $|C_k|$ jumlah anggota klaster $k$, dan $\\mathbf{x}_i$ titik anggota klaster $k$).",
          "<strong>Rumus WCSS (Inertia):</strong> $$\\text{WCSS} = \\sum_{k=1}^{K} \\sum_{\\mathbf{x}_i \\in C_k} \\|\\mathbf{x}_i - \\boldsymbol{\\mu}_k\\|^2$$ (di mana $\\|\\mathbf{x}_i - \\boldsymbol{\\mu}_k\\|^2$ adalah kuadrat jarak Euclidean titik terhadap centroid klasternya).",
          "<strong>Metode Penentuan $K$ Optimal:</strong> <em>Elbow Method</em> (mencari titik tekukan pada grafik WCSS vs $K$) dan <em>Silhouette Score</em> (rentang $[-1, 1]$, makin mendekati $1$ makin baik pemisahan klasternya)."
        ],
        trap: "Trik Tanpa Kalkulator di UAS: Untuk menentukan centroid terdekat saat Assignment Step, cukup bandingkan KUADRAT jarak Euclidean $d^2 = (x_1 - x_2)^2 + (y_1 - y_2)^2$ tanpa perlu menarik akar kuadrat $\\sqrt{\\cdot}$!",
        slides: [
          { id: "w12-s16", caption: "Slide 16: Perbedaan Supervised vs Unsupervised Learning." },
          { id: "w12-s20", caption: "Slide 20: Alur iteratif algoritma K-Means Clustering." },
          { id: "w12-s23", caption: "Slide 23: Ilustrasi pergeseran Centroid hingga konvergen." },
          { id: "w12-s33", caption: "Slide 33: Elbow Method dan Silhouette Score untuk memilih K." }
        ]
      },
      {
        id: "w12-t2",
        title: "2. Metrik Jarak (Distance Metrics)",
        bullets: [
          "<strong>Euclidean Distance ($L_2$):</strong> Jarak garis lurus terpendek: $$d_{Euc}(\\mathbf{p}, \\mathbf{q}) = \\sqrt{\\sum_{i=1}^{m} (p_i - q_i)^2}$$ (di mana $\\mathbf{p}, \\mathbf{q}$ dua titik berdimensi $m$).",
          "<strong>Manhattan Distance ($L_1$):</strong> Jarak blok kota (jumlah selisih mutlak): $$d_{Man}(\\mathbf{p}, \\mathbf{q}) = \\sum_{i=1}^{m} |p_i - q_i|$$ (di mana $|p_i - q_i|$ adalah selisih absolut pada dimensi ke-$i$; lebih tahan outlier dibanding Euclidean).",
          "<strong>Minkowski Distance ($L_p$):</strong> Generalisasi jarak Euclidean ($p=2$) dan Manhattan ($p=1$): $$d_{Mink}(\\mathbf{p}, \\mathbf{q}) = \\left(\\sum_{i=1}^{m} |p_i - q_i|^p\\right)^{1/p}$$ (di mana $p \\ge 1$ adalah parameter orde jarak).",
          "<strong>Cosine Similarity / Distance:</strong> Mengukur sudut antar vektor (sering dipakai di NLP/teks karena tidak terpengaruh panjang dokumen)."
        ],
        trap: "K-Means standar menggunakan Euclidean Distance sehingga menghasilkan klaster berbentuk bulat (spherical) dan sensitif terhadap outlier.",
        slides: [
          { id: "w12-s38", caption: "Slide 38: Perbandingan Euclidean, Manhattan, dan Minkowski Distance." }
        ]
      },
      {
        id: "w12-t3",
        title: "3. Hierarchical Clustering & DBSCAN",
        bullets: [
          "<strong>Hierarchical Clustering:</strong> Membangun hierarki klaster berbentuk pohon (<em>Dendrogram</em>) tanpa perlu menentukan nilai $K$ di awal.",
          "<strong>Dua Pendekatan Hierarchical:</strong> <em>Agglomerative</em> (Bottom-Up: mulai dari tiap titik sebagai klaster sendiri lalu digabung) dan <em>Divisive</em> (Top-Down: mulai dari satu klaster besar lalu dipecah).",
          "<strong>Linkage Criteria:</strong> <em>Single Linkage</em> (jarak terdekat antar klaster, rentan chaining), <em>Complete Linkage</em> (jarak terjauh, klaster kompak), <em>Average Linkage</em>, dan <em>Ward's Method</em>.",
          "<strong>DBSCAN (Density-Based Spatial Clustering):</strong> Mengelompokkan titik berdasarkan kepadatan menggunakan dua parameter: $\\varepsilon$ (radius tetangga) dan <code>MinPts</code> (minimum titik dalam radius).",
          "<strong>Tiga Jenis Titik DBSCAN:</strong> <em>Core Point</em> (memiliki $\\ge \\text{MinPts}$ tetangga dalam radius $\\varepsilon$), <em>Border Point</em> (kurang dari <code>MinPts</code> tapi bertetangga dengan Core Point), dan <em>Noise/Outlier</em> (bukan Core dan tidak terjangkau Core)."
        ],
        table: {
          headers: ["Algoritma", "Perlu Tentukan K?", "Bentuk Klaster", "Penanganan Outlier"],
          rows: [
            ["K-Means", "Ya (wajib di awal)", "Bulat / Konveks", "Sensitif terhadap outlier"],
            ["Hierarchical", "Tidak (potong Dendrogram)", "Fleksibel (tergantung linkage)", "Sensitif pada Single Linkage"],
            ["DBSCAN", "Tidak (pakai eps & MinPts)", "Bentuk bebas / Non-linear", "Sangat baik (menandai Noise)"]
          ]
        },
        trap: "Jika soal menanyakan algoritma clustering yang mampu menemukan klaster berbentuk bulan sabit/spiral dan sekaligus mendeteksi outlier secara otomatis, jawabannya adalah DBSCAN.",
        slides: [
          { id: "w12-s48", caption: "Slide 48: Agglomerative Hierarchical Clustering dan pembacaan Dendrogram." },
          { id: "w12-s54", caption: "Slide 54: Perbandingan Single, Complete, dan Average Linkage." },
          { id: "w12-s67", caption: "Slide 67: Cara kerja DBSCAN (Core, Border, dan Noise Point)." },
          { id: "w12-s75", caption: "Slide 75: Tabel ringkasan perbandingan K-Means, Hierarchical, dan DBSCAN." }
        ]
      }
    ]
  },
  {
    id: "week-13",
    week: 13,
    title: "Pattern Recognition",
    subtitle: "Pipeline Pengenalan Pola, Ekstraksi Fitur, Klasifikasi, & Evaluasi",
    examWeight: "Konsep Wajib Close-Book",
    simulatorId: null,
    overviewBullets: [
      "<strong>Definisi:</strong> Cabang AI/ML yang fokus pada klasifikasi otomatis pola (citra, suara, sinyal, biometrik) berdasarkan keteraturan statistik atau struktural.",
      "<strong>Pipeline Klasik:</strong> <em>Data Acquisition</em> -> <em>Preprocessing</em> -> <em>Feature Extraction/Selection</em> -> <em>Classification/Matching</em> -> <em>Post-processing</em>.",
      "<strong>Fokus Ujian:</strong> Membedakan <em>Feature Extraction</em> vs <em>Feature Selection</em>, pendekatan Statistik vs Struktural vs Neural, dan ancaman <em>Curse of Dimensionality</em>."
    ],
    subtopics: [
      {
        id: "w13-t1",
        title: "1. Siklus & Pipeline Pattern Recognition",
        bullets: [
          "<strong>Sensing / Acquisition:</strong> Mengambil data mentah dari dunia nyata (kamera, mikrofon, sensor EKG) menjadi sinyal digital.",
          "<strong>Preprocessing:</strong> Membersihkan noise, menormalisasi ukuran/pencahayaan, dan melakukan segmentasi objek dari latar belakang.",
          "<strong>Feature Extraction:</strong> Mengubah data mentah berdimensi tinggi menjadi vektor fitur representatif (contoh: PCA, HOG, SIFT, MFCC pada audio) dengan membuat fitur baru.",
          "<strong>Feature Selection:</strong> Memilih subset fitur terbaik dari fitur asli yang sudah ada tanpa mengubah maknanya (membuang fitur redundan/tidak relevan).",
          "<strong>Classification & Post-processing:</strong> Memetakan vektor fitur ke kelas kategori (menggunakan SVM, Bayesian, Neural Net), lalu memperhalus keputusan berdasarkan konteks."
        ],
        trap: "Jangan tertukar: Feature Extraction MENCIPTAKAN fitur baru hasil transformasi (misal PCA menggabungkan fitur), sedangkan Feature Selection hanya MEMILIH sebagian fitur asli yang paling informatif.",
        slides: [
          { id: "w13-s05", caption: "Slide 5: Definisi Pattern, Pattern Class, dan tujuan Pattern Recognition." },
          { id: "w13-s06", caption: "Slide 6: Diagram blok lengkap Pipeline Pattern Recognition." },
          { id: "w13-s20", caption: "Slide 20: Tahap Preprocessing dan Segmentasi sebelum ekstraksi fitur." }
        ]
      },
      {
        id: "w13-t2",
        title: "2. Pendekatan & Curse of Dimensionality",
        bullets: [
          "<strong>Template Matching:</strong> Mencocokkan input langsung dengan prototipe pola tersimpan (sederhana, namun gagal jika ada rotasi, skala, atau distorsi).",
          "<strong>Statistical Approach:</strong> Merepresentasikan pola sebagai vektor fitur $d$-dimensi dan menggunakan batas keputusan probabilistik (misal Bayes Classifier).",
          "<strong>Syntactic / Structural Approach:</strong> Mengurai pola kompleks menjadi komponen primitif dan hubungan tata bahasanya (cocok untuk pengenalan sidik jari, tulisan tangan, atau struktur molekul).",
          "<strong>Neural Approach:</strong> Menggunakan jaringan saraf tiruan / Deep Learning (CNN untuk citra) yang mempelajari ekstraksi fitur secara otomatis (<em>end-to-end</em>).",
          "<strong>Curse of Dimensionality:</strong> Ketika jumlah dimensi fitur meningkat drastis, volume ruang fitur tumbuh eksponensial sehingga data menjadi sangat jarang (<em>sparse</em>) dan kebutuhan sampel pelatihan melonjak tajam."
        ],
        trap: "Pada soal konseptual, ingat solusi untuk Curse of Dimensionality adalah reduksi dimensi (PCA) atau Feature Selection.",
        slides: [
          { id: "w13-s35", caption: "Slide 35: Perbandingan Feature Extraction vs Feature Selection." },
          { id: "w13-s36", caption: "Slide 36: Ilustrasi Curse of Dimensionality dan pentingnya reduksi dimensi." },
          { id: "w13-s48", caption: "Slide 48: Pendekatan Statistical, Structural, Template, dan Neural." }
        ]
      },
      {
        id: "w13-t3",
        title: "3. Desain Klasifikasi & Aplikasi Nyata",
        bullets: [
          "<strong>Bayesian Decision Theory:</strong> Meminimalkan probabilitas kesalahan klasifikasi dengan menghitung posterior $P(\\omega_i | \\mathbf{x}) = \\frac{P(\\mathbf{x} | \\omega_i) P(\\omega_i)}{P(\\mathbf{x})}$ (di mana $\\omega_i$ adalah kelas ke-$i$ dan $\\mathbf{x}$ adalah vektor fitur).",
          "<strong>Generalization vs Memorization:</strong> Sistem Pattern Recognition yang baik harus mampu mengenali pola baru yang belum pernah dilihat saat pelatihan, bukan sekadar menghafal data latih.",
          "<strong>Aplikasi Utama:</strong> Biometrik (pengenalan wajah, iris, sidik jari), Optical Character Recognition (OCR), Speech Recognition, dan Medical Imaging (deteksi tumor pada rontgen/MRI)."
        ],
        trap: "Dalam Bayesian Decision Theory, jika prior $P(\\omega_i)$ seimbang, keputusan bergantung pada likelihood $P(\\mathbf{x}|\\omega_i)$; jika prior sangat timpang, kelas mayoritas cenderung menang.",
        slides: [
          { id: "w13-s55", caption: "Slide 55: Konsep Bayes Decision Rule dan Decision Boundary." },
          { id: "w13-s69", caption: "Slide 69: Studi kasus aplikasi Pattern Recognition di bidang medis & biometrik." },
          { id: "w13-s73", caption: "Slide 73: Ringkasan tantangan utama dalam desain sistem pengenalan pola." }
        ]
      }
    ]
  },
  {
    id: "week-14",
    week: 14,
    title: "AI Ethics & Research Trend",
    subtitle: "Etika AI, Pedoman GenAI UGM 2024, Bias Algoritmik, & Tren Riset AI",
    examWeight: "Konsep Wajib Close-Book",
    simulatorId: null,
    overviewBullets: [
      "<strong>Fokus Kuliah:</strong> Dampak etis penggunaan AI, isu bias data, privasi, transparansi (XAI), serta pedoman resmi penggunaan Generative AI di Universitas Gadjah Mada (UGM).",
      "<strong>Kunci Hafalan Close-Book:</strong> Prinsip dasar etika AI (Fairness, Accountability, Transparency, Privacy) dan aturan akademik GenAI di lingkungan UGM.",
      "<strong>Tren Riset:</strong> Generative AI, Explainable AI (XAI), Multimodal AI, Edge AI, dan Agentic AI."
    ],
    subtopics: [
      {
        id: "w14-t1",
        title: "1. Prinsip Etika AI & Risiko Algoritmik",
        bullets: [
          "<strong>Algorithmic Bias & Fairness:</strong> Model AI dapat mewarisi dan memperkuat bias historis jika data latihnya tidak representatif (<em>garbage in, bias out</em>), misal diskriminasi gender atau ras dalam sistem rekrutmen/pinjaman.",
          "<strong>Transparency & Explainable AI (XAI):</strong> Model kompleks seperti Deep Learning bersifat <em>black-box</em>; XAI bertujuan agar keputusan AI dapat dijelaskan dan diaudit manusia (krusial di sektor medis dan hukum).",
          "<strong>Accountability:</strong> Harus jelas siapa pihak yang bertanggung jawab secara hukum dan moral ketika sistem otonom (misal mobil otonom) melakukan kesalahan.",
          "<strong>Privacy & Data Governance:</strong> Pengumpulan data besar untuk melatih AI harus menjaga persetujuan (<em>informed consent</em>) dan anonimitas data pribadi.",
          "<strong>Hallucination & Deepfake:</strong> Risiko model generatif menghasilkan informasi palsu yang terdengar meyakinkan atau memalsukan identitas visual/suara."
        ],
        trap: "Bias pada AI hampir selalu berasal dari data latih atau desain fitur manusia, bukan karena mesin memiliki 'niat' diskriminatif.",
        slides: [
          { id: "w14-s04", caption: "Slide 4: Pilar utama Etika AI (Fairness, Transparency, Accountability, Privacy)." },
          { id: "w14-s06", caption: "Slide 6: Contoh nyata Bias Algoritmik dan tantangan Black-Box Model." }
        ]
      },
      {
        id: "w14-t2",
        title: "2. Pedoman Penggunaan GenAI di UGM",
        bullets: [
          "<strong>Posisi GenAI:</strong> Dianggap sebagai alat bantu (<em>assistive tool</em>) untuk memperkaya pembelajaran dan riset, BUKAN pengganti pemikiran kritis atau penulis utama karya ilmiah.",
          "<strong>Kejujuran Akademik & Transparansi:</strong> Mahasiswa dan peneliti wajib mendeklarasikan penggunaan GenAI (menyebutkan nama tool, versi, dan bagian mana yang dibantu) secara jujur.",
          "<strong>Verifikasi Fakta:</strong> Pengguna bertanggung jawab penuh atas kebenaran ilmiah, sitasi, dan orisinalitas output karena GenAI rentan berhalusinasi.",
          "<strong>Larangan Plagiarisme & Data Sensitif:</strong> Dilarang menyalin mentah output AI sebagai karya sendiri, serta dilarang mengunggah data rahasia/pribadi/naskah belum terbit ke platform GenAI publik."
        ],
        trap: "Dalam soal esai etika akademik UGM, selalu tekankan dua kata kunci wajib: Deklarasi/Transparansi penggunaan dan Tanggung Jawab Penuh berada di tangan penulis manusia.",
        slides: [
          { id: "w14-s22", caption: "Slide 22: Ringkasan Pedoman Penggunaan Generative AI di UGM." },
          { id: "w14-s23", caption: "Slide 23: Batasan etis penggunaan GenAI dalam tugas kuliah dan penelitian." }
        ]
      },
      {
        id: "w14-t3",
        title: "3. Tren Riset AI Terkini",
        bullets: [
          "<strong>Generative AI & Foundation Models:</strong> Model skala raksasa (LLM, Diffusion Models) yang dilatih pada data sangat besar dan dapat diadaptasi ke berbagai tugas (<em>fine-tuning</em>, <em>RAG</em>).",
          "<strong>Explainable AI (XAI):</strong> Teknik seperti SHAP dan LIME untuk membuka kotak hitam model prediksi agar dipercaya pengguna domain kritis.",
          "<strong>Multimodal & Agentic AI:</strong> AI yang memproses teks, gambar, audio, dan video secara bersamaan serta mampu merencanakan dan mengeksekusi aksi menggunakan tools secara otonom.",
          "<strong>Green AI & Edge AI:</strong> Efisiensi energi pelatihan model besar dan kompresi model (<em>quantization/pruning</em>) agar berjalan langsung di perangkat lokal/IoT."
        ],
        trap: "Retrieval-Augmented Generation (RAG) bukan melatih ulang bobot LLM, melainkan menyuntikkan dokumen eksternal terpercaya ke dalam konteks prompt guna menekan halusinasi.",
        slides: [
          { id: "w14-s24", caption: "Slide 24: Peta tren riset AI (GenAI, XAI, Multimodal, Green AI)." },
          { id: "w14-s25", caption: "Slide 25: Penutup kuliah dan refleksi masa depan AI yang bertanggung jawab." }
        ]
      }
    ]
  }
];
