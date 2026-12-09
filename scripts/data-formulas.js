/* ==========================================================================
   MII212401 Kecerdasan Artifisial - Rumus & Konsep Wajib Hafal (Close-Book)
   Seluruh rumus menggunakan LaTeX KaTeX & diikuti (di mana ...).
   Zero em-dash, format poin-poin & tabel.
   ========================================================================== */

window.KA_FORMULAS = [
  {
    id: "f01",
    category: "Expert System",
    moduleRef: "Minggu 8",
    title: "Certainty Factor (Kombinasi 2 Aturan Positif)",
    latex: "$$CF_{\\text{combine}}(CF_1, CF_2) = CF_1 + CF_2 \\cdot (1 - CF_1)$$",
    legend: "(di mana $CF_1$ adalah faktor kepastian aturan pertama, $CF_2$ adalah faktor kepastian aturan kedua yang sama-sama mendukung hipotesis bernilai $> 0$, dan hasilnya selalu berada pada rentang $[0, 1]$)",
    shortcut: "Trik Tanpa Kalkulator: Ubah desimal ke persen atau pecahan sederhana, misal $0.6 + 0.5 \\cdot (1 - 0.6) = 0.6 + 0.2 = 0.8$."
  },
  {
    id: "f02",
    category: "Fuzzy System",
    moduleRef: "Minggu 9",
    title: "Fungsi Keanggotaan Segitiga (Triangular)",
    latex: "$$\\mu(x) = \\max\\left(0,\\; \\min\\left(\\frac{x - a}{b - a},\\; \\frac{c - x}{c - b}\\right)\\right)$$",
    legend: "(di mana $x$ adalah nilai input crisp, $a$ adalah batas kaki kiri dengan $\\mu=0$, $b$ adalah titik puncak dengan $\\mu=1$, dan $c$ adalah batas kaki kanan dengan $\\mu=0$)",
    shortcut: "Cek posisi $x$ dulu: jika $x \\in [a, b]$ hitung $(x-a)/(b-a)$ saja; jika $x \\in [b, c]$ hitung $(c-x)/(c-b)$ saja."
  },
  {
    id: "f03",
    category: "Fuzzy System",
    moduleRef: "Minggu 9",
    title: "Fungsi Keanggotaan Trapesium (Trapezoidal)",
    latex: "$$\\mu(x) = \\max\\left(0,\\; \\min\\left(\\frac{x - a}{b - a},\\; 1,\\; \\frac{d - x}{d - c}\\right)\\right)$$",
    legend: "(di mana $x$ adalah nilai input crisp, $a$ dan $d$ adalah batas kaki luar bernilai $0$, sedangkan $[b, c]$ adalah bahu datar atas bernilai penuh $1$)",
    shortcut: "Jika $b \\le x \\le c$, tidak perlu menghitung apa pun karena $\\mu(x) = 1$."
  },
  {
    id: "f04",
    category: "Fuzzy System",
    moduleRef: "Minggu 9",
    title: "Operator Logika Fuzzy (AND, OR, NOT)",
    latex: "$$\\mu_{A \\cap B} = \\min(\\mu_A, \\mu_B), \\quad \\mu_{A \\cup B} = \\max(\\mu_A, \\mu_B), \\quad \\mu_{\\neg A} = 1 - \\mu_A$$",
    legend: "(di mana $\\mu_A$ dan $\\mu_B$ adalah derajat keanggotaan premis $A$ dan $B$ pada rentang $[0, 1]$, $\\cap$ adalah operator AND, $\\cup$ adalah operator OR, dan $\\neg$ adalah negasi NOT)",
    shortcut: "Hafal cepat: AND = ambil paling KECIL (min); OR = ambil paling BESAR (max)."
  },
  {
    id: "f05",
    category: "Fuzzy System",
    moduleRef: "Minggu 9",
    title: "Defuzzifikasi Mamdani (Centroid / COG Diskrit)",
    latex: "$$z^* = \\frac{\\sum_{i=1}^{N} \\mu(z_i) \\cdot z_i}{\\sum_{i=1}^{N} \\mu(z_i)}$$",
    legend: "(di mana $z^*$ adalah hasil output crisp, $z_i$ adalah titik sampel sumbu output ke-$i$, $\\mu(z_i)$ adalah tinggi kurva agregasi pada titik $z_i$, dan $N$ adalah jumlah titik sampel)",
    shortcut: "Pilih titik sampel kelipatan 10 (misal $10, 20, 30, \\dots$) agar perkalian dan pembagian mudah dihitung manual."
  },
  {
    id: "f06",
    category: "Fuzzy System",
    moduleRef: "Minggu 9",
    title: "Defuzzifikasi Sugeno (Weighted Average)",
    latex: "$$z^* = \\frac{\\sum_{i=1}^{R} \\alpha_i \\cdot z_i}{\\sum_{i=1}^{R} \\alpha_i}$$",
    legend: "(di mana $z^*$ adalah hasil output crisp, $R$ adalah jumlah aturan aktif, $\\alpha_i$ adalah firing strength aturan ke-$i$, dan $z_i$ adalah nilai konsekuen konstanta/linear aturan ke-$i$)",
    shortcut: "Ingat: penyebut adalah JUMLAH $\\alpha_i$, bukan jumlah aturan $R$!"
  },
  {
    id: "f07",
    category: "NLP",
    moduleRef: "Minggu 10",
    title: "Bilangan Catalan (Ambiguitas PP Attachment)",
    latex: "$$C_n = \\frac{1}{n + 1} \\binom{2n}{n} = \\frac{(2n)!}{(n + 1)! \\cdot n!}$$",
    legend: "(di mana $n$ adalah jumlah Prepositional Phrase tambahan yang menempel berurutan, dan $C_n$ adalah jumlah kemungkinan struktur Parse Tree berbeda)",
    shortcut: "Wajib hafal urutan deret Catalan untuk $n=1..4$: $C_1 = 2$, $C_2 = 5$, $C_3 = 14$, $C_4 = 42$."
  },
  {
    id: "f08",
    category: "NLP",
    moduleRef: "Minggu 10",
    title: "Bobot TF-IDF (Representasi Teks)",
    latex: "$$\\text{TF-IDF}(t, d, D) = \\text{TF}(t, d) \\times \\log_{10}\\left(\\frac{N}{\\text{DF}(t)}\\right)$$",
    legend: "(di mana $\\text{TF}(t, d)$ adalah frekuensi kemunculan kata $t$ di dokumen $d$, $N$ adalah total jumlah dokumen di korpus $D$, dan $\\text{DF}(t)$ adalah jumlah dokumen yang mengandung kata $t$)",
    shortcut: "Jika kata muncul di SEMUA dokumen ($\\text{DF}(t) = N$), maka $\\log(N/N) = \\log(1) = 0$, sehingga bobot TF-IDF = 0."
  },
  {
    id: "f09",
    category: "NLP",
    moduleRef: "Minggu 10",
    title: "Probabilitas Model Bahasa Bigram (N-Gram)",
    latex: "$$P(w_1, w_2, \\dots, w_m) \\approx \\prod_{i=1}^{m} P(w_i \\mid w_{i-1}), \\quad P(w_i \\mid w_{i-1}) = \\frac{C(w_{i-1}, w_i)}{C(w_{i-1})}$$",
    legend: "(di mana $w_i$ adalah kata ke-$i$, $C(w_{i-1}, w_i)$ adalah frekuensi pasangan kata berurutan, dan $C(w_{i-1})$ adalah total kemunculan kata sebelumnya)",
    shortcut: "Hitung rasio kemunculan pasangan berurutan dibagi kemunculan kata pertama saja."
  },
  {
    id: "f10",
    category: "Machine Learning 1",
    moduleRef: "Minggu 11",
    title: "Gini Impurity (Node Tunggal CART)",
    latex: "$$\\text{Gini}(D) = 1 - \\sum_{i=1}^{C} p_i^2$$",
    legend: "(di mana $D$ adalah himpunan data pada node, $C$ adalah jumlah kelas target, dan $p_i = \\frac{|D_i|}{|D|}$ adalah proporsi kelas ke-$i$ dalam node $D$)",
    shortcut: "Nilai ekstrem wajib hafal: murni $100\\%$ satu kelas $\\rightarrow \\text{Gini} = 0$; seimbang $50:50$ (2 kelas) $\\rightarrow \\text{Gini} = 0.5$."
  },
  {
    id: "f11",
    category: "Machine Learning 1",
    moduleRef: "Minggu 11",
    title: "Weighted Gini Index (Pemilihan Split Atribut A)",
    latex: "$$\\text{Gini}_A(D) = \\sum_{j=1}^{v} \\frac{|D_j|}{|D|} \\cdot \\text{Gini}(D_j)$$",
    legend: "(di mana $v$ adalah jumlah cabang atribut $A$, $|D_j|$ adalah jumlah data di cabang ke-$j$, $|D|$ adalah total data di node induk, dan $\\text{Gini}(D_j)$ adalah Gini masing-masing cabang)",
    shortcut: "Trik Tanpa Kalkulator: Biarkan dalam bentuk pecahan biasa! Contoh: $(3/11)\\cdot 0 + (8/11)\\cdot 0.5 = 4/11 \\approx 0.3636$."
  },
  {
    id: "f12",
    category: "Machine Learning 1",
    moduleRef: "Minggu 11",
    title: "Entropy & Information Gain (ID3 / C4.5)",
    latex: "$$\\text{Entropy}(D) = -\\sum_{i=1}^{C} p_i \\log_2(p_i), \\quad \\text{Gain}(D, A) = \\text{Entropy}(D) - \\sum_{j=1}^{v} \\frac{|D_j|}{|D|} \\text{Entropy}(D_j)$$",
    legend: "(di mana $p_i$ adalah proporsi kelas ke-$i$, $\\log_2$ adalah logaritma basis 2, dan $\\text{Gain}(D, A)$ adalah penurunan ketidakpastian setelah split atribut $A$)",
    shortcut: "Untuk 2 kelas: murni $= 0$, seimbang $50:50 = 1.0$. Semakin besar Information Gain, semakin baik atributnya."
  },
  {
    id: "f13",
    category: "Machine Learning 1",
    moduleRef: "Minggu 11",
    title: "Metrik Evaluasi Klasifikasi (Confusion Matrix)",
    latex: "$$\\text{Acc} = \\frac{TP+TN}{N_{\\text{tot}}}, \\quad \\text{Prec} = \\frac{TP}{TP+FP}, \\quad \\text{Rec} = \\frac{TP}{TP+FN}, \\quad F_1 = \\frac{2 \\cdot \\text{Prec} \\cdot \\text{Rec}}{\\text{Prec} + \\text{Rec}}$$",
    legend: "(di mana $TP$ True Positive, $TN$ True Negative, $FP$ False Positive, $FN$ False Negative, dan $N_{\\text{tot}} = TP+TN+FP+FN$ adalah total sampel)",
    shortcut: "Ingat penyebut: Precision = kolom Prediksi Positif ($TP+FP$); Recall = baris Aktual Positif ($TP+FN$)."
  },
  {
    id: "f14",
    category: "Machine Learning 2",
    moduleRef: "Minggu 12",
    title: "Euclidean & Manhattan Distance",
    latex: "$$d_{\\text{Euc}}(\\mathbf{p}, \\mathbf{q}) = \\sqrt{\\sum_{i=1}^{m} (p_i - q_i)^2}, \\quad d_{\\text{Man}}(\\mathbf{p}, \\mathbf{q}) = \\sum_{i=1}^{m} |p_i - q_i|$$",
    legend: "(di mana $\\mathbf{p}$ dan $\\mathbf{q}$ adalah dua titik vektor berdimensi $m$, dan $p_i, q_i$ adalah nilai koordinat dimensi ke-$i$)",
    shortcut: "Trik Tanpa Kalkulator di K-Means/K-NN: cukup bandingkan $d_{\\text{Euc}}^2 = (x_1-x_2)^2 + (y_1-y_2)^2$ tanpa menarik akar!"
  },
  {
    id: "f15",
    category: "Machine Learning 2",
    moduleRef: "Minggu 12",
    title: "Update Centroid & WCSS (K-Means)",
    latex: "$$\\boldsymbol{\\mu}_k = \\frac{1}{|C_k|} \\sum_{\\mathbf{x}_i \\in C_k} \\mathbf{x}_i, \\quad \\text{WCSS} = \\sum_{k=1}^{K} \\sum_{\\mathbf{x}_i \\in C_k} \\|\\mathbf{x}_i - \\boldsymbol{\\mu}_k\\|^2$$",
    legend: "(di mana $\\boldsymbol{\\mu}_k$ adalah koordinat centroid baru klaster $k$, $|C_k|$ adalah jumlah anggota klaster $k$, dan $\\text{WCSS}$ adalah total kuadrat jarak seluruh titik ke centroid masing-masing)",
    shortcut: "Hitung rata-rata sumbu $x$ dan sumbu $y$ secara terpisah: $\\mu_k = (\\bar{x}, \\bar{y})$."
  },
  {
    id: "f16",
    category: "Pattern Recognition",
    moduleRef: "Minggu 13",
    title: "Teorema Bayes (Bayesian Decision Rule)",
    latex: "$$P(\\omega_i \\mid \\mathbf{x}) = \\frac{P(\\mathbf{x} \\mid \\omega_i) \\cdot P(\\omega_i)}{P(\\mathbf{x})}$$",
    legend: "(di mana $P(\\omega_i \\mid \\mathbf{x})$ adalah probabilitas posterior kelas $\\omega_i$ diberikan fitur $\\mathbf{x}$, $P(\\mathbf{x} \\mid \\omega_i)$ adalah likelihood, $P(\\omega_i)$ adalah prior kelas, dan $P(\\mathbf{x})$ adalah evidence)",
    shortcut: "Karena $P(\\mathbf{x})$ sama untuk semua kelas, cukup bandingkan pembilang $P(\\mathbf{x} \\mid \\omega_i) \\cdot P(\\omega_i)$ terbesar."
  },
  {
    id: "f17",
    category: "Machine Learning 2",
    moduleRef: "Minggu 12",
    title: "Minkowski Distance (Generalisasi Metrik Jarak)",
    latex: "$$d_{\\text{Mink}}(\\mathbf{p}, \\mathbf{q}) = \\left(\\sum_{i=1}^{m} |p_i - q_i|^p\\right)^{1/p}$$",
    legend: "(di mana $\\mathbf{p}, \\mathbf{q}$ adalah dua titik berdimensi $m$, dan $p \\ge 1$ adalah orde jarak: $p=1$ menghasilkan Manhattan, $p=2$ menghasilkan Euclidean)",
    shortcut: "Hafal hubungan: Minkowski($p=1$) = Manhattan; Minkowski($p=2$) = Euclidean."
  }
];

window.KA_MEMORY_CARDS = [
  {
    title: "1. Peta Cepat Metode vs Kasus UAS",
    headers: ["Jika Soal Menanyakan...", "Gunakan Metode / Konsep", "Kunci Poin Penuh"],
    rows: [
      ["Aturan IF-THEN & fakta awal / target hipotesis", "Forward / Backward Chaining", "Tulis urutan Rule (R1, R2...), isi Working Memory tiap langkah"],
      ["Derajat keanggotaan kurva & nilai crisp", "Fuzzy Logic (Mamdani / Sugeno)", "Hitung mu(x), ambil min(AND)/max(OR), lalu COG/Weighted Avg"],
      ["Level pemahaman kalimat & jumlah pohon parse", "NLP 5 Levels & Bilangan Catalan", "Bedakan Syntax/Semantic/Pragmatics; hafal C1=2, C2=5, C3=14"],
      ["Tabel data dengan label kelas -> buat pohon", "Decision Tree (Gini / Entropy)", "Pilih Weighted Gini TERKECIL; cabang murni = Leaf (Gini=0)"],
      ["Titik 2D tanpa label & K centroid awal", "K-Means Clustering", "Bandingkan d^2 tanpa akar, update rata-rata, cek konvergensi"],
      ["Etika GenAI UGM & risiko model", "AI Ethics & Pedoman UGM", "Tekankan Transparansi/Deklarasi, Bias Data, & Tanggung Jawab Manusia"]
    ]
  },
  {
    title: "2. Perbandingan Konsep yang Sering Tertukar",
    headers: ["Pasangan Konsep", "Konsep A", "Konsep B"],
    rows: [
      ["Forward vs Backward Chaining", "Forward: Data -> Goal (bottom-up)", "Backward: Goal -> Data (top-down)"],
      ["Stemming vs Lemmatization", "Stemming: Potong akhiran cepat/heuristik", "Lemmatization: Kamus kata dasar valid (gramatikal)"],
      ["Semantics vs Pragmatics", "Semantics: Makna harfiah internal kalimat", "Pragmatics: Makna berdasar konteks/maksud pembicara"],
      ["Feature Extraction vs Selection", "Extraction: Buat fitur baru (PCA, HOG)", "Selection: Pilih subset fitur asli terbaik"],
      ["Precision vs Recall", "Precision: Ketepatan prediksi positif (FP mahal)", "Recall: Cakupan aktual positif (FN fatal)"],
      ["K-Means vs DBSCAN", "K-Means: Butuh K, klaster bulat, peka outlier", "DBSCAN: Pakai eps & MinPts, bentuk bebas, deteksi noise"]
    ]
  },
  {
    title: "3. Nilai Cepat Tanpa Kalkulator (Wajib Hafal)",
    headers: ["Pecahan / Bentuk", "Nilai Desimal", "Sering Muncul Di"],
    rows: [
      ["1 - (0.5^2 + 0.5^2)", "0.500", "Gini 50:50 (seimbang sempurna)"],
      ["1 - ((1/3)^2 + (2/3)^2)", "4/9 = 0.444", "Gini 1:2 (atau 2:4)"],
      ["1 - ((1/4)^2 + (3/4)^2)", "3/8 = 0.375", "Gini 1:3 (atau 2:6)"],
      ["1 - ((4/11)^2 + (7/11)^2)", "56/121 = 0.4628", "Root Gini Soal 4 UAS 2025 (4Y, 7N)"],
      ["(3/11)*0 + (8/11)*0.5", "4/11 = 0.3636", "Weighted Gini terbaik Soal 4 UAS 2025"],
      ["C1, C2, C3, C4 (Catalan)", "2, 5, 14, 42", "Ambiguitas PP Attachment Soal 3 UAS 2025"]
    ]
  }
];
