# Aturin Design System

Dokumen ini menjadi acuan visual dan interaksi untuk antarmuka Aturin. Fondasi Tailwind CSS dan komponen dasar shadcn/ui telah dipasang, tetapi tampilan dashboard produk belum mengimplementasikan spesifikasi ini; gunakan dokumen ini sebagai sumber keputusan saat membangunnya.

## 1. Arah desain

### Tujuan

Aturin harus terasa seperti ruang kerja yang rapi dan dapat dipercaya: pengguna segera memahami proyek yang perlu diperhatikan, tugas yang harus dikerjakan, dan progres tim tanpa antarmuka yang ramai.

### Referensi visual

Gambar referensi menggunakan pola dashboard aplikasi kerja: navigasi vertikal di kiri, toolbar di atas, area utama berisi informasi terstruktur, batas tipis, serta panel data yang terang. Aturin mengadaptasi pola tersebut untuk manajemen proyek, bukan menyalin logo, teks, tata letak spesifik, atau identitas Neon.

### Prinsip

1. **Fokus pada pekerjaan:** proyek dan tugas menjadi konten utama; dekorasi tidak bersaing dengan data.
2. **Hierarki jelas:** judul halaman, tindakan utama, status, dan metadata mudah dipindai.
3. **Warna punya arti:** hijau menandai tindakan utama dan keberhasilan; warna status lain hanya digunakan untuk status terkait.
4. **Konsisten:** gunakan token dan komponen bersama daripada nilai warna, jarak, atau radius ad hoc.
5. **Aksesibel:** seluruh fitur dapat digunakan dengan keyboard; status tidak dibedakan oleh warna saja.

## 2. Identitas visual

- **Karakter:** profesional, tenang, ringan, dan kolaboratif.
- **Aksen merek:** hijau-teal, terinspirasi dari kesan produktif pada referensi, dengan warna dan identitas Aturin sendiri.
- **Permukaan:** putih dan abu-abu sangat muda; pemisah berupa garis tipis, bukan bayangan berat.
- **Tipografi:** Inter sebagai pilihan utama; gunakan system sans-serif sebagai fallback.
- **Ikon:** ikon garis sederhana dengan gaya yang konsisten, disarankan Lucide. Ikon dekoratif tidak menggantikan label teks untuk tindakan penting.

## 3. Palet warna

Gunakan warna melalui token semantik shadcn/ui. Nilai di bawah ditulis sebagai HEX agar mudah ditinjau; saat implementasi, petakan ke format CSS variable yang digunakan oleh versi shadcn/ui di proyek. Jangan menyebarkan nilai HEX langsung ke komponen.

### Token dasar — light theme

| Token semantik | HEX | Pemakaian |
| --- | --- | --- |
| `background` | `#F5F7F5` | Latar belakang seluruh aplikasi. |
| `foreground` | `#17231F` | Teks utama dan ikon utama. |
| `card` | `#FFFFFF` | Kartu, dialog, menu, dan permukaan konten. |
| `card-foreground` | `#17231F` | Teks di dalam permukaan kartu. |
| `popover` | `#FFFFFF` | Menu, popover, dan dropdown. |
| `popover-foreground` | `#17231F` | Teks pada menu/popover. |
| `primary` | `#0B6B4D` | Tombol primer, tautan penting, dan aksi utama. |
| `primary-foreground` | `#FFFFFF` | Label pada permukaan primer. |
| `primary-hover` | `#08563F` | Hover tombol primer. |
| `secondary` | `#E9EFEB` | Tombol sekunder dan permukaan kontrol netral. |
| `secondary-foreground` | `#26352D` | Teks pada kontrol sekunder. |
| `muted` | `#F0F3F1` | Latar metadata, baris nonaktif, dan permukaan muted. |
| `muted-foreground` | `#59645D` | Teks pendamping, deskripsi, dan metadata. |
| `accent` | `#E4F2EB` | Hover item navigasi dan sorotan halus. |
| `accent-foreground` | `#14583F` | Teks/ikon pada aksen. |
| `border` | `#D8E0DB` | Batas kartu, tabel, kontrol, dan pemisah. |
| `input` | `#D0D9D3` | Batas kolom input. |
| `ring` | `#16825F` | Fokus keyboard dan indikator fokus. |
| `destructive` | `#B42318` | Hapus, pembatalan berisiko, dan kesalahan. |
| `destructive-foreground` | `#FFFFFF` | Teks pada tombol destructive. |
| `sidebar` | `#EEF2EF` | Latar navigasi samping. |
| `sidebar-foreground` | `#26352D` | Teks navigasi samping. |
| `sidebar-active` | `#DCE8E0` | Latar item navigasi terpilih. |
| `sidebar-border` | `#D8E0DB` | Batas pemisah sidebar. |

### Warna status

Badge status selalu menyertakan teks status. Gunakan latar pastel dan teks gelap agar mudah dibaca.

| Status | Latar | Teks | Penggunaan |
| --- | --- | --- | --- |
| Belum dimulai | `#F1F5F9` | `#475569` | Tugas yang belum dikerjakan. |
| Sedang dikerjakan | `#DBEAFE` | `#1D4ED8` | Tugas aktif. |
| Selesai | `#DCFCE7` | `#166534` | Tugas yang telah dituntaskan. |
| Perlu perhatian | `#FEF3C7` | `#854D0E` | Tenggat dekat atau peringatan yang relevan. |
| Terlambat / gagal | `#FEE4E2` | `#B42318` | Tugas lewat tenggat atau kondisi gagal. |

Status “Perlu perhatian” dan “Terlambat / gagal” adalah penanda tambahan, bukan status workflow baru. Status workflow MVP tetap **Belum dimulai**, **Sedang dikerjakan**, dan **Selesai**.

### Kontras dan penggunaan warna

- Kombinasi teks `#17231F` pada putih memiliki rasio kontras sekitar **16.20:1**.
- Teks `#59645D` pada putih sekitar **6.17:1**.
- Tombol primer `#0B6B4D` dengan teks putih sekitar **6.51:1**.
- Pasangan warna badge pada tabel di atas memiliki rasio kontras minimal sekitar **5.45:1**.
- Target teks normal adalah WCAG AA, minimal **4.5:1**. Teks besar minimal **3:1**.
- Jangan gunakan warna status sebagai satu-satunya cara menyampaikan informasi. Sertakan label, ikon yang bermakna, atau deskripsi aksesibel.
- Jangan memakai hijau merek untuk semua status “selesai” dan semua tombol sekaligus tanpa konteks; jaga hierarki aksinya.

## 4. Tipografi

Gunakan keluarga font yang sudah tersedia pada aplikasi: `Inter, ui-sans-serif, system-ui, sans-serif`.

| Peran | Ukuran | Bobot | Contoh |
| --- | --- | --- | --- |
| Judul halaman | 28–32 px | 650–700 | Overview, nama proyek. |
| Judul bagian | 18–20 px | 600 | Proyek terbaru, Tugas mendatang. |
| Judul kartu | 15–16 px | 600 | Nama proyek atau widget. |
| Isi | 14 px | 400 | Deskripsi, baris tabel, formulir. |
| Metadata | 12–13 px | 400–500 | Pemilik, tanggal, jumlah tugas. |
| Label kontrol | 13–14 px | 500–600 | Label input dan tombol. |

Pedoman:

- Gunakan line-height sekitar 1.45–1.6 untuk teks isi dan 1.15–1.3 untuk judul.
- Batasi penggunaan huruf kapital penuh untuk label kecil yang benar-benar memerlukan penekanan.
- Hindari teks metadata yang lebih kecil dari 12 px.
- Nama proyek/tugas yang panjang boleh membungkus atau dipotong dengan tooltip; jangan sampai merusak tabel.

## 5. Spasi, bentuk, dan elevation

Gunakan sistem jarak berbasis kelipatan 4 px, dengan 8 px sebagai unit umum.

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `space-1` | 4 px | Jarak ikon dengan teks. |
| `space-2` | 8 px | Jarak elemen rapat dalam kontrol. |
| `space-3` | 12 px | Padding ringkas dan celah badge. |
| `space-4` | 16 px | Padding kartu dan jarak komponen umum. |
| `space-6` | 24 px | Jarak antarbagian dalam halaman. |
| `space-8` | 32 px | Jarak antarblok utama. |

- Tinggi kontrol standar: **40 px**; kontrol ringkas: **32 px**; kontrol besar: **44 px**.
- Radius input dan tombol: **8 px**.
- Radius kartu dan dialog: **10–12 px**.
- Radius badge: pill atau **999 px**.
- Kartu umumnya memakai border 1 px dan tanpa bayangan. Gunakan bayangan ringan hanya untuk dialog, menu mengambang, atau elemen yang benar-benar terangkat.
- Garis pembatas harus tetap lembut tetapi terlihat pada permukaan putih.

## 6. Kerangka aplikasi

### Desktop

- **Sidebar kiri:** lebar sekitar **224 px**, tinggi penuh, permukaan `sidebar`.
- **Toolbar atas:** tinggi sekitar **56–64 px**, memuat pencarian, bantuan/notifikasi bila tersedia, dan menu akun.
- **Area utama:** padding **24–32 px**, mengisi sisa lebar.
- **Lebar konten:** dapat melebar untuk tabel; formulir dan detail berorientasi baca sebaiknya dibatasi sekitar **1200 px**.
- Sidebar dapat diciutkan menjadi rail ikon jika kebutuhan ruang mendukungnya; status item tetap dapat diakses melalui tooltip dan nama aksesibel.

### Navigasi yang direncanakan

1. Overview
2. Tugas saya
3. Proyek
4. Kalender
5. Tim
6. Pengaturan

Bagian navigasi lanjutan seperti analitik atau integrasi hanya ditambahkan ketika fiturnya tersedia. Jangan menampilkan tautan placeholder yang terlihat aktif tetapi tidak berfungsi.

### Responsif

| Lebar viewport | Perilaku |
| --- | --- |
| `>= 1280 px` | Sidebar penuh dan grid dashboard 2–3 kolom sesuai kebutuhan. |
| `768–1279 px` | Sidebar dapat diciutkan; kartu dashboard menjadi 2 kolom; tabel mengurangi kolom sekunder. |
| `< 768 px` | Sidebar menjadi drawer; toolbar lebih ringkas; konten satu kolom; aksi utama tetap terlihat. |
| `< 480 px` | Form dan kartu memakai lebar penuh; tombol penting mudah disentuh; tabel beralih ke daftar/kartu jika tidak dapat dibaca dengan scroll yang wajar. |

Target area sentuh minimum adalah **44 × 44 px** untuk kontrol utama pada layar sentuh. Hindari memaksa seluruh tabel lebar masuk ke layar ponsel; tampilkan ringkasan berbentuk kartu atau sediakan scroll horizontal yang jelas.

## 7. Spesifikasi halaman

### Overview

Susunan konten:

1. Breadcrumb atau konteks ruang kerja, judul “Overview”, dan tombol primer **Buat proyek**.
2. Ringkasan angka: proyek aktif, tugas saya yang terbuka, tugas selesai, tenggat mendatang.
3. Daftar proyek terbaru dengan nama, progres, pemilik, dan tanggal pembaruan.
4. Daftar tugas mendatang/terlambat yang dapat ditindaklanjuti.
5. Aktivitas terbaru hanya jika sumber data aktivitas sudah tersedia.

Gunakan satu tombol primer dominan per area judul. Statistik tidak boleh menyiratkan angka palsu ketika belum ada data.

### Daftar proyek

- Judul dan deskripsi singkat halaman.
- Tombol **Buat proyek**.
- Pencarian dan filter status/ruang kerja.
- Tabel atau daftar dengan nama proyek, ringkasan progres, tugas selesai/total, pemilik, pembaruan terakhir, dan menu tindakan.
- Proyek kosong menampilkan empty state dengan tindakan membuat proyek.

### Detail proyek

- Header berisi breadcrumb, nama proyek, deskripsi, badge arsip bila relevan, dan menu tindakan yang sesuai izin.
- Ringkasan progres menggunakan `Progress` beserta teks nilai yang dapat dibaca.
- Tab **Tugas**, **Ringkasan**, dan tab lanjutan hanya bila fiturnya benar-benar tersedia.
- Tampilan tugas awal dapat berupa tabel/list. Kanban menjadi opsi lanjutan, bukan prasyarat MVP.
- Filter dan pengurutan tetap terlihat serta tidak menghapus konteks proyek.

### Tugas saya

- Daftar tugas milik pengguna dengan filter status, proyek, dan rentang tenggat.
- Setiap baris memperlihatkan judul, proyek, status, tenggat, dan tindakan yang dapat dilakukan.
- Tugas terlambat ditandai melalui label dan tanggal, bukan hanya warna.
- Perubahan status memberi umpan balik sukses atau kesalahan yang eksplisit.

### Dialog pembuatan proyek/tugas

- Gunakan dialog atau sheet untuk formulir singkat; gunakan halaman khusus bila alurnya kompleks.
- Label terlihat di atas setiap field; placeholder bukan pengganti label.
- Field wajib diberi tanda dan dijelaskan.
- Kesalahan validasi tampil dekat field terkait dan dapat dibaca screen reader.
- Tombol simpan menampilkan kondisi loading dan mencegah submit ganda.
- Saat gagal menyimpan, pertahankan input yang sudah dimasukkan dan jelaskan langkah berikutnya.

## 8. Pustaka komponen shadcn/ui

Gunakan komponen shadcn/ui sebagai fondasi, lalu sesuaikan dengan token Aturin. Pertahankan API, aksesibilitas, dan pola komposisi komponen; hindari fork komponen tanpa kebutuhan kuat.

| Kebutuhan | Komponen yang disarankan |
| --- | --- |
| Navigasi aplikasi | `Sidebar`, `SidebarProvider`, `SidebarTrigger`, `Breadcrumb`, `Separator` |
| Aksi | `Button`, `ButtonGroup`, `DropdownMenu`, `Tooltip` |
| Form | `Input`, `Textarea`, `Label`, `Select`, `Checkbox`, `Calendar`, `Popover`, `Form` |
| Ringkasan | `Card`, `Badge`, `Progress`, `Skeleton` |
| Data proyek/tugas | `Table`, `Tabs`, `Pagination`, `Avatar`, `AvatarGroup` bila tersedia |
| Dialog dan panel samping | `Dialog`, `AlertDialog`, `Sheet` |
| Pencarian cepat | `Input` dengan tombol pintasan; `Command` bila implementasinya dibutuhkan |
| Umpan balik | `Sonner`/toast, pesan validasi, dan inline alert |

Gunakan ikon Lucide React bila ikon diperlukan. Beri `aria-label` pada tombol ikon tanpa teks; gunakan tooltip sebagai bantuan, bukan sebagai label aksesibel satu-satunya.

## 9. Pola interaksi dan state

### Tombol

- Primer: tindakan utama seperti **Buat proyek** atau **Simpan**.
- Sekunder: tindakan pendamping seperti **Filter** atau **Undang anggota**.
- Outline/ghost: tindakan ringan di toolbar dan menu.
- Destructive: hapus atau tindakan yang berisiko; konfirmasi dengan `AlertDialog`.

### Data

Untuk setiap daftar, rancang state berikut:

- **Loading:** skeleton dengan dimensi mendekati konten final.
- **Empty:** penjelasan singkat dan tindakan relevan; hindari halaman kosong.
- **Error:** pesan yang jelas, tidak menampilkan stack trace, dan opsi coba lagi bila aman.
- **Success:** data terbarui dan umpan balik singkat.
- **Unauthorized:** jangan tampilkan data privat; arahkan pengguna sesuai alur autentikasi yang kelak diterapkan.

### Penghapusan dan arsip

- Arsipkan dan hapus adalah aksi berbeda; label harus menyatakan akibatnya.
- Penghapusan permanen meminta konfirmasi eksplisit dan menyebut objek yang dihapus.
- Jangan menampilkan aksi yang tidak diizinkan kepada pengguna; backend tetap wajib menegakkan otorisasi.

## 10. Aksesibilitas

- Ikuti WCAG 2.2 AA sebagai target desain.
- Gunakan struktur heading berurutan dan landmark semantik.
- Semua tindakan dapat dijalankan dengan keyboard; fokus harus tampak jelas memakai token `ring`.
- Dialog mengunci fokus secara benar dan mengembalikan fokus ke pemicu saat ditutup.
- Form memiliki label programatis, deskripsi, dan pesan kesalahan yang terhubung.
- Jangan mengandalkan warna saja untuk status, error, atau seleksi.
- Hormati preferensi `prefers-reduced-motion`; animasi tidak boleh wajib untuk memahami perubahan UI.
- Jangan mematikan outline fokus tanpa pengganti yang terlihat.

## 11. Implementasi ke React dan shadcn/ui

Saat pekerjaan implementasi UI dimulai:

1. Tetapkan sumber token di CSS theme shadcn/ui dan petakan ke nama semantik, bukan warna per-komponen.
2. Gunakan tema light sebagai baseline MVP; pertahankan penamaan token agar dark theme dapat ditambahkan kemudian tanpa mengubah kontrak komponen.
3. Pisahkan komponen layout, navigasi, data proyek, dan formulir berdasarkan tanggung jawab.
4. Hindari menambahkan komponen shadcn/ui yang tidak digunakan; tambahkan sesuai halaman/fitur yang benar-benar dibuat.
5. Periksa kontras, keyboard navigation, fokus, dan tampilan sempit saat review.
6. Gunakan data contoh hanya pada mock/story atau pengembangan; jangan tampilkan data dummy seolah-olah data akun nyata.

## 12. Batas ruang lingkup desain

Dokumen ini mendefinisikan bahasa visual dan pola pengalaman untuk MVP Aturin. Dokumen ini **tidak** menetapkan logo final, ilustrasi merek, dark theme, respons animasi kompleks, atau implementasi fitur yang belum ada. Jika kebutuhan pengguna berubah, revisi token dan pola bersama-sama agar sistem tetap konsisten.
