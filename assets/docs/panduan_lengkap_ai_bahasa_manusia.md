# Panduan Belajar UAS AI (Bab 8 – Bab 14) — Versi Bahasa Manusia & Runtut

> [!TIP]
> **Cara baca:** Urut dari **Bab 8 sampai Bab 14**. Semua bab saling nyambung — setiap bab baru muncul untuk memecahkan **kelemahan bab sebelumnya**. Di tiap bab sudah ada **perumpamaan sehari-hari**, **contoh kasus nyata**, dan **cara baca diagramnya**.

---

## Peta Besar: Benang Merah Bab 8 → Bab 14

```mermaid
flowchart TD
    B8["Bab 8: Expert System - Aturan kaku IF-THEN dari manusia"]
    B9["Bab 9: Fuzzy System - Aturan jadi abu-abu (0 sampai 1)"]
    B10["Bab 10: Intro to NLP - Paham kalimat bebas & ubah teks jadi angka"]
    B11["Bab 11: ML 1 Supervised - Belajar sendiri pakai kunci jawaban (label)"]
    B12["Bab 12: ML 2 Unsupervised - Kelompokkan data sendiri tanpa label"]
    B13["Bab 13: Pattern Recognition - Pipa lengkap dari foto/suara mentah ke ML"]
    B14["Bab 14: AI Ethics & Trend - Rem pengaman etika, XAI, RAG & Pedoman UGM"]

    B8 -->|"Masalah: terlalu kaku (0 atau 1)"| B9
    B9 -->|"Masalah: baru paham label kata sempit"| B10
    B10 -->|"Masalah: capek bikin aturan manual (Bottleneck)"| B11
    B11 -->|"Masalah: gimana kalau data tidak punya label?"| B12
    B12 -->|"Masalah: gimana kalau inputnya foto/suara mentah?"| B13
    B13 -->|"Masalah: AI makin kuat, rawan bias & halu"| B14
```

---

# BAB 8 (Minggu 8): EXPERT SYSTEM (Sistem Pakar)
*Ide dasar: "Gimana cara bikin komputer sepintar dokter spesialis? Pindahkan saja aturan di otak dokter ke komputer!"*

### 1. Siapa yang Membangun & Prosesnya (Slide 8, 21)
Ada 3 peran manusia:
* **Domain Expert:** Dokter aslinya yang punya ilmu.
* **Knowledge Engineer:** "Penerjemah" yang mewawancarai dokter lalu menuangkan ilmunya ke bahasa aturan komputer.
* **End User:** Pasien/pengguna awam yang konsultasi ke sistem.

Alur pembuatannya (*Process of Building an Expert System*):
`Human Expert` ↔ (*Dialog*) ↔ `Knowledge Engineer` → (*Explicit Knowledge*) → `Knowledge Base` → validasi balik ke `Human Expert`.
* *Logikanya:* Ilmu di kepala pakar awalnya berupa intuisi tersirat (**tacit knowledge**). Lewat wawancara, ilmu itu diubah jadi aturan tertulis yang jelas (**Explicit Knowledge**), dimasukkan ke sistem, lalu dicek ulang oleh pakar agar tidak ada salah tafsir.

### 2. Tiga Cara "Menulis" Pengetahuan ke Komputer (Slide 18, 19, 31)
1. **Production Rules (`IF-THEN`):**
   * Bagian `IF` = **Antecedent / Left-Hand-Side (LHS)** (syarat: `the light is red`).
   * Bagian `THEN` = **Consequent / Right-Hand-Side (RHS)** (aksi: `stop`).
   * Format singkat: `the light is red ==> stop`.
2. **PROLOG & Semantic-Net (Mind Map Pengetahuan):**
   * **PROLOG** menulis fakta sebagai predikat (`UniformColor(Owen, Red)`, `Team(Owen, Liverpool)`, `AKO(Owen, Person)`, `HasPart(Person, Nose)`, `ISA(Person, Mammal)`).
   * **Semantic-Net** menggambarkannya jadi jaringan kotak & panah (`ako` = *a kind of*, `isa` = *is a*, `has-part`, `team`, `uniform color`). Hebatnya ada **pewarisan (*inheritance*)**: komputer otomatis tahu *"Owen itu Mamalia dan punya Hidung"* lewat rantai `Owen → Person → Mammal & Nose` tanpa perlu ditulis manual satu-satu!
3. **Frame-Based KB & First-Order Logic (FOL):**
   * Kayak **kartu biodata / Class & Object (OOP)** bertingkat (`Animals` → `Birds` & `Mammals` → `Penguins`, `Cats`, `Bats` → individu `Opus`, `Bill`, `Pat`) dengan panah **`Subset`** (sub-kelompok) dan **`Member`** (individu).
   * Hebatnya ada **pengecualian (*override*)**: `Birds` default-nya `Flies: T`, tapi `Penguins` menimpa jadi `Flies: F`; `Mammals` default-nya `Legs: 4, Flies: F`, tapi `Bats` (kelelawar) menimpa jadi `Legs: 2, Flies: T`. Semua kotak ini bisa diterjemahkan ke rumus logika formal **FOL** (`Birds ⊂ Animals`, `Opus ∈ Penguins`, `Rel(Flies, Penguins, F)`).

```mermaid
flowchart TD
    subgraph SNET["Semantic-Net (Pewarisan / Inheritance)"]
        O1["Owen"] -->|"ako"| P1["Person"]
        P1 -->|"isa"| M1["Mammal"]
        P1 -->|"has-part"| N1["Nose"]
        O1 -->|"uniform color"| R1["Red"]
        O1 -->|"team"| L1["Liverpool"]
    end

    subgraph FRAME["Frame-Based KB (Pewarisan + Override)"]
        AN["Animals (Alive: T, Flies: F)"] -->|"Subset"| BI["Birds (Legs: 2, Flies: T)"]
        AN -->|"Subset"| MA["Mammals (Legs: 4)"]
        BI -->|"Subset"| PE["Penguins (Override Flies: F)"]
        MA -->|"Subset"| BA["Bats (Override Legs: 2, Flies: T)"]
        PE -->|"Member"| OP["Opus"]
    end
```

### 3. Arsitektur 6 Komponen, `AGENDA` & Siklus Otak (Slide 6, 12, 32)
Sistem pakar **memisahkan "buku aturan" dari "mesinnya"** supaya kalau ada ilmu baru, cukup tambah aturan tanpa bongkar ulang program mesin.
1. **Knowledge Base (KB — Statis):** Buku panduan permanen berisi aturan `IF-THEN` & fakta domain.
2. **Working Memory (WM — Dinamis):** Kertas coretan sementara berisi gejala pasien **hari ini** + kesimpulan baru yang ditemukan selama sesi.
3. **Inference Engine (IE):** Otak kontrol yang menjalankan siklus **`Match – Resolve – Act`**:
   * **Match:** Cari semua aturan yang syarat `IF`-nya cocok dengan WM → masuk ke **Conflict Set**.
   * **Resolve:** Urutkan prioritasnya di dalam kotak **AGENDA** (*to-do list* prioritas).
   * **Act:** Jalankan 1 aturan teratas, masukkan hasil `THEN`-nya ke WM. Ulangi sampai selesai!
4. **Explanation Facility:** Menjawab **`Why?`** (*kenapa sistem nanya gejala ini?*) dan **`How?`** (*kok bisa sistem menyimpulkan ini?*).
5. **Knowledge Acquisition Facility:** Pintu input/edit aturan untuk pakar & *Knowledge Engineer*.
6. **User Interface:** Layar tanya-jawab untuk pengguna.

### 4. Forward vs Backward Chaining, Conflict Resolution & Certainty Factor
* **Forward Chaining (*Data-Driven* / Bottom-Up):** Kayak **detektif di TKP** — mulai dari fakta awal di WM, maju terus mencari semua kesimpulan yang mungkin. Cocok untuk *monitoring/konfigurasi*, tapi bisa memicu banyak fakta tidak relevan.
* **Backward Chaining (*Goal-Driven* / Top-Down):** Kayak **dokter yang curiga 1 penyakit** — mulai dari 1 target (*Goal*), mundur cek syaratnya satu per satu sebagai *sub-goal*. Hemat pertanyaan, cocok untuk *diagnosis*.
* **Conflict Resolution (Wasit saat banyak aturan cocok bersamaan):**
  * **Refraction:** Aturan yang sudah dijalankan dengan fakta sama **tidak boleh diulang** (cegah *infinite loop*).
  * **Recency:** Pilih yang cocok dengan fakta paling baru masuk WM.
  * **Specificity:** Pilih yang syaratnya paling banyak/detail.
  * **Rule Ordering (First-Match):** Pilih nomor aturan paling atas (standar ujian).
* **Certainty Factor (CF):** Skala keyakinan `-1` (pasti salah), `0` (tidak tahu), sampai `+1` (pasti benar). Gabungan 2 bukti positif independen:
  $$CF_{combine} = CF_1 + CF_2 \cdot (1 - CF_1)$$
  *(Logika: bukti ke-2 cuma mengisi "sisa keraguan" `(1 - CF1)` yang belum terisi bukti ke-1).*

### 5. 9 Kategori Tugas, Types of Expertise & Bottleneck (Slide 26, 40)
* **9 Broad Classes of ES:** *Configuration* (rakit komponen), *Interpretation* (baca arti data), *Monitoring* (awasi vs standar), *Diagnosis* (cari penyebab), *Prognosis* (ramal ke depan), *Remedy* (beri solusi), *Planning* (susun langkah aksi), *Control* (atur proses penuh), *Instruction* (tutor cerdas *why/how/what if*).
* **Types of Expertise (Matriks 3×3):** Expert System klasik **jago** di bidang **Strictly procedural & Analytical** (*Typist, Mathematician, Economist/Programmer*), tapi **sangat lemah** di bidang **Highly creative & High-level social skills** (*Musician, Author/Poet, Senior Manager*).
* **6 Fase Desain & Knowledge Acquisition Bottleneck:** *Problem Identification → Knowledge Acquisition → Knowledge Representation → Prototyping → Testing (Verification & Validation) → Deployment & Maintenance*. Tahap **Knowledge Acquisition** disebut **bottleneck** karena ilmu pakar banyak yang *tacit* (intuisi), ada *communication gap*, pakar sibuk, dan antar pakar bisa beda pendapat.

---

# BAB 9 (Minggu 9): FUZZY SYSTEM (Logika Samar)
> **Perumpamaan Utama: Bikin Kipas Angin Otomatis di Kamar!**

### 1. Kenapa Ada Fuzzy? (Sakelar Lampu vs Dimmer)
Kalau pakai logika biasa (*Crisp*): `IF Suhu >= 30°C THEN Kipas Kencang`. Masalahnya: suhu `29.9°C` kipas **mati total (`0`)**, naik `0.1°C` jadi `30.0°C` kipas langsung **ngebut (`1`)**!
Otak manusia itu kayak **dimmer / keran air**: suhu `28°C` bukan 100% Hangat atau 100% Panas, tapi **"60% Hangat (`0.6`) dan mulai 40% Panas (`0.4`)"**. Angka `0` sampai `1` inilah **Derajat Keanggotaan (`μ`)**.

### 2. Cara Baca Diagram Grafik Input: Teknik "Naik Lift" & "Jalan Kaki"
```text
Sumbu Y (Derajat μ)
 1.0 |-----\           /\           /-----
     |Dingin\         /  \         / Panas
 0.5 |       \       /    \       /
     |        \     /Hangat\     /
 0.0 +----+----+---+----+---+----+----+---> Sumbu X (Suhu °C)
         15   20  22   26  28   32   35
```
* **Anatomi Kurva:** **Core** (atap datar bernilai `1`), **Boundary** (lereng abu-abu `0 < μ < 1`), **Support** (seluruh alas bernilai `> 0`). Bentuknya ada **Segitiga `(a,b,c)`**, **Trapesium `(a,b,c,d)`**, dan **Gaussian** (lonceng mulus).
* **Cara baca nilai `μ` (Teknik "Naik Lift"):** Cari suhu `28°C` di Sumbu X, lalu tarik garis lurus ke atas!
  * Gak nabrak kurva `Dingin` → **`μ(Dingin) = 0`**.
  * Nabrak atap datar → langsung **`1`** (gak usah hitung!).
  * Nabrak lereng **turun** `Hangat` (dari puncak `26` ke kaki `32`) → ukur sisa jarak ke kaki kanan: `(32 - 28) / (32 - 26) = 4/6 = 0.67`.
  * Nabrak lereng **naik** `Panas` (dari kaki `26` ke puncak `32`) → ukur jarak dari kaki kiri: `(28 - 26) / (32 - 26) = 2/6 = 0.33`.
  *(Satu angka X boleh nabrak 2 kurva sekaligus!)*

### 3. Simulasi 4 Langkah FIS (Suhu = `28°C`, Kelembapan = `70%`)
1. **Fuzzification (Ubah angka sensor jadi "perasaan"):** Misal dapat `Hangat = 0.6`, `Panas = 0.4`, dan `Lembap = 0.8`.
2. **Rule Evaluation (Adu aturan `IF-THEN`):**
   * *Logika `AND = MIN`:* Syarat naik *roller coaster* ("Tinggi **DAN** Berani") dibatasi sisi terlemahmu.
   * *Logika `OR = MAX`:* Syarat diskon ("Member **ATAU** QRIS") cukup salah satu terkuat yang menang.
   * *Logika `NOT = 1 - μ`.*
   * Misal 2 aturan:
     * **R1:** `IF Hangat (0.6) AND Lembap (0.8) THEN Kipas Sedang (50%)` → `α1 = min(0.6, 0.8) = 0.6`
     * **R2:** `IF Panas (0.4) AND Lembap (0.8) THEN Kipas Kencang (90%)` → `α2 = min(0.4, 0.8) = 0.4`
     *(Kalau `α = 0`, aturan mati / tidak berkontribusi).*
3. **Aggregation & Defuzzification (Pilih 1 Angka Pasti!) — Sugeno vs Mamdani:**
   * **A. Cara SUGENO (*Kayak Hitung IPK / Rata-Rata Berbobot* — Cepat!):**
     Konsekuen langsung berupa angka konstanta (**Orde-0**) atau persamaan linear (**Orde-1**).
     $$z^* = \frac{(0.6 \times 50) + (0.4 \times 90)}{0.6 + 0.4} = \frac{30 + 36}{1.0} = \mathbf{66\%}$$
     > [!WARNING]
     > **Jebakan UAS:** Penyebut Sugeno selalu **Total `α`**, bukan jumlah aturan!
   * **B. Cara MAMDANI (*Teknik "Gunting Kue" & Cari Titik Keseimbangan*):**
     Kurva output `Sedang` digunting datar setinggi `0.6`, kurva `Kencang` digunting setinggi `0.4`, lalu digabung (**Aggregation `MAX`** = ambil atap tertinggi):
     ```text
     Sumbu Y (μ)
      0.6 |      ===========
          |     /###########\
      0.4 |    /#############==============
          |   /############################\
      0.0 +--+----+----+----+----+----+----+---> Kecepatan Kipas (z)
            20   30   40   50   60   70   80  90
     ```
     * **COG / Centroid (Titik Berat):** Taruh kue arsiran `#` di ujung jari sampai seimbang! Ambil sampel titik `zi` (misal `30, 40, ..., 80`), baca tingginya `μ(zi)`, lalu hitung $z^* = \frac{\sum (\mu(z_i) \cdot z_i)}{\sum \mu(z_i)}$.
     * **Bisector:** Potong vertikal yang membagi luas arsiran **50% kiri & 50% kanan**.
     * **MOM (Mean of Maximum):** Ambil titik tengah dari **atap yang paling tinggi** saja.

---

# BAB 10 (Minggu 10): INTRO TO NLP (Natural Language Processing)
> **Perumpamaan Utama: Robot/Alien jago matematika yang baru belajar membaca chat manusia!**

### 1. 5 Level Analisis Bahasa (Dari Kulit sampai Isi)
Contoh chat: *"Budi memarahi Andi karena **ia** telat. Lalu Budi berkata, 'Ruangan ini panas banget ya'."*
1. **Morphology (Bedah 1 kata):** Gunting kata (**Tokenization**), buang kata umum tak penting (*stop words*), lalu cari kata dasar:
   * **Stemming** (*Tukang pangkas cepat*): potong buntut kasar (`studies → studi`).
   * **Lemmatization** (*Pustakawan buka kamus*): cari kata dasar kamus valid (`better → good`).
2. **Syntax (Tata bahasa):** **POS Tagging** (tempel stiker Noun/Verb biar gak ketuker *"book a book"*) & **Parsing** (pohon struktur kalimat / *Parse Tree*).
3. **Semantics (Arti harfiah):** *"Ruangan ini panas"* = suhu ruang tinggi (*Word Sense Disambiguation*).
4. **Pragmatics (Maksud/kode situasi):** Maksud Budi bukan lapor cuaca, tapi **tolong nyalain AC**!
5. **Discourse (Hubungan lintas kalimat):** Menebak kata ganti *"ia"* merujuk ke **Andi** (**Coreference Resolution**).

### 2. Ambiguitas & Cara Baca Diagram Parse Tree + Bilangan Catalan
* **Lexical Ambiguity:** 1 kata banyak arti (*"bisa"* = racun/mampu; *"bank"* = tempat uang/tepi sungai).
* **Semantic Ambiguity:** 1 struktur, 2 logika (*"Every man loves a woman"*).
* **Syntactic Ambiguity (PP Attachment):** *"I saw the man **with the telescope**"* punya **2 Parse Tree**:

```text
POHON 1: PP nempel ke Verb (saw)            POHON 2: PP nempel ke Noun (the man)
"SAYA melihat PAKAI teleskop"               "Saya melihat PRIA YG BAWA teleskop"
             S                                           S
           /   \                                       /   \
         NP     VP                                   NP     VP
         |    /  |  \                                |    /    \
         I   V  NP   PP                              I   V      NP
             |   |    |                                  |    /    \
            saw the  with the                           saw  NP     PP
                man  telescope                               |       |
                                                          the man  with the
                                                                   telescope
```
* Jumlah pohon tafsir untuk `n` PP berantai mengikuti **Bilangan Catalan**: $C_n = \frac{(2n)!}{(n+1)!\,n!}$.
  * **Wajib hafal:** `1 PP = 2`, `2 PP = 5` *(bukan 4!)*, `3 PP = 14`, `4 PP = 42`.

### 3. Mengubah Teks Jadi Angka (Contoh: `D1 = "anjing gigit orang"` vs `D2 = "orang gigit anjing"`)
1. **Bag-of-Words (BoW — *Masukin kata ke karung*):** Hitung frekuensi kata (*Sparse Vector*, penuh angka nol). *Kelemahan:* urutan hilang → `D1` dan `D2` dianggap **100% sama**!
2. **TF-IDF (*Kata khas skor tinggi, kata pasaran = 0*):** $\text{TF-IDF} = \text{TF}(t,d) \times \log_{10}(N / \text{DF}(t))$. Kalau kata *"yang"* muncul di semua 10 dokumen (`DF=10`), `log(10/10) = 0` → bobotnya `0`!
3. **N-Gram (*Autocomplete Keyboard HP*):** Tebak kata berikut dari `N - 1` kata sebelumnya (*Markov Assumption*): Unigram, Bigram (`P(pagi|selamat)`), Trigram.
4. **Word Embeddings (Word2Vec / GloVe — *Peta Koordinat Makna*):** Vektor padat (*Dense Vector*) di mana kata semakna duduk berdekatan (`Raja - Pria + Wanita ≈ Ratu`).

---

# BAB 11 (Minggu 11): MACHINE LEARNING 1 (Supervised Learning)
> **Perumpamaan Utama: Belajar pakai Buku Soal + Kunci Jawaban (Label)!**

### 1. Konsep Dasar, Split Data & Overfitting vs Underfitting
* **Classification** (tebak kategori: Lulus/Tidak) vs **Regression** (tebak angka kontinu: nilai 85.5).
* **Train / Validation / Test:** Soal Latihan / Try-out setel *hyperparameter* / UAS Asli (haram diintip!).
* **Underfitting (*High Bias*):** Kurang belajar — latihan jelek, ujian jelek.
* **Overfitting (*High Variance*):** Hafal mati soal latihan termasuk *noise* — latihan 100%, pas UAS anjlok!

### 2. K-NN (*"Kamu adalah cerminan K teman terdekatmu"*)
* **Lazy Learner** (tidak ada training di awal). Saat data baru (misal **Gina**, belajar 4 jam) datang, ukur jarak ($d^2$) ke semua data latih, ambil `K` tetangga terdekat (misal `K = 3`), lalu voting mayoritas!
* `K` terlalu kecil (`K=1`) → *Overfit*; `K` terlalu besar → *Underfit*; pilih `K` **ganjil** untuk 2 kelas biar gak seri.
* **Kenapa WAJIB Feature Scaling?** Kalau fitur **Uang Saku** (jutaan) digabung **Jam Belajar** (satuan), selisih uang saku bakal "menindas" jam belajar di rumus jarak. Semua fitur wajib disamakan skalanya ke `0–1`.

### 3. Decision Tree 2 Tingkat — Kasus *"Hari Ini Jadi Main Futsal Gak?"*
*Perumpamaan:* Memisahkan bola campur (`Ya/Tidak`) ke keranjang bersih pakai pertanyaan.
**Gini Impurity** = *"Skor kecampur-adukan"*: **`Gini = 0`** (murni 100% → **STOP, jadi Leaf!**), **`Gini = 0.5`** (paling campur 50:50). Rumus: $\text{Gini} = 1 - \sum p_i^2$. Pilih pertanyaan dengan **Weighted Gini TERKECIL**!

Data **6 hari**:
`H1(Hujan:Y, Kosong:Y -> T)`, `H2(Y, Y -> T)`, `H3(Y, T -> T)`, `H4(T, Y -> Y)`, `H5(T, Y -> Y)`, `H6(T, T -> T)`.

1. **Langkah 1 — Adu Root (`Hujan?` vs `Lapangan Kosong?`):**
   * **Tes `Hujan?`:**
     * `Ya` (`3 hari`: 0Y, 3T) → `Gini = 0` (**Murni! Leaf: Tidak**).
     * `Tidak` (`3 hari`: 2Y, 1T) → `Gini = 1 - ((2/3)² + (1/3)²) = 4/9 ≈ 0.444`.
     * **Weighted Gini** = `(3/6)·0 + (3/6)·(4/9) = 2/9 ≈ 0.222` ← **TERKECIL (MENANG!)**
   * **Tes `Lapangan Kosong?`:**
     * `Tidak` (`2 hari`: 0Y, 2T) → `Gini = 0`.
     * `Ya` (`4 hari`: 2Y, 2T) → `Gini = 0.5`.
     * **Weighted Gini** = `(2/6)·0 + (4/6)·0.5 = 0.333`.
2. **Langkah 2 — Pecah Cabang yang Belum Murni:**
   * Cabang `Hujan = Ya` sudah `Gini = 0` → **STOP (Leaf: Tidak)**.
   * Cabang `Hujan = Tidak` (H4, H5, H6) dipecah lagi pakai `Lapangan Kosong?`: `Ya` (2Y, 0T → `Gini=0`, **Leaf: Ya**), `Tidak` (0Y, 1T → `Gini=0`, **Leaf: Tidak**).

```text
                    [ Hujan? ]
                    /        \
               Ya  /          \ Tidak
      [ LEAF: TIDAK ]      [ Lapangan Kosong? ]
       (Gini = 0)             /            \
                         Ya  /              \ Tidak
                    [ LEAF: YA ]       [ LEAF: TIDAK ]
```
*(Kalau pakai **Entropy / ID3**: alurnya 100% sama, cuma pilih **Information Gain TERBESAR**.)*
> [!IMPORTANT]
> **Errata Slide 84–87 (PPT Kuliah):** Terdapat typo hitungan manual di slide contoh PPT. Saat UAS, **selalu percaya rumus `1 - Σ p_i^2`**!

### 4. Evaluasi: Confusion Matrix & Jebakan Accuracy
* **TP** (tebak +, benar +), **TN** (tebak -, benar -), **FP / Type I Error** (*Alarm Palsu / PHP*), **FN / Type II Error** (*Kecolongan*).
* **Kenapa Accuracy bisa menipu?** Di tes kanker 100 orang (99 Sehat, 1 Kanker), AI pemalas yang menebak semua "Sehat" dapat **Accuracy = 99%**, padahal **Recall = 0%** (pasien kanker lolos semua!).
* **Kapan pakai yang mana:**
  * **Precision** `= TP/(TP+FP)` → Utamakan kalau **FP mahal** (filter spam: jangan sampai email penting masuk spam).
  * **Recall (Sensitivity)** `= TP/(TP+FN)` → Utamakan kalau **FN fatal** (deteksi kanker: jangan sampai pasien sakit lolos).
  * **F1-Score** `= 2·(Prec·Rec)/(Prec+Rec)` → Penengah di data timpang (*imbalanced*).

---

# BAB 12 (Minggu 12): MACHINE LEARNING 2 (Unsupervised Learning)
> **Kasus Nyata: Mengelompokkan Pelanggan Kafe tanpa label!**
> Data: `x` = jumlah datang/bulan, `y` = belanja (puluhan ribu).
> `P1(1,2)`, `P2(2,1)` *(Grup Hemat)* | `P3(8,8)`, `P4(9,9)` *(Grup Sultan)*.

### 1. Simulasi K-Means (`K = 2`)
1. **Inisialisasi:** Taruh 2 pusat awal: `μ1 = (1, 2)` dan `μ2 = (8, 8)`.
2. **Assignment (pakai $d^2$ tanpa akar!):** `P1, P2` jauh lebih dekat ke `μ1` → **Klaster 1**; `P3, P4` jauh lebih dekat ke `μ2` → **Klaster 2**.
3. **Update Centroid (rata-rata):** `μ1 baru = (1.5, 1.5)`, `μ2 baru = (8.5, 8.5)`.
4. **Cek Konvergensi:** Hitung ulang, gak ada yang pindah klaster → **KONVERGEN (STOP)!** Total jarak kuadrat ke pusat (**WCSS**) = `0.5 + 0.5 + 0.5 + 0.5 = 2.0`.
* **Cari `K` Optimal:** **Elbow Method** (titik tekukan siku grafik WCSS) & **Silhouette Score** (`-1` s.d. `+1`, makin dekat `+1` makin bagus).

### 2. 4 Metrik Jarak
* **Euclidean (`L2`):** Garis lurus miring (*drone terbang*), peka *outlier*.
* **Manhattan (`L1`):** Jalan blok siku-siku, lebih tahan *outlier*.
* **Minkowski (`Lp`):** Induk keduanya (`p=1` Manhattan, `p=2` Euclidean).
* **Cosine Similarity:** Cuma lihat **sudut arah** — pelanggan beli *1 kopi + 1 roti* vs *10 kopi + 10 roti* punya sudut `0°` (selera 100% sama!). Favorit di NLP.

### 3. Muncul Pelanggan ke-5 Si Nyasar: `P5(2, 9)` (Outlier!) — Beda 3 Algoritma
* **K-Means:** Memaksa `P5` masuk Klaster 2 → pusat Klaster 2 langsung ketarik melenceng! *(Lemah di outlier, bentuk cuma bulat, wajib nebak `K` di awal).*
* **Hierarchical Clustering (*Dendrogram*):** Gak perlu nebak `K` di awal! `P1&P2` gabung dulu, `P3&P4` gabung dulu, `P5` gabung paling terakhir di puncak pohon — tinggal **gunting** pohonnya di tengah! Ada **Agglomerative** (*Bottom-Up*) vs **Divisive** (*Top-Down*), dan 4 *Linkage*: *Single* (rawan *chaining*), *Complete* (kompak), *Average*, *Ward's*.
* **DBSCAN (*Lingkaran Pertemanan `ε` & `MinPts`*):**
  * `P1 & P2` saling dekat dalam radius `ε` → **Core Point** (Klaster 1). `P3 & P4` → **Core Point** (Klaster 2). Titik pinggiran dekat Core → **Border Point**.
  * `P5(2, 9)` sendirian tanpa teman → langsung dicap **Noise / Outlier**!
  * *Keunggulan:* Tidak perlu `K`, bisa bentuk aneh (**bulan sabit / spiral**), otomatis deteksi *outlier*.

---

# BAB 13 (Minggu 13): PATTERN RECOGNITION (Pengenalan Pola)
> **Kasus Nyata: Mesin Absen Wajah (*Face Recognition*) di depan ruang kelas!**

### 1. 5 Langkah Pipeline
`1. Acquisition (Kamera potret wajah)` → `2. Preprocessing (Hapus blur/gelap & Segmentasi potong kotak wajah)` → `3. Feature Extraction / Selection` → `4. Classification (Tebak siapa)` → `5. Post-processing (Cek konteks jadwal kelas)`.

* **Kenapa gak pakai semua 1 juta piksel foto?** Kena **Curse of Dimensionality** (fitur kebanyakan bikin ruang data kosong kayak nyari jarum di stadion → butuh jutaan foto latihan).
* **Feature Extraction vs Selection:**
  * **Extraction** *(Bikin jus campuran)*: **Menciptakan fitur baru** hasil olahan (PCA, HOG, SIFT, MFCC).
  * **Selection** *(Milih apel bagus)*: **Memilih sebagian fitur asli** terbaik (mata & hidung), buang yang gak penting (warna baju & tembok).

### 2. 4 Pendekatan, Teorema Bayes & Generalization
* **4 Pendekatan *(Menebak Huruf `A`)*:** *Template Matching* (tempel cetakan, gagal kalau miring/skala berubah), *Statistical* (peluang/Bayes), *Syntactic/Structural* (komponen primitif: sidik jari, tulisan tangan), *Neural* (Deep Learning/CNN otomatis cari fitur).
* **Teorema Bayes:** $P(\omega_i \mid x) = \frac{P(x \mid \omega_i) \cdot P(\omega_i)}{P(x)}$. Cukup bandingkan **`Likelihood × Prior` terbesar**!
  * *Contoh:* Pasien batuk → **Flu** (`Prior 0.9 × Likelihood 0.8 = 0.72`) menang telak lawan **Penyakit Langka X** (`Prior 0.01 × Likelihood 0.99 = 0.0099`).
* **Generalization vs Memorization:** Mesin bagus tetap kenal wajahmu walau kamu pakai kacamata/jaket (*Generalization*), bukan cuma kenal baju di foto KTP (*Memorization*). Aplikasi: Biometrik, OCR, *Speech Recognition*, *Medical Imaging*.

---

# BAB 14 (Minggu 14): AI ETHICS & RESEARCH TREND
> **Kasus Nyata: AI untuk Rekrutmen Kerja, Diagnosa Medis, dan Tugas Kuliah di UGM.**

### 1. 4 Pilar Etika AI (`F – T – A – P`) & Risiko GenAI
1. **Fairness (Bias):** AI gak punya "niat jahat". Bias muncul karena data sejarah manusia (**"garbage in, bias out"**).
2. **Transparency / XAI:** Membuka **kotak hitam (*black-box*)** Deep Learning agar keputusannya bisa dijelaskan & diaudit.
3. **Accountability:** Kejelasan pihak yang bertanggung jawab secara hukum & moral saat AI salah.
4. **Privacy:** *Informed consent* (izin) dan anonimitas data latih.
* **Bahaya GenAI:** **Hallucination** (mengarang fakta/sitasi palsu dengan bahasa meyakinkan) & **Deepfake**.

### 2. Pedoman GenAI UGM 2024 *(Wajib Hafal buat Esai UAS!)*
GenAI cuma **alat bantu (*assistive tool*)** kayak kalkulator, BUKAN joki atau penulis utama!
* **2 Kata Kunci Wajib:** **Transparansi & Deklarasi** (jujur cantumkan tool, versi, dan bagian yang dibantu) + **Tanggung Jawab Penuh di Manusia** (wajib cek fakta/halusinasi; dilarang *copy-paste* plagiat & dilarang upload data rahasia/naskah belum terbit ke GenAI publik).

### 3. 4 Tren Riset AI Terkini
1. **GenAI + RAG (*Ujian Open-Book*):** **RAG bukan melatih ulang bobot LLM**, melainkan menyuntikkan dokumen eksternal terpercaya ke prompt sebagai "buku contekan" untuk menekan halusinasi.
2. **Explainable AI (XAI):** **SHAP & LIME** untuk menerawang *black-box*.
3. **Multimodal & Agentic AI:** Memproses teks/gambar/audio/video sekaligus (*Multimodal*) & merencanakan/mengeksekusi aksi sendiri pakai *tools* (*Agentic*).
4. **Green AI & Edge AI:** Hemat listrik pelatihan (*Green AI*) + kecilkan ukuran model pakai **Quantization & Pruning** biar jalan di HP/IoT lokal (*Edge AI*).
