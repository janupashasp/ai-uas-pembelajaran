# DESIGN.md: Sistem Desain & Arah Visual Aplikasi Belajar UAS Kecerdasan Artifisial (MII212401 UGM)

Dokumen ini mengunci sistem desain untuk aplikasi web pembelajaran intensif kebut 1/2 malam **Studio Belajar UAS Kecerdasan Artifisial (MII212401)** di direktori `kecerdasan-artifisial/`, disusun selaras dengan `ui-ux-pro-max` (*Minimalism & Swiss Style* + *Academic/Research*) dan seluruh aturan `antislop`, `antislop-ui`, `antislop-copywriting`, `antislop-human`, dan `antislop-layoutmobile` dalam mode **DURING**.

---

## 1. Design Read & Tiga Dial Liveliness

> Reading this as: ruang belajar visual interaktif kebut 1/2 malam UAS Kecerdasan Artifisial UGM (close-book) untuk mahasiswa tahap awal, dengan gaya Swiss Academic Editorial yang kontras dan bebas paragraf panjang, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

| Dial | Nilai | Penjabaran Keputusan Desain |
|---|---|---|
| **ENERGY** | `2 (Balanced)` | Menggunakan banner modul beridentitas UGM Deep Navy (`#0C2340`) dengan garis aksen Gold (`#FBBF24`) dan tipografi serif editorial (`Crimson Pro`) pada judul utama, dipadukan bidang baca bersih (`#F8FAFC` / `#FFFFFF`) untuk fokus penuh tanpa gangguan visual. |
| **RHYTHM** | `2 (Consistent with purposeful breaks)` | Komposisi bervariasi sesuai kebutuhan konten: Split Diagram + Poin Anatomi, Simulator Interaktif SVG, Tabel Komparasi Zonal, Kartu Rumus LaTeX + Arti Simbol, dan Kotak Jebakan Ujian (bukan pengulangan grid kartu identik). |
| **MOTION** | `1 (Hover, focus, and state transitions only)` | Transisi halus `150ms - 220ms` hanya saat memajukan langkah simulator, membuka/menutup panel petunjuk (*hint*), memperbesar screenshot slide (lightbox), atau mengganti tema Terang/Gelap. Menghormati `prefers-reduced-motion: reduce`. Tanpa animasi melayang, memantul, atau status dot berkedip terus-menerus. |

---

## 2. Palet Warna & Verifikasi Kontras WCAG AA (`R-01`, `R-21`, `R-25`, `R-29`, `R-34`)

Palet dibatasi pada **2 warna inti (UGM Deep Navy `#0C2340` + Academic Royal Blue `#1D4ED8`) + 1 warna aksen terukur (Warm Amber/Gold `#B45309` / `#FBBF24`)**, ditambah warna semantik status jawaban (Emerald & Crimson) serta netral slate.

### 2.1 Mode Terang (Default: Academic Tactical & Visual-First)
- `--bg-page`: `#F8FAFC` (latar halaman utama)
- `--bg-card`: `#FFFFFF` (panel konten, kartu rumus, wadah simulator)
- `--bg-surface`: `#F1F5F9` (latar blok kode, wadah tabel alternatif, zona instruksi)
- `--bg-callout`: `#EFF6FF` (latar kotak intuisi / konsep inti bertepi kiri `#1D4ED8`)
- `--bg-warn`: `#FFFBEB` (latar kotak Peringatan Jebakan Close-Book / Errata Slide bertepi `#B45309`)
- `--border`: `#CBD5E1` (garis pemisah struktural dengan kontras tepi jelas)
- `--text-primary`: `#0F172A` (rasio kontras `17.06:1` di atas `#F8FAFC`, `17.85:1` di atas `#FFFFFF`)
- `--text-secondary`: `#334155` (rasio kontras `9.90:1` di atas `#F8FAFC`)
- `--text-muted`: `#475569` (rasio kontras `6.92:1` di atas `#F1F5F9`)
- `--core-navy`: `#0C2340` (banner modul & header tabel; rasio `15.79:1` di atas `#FFFFFF`)
- `--core-blue`: `#1D4ED8` (tautan aktif, tombol sekunder, sorotan cabang aktif simulator; teks putih `#FFFFFF` di atasnya mencapai `6.70:1`)
- `--accent-amber`: `#B45309` (tombol CTA utama berteks `#FFFFFF` mencapai `5.02:1`)
- `--accent-gold-on-navy`: `#FBBF24` (label nomor bab & aksen di atas `#0C2340` mencapai `9.46:1`)
- `--semantic-pass`: `#047857` (status paham / jawaban benar; berteks `#FFFFFF` mencapai `5.48:1`)
- `--semantic-fail`: `#B91C1C` (status jawaban salah / peringatan errata; di atas `#FFFFFF` mencapai `6.47:1`)

### 2.2 Mode Gelap (Toggle Night-Cram untuk Belajar Malam)
- `--bg-page`: `#0B1120`
- `--bg-card`: `#111C33`
- `--bg-surface`: `#172542`
- `--bg-callout`: `#132340`
- `--bg-warn`: `#2A1F0D`
- `--border`: `#293D63`
- `--text-primary`: `#F1F5F9` (rasio `15.49:1` di atas `#111C33`, `17.19:1` di atas `#0B1120`)
- `--text-secondary`: `#94A3B8` (rasio `6.62:1` di atas `#111C33`)
- `--core-navy`: `#07101D` (dengan border tegas `#293D63`)
- `--core-blue`: `#60A5FA` (rasio `6.67:1` di atas `#111C33`)
- `--accent-amber`: `#FBBF24` (rasio `10.16:1` di atas `#111C33`; tombol CTA berteks `#0B1120` mencapai `11.28:1`)
- `--semantic-pass`: `#34D399` (rasio `8.83:1` di atas `#111C33`)
- `--semantic-fail`: `#F87171`

Seluruh pasangan warna di atas telah dihitung memakai formula luminansi relatif WCAG 2.2 dan memenuhi ambang minimum `4.5:1` untuk teks normal serta `3:1` untuk komponen non-teks.

---

## 3. Tipografi, Hierarki, & Standar LaTeX (`R-06`, `R-31`)

1. **Heading Bab & Judul Tampilan (`H1`, `H2`)**: `'Crimson Pro', Georgia, serif` dengan `font-weight: 600` atau `700` untuk memberi otoritas akademik yang tenang dan kontras terhadap antarmuka kontrol.
2. **Teks Poin, Antarmuka, & Label**: `'Atkinson Hyperlegible', system-ui, -apple-system, sans-serif` (dipilih khusus karena pembedaan karakter tinggi untuk membaca cepat dalam kondisi lelah/begadang). Ukuran dasar `16px` (`1rem`), `line-height: 1.55`, skala judul memakai `clamp()` agar proporsional dari ponsel hingga desktop, serta aman pada perbesaran teks `200%`.
3. **Aturan Produksi, Kode Python, Prolog, & Angka Tabel**: `'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace` dengan `font-variant-numeric: tabular-nums` agar kolom tabel iterasi K-Means dan Gini Index sejajar secara vertikal.
4. **Rumus Matematika (`KaTeX 0.16.11`)**: Setiap blok atau ekspresi rumus dirender dengan KaTeX (dimuat lokal atau CDN dengan `defer` + fallback yang tetap terbaca) dan **wajib langsung diikuti keterangan arti simbol di dalam kurung `(di mana ...)`**.

---

## 4. Tata Letak Responsif, Aksesibilitas, & Kontrol UI (`R-03`, `R-24`, `R-26`, `R-32`, `R-39`, `R-40`)

1. **Tiga Breakpoint Berbasis Konten (`antislop-layoutmobile`)**:
   - **Desktop (`>= 1080px`)**: Sidebar daftar isi persisten di kiri (`272px`) dengan indikator modul aktif, top bar 5 menu utama + sakelar tema Terang/Gelap, dan kanvas konten utama terpusat (`max-width: 920px`).
   - **Tablet (`680px - 1079px`)**: Sidebar beralih menjadi *slide-over drawer* yang dipicu tombol `Daftar Modul` berlabel teks jelas; grid perbandingan tampil 2 kolom.
   - **Mobile (`< 680px`)**: Seluruh grid multi-kolom turun menjadi 1 kolom; tabel lebar dibungkus kontainer scroll horizontal terisolasi (`overflow-x: auto`) agar halaman utama bebas scroll menyamping; bilah navigasi cepat bawah (atau drawer) menyisakan ruang `padding-bottom` aman sehingga tombol aksi terakhir tidak pernah tertutup.
2. **Standar Aksesibilitas & Interaksi (`antislop-human`)**:
   - Semua target sentuh (tombol tab, pilihan kuis, tombol step simulator, navigasi modul) memiliki area sentuh minimal `44px x 44px` dengan jarak antar-target minimal `8px`.
   - Aturan dasar CSS menetapkan `cursor: pointer` pada seluruh elemen interaktif aktif dan `cursor: not-allowed` pada kontrol nonaktif.
   - Fokus keyboard (`Tab` / `Shift+Tab`, `Enter` / `Space`, `Escape` untuk menutup lightbox/drawer) memakai `:focus-visible { outline: 3px solid var(--core-blue); outline-offset: 2px; }`.
   - Ikon hanya berupa SVG khusus yang relevan (mis. ikon pohon keputusan, ikon rumus sigma, ikon tema) dengan `aria-hidden="true"` di samping label teks eksplisit; **dilarang memakai emoji sebagai ikon UI**.
   - Nama merek produk disajikan sebagai tipografi tegas (`Kecerdasan Artifisial // UGM`) tanpa mengarang logo ilustrasi palsu (`R-23`).
   - Setiap `<img>` screenshot slide PPT wajib mencantumkan `width`, `height`, `alt` deskriptif, `<figcaption>` berbahasa Indonesia, `fetchpriority="high"` untuk gambar pertama di atas lipatan, dan `loading="lazy"` untuk gambar di bawah lipatan (`R-40`).
3. **Variasi Radius & Elevasi (`R-11`, `R-12`)**:
   - Radius `4px`: tag status, badge tingkat kesulitan, dan blok kode inline.
   - Radius `8px`: tombol kontrol, input latihan, dan sel opsi kuis.
   - Radius `12px`: kartu utama, wadah simulator, dan dialog lightbox.
   - Elevasi: permukaan konten duduk rata dengan border `1px solid var(--border)`; hanya *modal lightbox*, *drawer mobile*, dan *sticky topbar* yang memakai bayangan tipis sebagai penanda lapisan di atas konten.

---

## 5. Log Alasan Desain Satu Baris (`R-31`)

- **Mengapa memilih gaya Swiss Academic Editorial dengan palet UGM Navy + Royal Blue + Amber?** Menjaga keterbacaan kontras tinggi saat belajar intensif semalam suntuk sambil memancarkan identitas mata kuliah UGM tanpa dekorasi gradien atau glow berlebihan.
- **Mengapa memadukan `Crimson Pro`, `Atkinson Hyperlegible`, dan `IBM Plex Mono`?** `Crimson Pro` membedakan tajuk konseptual secara tegas, `Atkinson Hyperlegible` meminimalkan salah baca huruf/angka saat lelah, dan `IBM Plex Mono` menjaga kelurusan kolom perhitungan K-Means serta aturan produksi.
- **Mengapa menghilangkan paragraf panjang dan menggantinya dengan blok poin + kartu visual?** Mahasiswa yang mengejar materi 7 pekan dalam 1/2 malam membutuhkan pemindaian pola cepat, hubungan sebab-akibat terstruktur, dan jangkar gambar slide asli untuk ujian close-book.
- **Mengapa memilih `ENERGY 2 / RHYTHM 2 / MOTION 1`?** Memastikan setiap perpindahan antar-topik terasa hidup lewat simulator dan diagram bervariasi, tanpa animasi berulang yang mengalihkan fokus dari hafalan dan hitungan.
