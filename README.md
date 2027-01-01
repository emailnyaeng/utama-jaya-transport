# PT Utama Jaya Mandiri Transport — Company Profile

Website statis (HTML + CSS + sedikit JS), tanpa build dan tanpa CMS.
Edit lewat chat Antigravity: sebutkan halaman dan bagian yang ingin diubah.

## Struktur
- `index.html`, `services.html`, `about.html` — isi teks langsung di HTML.
- `assets/style.css` — warna & ukuran ada di blok `:root` paling atas.
- `assets/site.js` — header pintar, menu mobile, tombol jeda klien.
- `assets/img/` — gambar WebP (hero & layanan). `assets/clients/` — logo klien (SVG).
- `assets/icons.svg` — kumpulan ikon.

## Data DUMMY yang wajib diganti
Alamat, telepon/WhatsApp (`6281234567890`), email, logo klien, angka/klaim ("20 perusahaan"),
spesifikasi armada, profil perusahaan, dan gambar AI. Cari komentar `DATA DUMMY` di HTML.

## Preview lokal
`python3 -m http.server 8088` lalu buka http://localhost:8088
