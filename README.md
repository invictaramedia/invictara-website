# Invictara — Website Resmi (invictara.id)

Website resmi Invictara, dibangun dengan Next.js (App Router). Mengikuti desain mockup homepage yang sudah disetujui, plus 4 halaman lain (Tentang Kami, Ekosistem Bisnis, Karir, Kontak) dari draft konten yang sudah ditulis.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Struktur halaman

- `/` — Home
- `/tentang` — Tentang Kami
- `/ekosistem` — Ekosistem Bisnis (detail 3 pilar)
- `/karir` — Karir / Gabung Jadi Host
- `/kontak` — Kontak

## Yang masih perlu diisi sebelum go-live

Semua ditandai dengan placeholder berkurung siku `[...]` di dalam kode, supaya gampang dicari (cari teks `[` di folder `app/`):

- `[TAHUN BERDIRI]`, `[TOTAL JAM TAYANG]` — statistik di homepage (`app/page.js`)
- `[NOMOR WHATSAPP KONTAK]`, `[EMAIL KONTAK]`, `[ALAMAT STUDIO INVICTARA]` — kontak (`components/ContactBlock.js`)
- `[NOMOR WHATSAPP REKRUTMEN]` — CTA halaman Karir (`app/karir/page.js`)
- `[VISI INVICTARA]`, `[MISI INVICTARA]` — halaman Tentang (`app/tentang/page.js`)
- Foto asli: ganti div berlabel "Momen Live Studio", "Tim & Host Invictara", "Behind The Scenes" di hero (`app/page.js`) dengan `<img>` atau `next/image` begitu foto sudah ada.

## Deploy

Proyek ini siap deploy ke Vercel (sama seperti Invictara OS):

1. Push folder ini ke repo GitHub (mis. `invictaramedia/invictara-website`).
2. Di Vercel, "Import Project" dari repo tersebut — framework otomatis terdeteksi sebagai Next.js, tidak perlu konfigurasi tambahan.
3. Setelah deploy berhasil dan dapat URL `*.vercel.app`, buka pengaturan Domain proyek di Vercel, tambahkan `invictara.id` (dan `www.invictara.id` kalau mau).
4. Di DomaiNesia (tempat domain `invictara.id` dibeli), arahkan DNS sesuai instruksi yang diberikan Vercel (biasanya A record ke `76.76.21.21` untuk root domain, atau CNAME untuk subdomain) — persis seperti pola yang sudah dipakai untuk `os.invictara.id`.
