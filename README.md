# Aturin

**Aturin** adalah rancangan aplikasi manajemen proyek untuk membantu tim merencanakan pekerjaan, membagi tanggung jawab, dan memantau progres dalam satu tempat. Proyek ini dikembangkan sebagai proyek pembelajaran mahasiswa informatika dengan perhatian pada kebutuhan pengguna, kualitas perangkat lunak, keamanan, dan proses pengembangan yang terukur.

> **Status proyek: fondasi awal.** Struktur React, API Express, Netlify Function, dan skema PostgreSQL sudah disiapkan. Halaman login email/kata sandi dan Google menggunakan Neon Auth; fitur manajemen proyek dan operasi CRUD belum diimplementasikan.

## Daftar isi

- [Tujuan dan sasaran](#tujuan-dan-sasaran)
- [Pengguna dan peran](#pengguna-dan-peran)
- [Ruang lingkup](#ruang-lingkup)
- [Kebutuhan fungsional](#kebutuhan-fungsional)
- [Aturan bisnis](#aturan-bisnis)
- [Model data konseptual](#model-data-konseptual)
- [Rancangan teknis](#rancangan-teknis)
- [Sistem desain antarmuka](design.md)
- [Struktur folder](#struktur-folder)
- [Kebutuhan nonfungsional](#kebutuhan-nonfungsional)
- [Rencana pengujian dan kriteria penerimaan](#rencana-pengujian-dan-kriteria-penerimaan)
- [Tahapan pengembangan](#tahapan-pengembangan)
- [Menjalankan proyek](#menjalankan-proyek)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

## Tujuan dan sasaran

### Masalah yang ingin diselesaikan

Dalam kerja kelompok, informasi mengenai tugas, penanggung jawab, tenggat, dan progres sering tersebar di berbagai media. Aturin bertujuan menyediakan alur kerja yang sederhana agar anggota tim memahami apa yang perlu dikerjakan dan koordinator dapat melihat kondisi proyek.

### Sasaran produk

- Memusatkan proyek dan tugas dalam ruang kerja yang dapat diakses anggota terkait.
- Membuat penanggung jawab, status, dan tenggat setiap tugas mudah ditemukan.
- Menampilkan progres proyek secara konsisten berdasarkan data tugas.
- Menjaga agar pengguna hanya dapat mengakses ruang kerja dan proyek yang memang menjadi haknya.
- Menyediakan dasar pengembangan yang dapat diuji dan dikembangkan bertahap.

### Prinsip desain

1. **Jelas:** status, tenggat, dan pemilik tugas tidak ambigu.
2. **Terukur:** progres diturunkan dari data tugas, bukan angka yang tidak dapat ditelusuri.
3. **Aman secara bawaan:** setiap permintaan data harus memeriksa identitas dan hak akses.
4. **Bertahap:** mulai dari MVP yang dapat digunakan, lalu tambah kemampuan berdasarkan kebutuhan.
5. **Mudah dipelajari:** alur utama harus dapat digunakan tanpa dokumentasi panjang.

## Pengguna dan peran

| Peran | Tanggung jawab dan akses yang direncanakan |
| --- | --- |
| Pemilik ruang kerja | Mengelola ruang kerja, anggota, dan proyek di dalamnya. |
| Manajer proyek | Membuat dan mengatur proyek serta tugas, menetapkan anggota dan tenggat. |
| Anggota | Melihat proyek yang diikuti dan memperbarui tugas yang menjadi tanggung jawabnya. |

Peran adalah rancangan awal. Implementasi harus menerapkan otorisasi pada sisi server, bukan hanya menyembunyikan tombol pada antarmuka. Keputusan rinci tentang apakah satu pengguna boleh memiliki beberapa peran perlu ditetapkan sebelum implementasi autentikasi dan keanggotaan.

## Ruang lingkup

### MVP

Versi pertama sebaiknya memusatkan perhatian pada alur inti berikut:

- Pengguna dapat mendaftar, masuk, dan keluar dengan aman.
- Pengguna dapat membuat ruang kerja dan mengelola keanggotaannya.
- Manajer dapat membuat, melihat, mengubah, dan mengarsipkan proyek.
- Manajer dan anggota dapat membuat serta memperbarui tugas sesuai hak akses.
- Tugas mempunyai judul, deskripsi opsional, status, penanggung jawab opsional, dan tenggat opsional.
- Pengguna dapat memfilter tugas berdasarkan proyek, status, penanggung jawab, atau tenggat.
- Halaman proyek menampilkan progres tugas yang dapat ditelusuri.
- Validasi input dan pesan kesalahan memberi umpan balik yang jelas.

### Di luar MVP

Fitur berikut dapat dipertimbangkan setelah alur inti stabil:

- Tampilan kalender dan papan kanban yang dapat dikonfigurasi.
- Komentar, lampiran, notifikasi, dan aktivitas proyek.
- Subtugas, dependensi tugas, label, dan prioritas lanjutan.
- Integrasi kalender atau layanan eksternal.
- Aplikasi seluler dan kolaborasi waktu nyata.

Fitur di luar MVP tidak boleh menghambat pengujian dan penyelesaian kebutuhan dasar.

## Kebutuhan fungsional

ID berikut dapat digunakan sebagai acuan backlog dan pengujian penerimaan.

| ID | Kebutuhan |
| --- | --- |
| FR-01 | Sistem menyediakan pendaftaran, masuk, dan keluar pengguna dengan validasi yang sesuai. |
| FR-02 | Pengguna dapat membuat ruang kerja dan melihat hanya ruang kerja yang dapat diaksesnya. |
| FR-03 | Pemilik ruang kerja dapat mengundang, menambahkan, atau menghapus anggota sesuai kebijakan keanggotaan yang ditetapkan. |
| FR-04 | Pengguna yang berwenang dapat membuat, melihat, mengubah, dan mengarsipkan proyek dalam ruang kerja. |
| FR-05 | Pengguna yang berwenang dapat membuat dan memperbarui tugas pada proyek yang dapat diaksesnya. |
| FR-06 | Tugas dapat memiliki satu penanggung jawab; penanggung jawab harus merupakan anggota yang memiliki akses ke proyek. |
| FR-07 | Pengguna dapat mengubah status tugas sesuai transisi status yang didukung sistem. |
| FR-08 | Pengguna dapat mencari atau memfilter tugas dengan kriteria yang tersedia tanpa melihat data di luar hak aksesnya. |
| FR-09 | Sistem menampilkan progres proyek dengan rumus yang terdokumentasi dan konsisten. |
| FR-10 | Sistem memvalidasi input dan menampilkan pesan sukses atau kesalahan yang dapat dipahami. |

### Status tugas awal

Status yang disarankan untuk MVP: **Belum dimulai**, **Sedang dikerjakan**, dan **Selesai**. Jika status dapat diubah bebas, transisi dan dampaknya pada perhitungan progres harus didefinisikan sebelum implementasi.

## Aturan bisnis

- Setiap proyek berada dalam tepat satu ruang kerja.
- Setiap tugas berada dalam tepat satu proyek.
- Tugas tidak dapat ditugaskan kepada pengguna yang tidak memiliki akses ke proyek terkait.
- Pengguna tidak dapat membaca atau mengubah data ruang kerja lain hanya dengan menebak atau mengganti ID pada permintaan.
- Pengarsipan proyek tidak sama dengan penghapusan permanen; perilaku pemulihan dan retensi perlu ditentukan sebelum fitur tersebut dibuat.
- Tenggat bersifat opsional pada MVP. Jika disimpan sebagai tanggal dan waktu, zona waktu harus ditangani secara konsisten.
- Progres proyek dihitung sebagai jumlah tugas berstatus selesai dibagi jumlah seluruh tugas proyek, dikali 100. Proyek tanpa tugas menampilkan **0%**. Perhitungan dan pembulatan harus konsisten pada semua tampilan.
- Perubahan peran dan keanggotaan harus memengaruhi akses sesuai kebijakan yang sama pada seluruh endpoint.

## Model data konseptual

Entitas konseptual berikut bukan skema basis data final. Tipe kolom, indeks, penghapusan, dan batasan relasi harus disesuaikan dengan teknologi yang dipilih.

| Entitas | Atribut inti yang direncanakan | Relasi |
| --- | --- | --- |
| User | ID, nama, email, hash kata sandi, waktu pembuatan | Dapat menjadi anggota banyak ruang kerja. |
| Workspace | ID, nama, pemilik, waktu pembuatan | Memiliki anggota dan banyak proyek. |
| WorkspaceMembership | ID, workspace, user, peran, waktu bergabung | Menghubungkan pengguna dengan ruang kerja. |
| Project | ID, workspace, nama, deskripsi, status arsip, waktu pembuatan | Berada dalam satu ruang kerja dan memiliki banyak tugas. |
| Task | ID, project, judul, deskripsi, status, assignee, due date, waktu pembuatan, waktu pembaruan | Berada dalam satu proyek; penanggung jawab dapat kosong. |

Pertimbangkan batasan unik untuk email pengguna dan pasangan ruang kerja-pengguna, indeks pada kolom pencarian yang sering digunakan, serta kebijakan penghapusan yang tidak menghilangkan data terkait secara tak terduga.

## Rancangan teknis

Stack awal Aturin ditetapkan agar aplikasi dapat dikembangkan lokal dan dideploy sebagai satu proyek Netlify:

- **Frontend:** React, TypeScript, Vite, Tailwind CSS v4, dan shadcn/ui (Radix).
- **Backend:** Express dan TypeScript. Untuk deployment Netlify, Express dijalankan di dalam Netlify Function menggunakan `serverless-http`; Netlify tidak menjalankan proses Express persisten untuk konfigurasi ini.
- **Database:** PostgreSQL terkelola di **Neon**, diakses dengan driver HTTP Neon dan Drizzle ORM. PostgreSQL dipilih karena relasi pengguna-ruang kerja-proyek-tugas cocok dengan kebutuhan integritas data. Neon menyediakan koneksi yang sesuai untuk lingkungan serverless.
- **Migrasi:** Drizzle Kit menghasilkan dan menjalankan migrasi dari skema TypeScript.
- **Workspace:** npm workspaces memisahkan aplikasi web dan API di satu repositori.

Lokasi Netlify Functions dapat mengalami batas waktu dan sumber daya serverless. Jika nanti Aturin memerlukan koneksi persisten, proses latar yang lama, atau pekerjaan terjadwal, evaluasi backend terpisah atau layanan server jangka panjang.

Repositori ini ditautkan ke proyek Neon melalui `.neon` dan `neon.ts`. Konfigurasi yang disinkronkan dari cabang `production` juga mendeklarasikan Neon Auth, Realtime, dan bucket privat `uploads`; aplikasi Aturin saat ini belum mengintegrasikan layanan-layanan tersebut. `.env` berisi kredensial cabang produksi, jadi jangan commit atau membagikan berkas itu. Buat/pilih cabang pengembangan sebelum menjalankan migrasi agar tidak mengubah skema produksi secara tidak sengaja.

### Batas tanggung jawab yang disarankan

- `apps/web`: antarmuka React dan permintaan ke API same-origin melalui `/api`.
- `apps/api`: aplikasi Express, rute API, skema Drizzle, serta koneksi database.
- `netlify/functions/api.ts`: adaptor serverless untuk aplikasi Express.
- `apps/api/drizzle`: migrasi SQL yang dihasilkan Drizzle Kit.

Express menggunakan satu rute pemeriksaan awal `GET /api/health`. Rute ini memeriksa bahwa API merespons, bukan bahwa database dapat dijangkau.

### Prinsip implementasi

- Validasi data dilakukan di server meskipun antarmuka juga melakukan validasi.
- Semua operasi yang mengakses data proyek memeriksa keanggotaan dan peran pengguna.
- Kata sandi tidak disimpan dalam bentuk teks biasa; gunakan mekanisme hashing kata sandi yang sesuai dari ekosistem terpilih.
- Rahasia dan kredensial tidak disimpan dalam repositori.
- Perubahan skema basis data dilakukan melalui migrasi yang dapat ditinjau.
- Respons kesalahan tidak membocorkan rahasia, stack trace, atau data milik pengguna lain.

## Struktur folder

```text
Aturin/
├── apps/
│   ├── api/
│   │   ├── drizzle/              # Migrasi SQL hasil Drizzle Kit
│   │   └── src/
│   │       ├── db/               # Koneksi dan skema PostgreSQL
│   │       ├── routes/           # Rute Express
│   │       ├── app.ts            # Konfigurasi aplikasi Express
│   │       └── index.ts          # Server lokal untuk pengembangan
│   └── web/
│       ├── src/                  # Aplikasi React
│       ├── index.html
│       └── vite.config.ts        # Proxy /api ke Express saat dev lokal
├── netlify/
│   └── functions/
│       └── api.ts                # Express sebagai Netlify Function
├── .env.example
├── drizzle.config.ts
├── neon.ts                       # Layanan Neon yang dideklarasikan untuk proyek
├── netlify.toml
├── .neon                         # Referensi proyek dan cabang Neon
├── package.json                 # npm workspaces dan perintah umum
└── tsconfig.base.json
```

## Kebutuhan nonfungsional

- **Keamanan:** autentikasi dan otorisasi konsisten; input tidak dipercaya; rahasia dan data sensitif ditangani dengan benar.
- **Privasi:** kumpulkan hanya data yang diperlukan; tetapkan kebijakan retensi dan penghapusan sebelum produksi.
- **Keandalan:** kegagalan validasi dan penyimpanan disampaikan secara eksplisit, tidak dilaporkan sebagai keberhasilan.
- **Kegunaan:** alur membuat proyek dan tugas dapat dipahami, termasuk pada tampilan layar kecil.
- **Aksesibilitas:** formulir memiliki label, alur dapat digunakan dengan keyboard, dan informasi tidak hanya dibedakan melalui warna.
- **Pemeliharaan:** modul memiliki tanggung jawab jelas; kode penting dan keputusan teknis didokumentasikan.
- **Kinerja:** daftar proyek dan tugas menggunakan kueri terarah serta pagination saat jumlah data bertambah.
- **Observabilitas:** kesalahan operasional dapat ditelusuri tanpa mencatat kata sandi, token, atau rahasia lain.

Target angka untuk waktu respons, ketersediaan, dan kapasitas belum ditentukan; tetapkan berdasarkan skenario penggunaan dan lingkungan deployment sebelum mengklaim target layanan.

## Rencana pengujian dan kriteria penerimaan

### Tingkat pengujian

1. **Unit:** validasi input, perubahan status, dan perhitungan progres.
2. **Integrasi:** penyimpanan, relasi entitas, endpoint, dan pemeriksaan otorisasi.
3. **End-to-end:** alur masuk, membuat proyek, membuat tugas, dan memperbarui status.
4. **Pemeriksaan kualitas:** formatter/linter dan pemeriksaan tipe jika tersedia dalam stack yang dipilih.

### Kriteria penerimaan MVP

- Pengguna yang tidak masuk tidak dapat mengakses data privat.
- Anggota ruang kerja A tidak dapat melihat atau mengubah proyek ruang kerja B dengan mengganti ID permintaan.
- Pengguna tanpa hak manajemen tidak dapat menjalankan operasi manajemen proyek.
- Tugas dengan penanggung jawab yang bukan anggota proyek ditolak dengan pesan kesalahan yang jelas.
- Perubahan status tugas tersimpan dan tercermin pada progres proyek.
- Proyek tanpa tugas menampilkan progres 0%, tanpa pembagian dengan nol.
- Filter tugas tidak menghilangkan pemeriksaan otorisasi.
- Alur utama dapat diselesaikan melalui pengujian end-to-end.

## Tahapan pengembangan

1. **Analisis:** validasi pengguna sasaran, aturan peran, kebutuhan, dan alur MVP.
2. **Fondasi:** siapkan struktur React, Express, Netlify, Neon, konfigurasi lingkungan, dan pipeline kualitas.
3. **Identitas dan ruang kerja:** implementasikan autentikasi, ruang kerja, keanggotaan, dan otorisasi.
4. **Proyek dan tugas:** implementasikan CRUD, status, penanggung jawab, filter, dan progres.
5. **Kualitas:** lengkapi pengujian, aksesibilitas, penanganan kesalahan, dan dokumentasi.
6. **Rilis awal:** siapkan deployment, konfigurasi rahasia, backup, serta panduan penggunaan.
7. **Iterasi:** evaluasi umpan balik dan tambahkan fitur lanjutan berdasarkan prioritas.

Setiap tahap sebaiknya menghasilkan perubahan kecil yang dapat ditinjau dan diuji. Catat keputusan teknis penting beserta alasan dan konsekuensinya.

## Menjalankan proyek

### Prasyarat

- Node.js 22.12 atau lebih baru (versi proyek di `.nvmrc`: 24).
- npm yang disertakan dengan Node.js.
- Akun Neon dan database PostgreSQL untuk menjalankan migrasi atau fitur yang menggunakan database.

### Pengembangan lokal

```bash
npm install
cp -n .env.example .env
npm run dev
```

`cp -n` tidak menimpa `.env` yang sudah ada. Isi `DATABASE_URL` melalui Neon CLI atau dashboard sebelum menjalankan operasi database. Untuk login lokal, atur `VITE_NEON_AUTH_URL` ke URL Neon Auth cabang yang sesuai; jika tidak diatur, Vite memakai `NEON_AUTH_BASE_URL` yang tersedia secara lokal. Hanya URL Auth yang diteruskan ke frontend, bukan connection string database. `npm run dev` menjalankan Vite dan server Express lokal bersamaan. Frontend tersedia di `http://localhost:5173`, API di `http://localhost:3001`, dan pemeriksaan awal API di `/api/health`. Autentikasi tersedia; fitur produk dan operasi CRUD belum diimplementasikan.

Untuk menguji fungsi Netlify secara lokal, gunakan `npm run dev:netlify`. Perintah migrasi database memerlukan `DATABASE_URL` yang valid:

```bash
npm run db:generate
npm run db:migrate
```

`db:generate` membuat berkas migrasi berdasarkan skema; `db:migrate` menerapkan migrasi ke database yang dituju. Tinjau berkas migrasi sebelum menerapkannya. `.env` saat ini menunjuk ke cabang `production`; jangan jalankan `db:migrate` sebelum memastikan Anda memang ingin mengubah skema produksi. Untuk pekerjaan pengembangan, buat dan checkout cabang Neon terpisah terlebih dahulu.

Validasi lokal:

```bash
npm run typecheck
npm run build
```

### Deploy ke Netlify

1. Buat database PostgreSQL di Neon dan ambil connection string pooled dari dashboard Neon.
2. Hubungkan repositori ini ke Netlify.
3. Atur environment variable `DATABASE_URL` dan `VITE_NEON_AUTH_URL` di pengaturan site Netlify. `VITE_NEON_AUTH_URL` adalah URL publik Neon Auth untuk cabang yang digunakan; jangan commit `.env` atau kredensial database.
4. Konfigurasi build: command `npm run build --workspace @aturin/web`, publish directory `apps/web/dist`. Pengaturan yang sama sudah dicantumkan di `netlify.toml`.
5. Siapkan database dan jalankan migrasi yang sudah ditinjau sebelum fitur aplikasi mengandalkan skema tersebut.
6. Deploy; Netlify menyajikan frontend dan meneruskan `/api/*` ke Express Netlify Function.

Netlify menggunakan serverless function untuk API pada rancangan ini, bukan server Express yang berjalan terus-menerus. Sesuaikan region function dengan lokasi database untuk mengurangi latensi bila pengaturan region tersedia pada paket Netlify yang digunakan. Lihat panduan resmi [Express di Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/express/) dan [Neon Serverless Driver](https://neon.com/docs/serverless/serverless-driver).

Login Google memerlukan provider Google yang aktif pada cabang Neon Auth. Untuk penggunaan produksi, konfigurasikan kredensial OAuth Google milik aplikasi dan daftarkan origin deployment sebagai trusted domain di Neon; jangan mengandalkan shared credentials development.

## Kontribusi

Sebelum berkontribusi, diskusikan perubahan besar agar tetap sesuai ruang lingkup MVP. Untuk setiap perubahan:

1. jelaskan kebutuhan atau masalah yang ditangani;
2. sertakan pengujian untuk perilaku baru atau yang diperbaiki;
3. jalankan pemeriksaan kualitas yang tersedia;
4. perbarui dokumentasi yang terdampak;
5. pastikan perubahan tidak memperluas akses data secara tidak sengaja.

## Lisensi

Proyek ini menggunakan lisensi MIT. Lihat [LICENSE](./LICENSE).
