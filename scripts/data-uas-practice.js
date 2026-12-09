/* ==========================================================================
   MII212401 Kecerdasan Artifisial - Pembahasan UAS 2025/2026, Latihan Kasus, & Kuis 35 Soal
   Zero em-dash, format poin-poin terstruktur, semua rumus diikuti (di mana ...).
   ========================================================================== */

window.KA_UAS_PAPERS = [
  { id: "uas-2025-p1", caption: "Naskah Asli UAS Kecerdasan Artifisial Gasal 2025/2026 - Halaman 1" },
  { id: "uas-2025-p2", caption: "Naskah Asli UAS Kecerdasan Artifisial Gasal 2025/2026 - Halaman 2" }
];

window.KA_UAS_SOLUTIONS = [
  {
    id: "uas-q1",
    number: "Soal 1",
    topic: "Expert System (Forward vs Backward Chaining)",
    moduleWeek: 8,
    simulatorId: "chaining",
    questionBullets: [
      "<strong>Konteks Soal:</strong> Diberikan himpunan aturan produksi (<code>R1..Rn</code>) dan daftar fakta awal di Working Memory.",
      "<strong>Tugas A:</strong> Telusuri langkah <em>Forward Chaining</em> dari fakta awal untuk menemukan seluruh kesimpulan baru yang dapat diturunkan.",
      "<strong>Tugas B:</strong> Telusuri langkah <em>Backward Chaining</em> dari suatu target hipotesis untuk membuktikan apakah hipotesis tersebut bernilai benar berdasarkan fakta awal."
    ],
    steps: [
      "<strong>Langkah 1 (Forward Chaining - Inisialisasi):</strong> Tuliskan isi awal Working Memory (misal <code>WM = {A, B}</code>). Periksa aturan dari nomor terkecil (<code>R1</code> ke bawah) sesuai strategi <em>Rule Ordering</em>.",
      "<strong>Langkah 2 (Siklus Match - Resolve - Execute):</strong> Setiap kali semua premis aturan ada di WM dan aturan belum pernah ditembakkan (prinsip <em>Refraction</em>), tambahkan konklusinya ke WM.",
      "<strong>Langkah 3 (Backward Chaining - Goal Stack):</strong> Mulai dari target Goal $G$. Cari aturan yang bagian <code>THEN</code>-nya menghasilkan $G$. Jadikan seluruh premis <code>IF</code> aturan tersebut sebagai sub-goal baru.",
      "<strong>Langkah 4 (Verifikasi Basis Fakta):</strong> Sub-goal terbukti benar jika ada langsung di fakta awal atau dapat diturunkan dari aturan lain. Jika tidak ada di fakta awal dan tidak ada aturan penghasilnya, maka cabang gagal (atau sistem bertanya ke pengguna)."
    ],
    rubric: [
      "Menuliskan isi Working Memory pada setiap iterasi secara eksplisit (bukan hanya jawaban akhir).",
      "Mencantumkan nomor aturan yang dieksekusi secara berurutan (<code>R1 -> R3 -> ...</code>).",
      "Menerapkan prinsip Refraction agar aturan tidak dieksekusi berulang kali."
    ]
  },
  {
    id: "uas-q2",
    number: "Soal 2",
    topic: "Intro to NLP (5 Level Analisis Bahasa & Representasi)",
    moduleWeek: 10,
    simulatorId: "nlp",
    questionBullets: [
      "<strong>Konteks Soal:</strong> Diberikan beberapa kasus pemrosesan kalimat bahasa alami (misal kata ganti rujukan lintas kalimat, kalimat bermakna kontekstual/sarkasme, atau pemecahan struktur frasa).",
      "<strong>Tugas:</strong> Identifikasi level analisis NLP yang paling tepat (<em>Morphology, Syntax, Semantics, Pragmatics, Discourse</em>) beserta alasan teknisnya."
    ],
    steps: [
      "<strong>Morphology:</strong> Cek apakah kasus membahas bentuk kata dasar, imbuhan, <em>Stemming</em>, atau <em>Lemmatization</em>.",
      "<strong>Syntax:</strong> Cek apakah kasus membahas struktur tata bahasa, kelas kata (<em>POS Tagging</em>), atau pohon kalimat (<em>Parsing</em>).",
      "<strong>Semantics:</strong> Cek apakah kasus membahas arti harfiah kata/kalimat tunggal (misal disambiguasi arti kata <code>'bisa'</code>).",
      "<strong>Pragmatics:</strong> Cek apakah kasus membutuhkan konteks situasi, maksud tersembunyi, atau pengetahuan dunia nyata di luar teks harfiah.",
      "<strong>Discourse:</strong> Cek apakah kasus melibatkan hubungan antar-kalimat (misal <em>Coreference Resolution</em> kata ganti <code>'ia/mereka'</code> ke kalimat sebelumnya)."
    ],
    rubric: [
      "Menyebutkan nama level bahasa dengan tepat (ejaan teknis benar).",
      "Memberikan alasan pembeda yang jelas (khususnya batas antara Semantics, Pragmatics, dan Discourse)."
    ]
  },
  {
    id: "uas-q3",
    number: "Soal 3",
    topic: "Intro to NLP (Ambiguitas Sintaksis & Bilangan Catalan)",
    moduleWeek: 10,
    simulatorId: "nlp",
    questionBullets: [
      "<strong>Konteks Soal:</strong> Diberikan kalimat bahasa Inggris/Indonesia dengan beberapa <em>Prepositional Phrase</em> (PP) berantai, contoh pola: <em>'The man saw the dog with the telescope in the park...'</em>.",
      "<strong>Tugas:</strong> Jelaskan jenis ambiguitasnya (<em>Syntactic / Structural Ambiguity</em>), gambarkan kemungkinan penempelan pohon parse (<em>Parse Tree</em>), dan hitung jumlah variasi struktur menggunakan Bilangan Catalan."
    ],
    steps: [
      "<strong>Identifikasi Jenis Ambiguitas:</strong> Kalimat mengalami <em>Syntactic Ambiguity</em> (tepatnya <em>Prepositional Phrase Attachment Ambiguity</em>) karena satu PP dapat menempel ke <code>Verb Phrase (VP)</code> atau ke <code>Noun Phrase (NP)</code> sebelumnya.",
      "<strong>Rumus Bilangan Catalan:</strong> $$C_n = \\frac{1}{n+1} \\binom{2n}{n} = \\frac{(2n)!}{(n+1)! \\cdot n!}$$ (di mana $n$ adalah jumlah Prepositional Phrase yang menempel berurutan, dan $C_n$ adalah jumlah pohon parse berbeda).",
      "<strong>Nilai Cepat Tanpa Kalkulator:</strong> Untuk $n=1$ PP menghasilkan $C_1 = 2$ pohon; untuk $n=2$ PP menghasilkan $C_2 = \\frac{4!}{3!2!} = 5$ pohon; untuk $n=3$ PP menghasilkan $C_3 = \\frac{6!}{4!3!} = 14$ pohon.",
      "<strong>Contoh 2 Pohon ($n=1$):</strong> Pohon 1 menempelkan PP pada kata kerja (<em>saw ... with telescope</em> = melihat pakai teleskop); Pohon 2 menempelkan PP pada kata benda (<em>the dog with telescope</em> = anjing yang membawa teleskop)."
    ],
    rubric: [
      "Menyebutkan istilah <em>Syntactic Ambiguity</em> / <em>PP Attachment</em>.",
      "Menuliskan rumus Bilangan Catalan dan keterangan $n$ dengan benar.",
      "Memberikan interpretasi makna yang berbeda untuk tiap contoh Parse Tree."
    ]
  },
  {
    id: "uas-q4",
    number: "Soal 4",
    topic: "Machine Learning 1 (Decision Tree dengan Gini Index - Hitungan Tanpa Kalkulator)",
    moduleWeek: 11,
    simulatorId: "dtree",
    questionBullets: [
      "<strong>Konteks Soal (Dataset Hiking Habits, $N = 11$ baris):</strong> Atribut prediktor: <code>Weekend?</code> ($Y/N$), <code>Weather</code> ($S/R$), <code>Company?</code> ($Y/N$). Target kelas: <code>Hiking?</code> ($4\\text{ Yes}, 7\\text{ No}$).",
      "<strong>Tugas:</strong> Bangun Decision Tree lengkap menggunakan kriteria <strong>Gini Index</strong> dari Root Node hingga seluruh Leaf Node."
    ],
    steps: [
      "<strong>1. Gini Root ($N=11$, 4 Yes, 7 No):</strong> $$\\text{Gini}(D) = 1 - \\left(\\left(\\frac{4}{11}\\right)^2 + \\left(\\frac{7}{11}\\right)^2\\right) = 1 - \\frac{16 + 49}{121} = \\frac{56}{121} \\approx 0.4628$$ (di mana $4/11$ proporsi kelas Yes dan $7/11$ proporsi kelas No).",
      "<strong>2. Evaluasi Split Root (Pilih Weighted Gini Terkecil):</strong><br>- Atribut <code>Weekend?</code>: Cabang <code>N</code> (3 baris: <code>0Y, 3N</code>) memiliki $\\text{Gini}=0$; Cabang <code>Y</code> (8 baris: <code>4Y, 4N</code>) memiliki $\\text{Gini}=0.5$. Maka $\\text{Gini}_{\\text{Weekend}} = \\frac{3}{11}(0) + \\frac{8}{11}(0.5) = \\frac{4}{11} \\approx 0.3636$.<br>- Atribut <code>Weather</code>: $\\text{Gini}_{\\text{Weather}} \\approx 0.4182$.<br>- Atribut <code>Company?</code>: $\\text{Gini}_{\\text{Company}} \\approx 0.4481$.<br>- <strong>Keputusan Level 1 (Root):</strong> Pilih <code>Weekend?</code> karena $\\frac{4}{11}$ paling kecil! Cabang <code>Weekend = N</code> langsung menjadi <strong>Leaf = No</strong> (Gini $= 0$).",
      "<strong>3. Evaluasi Level 2 pada Cabang <code>Weekend = Y</code> ($8$ baris: <code>4Y, 4N</code>):</strong><br>- Uji <code>Weather</code>: Cabang <code>S</code> (4 baris: <code>3Y, 1N</code>) memiliki $\\text{Gini} = 1 - (\\frac{9}{16}+\\frac{1}{16}) = 0.375$; Cabang <code>R</code> (4 baris: <code>1Y, 3N</code>) memiliki $\\text{Gini} = 0.375$. Total $\\text{Gini}_{\\text{Weather}} = \\frac{4}{8}(0.375) + \\frac{4}{8}(0.375) = 0.3750$.<br>- Uji <code>Company?</code>: Total $\\text{Gini}_{\\text{Company}} = \\frac{7}{15} \\approx 0.4667$.<br>- <strong>Keputusan Level 2:</strong> Pilih <code>Weather</code> ($0.3750 < 0.4667$).",
      "<strong>4. Evaluasi Level 3 (Atribut tersisa <code>Company?</code>):</strong><br>- Pada <code>Weekend=Y, Weather=S</code>: Jika <code>Company=Y</code> (<code>2Y, 0N</code>) -> <strong>Leaf = Yes</strong> (Gini $0$); Jika <code>Company=N</code> (<code>1Y, 1N</code>) -> seri (Gini $0.5$, mayoritas/tie-break).<br>- Pada <code>Weekend=Y, Weather=R</code>: Jika <code>Company=N</code> (<code>0Y, 1N</code>) -> <strong>Leaf = No</strong> (Gini $0$); Jika <code>Company=Y</code> (<code>1Y, 2N</code>) -> <strong>Leaf = No</strong> (mayoritas 2 No)."
    ],
    rubric: [
      "Menghitung $\\text{Gini}(D)$ awal dan Weighted Gini setiap atribut kandidat di Root.",
      "Menghentikan cabang <code>Weekend = N</code> menjadi Leaf Node <code>No</code> karena sudah murni (Gini = 0).",
      "Menghitung ulang split hanya pada subset 8 baris untuk cabang <code>Weekend = Y</code> hingga terbentuk pohon lengkap."
    ]
  },
  {
    id: "uas-q5",
    number: "Soal 5",
    topic: "Machine Learning 2 (K-Means Clustering 2D - Hitungan Tanpa Kalkulator)",
    moduleWeek: 12,
    simulatorId: "kmeans",
    questionBullets: [
      "<strong>Konteks Soal ($n=6$ titik, $K=2$ klaster):</strong> Data: <code>Obs 1(1,4)</code>, <code>Obs 2(1,3)</code>, <code>Obs 3(0,4)</code>, <code>Obs 4(5,1)</code>, <code>Obs 5(6,2)</code>, <code>Obs 6(4,0)</code>.",
      "<strong>Inisialisasi:</strong> Centroid awal $\\boldsymbol{\\mu}_1^{(0)} = \\text{Obs 2}(1,3)$ dan $\\boldsymbol{\\mu}_2^{(0)} = \\text{Obs 5}(6,2)$.",
      "<strong>Tugas:</strong> Lakukan iterasi K-Means hingga konvergen (tuliskan jarak, keanggotaan klaster, update centroid, dan konvergensi)."
    ],
    steps: [
      "<strong>Trik Tanpa Kalkulator:</strong> Gunakan kuadrat jarak Euclidean $d^2 = (x - \\mu_x)^2 + (y - \\mu_y)^2$ (di mana $(x,y)$ koordinat titik dan $(\\mu_x, \\mu_y)$ koordinat centroid).",
      "<strong>Iterasi 1 - Assignment Step terhadap $\\boldsymbol{\\mu}_1^{(0)}=(1,3)$ vs $\\boldsymbol{\\mu}_2^{(0)}=(6,2)$:</strong><br>- <code>Obs 1(1,4)</code>: $d_1^2 = 0^2+1^2 = 1$, $d_2^2 = 5^2+2^2 = 29 \\rightarrow C_1$<br>- <code>Obs 2(1,3)</code>: $d_1^2 = 0$, $d_2^2 = 26 \\rightarrow C_1$<br>- <code>Obs 3(0,4)</code>: $d_1^2 = 1^2+1^2 = 2$, $d_2^2 = 6^2+2^2 = 40 \\rightarrow C_1$<br>- <code>Obs 4(5,1)</code>: $d_1^2 = 4^2+2^2 = 20$, $d_2^2 = 1^2+1^2 = 2 \\rightarrow C_2$<br>- <code>Obs 5(6,2)</code>: $d_1^2 = 26$, $d_2^2 = 0 \\rightarrow C_2$<br>- <code>Obs 6(4,0)</code>: $d_1^2 = 3^2+3^2 = 18$, $d_2^2 = 2^2+2^2 = 8 \\rightarrow C_2$",
      "<strong>Iterasi 1 - Update Centroid:</strong><br>- $C_1 = \\{\\text{Obs 1, Obs 2, Obs 3}\\}$: $\\boldsymbol{\\mu}_1^{(1)} = \\left(\\frac{1+1+0}{3}, \\frac{4+3+4}{3}\\right) = \\left(\\frac{2}{3}, \\frac{11}{3}\\right) \\approx (0.67, 3.67)$<br>- $C_2 = \\{\\text{Obs 4, Obs 5, Obs 6}\\}$: $\\boldsymbol{\\mu}_2^{(1)} = \\left(\\frac{5+6+4}{3}, \\frac{1+2+0}{3}\\right) = (5, 1)$",
      "<strong>Iterasi 2 - Cek Konvergensi & WCSS:</strong> Hitung jarak semua titik ke $\\boldsymbol{\\mu}_1^{(1)}$ dan $\\boldsymbol{\\mu}_2^{(1)}$. Tidak ada satu pun titik yang berpindah klaster ($C_1$ dan $C_2$ tetap sama) $\\rightarrow$ <strong>KONVERGEN!</strong> Nilai akhir $\\text{WCSS} = \\frac{4}{3} + 4 = \\frac{16}{3} \\approx 5.33$."
    ],
    rubric: [
      "Menunjukkan perhitungan jarak (atau $d^2$) untuk seluruh 6 titik pada Iterasi 1.",
      "Menghitung koordinat rata-rata centroid baru dengan tepat: $(2/3, 11/3)$ dan $(5, 1)$.",
      "Melakukan pemeriksaan Iterasi 2 untuk membuktikan tidak ada perubahan anggota klaster (konvergen)."
    ]
  }
];

window.KA_PRACTICE_CASES = [
  {
    id: "pc-01",
    badge: "Kembaran UAS Soal 1",
    moduleRef: "Minggu 8 - Expert System",
    title: "Diagnosa Gangguan Jaringan (Forward & Backward Chaining)",
    promptBullets: [
      "<strong>Aturan Produksi:</strong> <code>R1: IF Ping_Fail AND Kabel_Putus THEN Masalah_Fisik</code> | <code>R2: IF Masalah_Fisik THEN Ganti_Kabel</code> | <code>R3: IF Ping_Fail AND NOT Kabel_Putus THEN Cek_DNS</code> | <code>R4: IF Cek_DNS AND DNS_Timeout THEN Masalah_Server</code>.",
      "<strong>Fakta Awal:</strong> <code>WM = {Ping_Fail, DNS_Timeout}</code> (anggap <code>NOT Kabel_Putus</code> bernilai benar karena tidak ada kerusakan fisik).",
      "<strong>Pertanyaan:</strong> (a) Tunjukkan urutan rule yang ditembakkan pada Forward Chaining; (b) Jika goal adalah <code>Masalah_Server</code>, tunjukkan jejak Backward Chaining."
    ],
    hints: [
      "Hint 1: Cek setiap aturan mulai dari R1. Apakah semua premis R1 ada di fakta awal?",
      "Hint 2: Karena Kabel_Putus tidak ada, maka NOT Kabel_Putus terpenuhi untuk R3.",
      "Hint 3: Setelah R3 menghasilkan Cek_DNS, WM bertambah sehingga R4 kini bisa ditembakkan."
    ],
    solutionBullets: [
      "<strong>(a) Forward Chaining:</strong> Mulai <code>WM = {Ping_Fail, DNS_Timeout, NOT Kabel_Putus}</code> -> <code>R1</code> gagal -> <code>R3</code> tembak (tambah <code>Cek_DNS</code>) -> <code>R4</code> tembak (tambah <code>Masalah_Server</code>) -> Selesai.",
      "<strong>(b) Backward Chaining (Goal: Masalah_Server):</strong> Cari aturan penghasil <code>Masalah_Server</code> -> ketemu <code>R4</code> dengan sub-goal <code>Cek_DNS</code> & <code>DNS_Timeout</code> -> <code>DNS_Timeout</code> ada di fakta awal -> sub-goal <code>Cek_DNS</code> dicari di <code>R3</code> -> premis <code>R3</code> (<code>Ping_Fail</code> & <code>NOT Kabel_Putus</code>) terbukti di fakta awal -> <strong>Goal Terbukti!</strong>"
    ]
  },
  {
    id: "pc-02",
    badge: "Kasus Hitungan",
    moduleRef: "Minggu 9 - Fuzzy System",
    title: "Kontrol Kecepatan Kipas AC (Fuzzy Sugeno Orde-0)",
    promptBullets: [
      "<strong>Input Crisp:</strong> Suhu ruangan $x = 28^\\circ\\text{C}$.",
      "<strong>Fungsi Keanggotaan Suhu:</strong> <code>Hangat</code> segitiga $(20, 25, 30)$, <code>Panas</code> bahu kanan naik dari $25$ ke $30$ (bernilai $1$ untuk $x \\ge 30$).",
      "<strong>Aturan Sugeno:</strong> <code>R1: IF Suhu Hangat THEN Kipas = 40%</code> | <code>R2: IF Suhu Panas THEN Kipas = 80%</code>.",
      "<strong>Pertanyaan:</strong> Hitung nilai kecepatan kipas akhir $z^*$ tanpa kalkulator!"
    ],
    hints: [
      "Hint 1: Hitung derajat keanggotaan x=28 pada kurva Hangat (lereng turun dari b=25 ke c=30).",
      "Hint 2: Hitung derajat keanggotaan x=28 pada kurva Panas (lereng naik dari a=25 ke b=30).",
      "Hint 3: Masukkan ke rumus Weighted Average Sugeno: (a1*z1 + a2*z2) / (a1 + a2)."
    ],
    solutionBullets: [
      "<strong>1. Fuzzification ($x=28$):</strong> $\\mu_{\\text{Hangat}}(28) = \\frac{30 - 28}{30 - 25} = \\frac{2}{5} = 0.4$; $\\mu_{\\text{Panas}}(28) = \\frac{28 - 25}{30 - 25} = \\frac{3}{5} = 0.6$.",
      "<strong>2. Firing Strength:</strong> $\\alpha_1 = 0.4$ ($z_1 = 40$), $\\alpha_2 = 0.6$ ($z_2 = 80$).",
      "<strong>3. Defuzzifikasi Sugeno:</strong> $$z^* = \\frac{(0.4 \\times 40) + (0.6 \\times 80)}{0.4 + 0.6} = \\frac{16 + 48}{1.0} = 64\\%$$ (di mana $z^*$ adalah kecepatan kipas output crisp)."
    ]
  },
  {
    id: "pc-03",
    badge: "Kembaran UAS Soal 2 & 3",
    moduleRef: "Minggu 10 - Intro to NLP",
    title: "Analisis Ambiguitas & Level Bahasa pada Kalimat Berita",
    promptBullets: [
      "<strong>Kalimat Uji:</strong> <em>'Polisi menangkap pencuri dengan teropong di atas gedung.'</em>",
      "<strong>Pertanyaan:</strong> (a) Sebutkan jenis ambiguitas dan ada berapa kemungkinan Parse Tree berdasarkan jumlah PP; (b) Jelaskan mengapa sistem perlu <em>Discourse Analysis</em> jika kalimat berikutnya berbunyi <em>'Ia langsung memborgolnya.'</em>"
    ],
    hints: [
      "Hint 1: Hitung jumlah Prepositional Phrase (PP): 'dengan teropong' (PP1) dan 'di atas gedung' (PP2).",
      "Hint 2: Gunakan Bilangan Catalan C_2 untuk 2 PP berurutan.",
      "Hint 3: Fokus pada kata ganti 'Ia' dan '-nya' yang harus dirujuk ke entitas kalimat sebelumnya."
    ],
    solutionBullets: [
      "<strong>(a) Syntactic Ambiguity (PP Attachment):</strong> Terdapat $n=2$ PP (<code>dengan teropong</code>, <code>di atas gedung</code>). Menggunakan Bilangan Catalan $C_2 = \\frac{4!}{3! \\cdot 2!} = 5$ kemungkinan Parse Tree berbeda (misal polisi memakai teropong vs pencuri membawa teropong).",
      "<strong>(b) Discourse Analysis (Coreference Resolution):</strong> Kata ganti <code>'Ia'</code> dan <code>'-nya'</code> tidak bisa dipecahkan hanya dalam satu kalimat terisolasi; sistem harus melihat kalimat sebelumnya untuk memetakan <code>Ia -> Polisi</code> dan <code>-nya -> pencuri</code>."
    ]
  },
  {
    id: "pc-04",
    badge: "Kembaran UAS Soal 4",
    moduleRef: "Minggu 11 - Machine Learning 1",
    title: "Decision Tree Gini Index: Persetujuan Kredit ($N=6$)",
    promptBullets: [
      "<strong>Dataset ($N=6$, Target <code>Lulus</code>: 3 Ya, 3 Tidak):</strong><br>1. <code>Gaji=Tinggi, Rumah=Ya -> Ya</code> | 2. <code>Gaji=Tinggi, Rumah=Tidak -> Ya</code> | 3. <code>Gaji=Tinggi, Rumah=Tidak -> Ya</code><br>4. <code>Gaji=Rendah, Rumah=Ya -> Tidak</code> | 5. <code>Gaji=Rendah, Rumah=Tidak -> Tidak</code> | 6. <code>Gaji=Rendah, Rumah=Ya -> Tidak</code>",
      "<strong>Pertanyaan:</strong> Hitung Gini Root dan Weighted Gini masing-masing atribut, lalu tentukan atribut Root Node!"
    ],
    hints: [
      "Hint 1: Root punya 3 Ya dan 3 Tidak (50:50), jadi Gini(D) = 0.5.",
      "Hint 2: Cek cabang Gaji=Tinggi (semuanya Ya!) dan Gaji=Rendah (semuanya Tidak!).",
      "Hint 3: Bandingkan Weighted Gini Gaji vs Rumah."
    ],
    solutionBullets: [
      "<strong>1. Gini Root:</strong> $1 - (0.5^2 + 0.5^2) = 0.5$.",
      "<strong>2. Split <code>Gaji</code>:</strong> Cabang <code>Tinggi</code> (3 Ya, 0 Tidak) $\\rightarrow \\text{Gini} = 0$; Cabang <code>Rendah</code> (0 Ya, 3 Tidak) $\\rightarrow \\text{Gini} = 0$. Weighted Gini $= 0$ (Pemisahan sempurna!).",
      "<strong>3. Split <code>Rumah</code>:</strong> Cabang <code>Ya</code> (1 Ya, 2 Tidak) $\\rightarrow \\text{Gini} = 4/9 \\approx 0.444$; Cabang <code>Tidak</code> (2 Ya, 1 Tidak) $\\rightarrow \\text{Gini} = 4/9$. Weighted Gini $= 0.444$.",
      "<strong>Kesimpulan:</strong> Pilih <code>Gaji</code> sebagai Root Node (Gini $= 0 < 0.444$), dan kedua cabangnya langsung menjadi Leaf Node."
    ]
  },
  {
    id: "pc-05",
    badge: "Kembaran UAS Soal 5",
    moduleRef: "Minggu 12 - Machine Learning 2",
    title: "Simulasi K-Means 2D ($N=4$, $K=2$) Tanpa Kalkulator",
    promptBullets: [
      "<strong>Titik Data:</strong> $A(0,0)$, $B(0,2)$, $C(4,0)$, $D(4,2)$.",
      "<strong>Centroid Awal (Sengaja Terjebak):</strong> $\\boldsymbol{\\mu}_1^{(0)} = (0,0)$ dan $\\boldsymbol{\\mu}_2^{(0)} = (0,2)$.",
      "<strong>Pertanyaan:</strong> Jalankan iterasi K-Means hingga konvergen dan perhatikan bagaimana centroid bergeser!"
    ],
    hints: [
      "Hint 1: Pada Iterasi 1, titik C(4,0) lebih dekat ke (0,0) daripada (0,2), sedangkan D(4,2) lebih dekat ke (0,2).",
      "Hint 2: Hitung rata-rata baru C1={A, C} dan C2={B, D}.",
      "Hint 3: Cek Iterasi 2: apakah ada titik yang pindah klaster?"
    ],
    solutionBullets: [
      "<strong>Iterasi 1 Assignment:</strong> $A(0,0)$ & $C(4,0)$ masuk $C_1$ (jarak kuadrat ke $\\mu_1$ lebih kecil: $0 < 4$ dan $16 < 20$); $B(0,2)$ & $D(4,2)$ masuk $C_2$.",
      "<strong>Iterasi 1 Update Centroid:</strong> $\\boldsymbol{\\mu}_1^{(1)} = (2, 0)$ dan $\\boldsymbol{\\mu}_2^{(1)} = (2, 2)$.",
      "<strong>Iterasi 2 Cek Konvergensi:</strong> $A, C$ tetap lebih dekat ke $(2,0)$ ($d^2=4 < 8$); $B, D$ tetap lebih dekat ke $(2,2)$. <strong>Konvergen!</strong> (Catatan: ini contoh local optimum akibat inisialisasi awal vertikal)."
    ]
  },
  {
    id: "pc-06",
    badge: "Kasus Evaluasi Model",
    moduleRef: "Minggu 11 - Confusion Matrix",
    title: "Memilih Metrik Terbaik untuk Deteksi Kanker",
    promptBullets: [
      "<strong>Skenario:</strong> Dari 100 pasien, model mendiagnosis: $TP = 8$, $FN = 2$, $FP = 10$, $TN = 80$.",
      "<strong>Pertanyaan:</strong> Hitung Accuracy, Precision, Recall, dan jelaskan metrik mana yang paling kritis untuk kasus medis ini."
    ],
    hints: [
      "Hint 1: Accuracy = (TP+TN)/100.",
      "Hint 2: Precision = TP/(TP+FP) dan Recall = TP/(TP+FN).",
      "Hint 3: Pikirkan risiko jika pasien sakit kanker (Aktual Positif) malah diprediksi sehat (FN)."
    ],
    solutionBullets: [
      "<strong>Perhitungan:</strong> $\\text{Accuracy} = \\frac{88}{100} = 88\\%$; $\\text{Precision} = \\frac{8}{8+10} = \\frac{4}{9} \\approx 44.4\\%$; $\\text{Recall} = \\frac{8}{8+2} = 80\\%$.",
      "<strong>Metrik Kritis:</strong> <strong>Recall (Sensitivity)</strong> paling kritis karena False Negative (pasien kanker dianggap sehat) berakibat fatal/mengancam nyawa."
    ]
  },
  {
    id: "pc-07",
    badge: "Kasus Konsep",
    moduleRef: "Minggu 13 - Pattern Recognition",
    title: "Merancang Sistem Pengenalan Plat Nomor Otomatis (ANPR)",
    promptBullets: [
      "<strong>Skenario:</strong> Kamera gerbang tol merekam foto kendaraan saat hujan dan malam hari untuk membaca huruf/angka plat nomor.",
      "<strong>Pertanyaan:</strong> Petakan langkah konkret pada tahap <em>Preprocessing</em>, <em>Feature Extraction</em>, dan bahaya <em>Curse of Dimensionality</em> jika seluruh piksel mentah langsung dimasukkan ke classifier."
    ],
    hints: [
      "Hint 1: Preprocessing menangani noise hujan, kontras gelap, dan memotong area plat (segmentasi).",
      "Hint 2: Feature Extraction mengubah citra karakter menjadi fitur tepi/gradien (misal HOG) atau proyeksi.",
      "Hint 3: Jika citra 100x100 piksel langsung dipakai, dimensinya 10.000 fitur!"
    ],
    solutionBullets: [
      "<strong>Preprocessing:</strong> Grayscale conversion, noise filtering (Gaussian/Median filter untuk titik hujan), contrast enhancement (histogram equalization), serta lokalisasi/segmentasi tiap karakter plat.",
      "<strong>Feature Extraction:</strong> Mengubah potongan karakter menjadi vektor fitur kompak (misal HOG atau PCA) agar tahan variasi pencahayaan.",
      "<strong>Curse of Dimensionality:</strong> Memasukkan ribuan piksel mentah tanpa ekstraksi fitur membuat ruang fitur terlalu jarang sehingga model butuh data latih sangat masif dan mudah overfitting."
    ]
  },
  {
    id: "pc-08",
    badge: "Kasus Etika UGM",
    moduleRef: "Minggu 14 - AI Ethics",
    title: "Audit Etika Penggunaan GenAI untuk Tugas Akhir",
    promptBullets: [
      "<strong>Skenario:</strong> Seorang mahasiswa memakai LLM untuk merangkum jurnal rahasia mitra industri, membuat draf bab tinjauan pustaka, dan langsung mengumpulkan hasilnya tanpa pengecekan sitasi.",
      "<strong>Pertanyaan:</strong> Identifikasi 3 pelanggaran etika AI dan Pedoman GenAI UGM dalam skenario tersebut."
    ],
    hints: [
      "Hint 1: Perhatikan data yang diunggah ke LLM publik ('jurnal rahasia mitra').",
      "Hint 2: Perhatikan sitasi tanpa pengecekan (risiko halusinasi).",
      "Hint 3: Perhatikan pengumpulan draf tanpa deklarasi (plagiarisme & kurang transparansi)."
    ],
    solutionBullets: [
      "<strong>1. Pelanggaran Privasi & Kerahasiaan Data:</strong> Mengunggah dokumen rahasia mitra ke platform GenAI publik melanggar tata kelola data dan kerahasiaan.",
      "<strong>2. Pelanggaran Kejujuran Akademik (Transparansi):</strong> Mengumpulkan draf AI sebagai karya murni tanpa deklarasi penggunaan GenAI.",
      "<strong>3. Kelalaian Verifikasi (Risiko Halusinasi):</strong> Tidak memeriksa kebenaran sitasi sehingga berpotensi menyebarkan referensi fiktif/palsu yang tetap menjadi tanggung jawab penuh penulis."
    ]
  }
];

window.KA_QUIZ_QUESTIONS = [
  // Week 8: Expert System (5 soal)
  {
    id: "q01",
    week: 8,
    question: "Komponen Expert System yang berfungsi menyimpan fakta kasus aktif yang terus bertambah selama sesi konsultasi berlangsung adalah...",
    options: ["Knowledge Base", "Working Memory", "Explanation Facility", "Knowledge Acquisition"],
    answerIndex: 1,
    explanation: "Working Memory menyimpan fakta dinamis kasus aktif (fakta awal + hasil inferensi), sedangkan Knowledge Base menyimpan aturan statis IF-THEN.",
    slideRef: "Minggu 8, Slide 6"
  },
  {
    id: "q02",
    week: 8,
    question: "Penalaran Forward Chaining paling tepat digambarkan sebagai pendekatan...",
    options: ["Top-down dan Goal-driven", "Bottom-up dan Data-driven", "Unsupervised dan Density-based", "Top-down dan Probabilistic"],
    answerIndex: 1,
    explanation: "Forward Chaining dimulai dari fakta awal (data) untuk menurunkan konklusi secara bottom-up.",
    slideRef: "Minggu 8, Slide 18"
  },
  {
    id: "q03",
    week: 8,
    question: "Strategi Conflict Resolution yang mencegah aturan yang sama dieksekusi berulang kali dengan fakta yang sama disebut...",
    options: ["Recency", "Specificity", "Refraction", "Rule Ordering"],
    answerIndex: 2,
    explanation: "Refraction memastikan aturan yang sudah ditembakkan dengan fakta identik tidak dieksekusi ulang agar tidak terjadi infinite loop.",
    slideRef: "Minggu 8, Slide 31"
  },
  {
    id: "q04",
    week: 8,
    question: "Dua aturan independen mendukung hipotesis yang sama dengan nilai CF1 = 0.6 dan CF2 = 0.5. Berapa nilai CF kombinasinya?",
    options: ["0.55", "0.80", "0.85", "1.10"],
    answerIndex: 1,
    explanation: "CF_combine = 0.6 + 0.5 * (1 - 0.6) = 0.6 + 0.2 = 0.80.",
    slideRef: "Minggu 8, Slide 32"
  },
  {
    id: "q05",
    week: 8,
    question: "Fitur Explanation Facility dalam Sistem Pakar menjawab pertanyaan 'Why?' dari pengguna untuk menjelaskan...",
    options: ["Mengapa sistem menanyakan fakta tertentu", "Bagaimana cara menginstal sistem", "Berapa ukuran Working Memory", "Siapa pembuat aturan IF-THEN"],
    answerIndex: 0,
    explanation: "Pertanyaan 'Why?' menjelaskan alasan sistem meminta fakta tertentu (untuk membuktikan aturan apa), sedangkan 'How?' menjelaskan alur kesimpulan akhir.",
    slideRef: "Minggu 8, Slide 6"
  },
  // Week 9: Fuzzy System (5 soal)
  {
    id: "q06",
    week: 9,
    question: "Diketahui fungsi keanggotaan segitiga dengan parameter (a=10, b=20, c=30). Berapakah derajat keanggotaan untuk x = 25?",
    options: ["0.25", "0.50", "0.75", "1.00"],
    answerIndex: 1,
    explanation: "x = 25 berada di lereng turun [20, 30], sehingga mu(25) = (30 - 25) / (30 - 20) = 5 / 10 = 0.50.",
    slideRef: "Minggu 9, Slide 13"
  },
  {
    id: "q07",
    week: 9,
    question: "Jika mu_A(x) = 0.7 dan mu_B(y) = 0.3, maka nilai aturan 'IF A AND B' menggunakan operator standar fuzzy adalah...",
    options: ["0.21", "0.30", "0.50", "0.70"],
    answerIndex: 1,
    explanation: "Operator fuzzy AND menggunakan fungsi min(0.7, 0.3) = 0.30.",
    slideRef: "Minggu 9, Slide 15"
  },
  {
    id: "q08",
    week: 9,
    question: "Urutan tahapan yang benar dalam Fuzzy Inference System (FIS) Mamdani adalah...",
    options: [
      "Defuzzification -> Rule Evaluation -> Aggregation -> Fuzzification",
      "Fuzzification -> Rule Evaluation -> Aggregation -> Defuzzification",
      "Aggregation -> Fuzzification -> Defuzzification -> Rule Evaluation",
      "Fuzzification -> Defuzzification -> Rule Evaluation -> Aggregation"
    ],
    answerIndex: 1,
    explanation: "FIS selalu dimulai dari Fuzzification (crisp ke fuzzy), Rule Evaluation, Aggregation, dan diakhiri Defuzzification (fuzzy ke crisp).",
    slideRef: "Minggu 9, Slide 19"
  },
  {
    id: "q09",
    week: 9,
    question: "Perbedaan utama antara metode Fuzzy Sugeno dan Mamdani terletak pada bagian...",
    options: ["Proses Fuzzification input", "Operator AND pada premis", "Bentuk konsekuen (THEN) aturan", "Penggunaan variabel linguistik pada input"],
    answerIndex: 2,
    explanation: "Pada Mamdani bagian THEN berupa himpunan fuzzy, sedangkan pada Sugeno bagian THEN berupa konstanta atau fungsi linear.",
    slideRef: "Minggu 9, Slide 50"
  },
  {
    id: "q10",
    week: 9,
    question: "Pada sistem Sugeno dengan 2 aturan aktif: alpha1 = 0.4 (z1 = 10) dan alpha2 = 0.6 (z2 = 20). Berapakah output crisp z*?",
    options: ["15", "16", "18", "30"],
    answerIndex: 1,
    explanation: "Weighted Average = (0.4*10 + 0.6*20) / (0.4 + 0.6) = (4 + 12) / 1.0 = 16.",
    slideRef: "Minggu 9, Slide 46"
  },
  // Week 10: Intro to NLP (5 soal)
  {
    id: "q11",
    week: 10,
    question: "Level analisis NLP yang bertugas menentukan rujukan kata ganti ('ia', 'mereka') lintas kalimat dalam suatu paragraf adalah...",
    options: ["Morphology", "Syntax", "Semantics", "Discourse"],
    answerIndex: 3,
    explanation: "Discourse analysis menangani koherensi dan keterkaitan lintas kalimat termasuk Coreference Resolution.",
    slideRef: "Minggu 10, Slide 11 & 28"
  },
  {
    id: "q12",
    week: 10,
    question: "Berdasarkan rumus Bilangan Catalan, kalimat dengan 3 Prepositional Phrase (n = 3) berantai memiliki berapa banyak kemungkinan Parse Tree?",
    options: ["5", "9", "14", "42"],
    answerIndex: 2,
    explanation: "C_3 = 6! / (4! * 3!) = 720 / (24 * 6) = 14 pohon parse.",
    slideRef: "Minggu 10, Slide 38"
  },
  {
    id: "q13",
    week: 10,
    question: "Proses mengembalikan kata 'running' atau 'better' ke bentuk kata dasar kamus yang valid secara tata bahasa disebut...",
    options: ["Tokenization", "Lemmatization", "Stemming", "POS Tagging"],
    answerIndex: 1,
    explanation: "Lemmatization menggunakan kamus dan analisis morfologi untuk menghasilkan kata dasar valid (lemma), berbeda dengan Stemming yang memotong akhiran secara heuristik.",
    slideRef: "Minggu 10, Slide 26"
  },
  {
    id: "q14",
    week: 10,
    question: "Jika sebuah kata muncul di seluruh dokumen dalam korpus (DF(t) = N), maka nilai bobot TF-IDF kata tersebut adalah...",
    options: ["Tak hingga", "1", "0", "Sama dengan nilai TF(t, d)"],
    answerIndex: 2,
    explanation: "IDF = log(N / DF(t)) = log(1) = 0, sehingga TF * 0 = 0 (kata dianggap tidak membedakan antar dokumen).",
    slideRef: "Minggu 10, Slide 59"
  },
  {
    id: "q15",
    week: 10,
    question: "Kalimat 'Saya mendengar kabar itu di stasiun kemarin' mengandung kata 'kabar' dan struktur jelas, tetapi jika seseorang berkata 'Panas sekali di sini' dengan maksud menyuruh membuka jendela, analisis ini masuk ke level...",
    options: ["Syntax", "Semantics", "Pragmatics", "Morphology"],
    answerIndex: 2,
    explanation: "Pragmatics mempelajari makna tersirat berdasarkan konteks situasi dan niat pembicara.",
    slideRef: "Minggu 10, Slide 28"
  },
  // Week 11: Machine Learning 1 (5 soal)
  {
    id: "q16",
    week: 11,
    question: "Jika sebuah node pada Decision Tree berisi 2 sampel kelas Yes dan 2 sampel kelas No, berapakah nilai Gini Impurity node tersebut?",
    options: ["0.00", "0.25", "0.50", "1.00"],
    answerIndex: 2,
    explanation: "Gini = 1 - ((2/4)^2 + (2/4)^2) = 1 - (0.25 + 0.25) = 0.50. (Catatan: PPT Slide 85 memiliki typo 0.25, nilai benar adalah 0.50).",
    slideRef: "Minggu 11, Slide 83"
  },
  {
    id: "q17",
    week: 11,
    question: "Dalam pemilihan atribut pemisah terbaik pada algoritma CART (Gini Index), kita memilih atribut yang menghasilkan...",
    options: ["Weighted Gini paling besar", "Weighted Gini paling kecil", "Jumlah cabang paling banyak", "Nilai Entropy paling besar"],
    answerIndex: 1,
    explanation: "Semakin kecil Gini Impurity, semakin murni subset anaknya. Jadi pilih Weighted Gini terkecil.",
    slideRef: "Minggu 11, Slide 82"
  },
  {
    id: "q18",
    week: 11,
    question: "Model klasifikasi memiliki akurasi 99% pada data latih, namun hanya 61% pada data uji. Kondisi ini disebut...",
    options: ["Underfitting (High Bias)", "Overfitting (High Variance)", "Optimal Fit", "Data Leakage Free"],
    answerIndex: 1,
    explanation: "Performa sangat tinggi di training tetapi anjlok di test menandakan model menghafal noise data latih (Overfitting).",
    slideRef: "Minggu 11, Slide 31"
  },
  {
    id: "q19",
    week: 11,
    question: "Mengapa fitur numerik wajib dinormalisasi (Feature Scaling) sebelum menjalankan algoritma K-NN?",
    options: [
      "Agar jumlah kelas menjadi seimbang",
      "Agar fitur berskala besar tidak mendominasi perhitungan jarak Euclidean",
      "Agar Decision Tree menjadi lebih dangkal",
      "Agar nilai K bisa dipilih genap"
    ],
    answerIndex: 1,
    explanation: "K-NN bergantung pada jarak; fitur dengan rentang besar (misal jutaan) akan mendominasi fitur berskala kecil (misal satuan).",
    slideRef: "Minggu 11, Slide 34 & 40"
  },
  {
    id: "q20",
    week: 11,
    question: "Pada deteksi penipuan transaksi atau diagnosa penyakit kritis di mana False Negative sangat berbahaya, metrik yang paling diprioritaskan adalah...",
    options: ["Specificity", "Recall (Sensitivity)", "True Negative Rate", "Support"],
    answerIndex: 1,
    explanation: "Recall = TP / (TP + FN) memastikan kasus positif yang benar-benar terjadi tidak terlewatkan (meminimalkan FN).",
    slideRef: "Minggu 11, Slide 94"
  },
  // Week 12: Machine Learning 2 (5 soal)
  {
    id: "q21",
    week: 12,
    question: "Saat menentukan titik terdekat ke centroid secara manual tanpa kalkulator pada K-Means, langkah tercepat yang tetap akurat secara matematis adalah membandingkan...",
    options: ["Jarak Manhattan", "Kuadrat jarak Euclidean (d^2) tanpa menarik akar", "Nilai logaritma jarak", "Rata-rata koordinat"],
    answerIndex: 1,
    explanation: "Fungsi akar kuadrat bersifat monoton naik, sehingga urutan jarak terkecil dengan d^2 selalu identik dengan d.",
    slideRef: "Minggu 12, Slide 20"
  },
  {
    id: "q22",
    week: 12,
    question: "Titik-titik berikut masuk ke klaster C1: (1, 4), (1, 3), dan (0, 4). Berapakah koordinat centroid baru untuk C1?",
    options: ["(1, 3)", "(0.67, 3.67)", "(2, 11)", "(1, 4)"],
    answerIndex: 1,
    explanation: "Rata-rata x = (1+1+0)/3 = 2/3 = 0.67; rata-rata y = (4+3+4)/3 = 11/3 = 3.67.",
    slideRef: "Minggu 12, Slide 23"
  },
  {
    id: "q23",
    week: 12,
    question: "Algoritma clustering yang mampu menemukan klaster berbentuk non-bulat (seperti bulan sabit) sekaligus menandai outlier sebagai Noise adalah...",
    options: ["K-Means", "DBSCAN", "Single-variable Regression", "Linear Discriminant"],
    answerIndex: 1,
    explanation: "DBSCAN berbasis kepadatan (eps dan MinPts) sehingga bebas bentuk dan otomatis memisahkan titik berkerapatan rendah sebagai Noise.",
    slideRef: "Minggu 12, Slide 67 & 75"
  },
  {
    id: "q24",
    week: 12,
    question: "Pada Hierarchical Clustering, diagram berbentuk pohon yang memvisualisasikan urutan penggabungan atau pemecahan klaster disebut...",
    options: ["Confusion Matrix", "Dendrogram", "Scatter Plot", "Parse Tree"],
    answerIndex: 1,
    explanation: "Dendrogram menunjukkan hierarki penggabungan klaster dan jarak antar-klaster untuk menentukan pemotongan jumlah klaster.",
    slideRef: "Minggu 12, Slide 48"
  },
  {
    id: "q25",
    week: 12,
    question: "Nilai parameter orde p pada Minkowski Distance yang menghasilkan Manhattan Distance adalah...",
    options: ["p = 0", "p = 1", "p = 2", "p = tak hingga"],
    answerIndex: 1,
    explanation: "Minkowski dengan p=1 menghasilkan jumlah selisih mutlak (Manhattan), sedangkan p=2 menghasilkan Euclidean.",
    slideRef: "Minggu 12, Slide 38"
  },
  // Week 13: Pattern Recognition (5 soal)
  {
    id: "q26",
    week: 13,
    question: "Perbedaan mendasar antara Feature Extraction dan Feature Selection dalam pipeline Pattern Recognition adalah...",
    options: [
      "Feature Extraction hanya memilih fitur asli, Feature Selection membuat fitur baru",
      "Feature Extraction mentransformasi/membuat fitur baru, Feature Selection memilih subset fitur asli",
      "Keduanya dilakukan sebelum tahap Data Acquisition",
      "Feature Selection hanya digunakan untuk data audio"
    ],
    answerIndex: 1,
    explanation: "Feature Extraction (seperti PCA/HOG) menciptakan fitur baru hasil transformasi, sedangkan Feature Selection memilih sebagian fitur asli terbaik.",
    slideRef: "Minggu 13, Slide 35"
  },
  {
    id: "q27",
    week: 13,
    question: "Fenomena di mana bertambahnya jumlah dimensi fitur secara drastis membuat ruang fitur menjadi sangat jarang (sparse) dan membutuhkan data latih eksponensial disebut...",
    options: ["Rule Explosion", "Curse of Dimensionality", "Vanishing Gradient", "Mode Collapse"],
    answerIndex: 1,
    explanation: "Curse of Dimensionality diatasi dengan reduksi dimensi (PCA) atau Feature Selection.",
    slideRef: "Minggu 13, Slide 36"
  },
  {
    id: "q28",
    week: 13,
    question: "Pendekatan Pattern Recognition yang mengurai pola kompleks menjadi komponen primitif dan aturan tata bahasanya (seperti struktur sidik jari) adalah pendekatan...",
    options: ["Template Matching", "Statistical Approach", "Syntactic / Structural Approach", "K-Means Clustering"],
    answerIndex: 2,
    explanation: "Syntactic/Structural Approach memodelkan pola berdasarkan komponen primitif dan relasi strukturalnya.",
    slideRef: "Minggu 13, Slide 48"
  },
  {
    id: "q29",
    week: 13,
    question: "Urutan alur klasik sistem Pattern Recognition yang benar adalah...",
    options: [
      "Acquisition -> Classification -> Preprocessing -> Feature Extraction",
      "Acquisition -> Preprocessing -> Feature Extraction -> Classification -> Post-processing",
      "Preprocessing -> Acquisition -> Post-processing -> Feature Extraction",
      "Classification -> Feature Selection -> Acquisition -> Preprocessing"
    ],
    answerIndex: 1,
    explanation: "Data diambil (Acquisition), dibersihkan (Preprocessing), diambil cirinya (Feature Extraction), diklasifikasi, lalu diperhalus (Post-processing).",
    slideRef: "Minggu 13, Slide 6"
  },
  {
    id: "q30",
    week: 13,
    question: "Dalam Bayesian Decision Rule, jika probabilitas evidence P(x) sama untuk semua kelas, keputusan kelas optimal ditentukan oleh nilai terbesar dari...",
    options: ["P(x | omega_i) * P(omega_i)", "P(x) saja", "1 - P(omega_i)", "P(omega_i) / P(x)"],
    answerIndex: 0,
    explanation: "Posterior P(omega_i | x) sebanding dengan hasil kali Likelihood P(x | omega_i) dan Prior P(omega_i).",
    slideRef: "Minggu 13, Slide 55"
  },
  // Week 14: AI Ethics & Research Trend (5 soal)
  {
    id: "q31",
    week: 14,
    question: "Menurut Pedoman Penggunaan Generative AI di UGM, pihak yang memegang tanggung jawab penuh atas kebenaran ilmiah dan orisinalitas karya akademik adalah...",
    options: ["Penyedia model AI (OpenAI/Google)", "Penulis / Mahasiswa / Peneliti manusia", "Sistem detektor plagiarisme", "Server komputasi kampus"],
    answerIndex: 1,
    explanation: "GenAI hanya alat bantu (assistive tool); penulis manusia wajib memverifikasi fakta/sitasi dan bertanggung jawab penuh atas karya akhirnya.",
    slideRef: "Minggu 14, Slide 22 & 23"
  },
  {
    id: "q32",
    week: 14,
    question: "Tindakan wajib saat mahasiswa menggunakan bantuan GenAI untuk menyunting bahasa atau membantu brainstorming riset sesuai pedoman UGM adalah...",
    options: [
      "Menyembunyikan penggunaan agar terlihat asli",
      "Mendeklarasikan secara transparan tool dan bagian yang dibantu AI",
      "Menjadikan ChatGPT sebagai penulis pendamping (co-author)",
      "Mengunggah seluruh data rahasia penelitian ke chatbot publik"
    ],
    answerIndex: 1,
    explanation: "Transparansi dan deklarasi penggunaan AI adalah pilar kejujuran akademik di UGM.",
    slideRef: "Minggu 14, Slide 22"
  },
  {
    id: "q33",
    week: 14,
    question: "Mengapa Explainable AI (XAI) sangat krusial diterapkan pada sistem AI bidang kesehatan dan hukum?",
    options: [
      "Agar ukuran file model menjadi lebih kecil",
      "Agar keputusan model black-box dapat dipahami, diaudit, dan dipertanggungjawabkan manusia",
      "Agar model tidak perlu menggunakan data latih",
      "Agar model selalu menghasilkan akurasi 100%"
    ],
    answerIndex: 1,
    explanation: "XAI membuka transparansi alasan di balik prediksi model demi akuntabilitas dan kepercayaan di domain berisiko tinggi.",
    slideRef: "Minggu 14, Slide 4 & 24"
  },
  {
    id: "q34",
    week: 14,
    question: "Penyebab paling umum terjadinya Algorithmic Bias dalam model Machine Learning adalah...",
    options: [
      "CPU komputer yang terlalu lambat",
      "Data latih historis yang tidak representatif atau mengandung bias manusia",
      "Penggunaan bahasa pemrograman Python",
      "Model menggunakan terlalu banyak lapisan XAI"
    ],
    answerIndex: 1,
    explanation: "Prinsip 'garbage in, bias out': model mempelajari pola ketimpangan yang ada di dalam data historisnya.",
    slideRef: "Minggu 14, Slide 6"
  },
  {
    id: "q35",
    week: 14,
    question: "Teknik RAG (Retrieval-Augmented Generation) dalam tren riset LLM bertujuan utama untuk...",
    options: [
      "Menghapus seluruh parameter neural network",
      "Menekan halusinasi dengan menyuntikkan fakta dari dokumen eksternal terpercaya saat inferensi",
      "Mengubah gambar menjadi teks secara acak",
      "Memperbesar bias algoritmik pada data latih"
    ],
    answerIndex: 1,
    explanation: "RAG mengambil konteks faktual terbaru dari basis dokumen eksternal sebelum LLM menyusun jawaban.",
    slideRef: "Minggu 14, Slide 24"
  }
];
