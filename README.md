# Kecerdasan Artifisial — Studio Belajar

Aplikasi belajar statis untuk mata kuliah Kecerdasan Artifisial. Situs memakai HTML, CSS, dan JavaScript biasa; tidak memerlukan proses build atau instalasi dependency.

## Menjalankan secara lokal

Dari direktori repo, jalankan:

```bash
python3 -m http.server 8000
```

Buka <http://localhost:8000>.

## Deploy ke GitHub Pages

Workflow GitHub Actions di `.github/workflows/pages.yml` menerbitkan situs setiap ada push ke branch `main`.

1. Push perubahan ke GitHub.
2. Di repo, buka **Settings → Pages**.
3. Pada **Build and deployment**, pilih **GitHub Actions** sebagai source.
4. Buka tab **Actions** untuk melihat status workflow. Setelah sukses, URL situs tampil di **Settings → Pages**.

Workflow menerbitkan berkas situs dari root repo, termasuk `assets/`, `scripts/`, dan `styles/`.
