# PRD: Aplikasi Web Belajar Kebut 1/2 Malam UAS Kecerdasan Artifisial (MII212401 UGM)

**Versi Dokumen**: 1.0  
**Direktori Proyek Target**: `/Users/janupasha/Downloads/ANTIGRAVITY/jarkom/kecerdasan-artifisial/`  
**Dokumen Desain Terkait**: `DESIGN.md`  
**Stack Target**: Static `HTML5 + CSS3 + Vanilla JS + KaTeX 0.16.11` (berjalan lokal langsung tanpa dependensi server atau build rumit, aman terpisah dari web Jaringan Komputer).

---

## 1. Sumber Materi Wajib & Pemetaan Berkas PDF

Seluruh materi, definisi, istilah teknis, diagram, dan angka latihan di aplikasi web bersumber langsung dari 8 berkas PDF berikut:

1. **Week 8 (`media_1796830837835_2266c539.pdf`, 44 slide)**: *Architecture and Components of Expert System* (Faizah, UGM).
2. **Week 9 (`media_1796830837835_95e828e7.pdf`, 55 slide)**: *Fuzzy System* (Faizah, UGM).
3. **Week 10 (`media_1796830837842_4121c02f.pdf`, 107 slide)**: *Introduction to NLP* (Faizah, UGM).
4. **Week 11 (`media_1796830837846_e775d036.pdf`, 98 slide)**: *Machine Learning (1): Supervised Learning, K-NN, Decision Tree, Evaluation* (Faizah, UGM).
5. **Week 12 (`media_1796830837835_428369ac.pdf`, 76 slide)**: *Machine Learning (2): Clustering, K-Means, Evaluation Metrics, DBSCAN, Hierarchical* (Faizah, UGM).
6. **Week 13 (`media_1796830837843_efb01d96.pdf`, 74 slide)**: *Pattern Recognition* (Faizah, UGM).
7. **Week 14 (`media_1796830837835_5116dd28.pdf`, 27 slide)**: *AI Ethics in Higher Education and Research Trend* (Faizah, UGM).
8. **Soal Acuan UAS Tahun Lalu (`media_1796830879328_c7d4a826.pdf`, 2 halaman)**: *Final Term Examination Periode Gasal TA 2025/2026 - Kecerdasan Artifisial (CS A)*.

---

## 2. Kisi-Kisi UAS, Persona Pengguna, & Strategi Kebut 1/2 Malam (270 Menit)

### 2.1 Implikasi Kisi-Kisi Ujian Terhadap Fitur Web
- **Sifat Ujian Close-Book**:
  - Tahun lalu (2025/2026) ujian sempat memakai format *Open Sheet* (2 halaman F4/A4), sedangkan tahun ini murni **Close-Book**.
  - Konsekuensi desain: seluruh istilah teknis baku, kutipan tokoh dari slide, daftar tahapan algoritma, dan 17 rumus inti harus dilengkapi **jembatan hafalan ringkas** dan **kuis uji ingatan aktif** sebelum masuk ruang ujian.
- **Bawa Kalkulator, Namun 2 Soal Hitungan Bisa Tanpa Kalkulator**:
  - Angka pada soal hitungan dosen (seperti pembagian pecahan kecil, pengkuadratan selisih koordinat bulat, dan pengurangan `1 - sum(p^2)`) dirancang agar tetap bisa dihitung manual.
  - Konsekuensi desain: setiap contoh hitungan di web wajib menampilkan **langkah pecahan sederhana / jarak kuadrat ($d^2$) tanpa akar desimal** sebagai trik hitung cepat tanpa kalkulator, plus nilai desimal akhir untuk verifikasi memakai kalkulator.
- **100% Jawaban Ada di Slides**:
  - Seluruh definisi, perbandingan konsep, dan contoh studi kasus di web wajib mengacu tepat ke terminologi pada 7 deck slide Bu Faizah agar jawaban tertulis mahasiswa cocok persis dengan rubrik koreksi dosen.

### 2.2 Persona Pengguna & Kontrak Gaya Penulisan ("Anti-Paragraf & Visual-First")
- **Profil Persona**: Mahasiswa baru yang selama ini belum menyimak penjelasan kelas secara penuh dan hanya memiliki waktu **1/2 malam (~4,5 jam / 270 menit)** untuk membangun pemahaman fundamental dari nol, menguasai istilah teknis ujian, dan menaklukkan soal uraian studi kasus maupun hitungan analitikal.
- **Aturan Wajib Format Penyajian Konten**:
  1. **Bebas Paragraf Panjang**: Dilarang menyajikan ringkasan atau penjelasan materi dalam bentuk paragraf naratif panjang. Semua materi ditulis dalam **poin-poin terstruktur**, **tabel perbandingan**, dan **kartu langkah berurutan**.
  2. **Struktur Wajib Setiap Sub-Topik Modul**:
     - **Intuisi Dasar (Dari Nol)**: 2 s.d. 3 poin pendek berbasis analogi sehari-hari agar konsep langsung menempel sebelum masuk ke istilah teknis.
     - **Detail Teknis & Istilah Wajib UAS (Sesuai Slide)**: poin-poin tajam berisi definisi, komponen, kelebihan/kekurangan, atau prosedur persis seperti di slide PPT.
     - **Visualisasi Utama**: screenshot slide PPT asli beresolusi tinggi (bisa diklik untuk perbesaran lightbox) dan/atau diagram SVG / simulator interaktif.
     - **Jebakan Ujian & Kata Kunci Close-Book**: poin peringatan kesalahan umum plus daftar kata kunci yang wajib muncul pada lembar jawaban UAS.
  3. **Standar Rumus LaTeX + Arti Simbol dalam Kurung**:
     - Setiap rumus matematika wajib ditulis menggunakan sintaks **LaTeX (KaTeX)** yang rapi.
     - Tepat setelah rumus, wajib menyertakan keterangan arti setiap simbol/variabel di dalam tanda kurung, contoh: `(di mana $s$ adalah koefisien Silhouette, $a$ adalah jarak rata-rata intra-klaster, dan $b$ adalah jarak rata-rata inter-klaster terdekat)`.
  4. **Aturan Antislop Copywriting (`R-02`, `R-16`, `R-36`)**:
     - Dilarang menggunakan karakter *em dash* (`U+2014`) atau tanda hubung ganda (`--`) di dalam teks UI maupun konten pembelajaran; gunakan titik dua, koma, titik, atau tanda kurung.
     - Gunakan Bahasa Indonesia yang lugas, jernih, dan komunikatif tanpa kata klise pemasaran atau emoji dekoratif.

### 2.3 Peta Alur Belajar Bertahap (270 Menit / 4,5 Jam)
Alur belajar dirancang berurutan sesuai permintaan pengguna (`Modul -> Pembahasan UAS -> Latihan Soal Mirip UAS -> Kuis`, ditambah menu komando `Rumus & Konsep Wajib Dibaca Sebelum Ujian`):

- **Tahap 1 (Menit 0-110): `Menu 1 - Modul Visual (Week 8 - 14)`**
  - Menit 0-25: Week 8 (Expert System: arsitektur, domain, Greenwell matrix, Forward vs Backward Chaining).
  - Menit 25-45: Week 9 (Fuzzy System: Mamdani 4 step, Clipping vs Scaling, COG vs Sugeno WA, Tuning).
  - Menit 45-65: Week 10 (NLP: NLU vs NLG, Ambiguity, Catalan PP explosion, Syntactic vs Semantic vs Pragmatic, Pipelining Problem).
  - Menit 65-85: Week 11 (ML 1: Vector Space, K-NN, Decision Tree Gini Index, Confusion Matrix & Cross-Validation).
  - Menit 85-100: Week 12 (ML 2: K-Means, WCSS/Elbow, Silhouette/Rand/MI, DBSCAN, Agglomerative Dendrogram).
  - Menit 100-110: Week 13 & 14 (Pattern Recognition: Curse of Dimensionality, Overfitting, Bayes/ANN/SVM + AI Ethics UGM & Tren 2026).
- **Tahap 2 (Menit 110-140): `Menu 2 - Rumus & Konsep Wajib Dibaca Sebelum Ujian`**
  - Mengunci 17 rumus LaTeX, arti simbol dalam kurung, trik hitung tanpa kalkulator, dan ringkasan hafalan close-book.
- **Tahap 3 (Menit 140-185): `Menu 3 - Pembahasan UAS Tahun Lalu (2025/2026)`**
  - Membedah seluruh soal UAS 2025/2026 beserta rubrik jawaban poin penuh dan simulasi interaktifnya.
- **Tahap 4 (Menit 185-235): `Menu 4 - Latihan Soal Mirip UAS (Twin & Rotasi)`**
  - Mengerjakan 8 studi kasus dan hitungan analitikal kembaran soal tahun lalu serta rotasi topik berpeluang tinggi dari slide.
- **Tahap 5 (Menit 235-270): `Menu 5 - Kuis Uji Ingatan Close-Book`**
  - Menjawab 35 soal pilihan ganda acak atau per modul untuk memastikan tidak ada istilah atau rumus yang tertinggal sebelum ujian.

---

## 3. Arsitektur 5 Menu Utama & Fitur Inti Aplikasi

| No | Nama Menu di Topbar | Tujuan Belajar Utama | Komponen Interaktif di Dalamnya |
|---|---|---|---|
| **1** | **Modul Visual (Week 8-14)** | Menguasai 100% materi slide dari dasar hingga detail teknis tanpa paragraf panjang. | Sidebar navigasi 7 pekan, *progress bar* tersimpan di `localStorage`, tombol `Tandai Sub-Topik Paham`, 44 screenshot slide + *modal lightbox*, dan 5 simulator interaktif. |
| **2** | **Rumus & Konsep Wajib Sebelum Ujian** | Lembar komando hafalan close-book 15 menit sebelum masuk ruang ujian. | Filter per topik (Semua / Hitungan / Hafalan Close-Book), 17 kartu rumus KaTeX + keterangan `(di mana ...)`, trik manual tanpa kalkulator, serta tabel perbandingan cepat antar-algoritma. |
| **3** | **Pembahasan UAS 2025/2026** | Memahami pola soal dosen dan cara menulis jawaban poin penuh di kertas ujian. | Gambar soal asli UAS 2025/2026, tombol `Mode Coba Sendiri -> Buka Pembahasan Bertahap`, pohon Backward & Forward Chaining SVG, tabel iterasi Gini & K-Means lengkap. |
| **4** | **Latihan Soal Mirip UAS** | Berlatih kasus baru (kembaran UAS & rotasi topik slide seperti Fuzzy, K-NN, Confusion Matrix). | 8 paket soal studi kasus + hitungan analitikal, kolom *scratchpad* catatan jawaban siswa, tombol `Buka Hint (1/2/3)`, dan `Cek Kunci & Rubrik Skor`. |
| **5** | **Kuis Close-Book (35 Soal)** | Menguji daya ingat definisi, nama tokoh, urutan langkah, dan hitungan cepat. | Filter modul atau Mode Simulasi 35 Soal, umpan balik instan + alasan merujuk nomor slide, pelacak skor per modul, dan tombol `Ulangi Soal yang Salah`. |

---

## 4. Silabus Lengkap 100% Materi Slide (Week 8 - Week 14)

Setiap sub-topik berikut wajib tersedia dalam bentuk **poin-poin padat + visualisasi** di `Menu 1`:

### 4.1 Week 8: Architecture and Components of Expert System (44 Slide)
- **8.1 Definisi & Posisi Expert System**:
  - Kutipan Edward Feigenbaum (Stanford) dan Giarratano & Riley (1998): sistem komputer yang meniru kemampuan pengambilan keputusan pakar manusia pada **domain terbatas** (*restricted domain*), sering disebut **Knowledge-Based System**.
  - Peta posisi Expert Systems di dalam area AI (bersama *Vision, Natural Language, Understanding, Artificial Neural Systems, Speech, Robotics*).
  - Teknologi ES: bahasa khusus (**CLIPS**, **LISP**, **PROLOG**), program, dan perangkat keras khusus; perbedaan *Procedural Languages* (C: fokus representasi data), *Modern Languages* (Java: fokus abstraksi data), dan *Expert System Languages* (*post-third generation*, fokus cara merepresentasikan pengetahuan).
- **8.2 Fungsi Dasar, 3 Komponen Utama, & 4 Karakteristik XPS**:
  - Fungsi dasar: `User` mengirim `Facts` ke `Expert System` (`Knowledge-Base + Inference Engine`) dan menerima `Expertise`.
  - 3 komponen utama: `Knowledge Base` (fakta dan aturan dari buku/pakar), `Inference Engine` (menarik kesimpulan dari KB), dan `User Interface` (interaksi dengan pengguna akhir).
  - 4 konsep/karakteristik XPS: *Knowledge Acquisition* (transfer dari manusia atau via ML/NN dari lingkungan), *Knowledge Representation*, *Inference* (menghasilkan kesimpulan baru), dan *Explanation* (menjelaskan *how* dan *why* suatu solusi dihasilkan).
- **8.3 Problem Domain vs Knowledge Domain, Kelebihan, & Keterbatasan**:
  - Hubungan himpunan: **Problem Domain** (bidang masalah umum, misal kedokteran/keuangan) selalu merupakan **superset** dari **Knowledge Domain** (pengetahuan spesifik pemecahan masalah).
  - 9 *Advantages*: *Increased availability, Reduced cost, Reduced danger, Performance, Multiple expertise, Increased reliability, Explanation, Fast response, Steady/unemotional/complete responses*.
  - *Disadvantages & Limitations*: biaya waktu dan uang tinggi; tingkat kegagalan historis tinggi (paling sering gagal saat **Knowledge Acquisition**, atau organisasi menolak memakai sistem); **tidak bisa** memperbarui pengetahuan lewat *common sense*, pengetahuan lintas domain, atau kontak antar-pakar; **tidak bisa menggeneralisasi melalui analogi**; serta **Knowledge Acquisition Bottleneck** (proses membangun ES memakan waktu dan tenaga sangat besar).
- **8.4 Empat Cara Representasi Pengetahuan**:
  - *IF-THEN Production Rules*: `Antecedent (left-hand-side / LHS) ==> Consequent (right-hand-side / RHS)`, misal `IF the light is red THEN stop`.
  - *PROLOG*: predikat fakta seperti `UniformColor(Owen, Red).`, `Team(Owen, Liverpool)`, `AKO(Owen, Person).`, `HasPart(Person, Nose)`, `ISA(Person, Mammal)`.
  - *Semantic-Net*: graf berarah simpul dan relasi (`isa`, `ako`, `has-part`, `uniform color`, `team`).
  - *Frame-based Knowledge Base & First-Order Logic (FOL)*: hierarki kelas `Animals -> Birds/Mammals -> Penguins/Cats/Bats -> Opus/Bill/Pat`, relasi `Subset` ($\subset$) dan `Member` ($\in$), pewarisan properti (*inheritance*) serta *exception/override* (`Birds Flies: T` ditimpa oleh `Penguins Flies: F`, `Mammals Legs: 4` ditimpa oleh `Bats Legs: 2, Flies: T`).
- **8.5 Proses Pembangunan ES, Peran AI, Uncertainty, & Taksonomi**:
  - Proses pembangunan (2 aktor): **Knowledge Engineer** (berdialog dengan pakar untuk elisitasi pengetahuan, lalu mengkodekannya secara eksplisit ke dalam *Knowledge Base*) dan **Human Expert** (mengevaluasi sistem dan memberi kritik ke *Knowledge Engineer*).
  - Peran AI: *Algorithm* menjamin solusi ideal dalam waktu terbatas; ketika algoritma tidak tersedia/memadai, AI/ES memakai *inference* untuk menerima **reasonable solution**.
  - *Uncertainty* & kedalaman pengetahuan: **Shallow Knowledge** (berbasis pengalaman empiris & heuristik, lebih mudah diprogram ke ES) vs **Deep Knowledge** (berbasis struktur, fungsi, dan perilaku dasar objek).
  - 5 *Early Expert Systems*: `DENDRAL`, `MYCIN`, `DIPMETER`, `PROSPECTOR`, `XCON/R1`.
  - 9 *Broad Classes of Expert System*: `Configuration, Diagnosis, Instruction, Interpretation, Monitoring, Planning, Prognosis, Remedy, Control`.
- **8.6 Arsitektur Rule-Based ES & Inferensi (Forward vs Backward Chaining)**:
  - 6 komponen arsitektur Rule-Based ES: `Knowledge Base / Rule-Base (Production Memory)` berisi aturan kondisi-aksi; `Working Memory` berisi fakta awal dan fakta turunan (dapat memuat *certainty factor*); `Inference Engine` yang menjalankan siklus **Pattern Matching -> masukkan aturan aktif ke Agenda -> Conflict Resolution / Prioritas Aturan -> Execution ("Firing") menambah fakta baru ke Working Memory**; komponen tambahan (`certainty calculation`, `rule priority`, `conflict resolution`, dan **Truth Maintenance System / TMS** untuk penalaran *default* dan *beliefs*); `Explanation Facility` (*reasoning chain*); `Knowledge Acquisition Facility`; serta `User Interface`.
  - **Forward Chaining** (*data-driven*): mulai dari fakta di Working Memory, cocokkan dengan LHS aturan untuk menarik kesimpulan/aksi baru.
  - **Backward Chaining** (*goal-driven*): mulai dari hipotesis/tujuan, cari aturan yang RHS-nya membuktikan hipotesis tersebut, lalu telusuri sub-tujuan pada LHS hingga terbukti oleh fakta di Working Memory.
- **8.7 Kriteria Pemilihan Proyek ES (Greenwell & Phone Call Test)**:
  - 5 pertanyaan kelayakan membangun ES (bisa diselesaikan pemrograman konvensional?, ada kebutuhan?, ada pakar kooperatif?, pakar mampu menjelaskan ke KE?, sifat pengetahuan heuristik & tidak pasti?).
  - **Matriks 9 Tipe Keahlian Mike Greenwell (1988)**: baris (`Highly creative`, `Analytical`, `Strictly procedural`) vs kolom (`Deep cognitive skills`, `Judgmental skills`, `High-level social skills`). Hanya kotak tengah (**Judgmental + Analytical**, contoh *Economist, Programmer*) yang layak ditangkap menjadi Expert System.
  - **The Phone Call Test (Prof. Morris Firebaugh)**: masalah apa pun yang sering diselesaikan oleh pakar internal dalam panggilan telepon **10-30 menit** layak diotomatisasi sebagai Expert System.

### 4.2 Week 9: Fuzzy System (55 Slide)
- **9.1 Konsep Dasar & Mamdani Fuzzy Inference (4 Langkah)**:
  - Sejarah: **Prof. Ebrahim Mamdani (1975)** (London University) membangun sistem fuzzy pengendali mesin uap dan boiler memakai aturan operator manusia.
  - 4 langkah Mamdani (studi kasus 2 input 1 output: `project_funding` $x \in \{A_1, A_2, A_3\}$, `project_staffing` $y \in \{B_1, B_2\}$ -> `risk` $z \in \{C_1, C_2, C_3\}$):
    1. **Fuzzification**: memetakan input tegas (*crisp inputs*) $x_1, y_1$ ke derajat keanggotaan $\mu$ pada tiap himpunan fuzzy ($\mu(x=A_1)=0.5$, $\mu(x=A_2)=0.2$, $\mu(y=B_1)=0.1$, $\mu(y=B_2)=0.7$).
    2. **Rule Evaluation**: memakai operator **OR (Union)** = $\max$ dan **AND (Intersection)** = $\min$ untuk memperoleh nilai kebenaran tunggal anteseden, lalu menerapkannya ke fungsi keanggotaan konsekuen dengan **Clipping** (memotong puncak di ketinggian nilai kebenaran; kehilangan sedikit info bentuk tetapi matematika cepat dan mudah didefuzzifikasi) atau **Scaling** (mengalikan seluruh kurva konsekuen dengan nilai kebenaran; menjaga bentuk asli himpunan fuzzy dan mengurangi kehilangan informasi).
    3. **Aggregation**: menyatukan seluruh himpunan fuzzy konsekuen hasil *clipping/scaling* menjadi satu *aggregate output fuzzy set* (operator union / gabungan amplop kurva).
    4. **Defuzzification**: mengubah himpunan agregat menjadi satu bilangan tegas (*crisp number*) menggunakan **Centroid / Centre of Gravity (COG)** (rumus integral kontinu maupun pendekatan sampel titik diskrit pada contoh slide `COG = 67.4`).
- **9.2 Sugeno Fuzzy Inference (Michio Sugeno) & Perbandingan Mamdani vs Sugeno**:
  - Masalah Mamdani: integrasi bentuk 2D pada centroid memakan komputasi berat.
  - Solusi Sugeno: mengganti konsekuen himpunan fuzzy dengan **Fuzzy Singleton** (paku tunggal bernilai 1 di satu titik pada *universe of discourse* dan 0 di tempat lain) atau fungsi matematika input $z = f(x, y)$.
  - **Zero-Order Sugeno**: format `IF x is A AND y is B THEN z is k` ($k$ konstanta / *singleton spike*).
  - Defuzzifikasi Sugeno: **Weighted Average (WA)** (contoh slide: $k_1=20, k_2=50, k_3=80$ dengan bobot $0.1, 0.2, 0.5$ menghasilkan `WA = 65`).
  - Memilih **Mamdani vs Sugeno**: Mamdani lebih intuitif, menyerupai manusia (*human-like*), cocok untuk menangkap pengetahuan pakar meski beban komputasi besar; Sugeno sangat efisien secara komputasi dan cocok untuk teknik optimasi/adaptif pada masalah kontrol sistem nonlinier dinamis.
- **9.3 Studi Kasus Fuzzy Expert System (Service Centre Spare Parts) & 7 Langkah Tuning**:
  - 5 tahap membangun Fuzzy ES: (1) tentukan masalah & variabel linguistik, (2) tentukan himpunan fuzzy (segitiga/trapesium mempermudah komputasi), (3) susun aturan fuzzy, (4) kodekan ke sistem (C/C++/Pascal atau MATLAB Fuzzy Logic Toolbox / Fuzzy Knowledge Builder), (5) evaluasi & *tuning* lewat plot permukaan 3D.
  - 4 variabel linguistik kasus bengkel suku cadang: *Mean Delay* ($m$: VS, S, M), *Number of Servers* ($s$: S, M, L), *Repair Utilisation Factor* ($\rho$: L, M, H), dan *Number of Spares* ($n$: VS, S, RS, M, RL, L, VL).
  - Representasi aturan: *Square FAM (Fuzzy Associative Memory)*, *Rule Table* 27 aturan, *Rule Base 1* (12 aturan), dan *Cube FAM* (*Rule Base 2* vs modifikasi *Rule Base 3* dengan penambahan himpunan `RS` & `RL` pada $s$).
  - **7 Langkah Tuning Fuzzy Systems**: tinjau rentang variabel; tambah himpunan jika kurva terlalu lebar (menyebabkan perilaku kasar); pastikan **overlap antar himpunan tetangga 25% s.d. 50% dari basisnya**; tambah/revisi aturan; tulis *hedge rules* untuk perilaku patologis; atur *rule execution weights*; revisi bentuk himpunan fuzzy.

### 4.3 Week 10: Introduction to NLP (107 Slide)
- **10.1 Definisi, Ruang Lingkup Interdisipliner, & Aplikasi NLP**:
  - NLP (*Computational Linguistics*): cabang ilmu komputer agar komputer berkomunikasi dengan manusia memakai bahasa sehari-hari; tujuan primer mengerjakan tugas bahasa yang berguna, tujuan sekunder memahami bahasa manusia secara lebih baik.
  - 6 disiplin penyumbang: *Linguistics, Computational Linguistics, Computer Science, Engineering, Psychology, Philosophy*.
  - *Applications* (*Machine Translation, Information Retrieval, Question Answering, Dialogue Systems, Information Extraction, Summarization, Sentiment Analysis*) vs *Core Technologies* (*Language modeling, POS tagging, Syntactic parsing, NER, WSD, Semantic role labeling*).
  - Evolusi *Machine Translation* (*Rule-based: Dictionary/Transfer/Interlingua*, *Example-based*, *Statistical MT*: `Parallel corpora -> Translation Model` + `Monolingual corpora -> Language Model` + `Decoding algorithm`, hingga *Neural MT*; tantangan 6.800 bahasa hidup dengan hanya ~600 tradisi tulis); tabel GPT-1 s.d. GPT-5.
- **10.2 Bentuk Bahasa, NLU vs NLG, Pipeline, & Model Komunikasi**:
  - *Written Text* (butuh pengetahuan leksikal, sintaksis, semantik, wacana, dunia nyata) vs *Speech* (butuh semua itu + tantangan *speech recognition* dan *speech synthesis*).
  - **NLU (Natural Language Understanding)** vs **NLG (Natural Language Generation)**: NLU memetakan bahasa alami ke representasi bermakna (jauh lebih sulit dibanding NLG); NLG menghasilkan teks dari representasi internal (*Utterance Planning -> Sentence Planning & Lexical Choice -> Sentence Generation -> Morphological Generation*).
  - *NLP Pipelines* (`Text Processing -> Feature Extraction -> Model Training -> Prediction`) & 10 langkah *Text Processing Pipeline*.
  - Model Komunikasi **Speaker** (*Intention / content selection / strategic generation -> Generation / surface realization / tactical generation -> Synthesis*) vs **Hearer** (*Perception [OCR/ASR] -> Analysis [Syntactic, Semantic, Pragmatic] -> Disambiguation -> Incorporation ke KB*), ditunjukkan lengkap pada contoh `"The wumpus is dead"`.
- **10.3 Mengapa NLP Sulit, Ledakan Ambiguitas, & Bahasa Komputer**:
  - 7 sumber kesulitan NLP: *Ambiguity, Scale, Sparsity, Variation, Expressivity, Unmodeled variable, Unknown representation*.
  - Bahasa bersifat komposisional (contoh papan tanda `小心地滑` -> terjemahan salah `"Carefully slide"` vs arti komponen sebenarnya `"Caution: Wet Floor"`).
  - Ambiguitas di semua level: *Speech Recognition* (`"recognize speech"` vs `"wreck a nice beach"`), *Syntactic* (`"I ate spaghetti with chopsticks"` vs `"with meatballs"`, `"San Jose cops kill man with knife"`), *Semantic* (`"The dog/ink is in the pen"`, `"plant"`), dan *Pragmatic* (lelucon Pink Panther `"That is not my dog"`).
  - **Ambiguity is Explosive**: kalimat berakhiran $n$ *prepositional phrases* memiliki lebih dari $2^n$ interpretasi sintaksis (mengikuti **Catalan numbers**: `n=1 -> 2`, `n=2 -> 5`, `n=3 -> 14`, `n=4 -> 42`, `n=5 -> 132` *parses*).
  - Mengapa bahasa manusia ambigu: memberi ungkapan unik bagi tiap konsep membuat kalimat terlalu panjang; ambiguitas yang dapat diselesaikan berfungsi sebagai **data compression** (yang sesekali bersifat *lossy* saat disambiguasi gagal).
  - Kontras **Natural Language vs Computer Language**: bahasa pemrograman dirancang tidak ambigu dan termasuk **Deterministic Context-Free Languages (DCFLs)** yang dapat di-parse dalam waktu $O(n)$.
- **10.4 Tujuh Level Pengetahuan Bahasa & Tugas Syntactic / Semantic / Pragmatic**:
  - Spektrum *shallower* ke *deeper*: *Phonetics/Phonology/Orthography -> Morphology -> Lexemes -> Syntax -> Semantics -> Pragmatics -> Discourse* (+ *World Knowledge*).
  - *Syntactic Tasks*: **Word Segmentation** (memecah deretan *grapheme* menjadi kata, misal bahasa Cina atau URL `jumptheshark.com`), **Morphological Analysis** (memecah kata menjadi **morpheme**, unit makna terkecil, misal `carried -> carry + ed`, ambiguitas `unlockable`), **POS Tagging** (`Pro, V, Det, N, Prep, Con, Part`), **Phrase Chunking** (`[NP] [VP] [PP]` non-rekursif), dan **Syntactic Parsing** (pohon parse `Fruit flies like a banana` dan pasangan `eat sushi with tuna` vs `with chopsticks`).
  - *Semantic Tasks*: **Word Sense Disambiguation (WSD)** (`interest` linguistik vs bunga kartu kredit), **Semantic Role Labeling (SRL)** (*case/thematic role*: `agent, patient, source, destination, instrument`), **Semantic Parsing** (pemetaan kalimat ke *logical form* yang dapat dieksekusi, misal query Prolog `How many cities are there in the US?`), dan **Textual Entailment** (PASCAL Challenge: apakah `TEXT` mengimplikasikan `HYPOTHESIS`).
  - *Pragmatics/Discourse & Other Tasks*: **Anaphora / Co-reference Resolution** (`carrot/plate/it`, `Bush/the president`, `a kite`), **Ellipsis Resolution** (kata yang dihilangkan karena tersirat konteks), *Syntax vs Semantics* (`"Colorless green ideas sleep furiously"`, Noam Chomsky 1957), *Semantics vs Pragmatics* (`"You have a green light"`), **Information Extraction (IE)** (*NER + Relation Extraction*), *Question Answering & Reading Comprehension (SQuAD)*, dan *Text Summarization*.
- **10.5 Pendekatan Akuisisi Pengetahuan, Pipelining Problem, & Sejarah**:
  - *Manual Knowledge Acquisition* (pendekatan *rationalist*): sulit, mahal, rawan error, sistem rapuh (*brittle*), karena **"All grammars leak"** (Edward Sapir, 1921).
  - *Automatic / Statistical / Corpus-based Learning* (dominan sejak 1980-90an): belajar dari korpus beranotasi, memanfaatkan probabilitas untuk membuang *spurious ambiguity* (`"The a are of I"`, `"vice president Gore"` vs `"dice precedent core"`).
  - 3 generasi teknik NLP: *Rule-based -> Statistical Models (HMM, Naive Bayes) -> Deep Learning (RNN, LSTM, Transformers BERT/GPT)*.
  - **Pipelining Problem**: jika tiap modul membuat keputusan keras (*hard decision*) tanpa bisa *backtrack*, kesalahan di awal tak bisa diperbaiki oleh tahap atas (contoh `"one of the students hit the man with a bat"` di kebun binatang).
  - Dua solusi Pipelining Problem: (1) **Increasing Module Bandwidth** (mengirim beberapa kandidat berskor dalam bentuk *word lattices* / *compact parse forests* untuk di-*rerank* modul berikutnya, meski berisiko ledakan kombinatorial), dan (2) **Global Integration / Joint Inference** (menggabungkan semua kendala dalam satu interpretasi terpadu, tetapi kompleks secara komputasi).
  - Ringkasan sejarah 1950s (Shannon 1951, Chomsky 1956, OCR Bayes 1959) hingga 2010s (Grounded Language, LSTM Seq2Seq, NMT) dan konferensi ilmiah (`ACL, NAACL, COLING, EMNLP, CoNLL, IMTA`).

### 4.4 Week 11: Machine Learning (1) (98 Slide)
- **11.1 Definisi, Kapan ML Digunakan, & Tiga Tipe Pembelajaran**:
  - Kutipan Herbert Simon dan definisi formal **Tom Mitchell (1998)**: tugas belajar terdefinisi dengan baik oleh $\langle P, T, E \rangle$ (*Performance $P$, Task $T$, Experience $E$*), lengkap dengan pemetaan pada *Text Classification*.
  - Kapan ML dipakai (tak ada pakar manusia seperti navigasi di Mars; pakar tak bisa menjelaskan keahliannya seperti pengenalan suara; model personalisasi medis; data masif genomik) vs kapan **tidak** dipakai (*"no need to learn to calculate payroll"*).
  - Faktor pendorong ML: *Mass Storage* dan *Higher Performance of Computer*.
  - 3 tipe belajar: **Supervised Learning** (pasangan input-output berlabel, kasus klasifikasi & regresi), **Unsupervised Learning** (tanpa label/feedback, mencari klaster/struktur tersembunyi), dan **Reinforcement Learning** (agen menerima *state* $s_t$, memilih *action* $a_t$, menerima *delayed reward* $r_{t+1}$ -> membentuk *policy* $\pi$; plus *Inverse RL* belajar *policy* dari demonstrasi manusia).
- **11.2 Tiga Komponen Algoritma ML & Vector Space Model**:
  - 3 komponen setiap algoritma ML: **Representation** (fungsi numerik seperti Linear Regression/NN/SVM, simbolik seperti Decision Tree/Logika, *instance-based* seperti K-NN, dan *probabilistic graphical models* seperti Naive Bayes/HMM), **Optimization** (*Gradient Descent, Dynamic Programming, Divide and Conquer, Evolutionary Computation*), dan **Evaluation** (*Accuracy, Precision/Recall, Squared error, Likelihood, Posterior probability, Cost/Utility, Margin, Entropy, K-L divergence*).
  - Siklus *ML in Practice* (5 tahap) & *Designing a Learning System* (*Training data -> Learner -> Knowledge -> Performance Element <- Testing data*).
  - Membangun model dari nol: **Vector Space Model** ($F=\{f_1 \dots f_k\}$, vektor $v_i=\{w_{i1} \dots w_{ik}\}$), membedakan *Good Features* (`#Wheel, Height, Weight`) vs *Bad Feature* (`Color`), serta estimasi probabilitas bersyarat $\Pr(\text{Type}|\text{Features})$ dengan 1 fitur vs 2 fitur (`#Wheel` + `Height`).
- **11.3 K-Nearest Neighbours (K-NN)**:
  - Sifat utama: **Lazy Learning** (pemrosesan data latih baru dilakukan saat membuat prediksi) dan **Instance-based method** (membandingkan data baru dengan seluruh data latih).
  - 3 langkah pseudocode: muat data -> tentukan $K$ -> untuk tiap titik uji hitung jarak ke semua titik latih, urutkan dari terkecil, ambil $K$ tetangga terdekat, lalu ambil **kelas terbanyak (voting)** untuk klasifikasi atau **rata-rata nilai** untuk regresi.
  - 5 metrik jarak/kemiripan: *Euclidean, Manhattan, Cosine Similarity, Minkowski* ($p=1$ Manhattan, $p=2$ Euclidean), dan *Feature Weighting* ($w_j$).
  - Pemilihan $K$: K-NN sensitif terhadap *noise*/salah label; $K$ terlalu besar memasukkan titik tak relevan; *rule of thumb* $K < \sqrt{N}$ dan validasi dengan **cross-validation**.
- **11.4 Decision Tree & Gini Index (Termasuk Catatan Errata Slide)**:
  - Komponen pohon: *Root Node, Decision Nodes, Leaf (Terminal) Nodes, Sub-tree*, dan *Pruning* (mengurangi cabang untuk mencegah *overfitting*).
  - 3 langkah membangun Decision Tree dengan **Gini Index (GI)**: hitung Gini tiap atribut -> pilih atribut dengan **Gini terkecil** sebagai root/split -> ulangi untuk level berikutnya hingga $GI = 0$ (*pure node*).
  - 3 *Stopping Criteria*: `max_depth`, `min_samples_leaf`, dan `max_features`.
  - **Peringatan Penting Errata Hitungan Slide 84-87**: pada contoh tabel *Play Weather* 10 hari di slide, rumus di Slide 83 ($\text{Gini} = 1 - \sum p_i^2$) dan Slide 89 benar, tetapi angka aritmetika di Slide 84-87 mengalami salah ketik (misal $1 - (2/4)^2 - (2/4)^2$ ditulis `0.25` padahal seharusnya `0.5`, dan rata-rata tertimbang `temperature` ditulis `0.9` padahal seharusnya `0.44`). Aplikasi web wajib menampilkan hitungan **matematis yang benar** sekaligus catatan transparan mengenai salah ketik slide tersebut agar mahasiswa tidak bingung saat belajar mandiri!
- **11.5 Evaluasi Klasifikasi & Strategi Validasi**:
  - 5 faktor evaluasi: *Predictive Accuracy, Speed, Robustness, Scalability, Interpretability*.
  - **Confusion Matrix**: `TP, FP, FN, TN` serta rumus *Accuracy, Precision, Recall,* dan *F1-Measure* (*harmonic mean* dari Precision dan Recall).
  - **Macro-averaging vs Micro-averaging**: pada contoh 2 kelas slide, *Macroaveraged precision* $= (0.5 + 0.9)/2 = 0.7$, sedangkan *Microaveraged precision* $= 100/120 = 0.83$; kesimpulan kunci: **skor micro-average didominasi oleh kelas yang sering muncul (common classes)**.
  - **Hold-Out** (bagi data sekali menjadi *train* dan *test*; cocok bila dataset **besar dan independen**) vs **K-Fold Cross-Validation** (bagi menjadi $K$ lipatan sama besar setelah diacak, latih pada $K-1$ dan uji pada 1 lipatan sebanyak $K$ kali lalu rata-ratakan; cocok bila **data terbatas** dan butuh estimasi reliabel).

### 4.5 Week 12: Machine Learning (2) - Clustering (76 Slide)
- **12.1 Konsep Cluster Analysis, Tipe Fitur, & Ukuran Jarak**:
  - Formulasi: input sampel $X = \{\mathbf{x}_i\}$ dan ukuran kemiripan $s$ -> output partisi $\Lambda = \{G_1 \dots G_N\}$ di mana $\bigcup G_k = X$ dan $G_i \cap G_j = \emptyset$ (*hard clustering*).
  - Kesulitan clustering: bentuk dan ukuran data, penentuan jumlah klaster (bisa menghasilkan solusi berbeda untuk data yang sama), serta keterbatasan visualisasi manusia maksimal 3 dimensi.
  - Tipe fitur: *Quantitative* (*Continuous, Discrete, Interval*) dan *Qualitative* (*Nominal/unordered, Ordinal*); 4 kondisi kapan clustering berguna (dataset sangat besar & tak terstruktur, jumlah kelas tak diketahui, pelabelan manual mahal, dan *anomaly detection*).
  - Ukuran jarak/ketidakmiripan: *Euclidean, Manhattan, Minkowski, Hamming* ($x=y \Rightarrow D=0; x \neq y \Rightarrow D=1$), serta *Correlation-based dissimilarity* untuk data ekspresi gen (**Pearson correlation distance** dan **Spearman correlation distance** berbasis *rank*).
- **12.2 Taksonomi Algoritma & K-Means (Plus Studi Kasus Lengkap)**:
  - *Hard Clustering* vs *Soft Clustering*; 3 keluarga algoritma: **Partitioning** (*K-Means, Fuzzy C-Means*), **Hierarchical** (*Agglomerative, Divisive*), dan **Density-Based** (*DBSCAN*).
  - Prinsip K-Means: mempartisi dataset ke $K$ klaster saling lepas dengan meminimalkan jumlah kuadrat jarak ke centroid (**WCSS**).
  - 5 langkah K-Means: (1) pilih $K$, (2) pilih $K$ centroid awal acak, (3) masukkan tiap titik ke centroid terdekat, (4) hitung ulang posisi centroid baru (mean tiap klaster), (5) ulangi penugasan ulang hingga tidak ada titik yang berpindah klaster (konvergen).
  - **Elbow Method & WCSS**: semakin besar $K$, variasi dalam klaster selalu turun ($K=1$ terburuk, $K=N$ bernilai $0$); pilih $K$ di titik siku (*elbow*) di mana penurunan WCSS setelahnya mulai landai.
  - Penelusuran manual lengkap **Studi Kasus 1: Customer Segmentation** (6 pelanggan `C1..C6` dengan fitur *Income* & *Spending Score*, $K=2$, konvergen pada langkah 4) plus pembacaan potongan kode Python `sklearn.cluster.KMeans` (`Pengunjung_mall.csv`, `init='k-means++'`, `kmeans.inertia_`).
- **12.3 Metrik Evaluasi Clustering, DBSCAN, & Hierarchical Clustering**:
  - **Silhouette Coefficient**: $s = \frac{b-a}{\max(a,b)}$ dengan rentang `-1` (salah klaster), `0` (klaster tumpang tindih), hingga `+1` (terpisah baik dan padat).
  - **Rand Index** (rasio pasangan tepat terhadap total pasangan) dan **Mutual Information** (kesamaan dua pelabelan klaster); penyebutan *Calinski-Harabasz Index* & *Davies-Bouldin Index*.
  - **DBSCAN**: dapat menemukan klaster berbentuk tak beraturan dan menyaring *outlier*; definisi *Core point* ($\ge \text{minPts}$ dalam $\varepsilon$-neighborhood), *Border point*, *Noise point (Outlier)*, konsep *directly density reachable* & *density reachable*, aturan $\text{minPts} \ge D + 1$, dan 5 langkah algoritma.
  - **Hierarchical Clustering**: *Divisive* (*top-down*) vs *Agglomerative* (*bottom-up / "rain drops"*, mulai dari tiap titik sebagai klaster sendiri, gabungkan pasangan terdekat berurutan membentuk **Dendrogram**), lengkap dengan penelusuran 5 titik sampel ($x_1 \dots x_5$) memakai $D_{\min}$ pada ambang `1.5, 2.0, 3.5`.

### 4.6 Week 13: Pattern Recognition (74 Slide)
- **13.1 Konsep Dasar, Feature Vector, & Generative vs Discriminative**:
  - Definisi Pattern Recognition: mengambil data mentah dan mengambil tindakan berdasarkan kategori pola (*Wiener: "an arrangement"*, *Watanabe: "the opposite of chaos"*).
  - Persamaan konseptual: $\text{PR} = \text{Feature Extraction} + \text{Pattern Classification}$; hubungan `Input -> DIP (Digital Image Processing) -> CV (Computer Vision) -> Features -> PR/PC -> Objects Recognized -> AI` serta jalur langsung `DL`.
  - 5 alasan pentingnya PR: *Scale, Consistency, Decision support, Speed, Discovery*.
  - Representasi *Feature Vector* $\mathbf{x} = [x_1, \dots, x_D]^T$ (contoh tabel pengenalan karakter: *area, height, width, #holes, #strokes, center, best axis, least inertia*), definisi *Class*, hubungan `AI -> ML -> PR`, dan kontras *Classification (supervised, kategori diketahui)* vs *Clustering (unsupervised, kategori belum diketahui)*.
  - **Generative vs Discriminative**: *Generative* memodelkan probabilitas gabungan $p(\mathbf{x}, \omega_i)$ (misal PDF Gaussian) lalu memakai aturan Bayes untuk $P(\omega_i|\mathbf{x})$; *Discriminative* langsung mempelajari pemetaan $\mathbf{x} \to \omega_i$ (*decision boundary*) tanpa memodelkan $p(\mathbf{x}, \omega_i)$.
  - **4 Basic Recognition Models** (tabel): *Template matching, Syntactic/structure, Statistical, Neural Network* beserta kolom *Representation, Recognition function, Typical criterion*.
  - Alur **Main PR Phases**: jalur *Training* (`Training data -> Pre-processing -> Feature extraction/selection -> Model learning/estimation -> Model`) dan jalur *Testing* (`Physical environment -> Sensing -> Pre-processing -> Feature extraction -> Classification -> Post-processing -> Decision`).
- **13.2 Studi Kasus Fish Sorting & Tantangan Inti Pattern Recognition**:
  - Peran *Sensors* (*bandwidth, resolution, sensitivity, distortion*) dan *Preprocessing* (*noise removal, image enhancement, memisahkan objek bersentuhan, ekstraksi batas*).
  - **Data Variability**: *Intra-class variability* (variasi dalam satu kelas, misal huruf `T` berbagai *typeface*) vs *Inter-class variability* (kemiripan antar-kelas berbeda, misal `0/O/D`, `B/8`, `2/Z`, `I/1`).
  - Syarat fitur ideal: **Discriminative** (memisahkan kelas dengan tegas) dan **Invariant** terhadap transformasi geometris (*translation, rotation, scale*).
  - **Curse of Dimensionality**: jika tiap dari $D$ fitur dibagi ke $M$ interval/sel, total sel $= M^D$; kebutuhan data latih tumbuh secara **eksponensial** terhadap jumlah fitur $D$.
  - **Model Complexity, Overfitting, & Generalization**: model terlalu kompleks menghafal data latih/noise (*overfitting*, ditunjukkan dengan polinomial orde $M=9$ pada $N=10$ titik) sehingga *generalization* pada data baru buruk; cara memperbaiki generalisasi adalah **memperbanyak data latih** atau **memilih model lebih sederhana**.
  - **Cost of Misclassification** (kesalahan memprediksi salmon sebagai sea bass vs sebaliknya tidak selalu bernilai sama), *Ensembles of Classifiers*, *Post-processing* berbasis konteks, dan *Computational Complexity*.
- **13.3 Algoritma Klasifikasi (Discriminant, Bayes, ANN, SVM)**:
  - *Discriminant Functions* $f_i(\mathbf{x}, K)$ dan *Nearest Class Mean* (menghitung jarak Euclidean ke rata-rata kelas; gagal jika kelas memiliki 2 *mode* terpisah kecuali memakai *subclass mean vectors*).
  - **Bayesian Decision-Making**: *class conditional distribution* $p(\mathbf{x}|\omega_i)$, *a priori probability* $P(\omega_i)$, *unconditional distribution* $p(\mathbf{x})$, dan aturan Bayes.
  - **Artificial Neural Nets (ANN)**: lapisan *input, hidden, output* dan fungsi aktivasi node `output = g(sum aj * w(j,i))` memakai fungsi *step, sign,* atau *sigmoid*.
  - **Support Vector Machines (SVM)**: berbasis 2 gagasan kunci, yaitu (1) **Maximum Margin Hyperplane** (masalah optimasi konveks bersolusi unik untuk memaksimalkan jarak pemisah antar-kelas) dan (2) **Kernel Trick** (memetakan data non-separable dari ruang asal $\mathbb{R}^k$ ke ruang fitur berdimensi lebih tinggi $\mathbb{R}^n$ sehingga menjadi terpisahkan secara linier).

### 4.7 Week 14: AI Ethics in Higher Education & Research Trend (27 Slide)
- **14.1 Pengertian Etika & 4 Teori Etika**:
  - *Ethics* berlandaskan standar benar/salah yang kokoh terkait hak, kewajiban, manfaat sosial, keadilan, atau kebajikan; tegas: `Ethics != Feelings`, `Ethics != Laws`, `Ethics != Societal Beliefs`.
  - 4 Teori Etika beserta kritiknya: **Divine Command** (diperintahkan Tuhan; kritik: tak banyak yang bisa dibahas filsafat), **Virtue Ethics** (menjunjung kebajikan karakter; kritik: bukti bahwa sifat karakter bersifat ilusif), **Deontology / Duty** (memenuhi *categorical imperative* seperti jangan berbohong/membunuh; kritik: kekakuan tak dapat diterima), dan **Utilitarianism** (membawa kebaikan terbesar bagi paling banyak orang; kritik: bagaimana mengukur utilitas).
- **14.2 Etika AI di Pendidikan Tinggi (Panduan Akademik UGM)**:
  - Peluang vs Risiko (termasuk temuan **2025 MIT study**: penggunaan GenAI untuk menulis esai menurunkan aktivitas otak terkait berpikir kritis).
  - **6 Prinsip Penggunaan Etis AI**: (1) *Transparency* (ungkap & sitasi tiap kontribusi AI), (2) *Truthfulness* (verifikasi output, AI bukan otoritas akhir, bedakan korelasi vs kausalitas), (3) *Fairness* (kesetaraan akses alat berbayar, jaga orisinalitas & hak cipta), (4) *Responsibility* (AI membantu, manusia memegang keputusan & kepemilikan akhir), (5) *Safety* (lindungi sistem, cegah penyalahgunaan & konten berbahaya/menyesatkan), (6) *Privacy & Data Protection* (jangan masukkan data pribadi/NIM/rahasia tanpa izin).
  - *Human-Centered AI*: *Human control*, nilai Indonesia/Pancasila (*belief in God, humanity, unity, deliberative democracy, social justice*), dan *critical inquiry & self-development*.
  - *Independent Learning & Cognitive Debt*: risiko (*weaker analysis, shallow understanding, anxiety*) serta 3 langkah pencegahannya (*Try the task yourself first -> Use feedback to test understanding -> Practise without assistance*; prinsip: *"start with AI, never end with it"*).
  - Praktik Riset & Deklarasi UGM: 3 tahap (*Explore -> Verify -> Write and interpret*), cara memverifikasi referensi AI (*Locate the original -> Read for claim support -> Record the result*), aturan **UGM Thesis Declaration** (membatasi AI hanya pada fungsi teknis seperti cek tata bahasa, terjemahan, atau penyuntingan ringan dengan pengungkapan eksplisit), 5 langkah *From AI output to original work*, dan status **Hak Cipta di Indonesia** (belum ada aturan spesifik AI, namun konten yang dibuat 100% oleh AI **tidak dilindungi hak cipta**).
- **14.3 Tren Riset AI 2026 (Gartner Hype Cycle & Top 10 Trends)**:
  - Struktur 5 tahap kurva *Gartner Hype Cycle*: *Innovation Trigger -> Peak of Inflated Expectations -> Trough of Disillusionment -> Slope of Enlightenment -> Plateau of Productivity*.
  - Fokus 3 peta tren Gartner 2026 dari slide:
    - *Generative AI 2026*: misalnya *GraphRAG, Model Ops, AI TRiSM, Multimodal Generative AI, Agentic AI, Model Context Protocol (MCP), Context Engineering, World Models, Disinformation Security*.
    - *Agentic AI 2026*: misalnya *AI Coding Agents, Multiagent Systems, Agentic AI Security, Enterprise AI Assistants, No-Code Agent Builders, Machine Customers*.
    - *AI Governance Technologies 2026*: misalnya *Privacy Management Tools* (menuju Plateau), *Explainable AI*, *Observability Platforms*, *ModelOps*, *Eval-Driven Development*, *LLM Observability*.
  - *Top 10 AI Trends* (SpaceO): *Democratization of AI, Multimodal AI Model, Regulation/Copyright/Ethical AI, Smaller Language Models, GPU Shortage, Collaboration of Humans & Robots (CoBots), Shadow AI & Corporate Policies, Digital Twinning, AI Search Race, AI Across Industries*.

---

## 5. Spesifikasi Menu 2: "Rumus dan Konsep Wajib Dibaca Sebelum Ujian"

Menu ini wajib merangkum **17 rumus hitungan & analitikal** dari slide menggunakan **KaTeX**, diikuti langsung keterangan arti simbol di dalam kurung `(di mana ...)`, ditambah kotak **Trik Hitung Tanpa Kalkulator** dan **Daftar Konsep Wajib Hafal Close-Book**.

### 5.1 Daftar 17 Rumus Wajib (LaTeX + Arti Simbol dalam Kurung)

1. **Operasi Fuzzy OR (Disjunction / Union) - Week 9**
   $$\mu_{A \cup B}(x) = \max\bigl[\mu_A(x),\; \mu_B(x)\bigr]$$
   (di mana $\mu_{A \cup B}(x)$ adalah derajat keanggotaan hasil gabungan logika OR, $\mu_A(x)$ adalah derajat keanggotaan input pada himpunan fuzzy $A$, dan $\mu_B(x)$ adalah derajat keanggotaan input pada himpunan fuzzy $B$).

2. **Operasi Fuzzy AND (Conjunction / Intersection) - Week 9**
   $$\mu_{A \cap B}(x) = \min\bigl[\mu_A(x),\; \mu_B(x)\bigr]$$
   (di mana $\mu_{A \cap B}(x)$ adalah derajat keanggotaan hasil irisan logika AND, $\mu_A(x)$ adalah derajat keanggotaan input pada himpunan fuzzy $A$, dan $\mu_B(x)$ adalah derajat keanggotaan input pada himpunan fuzzy $B$).

3. **Defuzzifikasi Mamdani: Centroid / Centre of Gravity (COG) - Week 9**
   $$\text{COG} = \frac{\int_a^b \mu_A(x)\,x\,dx}{\int_a^b \mu_A(x)\,dx} \approx \frac{\sum_{i=1}^{n} x_i \cdot \mu_A(x_i)}{\sum_{i=1}^{n} \mu_A(x_i)}$$
   (di mana $\text{COG}$ adalah nilai output tegas *crisp* hasil defuzzifikasi, $[a, b]$ adalah interval domain himpunan agregat $A$, $x$ atau $x_i$ adalah titik sampel pada sumbu variabel keluaran, $\mu_A(x_i)$ adalah tinggi derajat keanggotaan himpunan agregat di titik sampel $x_i$, dan $n$ adalah jumlah titik sampel diskrit).

4. **Defuzzifikasi Zero-Order Sugeno: Weighted Average (WA) - Week 9**
   $$\text{WA} = \frac{\sum_{i=1}^{m} \mu(k_i) \times k_i}{\sum_{i=1}^{m} \mu(k_i)}$$
   (di mana $\text{WA}$ adalah nilai output tegas *crisp* metode Sugeno orde nol, $m$ adalah jumlah aturan yang aktif, $\mu(k_i)$ adalah derajat kebenaran hasil evaluasi anteseden aturan ke-$i$, dan $k_i$ adalah nilai konstanta *singleton* pada konsekuen aturan ke-$i$).

5. **Ledakan Ambiguitas Sintaksis NLP vs Parsing DCFL - Week 10**
   $$N_{\text{parses}}(n) > 2^n, \quad C_n = \frac{1}{n+1}\binom{2n}{n}, \quad T_{\text{DCFL}}(L) = O(L)$$
   (di mana $n$ adalah jumlah *prepositional phrases* di akhir kalimat bahasa alami, $N_{\text{parses}}(n)$ adalah jumlah pohon sintaksis yang mungkin terbentuk, $C_n$ adalah bilangan Catalan ke-$n$, dan $T_{\text{DCFL}}(L)$ adalah kompleksitas waktu penguraian bahasa pemrograman deterministik untuk string sepanjang $L$).

6. **Euclidean Distance & Weighted Euclidean Distance - Week 11 & 12**
   $$d(\mathbf{x}^{[a]}, \mathbf{x}^{[b]}) = \sqrt{\sum_{j=1}^{m} \left(x_j^{[a]} - x_j^{[b]}\right)^2} \quad \text{dan} \quad d_w(\mathbf{x}^{[a]}, \mathbf{x}^{[b]}) = \sqrt{\sum_{j=1}^{m} w_j \left(x_j^{[a]} - x_j^{[b]}\right)^2}$$
   (di mana $d(\mathbf{x}^{[a]}, \mathbf{x}^{[b]})$ adalah jarak garis lurus antara titik data $a$ dan $b$, $m$ adalah jumlah fitur/dimensi, $x_j^{[a]}$ dan $x_j^{[b]}$ adalah nilai fitur ke-$j$ masing-masing titik, dan $w_j$ adalah bobot kepentingan fitur ke-$j$).

7. **Manhattan Distance & Hamming Distance - Week 11 & 12**
   $$d_{\text{Manhattan}}(\mathbf{x}^{[a]}, \mathbf{x}^{[b]}) = \sum_{j=1}^{m} \left|x_j^{[a]} - x_j^{[b]}\right| \quad \text{dan} \quad D_H(\mathbf{x}, \mathbf{y}) = \sum_{i=1}^{k} |x_i - y_i|$$
   (di mana $d_{\text{Manhattan}}$ adalah jumlah jarak absolut selisih tiap sumbu fitur, $m$ adalah jumlah dimensi, $D_H$ adalah jarak Hamming untuk membandingkan dua vektor kategorikal/biner sepanjang $k$ posisi dengan aturan $x_i = y_i \Rightarrow 0$ dan $x_i \neq y_i \Rightarrow 1$).

8. **Minkowski Distance (Generalisasi Jarak) - Week 11 & 12**
   $$d_{\text{Minkowski}}(\mathbf{x}^{[a]}, \mathbf{x}^{[b]}) = \left(\sum_{j=1}^{m} \left|x_j^{[a]} - x_j^{[b]}\right|^p\right)^{\frac{1}{p}}$$
   (di mana $p$ adalah parameter orde jarak, jika $p=1$ rumus menjadi *Manhattan distance*, jika $p=2$ rumus menjadi *Euclidean distance*, $m$ adalah jumlah fitur, dan $x_j^{[a]}, x_j^{[b]}$ adalah nilai fitur ke-$j$).

9. **Cosine Similarity - Week 11**
   $$\cos(\theta) = \frac{\mathbf{a}^T \cdot \mathbf{b}}{\|\mathbf{a}\| \cdot \|\mathbf{b}\|}$$
   (di mana $\cos(\theta)$ adalah nilai kemiripan kosinus sudut antara dua vektor fitur $\mathbf{a}$ dan $\mathbf{b}$, $\mathbf{a}^T \cdot \mathbf{b}$ adalah hasil kali titik (*dot product*) kedua vektor, dan $\|\mathbf{a}\|, \|\mathbf{b}\|$ adalah panjang/norma Euclidean masing-masing vektor).

10. **Aturan Penentuan Nilai $K$ pada K-NN - Week 11**
    $$K < \sqrt{N}$$
    (di mana $K$ adalah jumlah tetangga terdekat yang diajak *voting* dalam algoritma K-NN, dan $N$ adalah jumlah total sampel dalam data latih).

11. **Gini Impurity & Total Weighted Gini Index (Decision Tree) - Week 11**
    $$\text{Gini}(D) = 1 - \sum_{i=1}^{C} (p_i)^2 \quad \text{dan} \quad \text{Gini}_A(D) = \sum_{v=1}^{V} \frac{|D_v|}{|D|} \cdot \text{Gini}(D_v)$$
    (di mana $\text{Gini}(D)$ adalah tingkat ketidakhomogenan simpul data $D$, $C$ adalah jumlah kelas target, $p_i$ adalah proporsi sampel kelas ke-$i$ di simpul tersebut, $\text{Gini}_A(D)$ adalah total Gini tertimbang jika dipecah oleh atribut $A$ yang memiliki $V$ cabang nilai, $|D_v|$ adalah jumlah sampel pada cabang $v$, dan $|D|$ adalah jumlah sampel sebelum pemecahan).

12. **Metrik Evaluasi Confusion Matrix (Accuracy, Precision, Recall, F1-Measure) - Week 11**
    $$\text{Accuracy} = \frac{TP + TN}{TP + FP + FN + TN}, \quad \text{Precision} = \frac{TP}{TP + FP}, \quad \text{Recall} = \frac{TP}{TP + FN}, \quad F_1 = \frac{2(P)(R)}{P + R}$$
    (di mana $TP$ adalah *True Positive*, $TN$ adalah *True Negative*, $FP$ adalah *False Positive*, $FN$ adalah *False Negative*, $P$ adalah nilai *Precision*, $R$ adalah nilai *Recall*, dan $F_1$ adalah rata-rata harmonik penyeimbang antara *Precision* dan *Recall*).

13. **Pearson & Spearman Correlation Distance (Clustering) - Week 12**
    $$d_{\text{cor}}(x, y) = 1 - \frac{\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y})}{\sqrt{\sum_{i=1}^{n}(x_i - \bar{x})^2 \sum_{i=1}^{n}(y_i - \bar{y})^2}} \quad \text{dan} \quad d_{\text{spear}}(x, y) = 1 - \frac{\sum_{i=1}^{n}(x'_i - \bar{x}')(y'_i - \bar{y}')}{\sqrt{\sum_{i=1}^{n}(x'_i - \bar{x}')^2 \sum_{i=1}^{n}(y'_i - \bar{y}')^2}}$$
    (di mana $x_i, y_i$ adalah nilai fitur observasi ke-$i$, $\bar{x}, \bar{y}$ adalah rata-rata masing-masing vektor, $n$ adalah panjang vektor, sedangkan $x'_i$ adalah peringkat/rank dari $x_i$ dan $y'_i$ adalah peringkat/rank dari $y_i$).

14. **Pembaruan Centroid K-Means & Metrik WCSS (Elbow Method) - Week 12**
    $$\boldsymbol{\mu}_k = \frac{1}{|C_k|} \sum_{\mathbf{x}_i \in C_k} \mathbf{x}_i \quad \text{dan} \quad \text{WCSS} = \sum_{k=1}^{K} \left( \sum_{\mathbf{x}_i \in C_k} (\mathbf{x}_i - \boldsymbol{\mu}_k)^2 \right)$$
    (di mana $\boldsymbol{\mu}_k$ adalah titik pusat atau centroid baru klaster ke-$k$, $|C_k|$ adalah jumlah anggota klaster $C_k$, $\mathbf{x}_i$ adalah titik data anggota klaster $C_k$, $K$ adalah jumlah klaster, dan $\text{WCSS}$ adalah *Within-Cluster Sum of Squares* yang makin kecil menandakan klaster makin rapat).

15. **Silhouette Coefficient, Rand Index, Mutual Information, & Aturan minPts DBSCAN - Week 12**
    $$s = \frac{b - a}{\max(a, b)}, \quad \text{RandIndex} = \frac{N_{\text{correct pairs}}}{N_{\text{total pairs}}}, \quad MI(U, V) = \sum_{i=1}^{|U|}\sum_{j=1}^{|V|} \frac{|U_i \cap V_j|}{N} \log \frac{N\,|U_i \cap V_j|}{|U_i|\,|V_j|}, \quad \text{minPts} \ge D + 1$$
    (di mana $s \in [-1, +1]$ adalah koefisien Silhouette dengan $a$ jarak rata-rata intra-klaster dan $b$ jarak rata-rata ke klaster tetangga terdekat; $U$ dan $V$ adalah dua hasil clustering pada $N$ sampel; dan $D$ adalah jumlah dimensi fitur untuk batas minimum titik tetangga $\text{minPts}$ pada DBSCAN).

16. **Curse of Dimensionality & Bayesian Decision Rule - Week 13**
    $$N_{\text{sel}} = M^D \quad \text{dan} \quad P(\omega_i \mid \mathbf{x}) = \frac{p(\mathbf{x} \mid \omega_i)\,P(\omega_i)}{p(\mathbf{x})} = \frac{p(\mathbf{x} \mid \omega_i)\,P(\omega_i)}{\sum_{j=1}^{m} p(\mathbf{x} \mid \omega_j)\,P(\omega_j)}$$
    (di mana $N_{\text{sel}}$ adalah jumlah total sel ruang fitur, $M$ adalah jumlah interval pembagi tiap fitur, $D$ adalah jumlah fitur/dimensi; $P(\omega_i \mid \mathbf{x})$ adalah probabilitas *posterior* kelas $\omega_i$ setelah mengamati vektor $\mathbf{x}$, $p(\mathbf{x} \mid \omega_i)$ adalah *class-conditional likelihood*, $P(\omega_i)$ adalah probabilitas *a priori* kelas, $p(\mathbf{x})$ adalah distribusi tak bersyarat bukti, dan $m$ adalah jumlah kelas).

17. **Fungsi Aktivasi Neuron Artificial Neural Network (ANN) - Week 13**
    $$\text{output}_i = g\!\left(\sum_{j=1}^{n} a_j \cdot w(j, i)\right)$$
    (di mana $\text{output}_i$ adalah nilai keluaran neuron ke-$i$, $g(\cdot)$ adalah fungsi aktivasi seperti *step*, *sign*, atau *sigmoid*, $a_j$ adalah nilai masukan dari node ke-$j$, $w(j, i)$ adalah bobot koneksi dari node $j$ ke neuron $i$, dan $n$ adalah jumlah masukan yang terhubung).

### 5.2 Trik Hitung Tanpa Kalkulator & Paket Hafalan Close-Book
- **Trik K-Means Tanpa Kalkulator**: karena $\sqrt{u} < \sqrt{v} \iff u < v$ untuk $u, v \ge 0$, membandingkan jarak titik ke dua centroid **cukup membandingkan jarak kuadrat $d^2 = (x_1 - c_1)^2 + (x_2 - c_2)^2$** tanpa perlu menarik akar kuadrat desimal.
- **Trik Gini Index Tanpa Kalkulator**: hitung dalam bentuk pecahan biasa dahulu sebelum diubah ke desimal (misal $1 - (\frac{1}{3})^2 - (\frac{2}{3})^2 = 1 - \frac{1+4}{9} = \frac{4}{9} \approx 0.444$), dan sederhanakan pembobotan $\frac{|D_v|}{|D|}$ karena penyebut sering saling mencoret ($0.375 = \frac{3}{8}$, $0.4444 = \frac{4}{9}$).
- **Trik Fuzzy Sugeno & COG Tanpa Kalkulator**: faktorkan pengali berulang seperti pada slide (`(0+10+20) * 0.1 + (30+40+50+60) * 0.2 + ...`) untuk menghemat waktu perkalian.
- **Kartu Hafalan Close-Book Wajib**: daftar nama tokoh & tahun (*Feigenbaum*, *Giarratano & Riley 1998*, *Greenwell 1988*, *Firebaugh*, *Mamdani 1975*, *Sugeno*, *Sapir 1921*, *Chomsky 1957*, *Tom Mitchell 1998*, *Herbert Simon*, *MIT 2025*), tabel 9 kelas ES, 6 komponen Rule-Based ES, 4 langkah Mamdani, 7 langkah tuning fuzzy (overlap 25-50%), 7 level pengetahuan bahasa, 3 komponen ML, dan 6 prinsip etika AI UGM.

---

## 6. Inventaris 44 Tangkapan Layar Slide PPT & 5 Simulator Interaktif

### 6.1 Pipeline Ekstraksi & Aturan Penyajian Visual
- Saat fase pembangunan web, seluruh visualisasi diekstrak dari 8 berkas PDF asli menggunakan *compiler* macOS native `PDFKit` (`clang -framework Foundation -framework PDFKit -framework AppKit`) pada resolusi `220 DPI` ke folder `assets/slides/`, dipotong (*crop*) bersih pada area diagram/tabel/soal.
- Setiap gambar dipasang menggunakan tag `<figure>` dengan `width`, `height`, `alt` deskriptif, `<figcaption>` berbahasa Indonesia, fitur klik buka *Modal Lightbox* (dapat ditutup tombol `Tutup` atau `Escape`), `fetchpriority="high"` untuk visual pertama di atas lipatan, dan `loading="lazy"` untuk visual di bawah lipatan (`R-40`).

### 6.2 Daftar 44 Screenshot Wajib dari Slide & Soal Asli

| ID Aset | Sumber PDF | Halaman / Slide | Isi Visualisasi / Diagram Kunci | Penempatan di Web |
|---|---|---|---|---|
| `w08-s06` | Week 8 | Slide 6 | Peta posisi Expert Systems di dalam Areas of AI | Modul Week 8 (8.1) |
| `w08-s08` | Week 8 | Slide 8-9 | Basic Functions & 3 Main Components of Expert System | Modul Week 8 (8.2) |
| `w08-s12` | Week 8 | Slide 12 | Diagram Himpunan Problem Domain vs Knowledge Domain | Modul Week 8 (8.3) |
| `w08-s18` | Week 8 | Slide 18-19 | Semantic-Net (Owen/Liverpool) & Frame-based KB + FOL | Modul Week 8 (8.4) |
| `w08-s21` | Week 8 | Slide 20-21 | Siklus Process of Building an Expert System (KE & Expert) | Modul Week 8 (8.5) & UAS Q2 |
| `w08-s26` | Week 8 | Slide 26 | Tabel 9 Broad Classes of Expert System | Modul Week 8 (8.5) |
| `w08-s32` | Week 8 | Slide 31-32 | Contoh LHS/RHS Rules & Architecture of Rule-Based ES | Modul Week 8 (8.6) |
| `w08-s40` | Week 8 | Slide 40 | Matriks 9 Types of Expertise (Mike Greenwell 1988) | Modul Week 8 (8.7) |
| `w09-s07` | Week 9 | Slide 7 | Step 1 Fuzzification (Project Funding & Staffing) | Modul Week 9 (9.1) |
| `w09-s10` | Week 9 | Slide 10 | Mamdani-Style Rule Evaluation (OR max & AND min) | Modul Week 9 (9.1) |
| `w09-s13` | Week 9 | Slide 13 | Perbandingan Visual Clipped vs Scaled Membership Functions | Modul Week 9 (9.1) |
| `w09-s15` | Week 9 | Slide 15 | Mamdani Aggregation of the Rule Outputs | Modul Week 9 (9.1) |
| `w09-s19` | Week 9 | Slide 17-19 | Rumus & Contoh Hitungan Centroid / COG (`67.4`) | Modul Week 9 (9.1) |
| `w09-s23` | Week 9 | Slide 23-25 | Sugeno Rule Evaluation, Singleton Aggregation, & WA (`65`) | Modul Week 9 (9.2) |
| `w09-s38` | Week 9 | Slide 38-39 | Square FAM & Rule Table 27 Aturan (Case Study) | Modul Week 9 (9.3) |
| `w09-s46` | Week 9 | Slide 46 & 50 | Cube FAM & 3D Surface Plot Tuning Fuzzy System | Modul Week 9 (9.3) |
| `w10-s11` | Week 10 | Slide 11 | Arsitektur Statistical Machine Translation (Julia Hockenmaier) | Modul Week 10 (10.1) |
| `w10-s26` | Week 10 | Slide 26-27 | Diagram Alir NLU vs NLG | Modul Week 10 (10.2) |
| `w10-s28` | Week 10 | Slide 28-29 | NLP Pipelines & Text Processing Pipeline | Modul Week 10 (10.2) |
| `w10-s32` | Week 10 | Slide 32 | Model Komunikasi Speaker & Hearer (`The wumpus is dead`) | Modul Week 10 (10.2) |
| `w10-s38` | Week 10 | Slide 38 | Tangga Level of Linguistic Knowledge (Shallower ke Deeper) | Modul Week 10 (10.4) |
| `w10-s57` | Week 10 | Slide 57 & 59 | Syntactic Parsing Trees (`with chopsticks` vs `with meatballs`) | Modul Week 10 (10.4) & UAS Q3 |
| `w10-s94` | Week 10 | Slide 94-95 | Solusi Pipelining Problem: Bandwidth vs Joint Inference | Modul Week 10 (10.5) |
| `w11-s31` | Week 11 | Slide 31 | Peta Mindmap Learning Type (Supervised, Unsupervised, RL) | Modul Week 11 (11.1) |
| `w11-s34` | Week 11 | Slide 34 & 40 | Pipeline Supervised Training/Prediction & Diagram Agent-Env RL | Modul Week 11 (11.1) |
| `w11-s71` | Week 11 | Slide 70-71 | Visualisasi Vector Space Model ke Decision Tree (Car vs Bike) | Modul Week 11 (11.2) |
| `w11-s74` | Week 11 | Slide 74 | Ilustrasi K-Nearest Neighbours (1-NN/5-NN Voting) | Modul Week 11 (11.3) |
| `w11-s82` | Week 11 | Slide 82-83 | Anatomi Decision Tree & Dataset Play Weather + Rumus Gini | Modul Week 11 (11.4) |
| `w11-s89` | Week 11 | Slide 89 | Perhitungan Gini Index Level 2 (Weather untuk High Humidity) | Modul Week 11 (11.4) & UAS Q4 |
| `w11-s94` | Week 11 | Slide 92-96 | Confusion Matrix, F1, Macro vs Micro-Averaging, Hold-Out vs K-Fold | Modul Week 11 (11.5) |
| `w12-s16` | Week 12 | Slide 16-17 | Jarak Euclidean, Manhattan, Minkowski, Hamming, Pearson/Spearman | Modul Week 12 (12.1) |
| `w12-s23` | Week 12 | Slide 20 & 23 | Hard vs Soft Clustering & Taksonomi Algoritma Clustering | Modul Week 12 (12.2) |
| `w12-s33` | Week 12 | Slide 32-34 | Ilustrasi Langkah K-Means (Assign & Recompute Centroid) | Modul Week 12 (12.2) |
| `w12-s38` | Week 12 | Slide 38 | Grafik Elbow Method & WCSS (`K=5`) | Modul Week 12 (12.2) |
| `w12-s54` | Week 12 | Slide 48 & 54 | Dataset Customer Segmentation & Hitungan Recompute Centroid | Modul Week 12 (12.2) & UAS Q5 |
| `w12-s67` | Week 12 | Slide 67-68 | Ilustrasi DBSCAN (Core, Border, Noise, Density Reachable) | Modul Week 12 (12.3) |
| `w12-s75` | Week 12 | Slide 72 & 75 | Contoh Agglomerative Clustering & Dendrogram ($D_{\min}$) | Modul Week 12 (12.3) |
| `w13-s05` | Week 13 | Slide 5-6 | PR = Feature Extraction + Classification & Peta DIP/CV/DL/PR/AI | Modul Week 13 (13.1) |
| `w13-s20` | Week 13 | Slide 20-21 | Main Approaches: Generative vs Discriminative (PDF Gaussian) | Modul Week 13 (13.1) |
| `w13-s35` | Week 13 | Slide 35-36 | Tabel 4 Basic Recognition Models & Main PR Phases | Modul Week 13 (13.1) |
| `w13-s48` | Week 13 | Slide 44-48 | Histogram Fish Sorting & Curse of Dimensionality ($M^D$) | Modul Week 13 (13.2) |
| `w13-s55` | Week 13 | Slide 53 & 55 | Overfitting vs Generalization (Polynomial Curve Fitting $M=0..9$) | Modul Week 13 (13.2) |
| `w13-s73` | Week 13 | Slide 69-73 | Node Function ANN, SVM Maximal Margin, & Kernel Trick | Modul Week 13 (13.3) |
| `w14-s06` | Week 14 | Slide 4 & 6 | 4 Ethical Theories & 6 Prinsip Etika Penggunaan AI (UGM) | Modul Week 14 (14.1-14.2) |
| `w14-s22` | Week 14 | Slide 22-25 | Gartner Hype Cycle 2026 (GenAI, Agentic, Governance) & Top 10 Trends | Modul Week 14 (14.3) |
| `uas-2025-p1` | UAS 2025 | Halaman 1 | Naskah Soal Asli UAS 2025/2026 Nomor 1 - 3a | Menu 3 Pembahasan UAS |
| `uas-2025-p2` | UAS 2025 | Halaman 2 | Naskah Soal Asli UAS 2025/2026 Nomor 3b - 5 | Menu 3 Pembahasan UAS |

*(Catatan: total 46 berkas PNG target karena beberapa slot menggabungkan pasangan slide berurutan yang bila dipisah atau digabung rapi tetap jelas terbaca pada lightbox).*

### 6.3 Lima Simulator Visual Interaktif (SVG & DOM Murni)
1. **Simulator 1 (Week 8 & UAS Q1): Pelacak Forward vs Backward Chaining & Working Memory**
   - Preset Basis Pengetahuan: **Soal UAS 2025 (`Hobbes` & `Tweety`, aturan `R1..R4`, fakta awal `A1..A5`)** + kasus kembaran **Sistem Pakar Diagnosis Jaringan**.
   - Pengguna memilih mode `Backward Chaining (Goal: Hobbes is a tiger)` atau `Forward Chaining (All derivable assertions)`, lalu mengklik `Langkah Berikutnya` / `Reset`.
   - Menyorot aturan `R1..R4` yang sedang diperiksa, menggambar pohon inferensi SVG langkah demi langkah, dan menampilkan pembaruan daftar **Working Memory** (`+A6`, `+A7`, `+A8`) secara langsung serta alasan mengapa `R2` (`Tweety`) gagal menyala (*missing `Tweety lays eggs`*).
2. **Simulator 2 (Week 9): Kalkulator Visual Fuzzy Mamdani vs Zero-Order Sugeno**
   - Slider interaktif untuk mengubah derajat keanggotaan input (`Funding`, `Staffing`) serta tombol toggle **Clipping vs Scaling**.
   - Menampilkan grafik SVG himpunan output terpotong/terskala, agregasi amplop kurva, dan perbandingan langsung hasil perhitungan diskrit **COG Mamdani** vs **WA Sugeno** lengkap dengan substitusi angka LaTeX.
3. **Simulator 3 (Week 10 & UAS Q3): Pohon Sintaksis & Eksplorator Ambiguitas Frasa Preposisi**
   - Pengguna memilih kalimat uji (`"I eat sushi with tuna"`, `"I eat sushi with chopsticks"`, `"hit the man with a bat"`) dan beralih antara lampiran PP ke Verb Phrase (`VP`) vs Noun Phrase (`NP`), plus penghitung otomatis batas bawah $2^n$ dan angka Catalan $C_n$ untuk $n = 1 \dots 6$ *prepositional phrases*.
4. **Simulator 4 (Week 11 & UAS Q4): Pembangun Decision Tree Gini Index Langkah-demi-Langkah**
   - Preset Dataset: **UAS 2025 Hiking Habits (11 baris)**, **Slide Play Weather (10 baris, mode Hitungan Benar vs Tampilkan Catatan Errata Slide 84-87)**, dan **Latihan Kembaran Keputusan Belajar**.
   - Menampilkan tabel frekuensi tiap atribut (`Yes/No`), perhitungan Gini tiap cabang dalam bentuk pecahan dan desimal, Weighted Gini Total, pemenang atribut pemecah, dan pohon keputusan SVG yang tumbuh bertahap.
5. **Simulator 5 (Week 12 & UAS Q5): K-Means 2D Clustering Stepper & WCSS Inspector**
   - Preset Dataset: **UAS 2025 (6 Observasi, $K=2$, Centroid awal Obs 2 & Obs 5)**, **Slide Customer Segmentation (`C1..C6`, $K=2$)**, dan mode klik bebas menambah titik di plot SVG.
   - Setiap klik `Iterasi Berikutnya` menampilkan tabel lengkap jarak kuadrat $d^2$ tanpa akar (trik non-kalkulator) dan jarak Euclidean $d$, penetapan klaster, koordinat centroid baru $\boldsymbol{\mu}_k^{(t)}$, status konvergensi, dan nilai total **WCSS**.

---

## 7. Spesifikasi Menu 3: Pembahasan Lengkap UAS Tahun Lalu (2025/2026)

Seluruh 5 nomor soal (termasuk sub-bagian `a` dan `b`) dibedah menggunakan antarmuka *Coba Sendiri Dulu -> Buka Langkah Pembahasan -> Cek Rubrik Poin Penuh*. Kunci matematis di bawah ini sudah diverifikasi:

### 7.1 Soal 1 (5%): Forward & Backward Chaining (`R1..R4`, `A1..A5`)
- **Aturan**: `R1` (`gives milk -> mammal`), `R2` (`has feathers AND flies AND lays eggs -> bird`), `R3` (`eats meat AND mammal -> carnivore`), `R4` (`has black stripes AND carnivore -> tiger`).
- **Working Memory Awal**: `A1: Hobbes has black stripes`, `A2: Hobbes eats meat`, `A3: Tweety has feathers`, `A4: Hobbes gives milk`, `A5: Tweety flies`.
- **1a. Backward Chaining (Tujuan: `Hobbes is a tiger`)**:
  - Cari aturan berkonsekuen `tiger` -> cocok `R4` (`?x = Hobbes`). Sub-tujuan: (1) `Hobbes has black stripes` (terbukti oleh `A1`), (2) `Hobbes is a carnivore` (belum ada di WM -> cari aturan).
  - Cari aturan berkonsekuen `carnivore` -> cocok `R3` (`?x = Hobbes`). Sub-tujuan: (1) `Hobbes eats meat` (terbukti oleh `A2`), (2) `Hobbes is a mammal` (belum ada di WM -> cari aturan).
  - Cari aturan berkonsekuen `mammal` -> cocok `R1` (`?x = Hobbes`). Sub-tujuan: `Hobbes gives milk` (terbukti oleh `A4`).
  - **Urutan Update Working Memory**: `R1` menyala -> tambah `A6: Hobbes is a mammal`; lalu `R3` terpenuhi -> tambah `A7: Hobbes is a carnivore`; lalu `R4` terpenuhi -> tambah `A8: Hobbes is a tiger`. Kesimpulan: **TRUE (Hobbes adalah harimau)**.
- **1b. Forward Chaining (Seluruh Fakta Turunan)**:
  - **Siklus 1**: cek `R1..R4` terhadap `A1..A5`. Hanya `R1` terpenuhi (`A4: Hobbes gives milk`) -> `R1` menyala -> WM bertambah **`A6: Hobbes is a mammal`**. (`R2` gagal karena fakta `Tweety lays eggs` tidak ada).
  - **Siklus 2**: cek aturan yang belum menyala. `R3` kini terpenuhi (`A2` + `A6`) -> `R3` menyala -> WM bertambah **`A7: Hobbes is a carnivore`**.
  - **Siklus 3**: `R4` kini terpenuhi (`A1` + `A7`) -> `R4` menyala -> WM bertambah **`A8: Hobbes is a tiger`**.
  - **Siklus 4**: tidak ada aturan baru yang bisa menyala -> **Berhenti (Halt)**. Total fakta turunan yang dapat ditarik hanya 3 (`A6, A7, A8`); tidak ada kesimpulan untuk `Tweety`.

### 7.2 Soal 2 (5%): Desain & Bottleneck Expert System
- **2a. Fase Merancang Expert System** (merujuk Week 8 Slide 20-21 & 28):
  - Penilaian kelayakan masalah (tidak cukup oleh pemrograman konvensional, ada kebutuhan, pakar bersedia dan bisa menjelaskan, pengetahuan bersifat heuristik/tidak pasti, lulus *Phone Call Test* 10-30 menit & kotak tengah matriks Greenwell).
  - *Knowledge Acquisition*: **Knowledge Engineer** berdialog dengan **Human Expert** untuk menggali/elisitasi pengetahuan (aturan, fakta, heuristik).
  - *Knowledge Representation & Encoding*: **Knowledge Engineer** memetakan dan mengkodekan pengetahuan secara eksplisit ke dalam *Knowledge Base* (misal *IF-THEN rules*, *frames*, atau *semantic net*) beserta *Inference Engine*.
  - *Evaluation & Refinement*: **Human Expert** menguji, mengevaluasi solusi serta rantai penalaran (*Explanation Facility*), dan memberi kritik perbaikan berulang kepada *Knowledge Engineer*.
- **2b. Mengapa Knowledge Acquisition Disebut ES "Bottleneck"**:
  - Karena mengekstrak pengetahuan dari pakar manusia merupakan fase yang paling memakan waktu, mahal, dan padat karya (*time-consuming and labor-intensive*, Slide 15 & 24).
  - Banyak pakar mengandalkan intuisi/pengalaman (*tacit / shallow knowledge*) sehingga sulit mengartikulasikan alasan keputusannya secara formal menjadi aturan IF-THEN yang bebas kontradiksi; proyek ES paling sering gagal pada tahap ini.

### 7.3 Soal 3 (5%): NLP Ambiguity & Peran Tugas Sintaksis pada Analisis Semantik
- **3a. Mengapa Pemahaman Bahasa Alami Sulit & Bagaimana Ambiguitas Memengaruhi Interpretasi Komputer**:
  - Bahasa alami sangat kaya struktur dan ambigu pada banyak tingkat: *Lexical* (`"interest"` sebagai ketertarikan vs bunga bank; `"pen"` kandang vs pulpen), *Syntactic* (`"I saw the man on the hill with a telescope"` atau `"eat sushi with chopsticks/tuna"`), *Semantic* (`"plant"`), dan *Pragmatic/Discourse* (kata ganti/ellipsis, `"That is not my dog"`).
  - Ambiguitas bersifat **eksplosif**: kalimat berakhiran $n$ *prepositional phrases* menghasilkan lebih dari $2^n$ parse (Catalan numbers: $2, 5, 14, 42, 132$).
  - Dampak bagi komputer: komputer tidak otomatis punya *common sense* atau *world knowledge*; bila suatu tahap (*pipeline*) memilih satu parse yang keliru di awal tanpa kemampuan *backtrack* (**Pipelining Problem**), kesalahan tersebut merusak interpretasi semantik/pragmatik di tahap berikutnya.
- **3b. Bagaimana Tugas Sintaksis Membantu Analisis Semantik Lebih Dalam**:
  - **Word Segmentation**: memecah deretan karakter mentah menjadi batas kata yang valid sehingga sistem mengenali unit leksikal sebelum memetakan makna.
  - **POS Tagging**: melabeli kelas kata (*Noun, Verb, Adjective, Preposition*) untuk memfilter makna kata homonim (misal `"saw"` sebagai kata kerja vs kata benda gergaji), langsung menyempitkan kandidat pada *Word Sense Disambiguation (WSD)*.
  - **Syntactic Parsing**: menghasilkan *parse tree* yang menentukan relasi struktural frasa (mana subjek/pelaku, kata kerja utama, objek, dan ke mana *prepositional phrase* menempel). Struktur pohon ini menjadi kerangka langsung bagi **Semantic Role Labeling (SRL)** (*agent, patient, instrument*) dan penyusunan *logical form* pada **Semantic Parsing**.

### 7.4 Soal 4 (10%): Decision Tree Gini Index untuk *Hiking Habits* (11 Baris)
- **Data Awal (Root)**: $N = 11$ baris (`Go Hiking?`: `Yes = 4`, `No = 7`), $\text{Gini}(\text{Root}) = 1 - (\frac{4}{11})^2 - (\frac{7}{11})^2 = \frac{56}{121} \approx 0.4628$.
- **Perhitungan Level 1 (Memilih Root Node)**:
  - `Weekend?`:
    - `N` ($3$ baris: `Y=0, N=3`): $\text{Gini} = 1 - 0^2 - 1^2 = 0$ (**Pure Node -> Daun `No`**).
    - `Y` ($8$ baris: `Y=4, N=4`): $\text{Gini} = 1 - (\frac{4}{8})^2 - (\frac{4}{8})^2 = 0.5$.
    - Total Weighted Gini = $\frac{3}{11}(0) + \frac{8}{11}(0.5) = \frac{4}{11} \approx \mathbf{0.3636}$.
  - `Weather`:
    - `R` ($5$ baris: `Y=1, N=4`): $\text{Gini} = 1 - (\frac{1}{5})^2 - (\frac{4}{5})^2 = \frac{8}{25} = 0.32$.
    - `S` ($6$ baris: `Y=3, N=3`): $\text{Gini} = 1 - (\frac{3}{6})^2 - (\frac{3}{6})^2 = 0.5$.
    - Total Weighted Gini = $\frac{5}{11}(0.32) + \frac{6}{11}(0.5) = \frac{4.6}{11} \approx 0.4182$.
  - `Company?`:
    - `N` ($4$ baris: `Y=1, N=3`): $\text{Gini} = 1 - (\frac{1}{4})^2 - (\frac{3}{4})^2 = \frac{6}{16} = 0.375$.
    - `Y` ($7$ baris: `Y=3, N=4`): $\text{Gini} = 1 - (\frac{3}{7})^2 - (\frac{4}{7})^2 = \frac{24}{49} \approx 0.4898$.
    - Total Weighted Gini = $\frac{4}{11}(0.375) + \frac{7}{11}(\frac{24}{49}) = \frac{1.5 + 24/7}{11} \approx 0.4481$.
  - **Kesimpulan Root**: **`Weekend?`** terpilih karena memiliki Weighted Gini terendah ($0.3636$).
- **Perhitungan Level 2 (Cabang `Weekend? = Y`, $N = 8$: `Y=4, N=4`)**:
  - `Weather`: `S` ($4$ baris: `Y=3, N=1`, $\text{Gini}=0.375$) dan `R` ($4$ baris: `Y=1, N=3`, $\text{Gini}=0.375$) -> Weighted Gini = $\frac{4}{8}(0.375) + \frac{4}{8}(0.375) = \mathbf{0.3750}$.
  - `Company?`: `N` ($3$ baris: `Y=1, N=2`, $\text{Gini}=\frac{4}{9}\approx 0.4444$) dan `Y` ($5$ baris: `Y=3, N=2`, $\text{Gini}=0.48$) -> Weighted Gini = $\frac{3}{8}(\frac{4}{9}) + \frac{5}{8}(0.48) = \frac{1}{6} + 0.3 = \frac{7}{15} \approx 0.4667$.
  - **Kesimpulan Level 2**: **`Weather`** terpilih karena Weighted Gini lebih rendah ($0.3750 < 0.4667$).
- **Perhitungan Level 3 (Pemecahan Atribut Terakhir `Company?`)**:
  - Sub-cabang `Weekend=Y` & `Weather=S` ($4$ baris): `Company=Y` -> $2$ baris (`Y=2, N=0`, $\text{Gini}=0$, **Daun `Yes`**); `Company=N` -> $2$ baris (`Y=1, N=1`, $\text{Gini}=0.5$; seluruh atribut telah terpakai sehingga menjadi simpul daun seri `Yes/No` 50%).
  - Sub-cabang `Weekend=Y` & `Weather=R` ($4$ baris): `Company=N` -> $1$ baris (`Y=0, N=1`, $\text{Gini}=0$, **Daun `No`**); `Company=Y` -> $3$ baris (`Y=1, N=2`, $\text{Gini}=0.4444$; seluruh atribut terpakai sehingga mayoritas menjadi **Daun `No`** dengan probabilitas $\frac{2}{3}$).

### 7.5 Soal 5 (10%): K-Means Clustering (`n=6, p=2, k=2`, Centroid Awal Obs 2 & Obs 5)
- **Data Observasi**: `Obs 1(1,4)`, `Obs 2(1,3)`, `Obs 3(0,4)`, `Obs 4(5,1)`, `Obs 5(6,2)`, `Obs 6(4,0)`.
- **Inisialisasi**: $\boldsymbol{\mu}_1^{(0)} = \text{Obs } 2 = (1, 3)$, $\boldsymbol{\mu}_2^{(0)} = \text{Obs } 5 = (6, 2)$.
- **Iterasi 1 (Assignment menggunakan Euclidean / trik $d^2$)**:
  - `Obs 1(1,4)`: $d_1^2 = 0^2+1^2 = 1$ ($d_1=1.00$), $d_2^2 = (-5)^2+2^2 = 29$ ($d_2\approx 5.39$) -> **Cluster 1**.
  - `Obs 2(1,3)`: $d_1^2 = 0$, $d_2^2 = (-5)^2+1^2 = 26$ ($d_2\approx 5.10$) -> **Cluster 1**.
  - `Obs 3(0,4)`: $d_1^2 = (-1)^2+1^2 = 2$ ($d_1\approx 1.41$), $d_2^2 = (-6)^2+2^2 = 40$ ($d_2\approx 6.32$) -> **Cluster 1**.
  - `Obs 4(5,1)`: $d_1^2 = 4^2+(-2)^2 = 20$ ($d_1\approx 4.47$), $d_2^2 = (-1)^2+(-1)^2 = 2$ ($d_2\approx 1.41$) -> **Cluster 2**.
  - `Obs 5(6,2)`: $d_1^2 = 5^2+(-1)^2 = 26$ ($d_1\approx 5.10$), $d_2^2 = 0$ -> **Cluster 2**.
  - `Obs 6(4,0)`: $d_1^2 = 3^2+(-3)^2 = 18$ ($d_1\approx 4.24$), $d_2^2 = (-2)^2+(-2)^2 = 8$ ($d_2\approx 2.83$) -> **Cluster 2**.
- **Pembaruan Centroid**:
  - $\boldsymbol{\mu}_1^{(1)} = \left(\frac{1+1+0}{3},\; \frac{4+3+4}{3}\right) = \left(\frac{2}{3},\; \frac{11}{3}\right) \approx (0.67,\; 3.67)$.
  - $\boldsymbol{\mu}_2^{(1)} = \left(\frac{5+6+4}{3},\; \frac{1+2+0}{3}\right) = \left(\frac{15}{3},\; \frac{3}{3}\right) = (5,\; 1)$.
- **Iterasi 2 (Cek Konvergensi)**:
  - `Obs 1..3` tetap jauh lebih dekat ke $\boldsymbol{\mu}_1^{(1)}$ ($d_1^2 \in \{0.22, 0.56, 0.56\}$ vs $d_2^2 \in \{25, 20, 34\}$); `Obs 4..6` tetap jauh lebih dekat ke $\boldsymbol{\mu}_2^{(1)}$ ($d_2^2 \in \{0, 2, 2\}$ vs $d_1^2 \in \{25.89, 31.22, 24.56\}$).
  - Tidak ada titik yang berpindah klaster -> **Algoritma Konvergen** dengan $\text{WCSS} = \frac{4}{3} + 4 = \frac{16}{3} \approx 5.33$.

---

## 8. Spesifikasi Menu 4 (8 Paket Latihan Mirip UAS) & Menu 5 (35 Soal Kuis)

### 8.1 Menu 4: Bank 8 Paket Latihan Studi Kasus & Hitungan Analitikal
1. **Latihan 1 (Twin Q1 - Chaining)**: Kasus Diagnosa Gangguan Server (`R1..R5`, fakta awal `F1..F4`), kerjakan *Backward Chaining* untuk hipotesis target + *Forward Chaining* seluruh fakta turunan beserta log *Working Memory*.
2. **Latihan 2 (Twin Q2 - Arsitektur ES & Greenwell)**: Studi kasus pemilihan proyek ES (*Kredit Perbankan vs Pelukis Poster vs Sopir*) memakai Matriks Greenwell 1988, *Phone Call Test*, dan diagram 6 komponen *Rule-Based ES* (`Agenda`, `Conflict Resolution`, `Explanation Facility`).
3. **Latihan 3 (Rotasi Hitungan 1 - Fuzzy Mamdani COG vs Sugeno WA)**: Menghitung evaluasi aturan `OR (max)` & `AND (min)`, menggambar area *clipping*, menghitung **COG** pada titik sampel kelipatan `10`, dan membandingkan hasil **Weighted Average (WA)** Zero-Order Sugeno tanpa kalkulator.
4. **Latihan 4 (Twin Q3 - NLP Ambiguity & Pipelining)**: Membedah ambiguitas 4 level pada kalimat uji baru (`"The doctor saw the patient with binoculars"`), menghitung jumlah parse Catalan untuk $n=3$ & $n=4$, serta menjelaskan solusi *Pipelining Problem*.
5. **Latihan 5 (Twin Q4 - Decision Tree Gini Index)**: Tabel 10 baris baru (*Kelayakan Pinjaman / Keputusan Belajar*) dengan hitungan pecahan manual hingga pohon keputusan lengkap dan aturan *stopping criteria*.
6. **Latihan 6 (Rotasi Hitungan 2 - K-NN & Confusion Matrix F1 / Macro vs Micro)**: Klasifikasi titik uji baru memakai *Euclidean* & *Manhattan Distance* ($K=3$), lalu menghitung `Accuracy, Precision, Recall, F1` serta membandingkan *Macro vs Micro-averaging* pada 2 kelas tidak seimbang.
7. **Latihan 7 (Twin Q5 - K-Means & Silhouette / Hierarchical $D_{\min}$)**: Dataset 6 titik baru dengan $K=2$, centroid awal tertentu, konvergensi, hitung `WCSS`, plus menghitung *Silhouette Coefficient* ($s = \frac{b-a}{\max(a,b)}$) untuk 1 titik sampel.
8. **Latihan 8 (Rotasi Studi Kasus - Pattern Recognition & AI Ethics UGM)**: Kasus *Overfitting vs Generalization* ($M=9$ vs $M=3$, *Curse of Dimensionality* $M^D$, *Kernel Trick* SVM) + studi kasus pelanggaran etika AI mahasiswa di UGM (6 prinsip UGM, verifikasi referensi halusinasi, *cognitive debt*, dan hak cipta).

### 8.2 Menu 5: Kuis Uji Ingatan Close-Book (35 Soal Pilihan Ganda)
- Terdiri dari 35 soal terbagi proporsional lintas 7 modul (masing-masing 5 soal per modul Week 8 s.d. 14).
- Menguji hafalan *close-book* atas: definisi tokoh, pembedaan istilah mirip (`Shallow vs Deep knowledge`, `Clipping vs Scaling`, `Generative vs Discriminative`, `Intra-class vs Inter-class variability`, `Core vs Border vs Noise`, `Macro vs Micro-averaging`, `Deontology vs Utilitarianism`), dan soal hitungan cepat 1 menit.
- Fitur interaktif: filter per modul atau *Full 35-Question Drill*, penjelasan langsung alasan opsi benar dan jebakan opsi salah dengan rujukan nomor slide, skor real-time, serta tombol `Latih Ulang Soal yang Salah`.

---

## 9. Persyaratan UI States, Aksesibilitas, & Antislop Delivery Gate

1. **Tiga State UI Wajib (`R-27`)**:
   - **Empty State**: tampilan jelas pada `Filter Soal Salah` atau `Scratchpad` ketika pengguna belum mencatat jawaban/kesalahan, lengkap dengan pesan penyebab dan tombol aksi langsung (`Mulai Kuis Sekarang` atau `Tampilkan Semua Modul`).
   - **Loading State**: penanda jelas saat inisialisasi atau rendering ulang rumus KaTeX / perpindahan simulator.
   - **Error State**: fallback informatif bila aset gambar slide atau CDN KaTeX gagal dimuat (menyajikan deskripsi teks alternatif lengkap dan representasi rumus teks yang tetap terbaca).
2. **Standar Kualitas & Delivery Gate (`antislop during`)**:
   - Seluruh persyaratan pada `DESIGN.md` (WCAG AA contrast, keyboard navigation `Tab`/`Enter`/`Escape`, `44x44px` tap target, zero horizontal overflow, light & dark mode konsisten, zero *em-dash* `U+2014`, zero dead controls) wajib lolos verifikasi sebelum aplikasi diserahkan pada fase pembangunan berikutnya.


abaikan line ini : i
