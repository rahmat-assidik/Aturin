# Aturin Design System

Dokumen ini menjadi acuan visual dan interaksi untuk antarmuka Aturin. Login Neon Auth dan kerangka overview menggunakan komponen shadcn/ui. Fitur proyek, tugas, dan tim belum tersambung ke API; antarmukanya harus menyatakan keadaan tersebut dengan jujur, bukan menampilkan data contoh seolah-olah nyata.

## 1. Arah desain

### Tujuan

Aturin harus terasa seperti ruang kerja yang rapi dan dapat dipercaya: pengguna segera memahami proyek yang perlu diperhatikan, tugas yang harus dikerjakan, dan progres tim tanpa antarmuka yang ramai.

### Referensi visual

Referensi adalah konsol Neon. Aturin mengadopsi kerangka global header, sidebar, panel rincian, tipografi Inter, dan kontrol ringkasnya. Permukaan konten tetap putih dengan navigasi abu-abu netral; aksen hijau Aturin dipakai untuk tindakan utama.

### Prinsip

1. **Fokus pada pekerjaan:** proyek dan tugas menjadi konten utama; dekorasi tidak bersaing dengan data.
2. **Hierarki jelas:** judul halaman, tindakan utama, status, dan metadata mudah dipindai.
3. **Warna punya arti:** hijau-teal menandai tindakan utama dan keberhasilan; warna status lain hanya digunakan untuk status terkait.
4. **Konsisten:** gunakan token dan komponen bersama daripada nilai warna, jarak, atau radius ad hoc.
5. **Aksesibel:** seluruh fitur dapat digunakan dengan keyboard; status tidak dibedakan oleh warna saja.
6. **Terasa seperti perangkat kerja:** utamakan navigasi, tabel, metadata, dan empty state yang ringkas. Hindari hero promosi, gradien dekoratif, metrik/aktivitas rekaan, ilustrasi dashboard palsu, dan tombol AI yang tidak memiliki fungsi produk.

## 2. Identitas visual

- **Karakter:** profesional, langsung, dan berorientasi kerja.
- **Wordmark:** simbol A geometris bergaris hijau dan nama ATURIN tebal; gunakan konsisten di header dashboard dan login.
- **Aksen merek:** hijau-teal Aturin dipakai seperlunya untuk aksi utama dan status autentikasi.
- **Permukaan:** putih untuk konten, abu-abu netral untuk navigasi; gunakan batas tipis dan hindari bayangan berat.
- **Tipografi:** Inter sebagai pilihan utama; gunakan system sans-serif sebagai fallback.
- **Ikon:** ikon garis sederhana dengan gaya yang konsisten, disarankan Lucide. Ikon dekoratif tidak menggantikan label teks untuk tindakan penting.

## 3. Palet warna

Gunakan warna melalui token semantik shadcn/ui. Nilai di bawah ditulis sebagai HEX agar mudah ditinjau; saat implementasi, petakan ke format CSS variable yang digunakan oleh versi shadcn/ui di proyek. Jangan menyebarkan nilai HEX langsung ke komponen.

### Token dasar — light theme

| Token semantik | HEX | Pemakaian |
| --- | --- | --- |
| `background` | `#FFFFFF` | Latar utama konten. |
| `foreground` | `#1F1F1F` | Teks dan ikon utama. |
| `card` | `#FFFFFF` | Kartu, dialog, dan permukaan konten. |
| `card-foreground` | `#1F1F1F` | Teks pada kartu. |
| `popover` | `#FFFFFF` | Menu dan dropdown. |
| `popover-foreground` | `#1F1F1F` | Teks pada menu. |
| `primary` | `#0B6B4D` | Aksi utama dan link penting. |
| `primary-foreground` | `#FFFFFF` | Teks pada aksi primer. |
| `primary-hover` | `#08563F` | Hover aksi primer. |
| `secondary` | `#F0F0F0` | Latar tombol netral. |
| `secondary-foreground` | `#333333` | Teks pada kontrol netral. |
| `muted` | `#F3F3F3` | Latar metadata dan hover lembut. |
| `muted-foreground` | `#555555` | Deskripsi dan metadata. |
| `accent` | `#E8F3ED` | Aksen lembut di area konten. |
| `accent-foreground` | `#14583F` | Teks/ikon beraksen. |
| `border` | `#D8D8D8` | Batas kartu, tabel, dan pemisah. |
| `input` | `#C9C9C9` | Batas kontrol input. |
| `ring` | `#16825F` | Fokus keyboard. |
| `destructive` | `#B42318` | Hapus dan kesalahan. |
| `sidebar` | `#F1F1F1` | Latar navigasi dan toolbar atas. |
| `sidebar-foreground` | `#4A4A4A` | Teks navigasi. |
| `sidebar-active` | `#DDDDDD` | Item navigasi aktif. |
| `sidebar-border` | `#D8D8D8` | Batas sidebar. |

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

- Kombinasi teks `#1F1F1F` pada putih memiliki rasio kontras sekitar **16.5:1**.
- Teks `#555555` pada putih sekitar **7.5:1**.
- Tombol primer `#0B6B4D` dengan teks putih sekitar **6.51:1**.
- Pasangan warna badge pada tabel di atas memiliki rasio kontras minimal sekitar **5.45:1**.
- Target teks normal adalah WCAG AA, minimal **4.5:1**. Teks besar minimal **3:1**.
- Jangan gunakan warna status sebagai satu-satunya cara menyampaikan informasi. Sertakan label, ikon yang bermakna, atau deskripsi aksesibel.
- Jangan memakai hijau merek untuk semua status “selesai” dan semua tombol sekaligus tanpa konteks; jaga hierarki aksinya.

## 4. Tipografi

Gunakan `intervariable, sans-serif` untuk antarmuka dan `CommitMono, monospace` untuk kode, ID teknis, dan data yang memerlukan lebar karakter tetap. Inter memakai font variable lokal dengan bobot 100–900; jangan mengandalkan font sistem sebagai pengganti utamanya.

| Token | Ukuran / bobot | Pemakaian |
| --- | --- | --- |
| Isi | 13 px / 400 | Deskripsi, baris tabel, formulir. |
| Aksi | 13 px / 600 | Teks tombol. |
| Tautan | 13 px / 500 | Tautan interaktif. |
| Skala | 10, 12, 14, 16, 18, 20, 24, 28, 36, 58 px | Ukuran teks untuk metadata sampai display. |
| Bobot | 400, 500, 600, 700 | Regular, medium, semibold, bold. |

Teks dasar menggunakan `font-family: intervariable, sans-serif`, 13 px, bobot 400, dan optical sizing otomatis. Utility shadcn/Tailwind `text-sm` menggunakan ukuran aksi 13 px; tombol memakai bobot 600. `CommitMono` hanya untuk konten monospace, bukan teks antarmuka biasa.

Pada halaman login, judul utama menggunakan 28 px/600 dengan line-height 36 px dan tracking normal. Deskripsi, label, tombol, pemisah, dan footer menggunakan ukuran 13 px dengan line-height 20 px; label dan tombol berbobot 600, teks deskripsi berbobot 400.

Heading workspace mengikuti kepadatan konsol: judul halaman 24 px/600/32 px dengan tracking `-0.02em`; judul bagian 16 px/500/24 px. Header tabel 13 px/600/16 px dan isi tabel 13 px/400/18 px. Navigasi sidebar memakai lebar 220 px, item 28 px, teks 13 px/400, padding horizontal 14 px, dan radius 3 px; item aktif memakai latar abu-abu netral. Pencarian global berukuran 250 × 28 px dengan teks 14 px/400.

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

- Tinggi kontrol standar: **32 px**; kontrol ringkas dan pencarian: **28 px**; kontrol besar: **36 px**.
- Input standar setinggi **32 px**, padding horizontal **12 px**, line-height **12 px**.
- Tombol standar setinggi **32 px**, tombol ringkas **28 px**, padding horizontal **8 px**.
- Radius kontrol, tabel, kartu, dan menu: **3 px**.
- Panel dan tabel memakai border 1 px dan tanpa bayangan. Gunakan bayangan ringan hanya untuk menu mengambang atau dialog.
- Garis pembatas harus lembut tetapi tetap terlihat pada permukaan putih.

## 6. Kerangka aplikasi

### Desktop

- **Toolbar atas:** tinggi **56 px**, memenuhi lebar viewport, berlatar `sidebar` tanpa border bawah. Berisi wordmark, pencarian global bergaya command bar dengan shortcut keycaps, dan chip akun yang membuka menu; pencarian dapat difokuskan dengan `Ctrl K` / `⌘ K`.
- **Sidebar kiri:** lebar **220 px**, dimulai tepat di bawah toolbar, tinggi sisa viewport, berlatar `sidebar` tanpa garis tepi; kontras permukaan membedakannya dari konten. Memuat identitas ruang kerja, pintasan ke proyek, navigasi, dan kontrol ciutkan.
- **Area konten:** judul halaman dan breadcrumb di atas; tabel/panel utama di tengah; panel metadata selebar **260–300 px** di kanan pada layar lebar.
- **Panel utama:** konten di kanan sidebar dibingkai border tipis dengan radius kecil; jangan tambahkan border tepi pada toolbar atau sidebar.
- **Permukaan:** hindari pembungkus kartu bertingkat. Bagian konten menggunakan border dan heading yang sederhana seperti konsol administrasi.
- Sidebar shadcn/ui berubah menjadi drawer di layar kecil. Tombol pemicu tetap memiliki nama aksesibel.

### Navigasi

Navigasi disusun per area kerja agar terasa seperti mini ERP yang berfokus pada manajemen proyek:

- **Ruang kerja:** Ringkasan.
- **Manajemen proyek:** Proyek, Tugas saya, Kalender, Papan Kanban.
- **Kolaborasi:** Tim, Dokumen, Aktivitas.
- **Analisis:** Laporan.
- **Administrasi:** Pengaturan.

Menu Kalender, Papan Kanban, Dokumen, Aktivitas, Laporan, dan Pengaturan adalah area pengembangan lanjutan, bukan klaim bahwa fitur tersebut telah tersedia. Setiap menu tetap membuka konten yang sesuai; area yang belum siap menampilkan status dan deskripsi yang jelas, bukan data contoh. Hindari modul ERP generik seperti inventaris atau akuntansi selama belum menjadi bagian ruang lingkup produk Aturin.

### Responsif

| Lebar viewport | Perilaku |
| --- | --- |
| `>= 1280 px` | Sidebar penuh dan grid dashboard 2–3 kolom sesuai kebutuhan. |
| `768–1279 px` | Sidebar dapat diciutkan; kartu dashboard menjadi 2 kolom; tabel mengurangi kolom sekunder. |
| `< 768 px` | Sidebar menjadi drawer; toolbar lebih ringkas; konten satu kolom; aksi utama tetap terlihat. |
| `< 480 px` | Form dan kartu memakai lebar penuh; tombol penting mudah disentuh; tabel beralih ke daftar/kartu jika tidak dapat dibaca dengan scroll yang wajar. |

Target area sentuh minimum adalah **44 × 44 px**; pada perangkat sentuh, kontrol diberi tinggi minimum 44 px walaupun versi desktop memakai dimensi ringkas konsol. Hindari memaksa seluruh tabel lebar masuk ke layar ponsel; tampilkan ringkasan berbentuk kartu atau sediakan scroll horizontal yang jelas.

## 7. Spesifikasi halaman

### Login

- Pada desktop, gunakan layout dua kolom: panel identitas Aturin dengan ilustrasi abstrak di kiri dan formulir login terpusat di kanan. Ilustrasi hanya dekoratif dan tidak menampilkan metrik atau data proyek contoh.
- Pada layar kecil, sembunyikan panel identitas dan tampilkan header putih ringkas dengan wordmark Aturin di atas formulir.
- Pertahankan tipografi Inter, hierarki ukuran dan bobot, label, ukuran input/tombol, serta palet putih dan hijau yang sudah ditetapkan.
- Tampilkan login Google, pemisah, lalu input email dan kata sandi dengan label terlihat.
- Tombol Google memakai gaya sekunder/outline; tombol **Masuk** memakai gaya primary hijau.
- Sediakan state pemeriksaan sesi, submit, error, serta konfigurasi Neon Auth yang belum tersedia.
- Jangan menampilkan tautan daftar akun atau pemulihan kata sandi sampai alur tersebut benar-benar dibuat.

### Ringkasan ruang kerja

- Toolbar dan sidebar mengikuti kerangka konsol pada bagian 6.
- Header konten memakai judul **Ringkasan** lalu breadcrumb **Aturin / Ruang kerja**, mengikuti urutan visual konsol.
- Tabel utama memakai kolom nama area, keterangan, dan status. Jika API belum tersedia, gunakan status **Belum tersedia**; jangan membuat nama proyek, angka progres, anggota, atau aktivitas contoh.
- Panel rincian akun/ruang kerja hanya tampil di Ringkasan. Aksi **Kelola proyek** di atasnya membuka halaman Proyek; jangan menampilkan panel ini pada halaman lain.
- Panel rincian memuat akun yang sedang masuk dan status sesi autentikasi. Jangan menyimpulkan koneksi database atau provider OAuth aktif hanya dari sesi pengguna.
- Area navigasi yang belum diimplementasikan menampilkan empty state informatif, bukan tombol aksi palsu.

### Daftar proyek

- Judul dan deskripsi singkat halaman.
- Pencarian/filter hanya ditampilkan jika mengubah daftar data yang nyata.
- Tabel atau daftar menggunakan nama proyek, status, progres, pemilik, dan waktu pembaruan setelah endpoint tersedia.
- Sebelum endpoint tersedia, tampilkan empty state **Data proyek belum tersedia** tanpa angka ringkasan atau tindakan simpan yang belum bekerja.

### Detail proyek

- Header berisi breadcrumb, nama proyek, deskripsi, badge arsip bila relevan, dan menu tindakan yang sesuai izin.
- Ringkasan progres menggunakan `Progress` beserta teks nilai yang dapat dibaca.
- Tab **Tugas**, **Ringkasan**, dan tab lanjutan hanya bila fiturnya benar-benar tersedia.
- Tampilan tugas awal dapat berupa tabel/list. Kanban menjadi opsi lanjutan, bukan prasyarat MVP.
- Filter dan pengurutan tetap terlihat serta tidak menghapus konteks proyek.

### Tugas saya dan tim

- Setelah endpoint tersedia, tampilkan daftar tugas dengan judul, proyek, status, tenggat, dan tindakan yang diizinkan.
- Tugas terlambat ditandai dengan label dan tanggal, bukan warna saja.
- Sebelum tersedia, jelaskan bahwa data tugas/anggota belum tersedia; jangan menampilkan placeholder berpenampilan seperti record sungguhan.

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
- Jangan render tombol bergaya aktif untuk navigasi atau aksi yang belum diimplementasikan.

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
6. Data contoh hanya boleh dipakai pada mock/story yang ditandai jelas; jangan tampilkan data dummy seolah-olah data akun nyata.

## 12. Batas ruang lingkup desain

Dokumen ini mendefinisikan bahasa visual dan pola pengalaman untuk MVP Aturin. Dokumen ini **tidak** menetapkan logo final, dark theme, animasi kompleks, atau implementasi fitur backend yang belum ada. Jika kebutuhan pengguna berubah, revisi token dan pola bersama-sama agar sistem tetap konsisten.
