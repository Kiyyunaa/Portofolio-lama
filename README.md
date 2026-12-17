# Portfolio Alfarizi

Website portofolio pribadi sederhana milik **Alfarizi Daiyan Azraf Nayuki**. Project ini dibuat untuk menampilkan profil singkat, daftar skill, daftar project, form pesan, dan informasi kontak dalam satu halaman.

## Tentang Project

Portfolio ini merupakan website statis berbasis HTML, CSS, dan JavaScript. Konten utamanya meliputi:

- **About Me** — perkenalan singkat.
- **Skill** — daftar teknologi/tools yang ditampilkan dalam bentuk ikon.
- **My Project** — daftar kartu project.
- **Message** — form input (email, nama, pesan) dan tombol download file.
- **Contact** — tautan ke WhatsApp, Instagram, GitHub, dan TikTok.

## Fitur

- Navigasi navbar ke setiap section (`About`, `Skill`, `Project`, `Message`, `Contact`).
- Tampilan satu halaman (single-page layout).
- Ikon skill menggunakan gambar dari Devicon CDN.
- Tombol download pada bagian Message untuk mengunduh file `assets/image.png`.
- Layout responsif dasar untuk ukuran layar kecil (tablet/mobile).

## Teknologi yang Digunakan

- **HTML5** — struktur halaman (`index.html`)
- **CSS3** — styling dan layout (`style.css`)
- **JavaScript** — logic interaksi/download (`script.js`)
- **Devicon CDN** — ikon skill

## Struktur Folder

```text
portofolio-lama/
├── assets/
│   ├── image.png      # File yang diunduh dari tombol download
│   ├── jerry.png      # Gambar pada bagian Message
│   └── yuta.png       # Gambar profil pada bagian About
├── index.html         # Halaman utama portfolio
├── style.css          # Styling website
├── script.js          # Script interaksi (download)
└── README.md          # Dokumentasi project
```

## Cara Menjalankan

Karena project ini bersifat statis, tidak perlu instalasi dependency.

1. Clone atau download folder project ini.
2. Buka file `index.html` di browser.

Alternatif (opsional): jalankan dengan local server agar pemuatan file lebih konsisten, misalnya menggunakan extension Live Server di VS Code.

## Kustomisasi

Beberapa bagian yang bisa diubah:

- **Teks profil**: edit section About di `index.html`.
- **Daftar skill**: tambah/ubah/hapus item pada section Skill di `index.html`.
- **Project**: ubah isi kartu project pada section My Project di `index.html`.
- **Kontak**: perbarui link WhatsApp/Instagram/GitHub/TikTok di `index.html`.
- **Gambar**: ganti file di folder `assets/` atau ubah path gambarnya di `index.html`.
- **File download**: ganti `assets/image.png` atau ubah atribut `href`/`download` pada link download.

## Kontak

- WhatsApp: [+62 899-9659-247](https://wa.me/628999659247)
- Instagram: [@vieramodent](https://instagram.com/vieramodent)
- GitHub: [Kiyyunaa](https://github.com/Kiyyunaa)
- TikTok: [@Kiyunnaaa.](https://tiktok.com/@Kiyunnaaa.)

## Catatan

Project ini dibuat sebagai portofolio pribadi dan dapat dikembangkan lebih lanjut, seperti menambahkan data project asli, animasi, validasi form, atau integrasi pengiriman pesan.
