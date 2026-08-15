# Renewable Energy

Website perusahaan energi terbarukan. Dibangun dengan React, Vite, dan Tailwind CSS. Berisi halaman beranda, layanan, profil perusahaan, blog, dan kontak.

## Halaman

| Rute | Halaman | Isi |
| --- | --- | --- |
| `/` | Beranda | Hero, profil singkat, logo partner, galeri gambar, grid layanan, nilai perusahaan, statistik dampak, proyek unggulan, testimoni, CTA |
| `/services` | Layanan | Grid layanan, statistik dampak, CTA |
| `/services/:slug` | Detail layanan | Banner gambar + judul layanan, isi paragraf, tombol "Get Started" ke `/contact`. Kalau slug tidak ditemukan, otomatis dialihkan ke `/services` |
| `/about` | Tentang | Judul + deskripsi perusahaan, nilai perusahaan, statistik dampak, CTA |
| `/contact` | Kontak | Info kontak (email, telepon, alamat) + form nama/email/pesan |
| `/blog` | Blog | Grid kartu artikel (gambar, kategori, judul, cuplikan) |
| `/blog/:slug` | Detail artikel | Banner gambar + judul, kategori, tanggal, isi artikel. Kalau slug tidak ditemukan, otomatis dialihkan ke `/blog` |

Routing diatur di `src/App.jsx` dengan React Router.

## Halaman Beranda

Beranda disusun dari 10 section, urutannya:

1. **Hero** — bagian pembuka
2. **AboutSection** — pengenalan singkat perusahaan
3. **PartnerLogos** — deretan logo partner
4. **ImageGallery** — galeri gambar proyek (campuran rasio potret dan persegi)
5. **ServicesGrid** — grid kartu layanan
6. **ValuesSection** — nilai-nilai perusahaan
7. **ImpactStats** — statistik dampak (kapasitas energi, rumah yang dialiri listrik, emisi CO2 yang dikurangi, listrik yang dihasilkan)
8. **FeaturedProjects** — proyek unggulan
9. **Testimonials** — testimoni klien
10. **CTASection** — ajakan menghubungi

Section-section ini ada di `src/components/sections/` dan bisa dipakai ulang di halaman lain. Misalnya `Services.jsx` memakai `ServicesGrid` + `ImpactStats` + `CTASection`, dan `About.jsx` memakai `ValuesSection` + `ImpactStats` + `CTASection`.

## Form Kontak

Form di `/contact` berisi nama, email, dan pesan. Saat ini submit-nya **belum terhubung ke backend** — hanya simulasi dengan delay 800 ms lalu menampilkan pesan sukses. Data kontak (email `hello@renewableenergy.id`, telepon, alamat) ada di konstanta `CONTACT_ITEMS` di `src/pages/Contact.jsx`.

## Detail Artikel Blog

Isi artikel ditulis sebagai string teks di `src/data/content.js`. Renderer di `src/pages/BlogDetail.jsx` mendukung:

- Paragraf (dipisah baris kosong)
- Subjudul `## ` di awal baris
- Link inline dengan format `[label](url)` — dibuka di tab baru
- Daftar bernomor (dipakai untuk bagian Sources)

## Konten

Semua konten situs ada di `src/data/content.js`:

- **6 layanan** — masing-masing punya slug, judul, ringkasan, isi, dan gambar
- **5 proyek unggulan** — judul, deskripsi, gambar
- **8 gambar galeri** — dengan rasio potret atau persegi
- **8 testimoni** — kutipan, nama, peran, foto
- **4 statistik dampak** — nilai, label, keterangan
- **3 artikel blog** — slug, judul, cuplikan, isi, tanggal, kategori, gambar

Untuk menambah atau mengubah konten, cukup edit file itu tanpa menyentuh komponen.

## Teknologi

- React 19
- Vite (dev server dan build)
- Tailwind CSS
- React Router untuk routing
- Framer Motion dan GSAP untuk animasi
- lucide-react dan react-icons untuk ikon

## Struktur Folder

```
src/
├── assets/       # Gambar (layanan, proyek, galeri, blog)
├── components/
│   ├── layout/   # Navbar, Footer
│   ├── sections/ # Section yang dipakai di halaman
│   └── ui/       # Komponen kecil (Button, Logo, SectionLabel, dll.)
├── data/         # Data konten
├── hooks/        # Custom hooks (masih kosong)
├── pages/        # Halaman
├── App.jsx       # Konfigurasi routing
└── main.jsx      # Entry point
```

## Cara Menjalankan

Butuh Node.js versi 18 ke atas.

```bash
npm install     # install dependensi
npm run dev     # jalankan server pengembangan (http://localhost:5173)
```

Build produksi:

```bash
npm run build       # hasil di folder dist/
npm run preview     # pratinjau hasil build
npm run lint        # cek kode dengan ESLint
```
