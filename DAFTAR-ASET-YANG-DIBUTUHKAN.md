# Daftar Aset yang Masih Perlu Disiapkan — P’Nata: Yuk Belajar Adab Makan

Hasil audit 15 Desember 2026 terhadap repo `adab-makan-game` (cabang `main`).

**Ringkasan temuan**
- **Gambar:** tidak ada berkas yang hilang. Uji otomatis memuat 25 aktivitas di 4 ukuran layar dan tidak menemukan satu pun gambar 404 atau kartu pengganti. Yang tersisa adalah 2 gambar pengganti buatan kode dan beberapa penyempurnaan opsional.
- **Audio:** semua berkas yang dipanggil kode sudah ada (25 narasi, 4 umpan balik, 3 bacaan Arab). Namun suara narasi dan umpan balik masih bernada tinggi, sekitar 240–295 Hz, yang khas suara perempuan atau anak (Rina). Ini perkiraan dari analisis nada, bukan identifikasi pasti. Bacaan Arab bernada sekitar 140–155 Hz, khas suara laki-laki.
- **Aset yang baru dipanggil kode tetapi belum ada:** 2 berkas narasi pilihan aktivitas 11.

Tanda: **[WAJIB]** agar sesuai keputusan Anda, **[DISARANKAN]** menaikkan mutu, **[OPSIONAL]** boleh ditunda.

---

## A. Audio

### A1. [WAJIB bila suara laki-laki jadi dipakai] Buat ulang 29 narasi dan umpan balik
Semua naskah ada di `assets/audio/NASKAH-REKAMAN.md`, dan kotak centang per berkas ada di `assets/audio/CHECKLIST-NARASI-SUARA-LAKI-LAKI.md`.

| Kelompok | Jumlah | Lokasi dan nama berkas | Status sekarang |
|---|---:|---|---|
| Narasi aktivitas | 25 | `assets/audio/narasi/aktivitas-01.MP3` sampai `aktivitas-25.MP3` | Ada, suara bernada tinggi |
| Umpan balik | 4 | `assets/audio/feedback/benar.MP3`, `coba-lagi.MP3`, `misi-selesai.MP3`, `permainan-selesai.MP3` | Ada, suara bernada tinggi |

Catatan:
- Kode memanggil dengan akhiran **`.MP3` huruf besar**. GitHub Pages membedakan huruf besar dan kecil, jadi nama berkas yang diunggah harus persis sama.
- Pakai satu suara, satu nilai speed, dan satu nilai pitch untuk semuanya.
- Mono, volume seragam, tanpa jeda kosong panjang di awal dan akhir.
- **Format harus MP3 sungguhan.** `aktivitas-01.MP3` yang diunggah 16 Desember ternyata berisi WAV (24 kHz, 301 KB) yang hanya diganti namanya. Kebanyakan browser tetap memutarnya, tetapi sebagian perangkat bisa menolak, dan ukurannya sekitar 7 kali lebih besar dari MP3. Ekspor ulang sebagai MP3 (mono, sekitar 64 kbps). Kalau sudah terunggah semua, kabari saya dan saya konversi sekaligus.
- **Tempo:** game memutar narasi pada 1,25× (konstanta `NARRATION_RATE` di `js/app.js`; sebelumnya 0,88×), dengan nada tetap. Untuk menguji tempo lain tanpa mengubah kode, tambahkan `?tempo=1.3` di ujung alamat game, misalnya `https://khusnajulidar.github.io/adab-makan-game/?tempo=1.3`. Nilai yang berlaku: 0,5 sampai 2. Kabari saya angka yang pas, nanti dijadikan bawaan.

### A2. [WAJIB] 2 berkas baru: narasi pilihan aktivitas 11
Setelah “DENGARKAN PETUNJUK” selesai, game membacakan kedua pilihan dan tombolnya menyala. Tanpa berkas ini, tombol hanya menyala sekitar 2 detik tanpa suara.

| Berkas (di `assets/audio/narasi/`) | Naskah |
|---|---|
| `aktivitas-11-pilihan-1.MP3` | “Alhamdulillah, makanan ini nikmat dari Allah.” |
| `aktivitas-11-pilihan-2.MP3` | “Makanan ini jelek.” |

Game membacakan sesuai urutan tampil di layar (kiri dulu), karena posisi jawaban sekarang diacak. Nama berkas tetap mengacu pada teks pilihannya, bukan posisinya.

### A3. [WAJIB sebelum dibagikan luas] Catatan pemeriksaan 3 bacaan Arab
Berkas sudah ada di `assets/audio/`, tetapi dokumen menyatakan belum ada catatan pemeriksaan dan lisensinya.

| Berkas | Isi | Dipakai pada aktivitas |
|---|---|---|
| `bismillah.mp3` | بِسْمِ اللَّهِ | 2 dan 5 |
| `alhamdulillah.mp3` | الْحَمْدُ لِلَّهِ | 21 |
| `doa-setelah-makan-tirmidzi-3458.mp3` | Doa setelah makan (Jami’ at-Tirmidzi 3458) | 23 dan 24 |

Yang perlu Anda siapkan adalah catatan, bukan rekaman baru:
- [ ] Nama pembaca atau sumber rekaman dan tanggal.
- [ ] Bukti izin atau lisensi penggunaan komersial.
- [ ] Hasil pemeriksaan kecocokan kata demi kata dan pelafalan oleh penelaah yang kompeten, beserta tanggalnya.
- [ ] Pastikan audio tidak terpotong di awal atau akhir.

### A4. Narasi Tantangan Adab (aktivitas 20)
Di aktivitas 20, setiap langkah punya satu kalimat soal dan dua jawaban berupa teks saja. Anak TK belum bisa membacanya, sama seperti masalah di aktivitas 11. **Sudah tersambung ke kode.** Di langkah 1, tombol “DENGARKAN PETUNJUK” memutar `aktivitas-20.MP3`, lalu soal dan kedua jawaban langkah itu. Di langkah 2 sampai 4, tombol langsung memutar soal dan jawabannya. Tombol jawaban menyala bergantian sesuai urutan di layar. Nama berkas harus persis seperti tabel; bila belum ada, tombol hanya menyala sekitar 2 detik tanpa suara.

| Berkas (usulan nama) | Naskah |
|---|---|
| `aktivitas-20-langkah-1-soal.MP3` | “Saat makan, gunakan tangan…” |
| `aktivitas-20-langkah-1-benar.MP3` | “Tangan kanan.” |
| `aktivitas-20-langkah-1-salah.MP3` | “Tangan kiri.” |
| `aktivitas-20-langkah-2-soal.MP3` | “Saat ingin bernapas ketika minum…” |
| `aktivitas-20-langkah-2-benar.MP3` | “Jauhkan gelas dari mulut terlebih dahulu.” |
| `aktivitas-20-langkah-2-salah.MP3` | “Bernapas ke dalam gelas.” |
| `aktivitas-20-langkah-3-soal.MP3` | “Saat minum, lakukan…” |
| `aktivitas-20-langkah-3-benar.MP3` | “Minum beberapa tegukan dengan jeda.” |
| `aktivitas-20-langkah-3-salah.MP3` | “Minum terus tanpa jeda.” |
| `aktivitas-20-langkah-4-soal.MP3` | “Jika makanan masih panas…” |
| `aktivitas-20-langkah-4-benar.MP3` | “Tunggu sampai aman untuk dimakan.” |
| `aktivitas-20-langkah-4-salah.MP3` | “Langsung dimakan.” |

Total 12 berkas.

### A5. [OPSIONAL] Efek suara dan musik
- Efek suara belum dipakai kode dan folder `assets/audio/sfx/` belum ada. Rencana di `assets/audio/README.md`: `sentuh.mp3`, `jawaban-benar.mp3`, `misi-selesai.mp3`. Singkat, lembut, tanpa buzzer. Simpan URL item, nama kreator, dan lisensi tiap berkas.
- Musik latar tidak wajib. Bila dipakai, lisensinya harus eksplisit mengizinkan penggunaan di produk digital komersial.

---

## B. Gambar

### B1. [DISARANKAN] Ganti 2 gambar pengganti buatan kode di aktivitas 15
Keduanya berfungsi, tetapi tidak segaya 3D Gemini seperti gambar lain. Boleh dipertahankan. Kalau diganti, pakai nama berkas yang sama, WebP 512×512, dan lampirkan satu gambar acuan gaya.

| Berkas (di `assets/images/`) | Isi | Usulan prompt |
|---|---|---|
| `a15-allah.webp` | Lafadz Allah | “Gambar persegi 1:1, gaya 3D lembut pastel seperti gambar acuan: lafadz اللَّه berkaligrafi besar berwarna teal di atas medali krem keemasan, latar krem, tanpa tokoh atau makhluk hidup, tanpa teks lain.” |
| `a15-matahari.webp` | Matahari | “Gambar persegi 1:1, gaya 3D lembut pastel seperti gambar acuan: matahari bulat kuning dengan sinar membulat, langit biru muda, satu atau dua awan kecil, tanpa wajah.” |

Peringatan: generator gambar sering salah menulis huruf Arab. Periksa hasilnya huruf demi huruf (ا ل ل ّ َ ه). Bila ragu, pertahankan versi buatan kode.

### B2. [OPSIONAL] Gambar untuk jawaban salah di Tantangan Adab (aktivitas 20)
Sekarang tiap langkah menampilkan satu gambar di atas dan dua jawaban teks. Agar jawaban juga berupa gambar:

| Langkah | Gambar jawaban salah | Status |
|---|---|---|
| 1. Tangan saat makan | `a08-kiri.webp` | Sudah ada |
| 2. Bernapas saat minum | `a17-dalam.webp` | Sudah ada |
| 3. Cara minum | `a18-terus.webp` (minum terus tanpa jeda) | **Perlu dibuat** |
| 4. Makanan panas | `a19-langsung.webp` | Sudah ada |

Jadi hanya 1 gambar baru, WebP 512×512 dengan gaya yang sama. Perubahan kodenya perlu saya kerjakan.

**Prompt `a18-terus.webp`** (chat Gemini baru, lampirkan hanya `a18-1.webp` sebagai acuan gaya):

> Buat gambar persegi 1:1 dengan gaya, pencahayaan, warna, dan latar meja kayu krem yang sama persis seperti gambar acuan. Tampilkan tangan kanan seorang anak kecil memegang gelas krem berbibir biru yang sama, sedang dimiringkan sangat tinggi seolah diminum terus tanpa berhenti. Susu di dalam gelas tinggal sedikit di dasar, dan dua tetes susu mengalir di sisi gelas. Hanya tangan dan gelas yang terlihat, tanpa wajah, tanpa badan, tanpa teks, tanpa gelembung ucapan. Komposisi sama dengan gambar acuan: gelas di tengah, tangan di sisi kanan bawah.

Setelah jadi: potong persegi, ubah ke WebP 512×512, lalu kirim ke saya. Cek dua hal: gelas tidak berubah bentuk atau warna, dan tidak ada wajah.

### B3. [DISARANKAN] Ikon dan pratinjau tautan
`index.html` belum punya favicon, ikon layar utama, atau gambar pratinjau, sehingga tab browser memakai ikon bawaan dan tautan yang dibagikan lewat WhatsApp tampil polos. Belum ada di kode, jadi tautannya saya pasang setelah berkasnya ada.

| Berkas | Ukuran | Fungsi |
|---|---|---|
| `favicon.png` | 32×32 | Ikon tab browser |
| `icon-192.png` | 192×192 | Ikon layar utama Android |
| `icon-512.png` | 512×512 | Ikon layar utama dan splash |
| `apple-touch-icon.png` | 180×180 | Ikon layar utama iPhone dan iPad |
| `og-image.png` | 1200×630 | Pratinjau saat tautan dibagikan |

Bahan: logo atau ikon P’Nata yang sudah Anda punya, atau salah satu ikon misi (`m1.webp` sampai `m5.webp`).

Cukup buat **2 gambar induk**. Ukuran lain saya buat dari gambar induk itu, lalu saya pasang tautannya di `index.html`.

**1. Ikon induk 1024×1024** (lampirkan `m4.webp` atau logo P’Nata sebagai acuan gaya):

> Buat ikon aplikasi persegi 1:1, 1024×1024, gaya 3D lembut pastel seperti gambar acuan. Satu objek besar di tengah: gelas krem berbibir biru dengan sendok merah muda bertitik warna di sampingnya, di atas lingkaran krem keemasan. Latar mint polos yang halus. Objek memenuhi sekitar 70 persen kanvas dengan tepi aman yang lega di sekelilingnya. Tanpa teks, tanpa huruf, tanpa wajah, tanpa bayangan jatuh yang panjang.

Alasan tanpa teks: ikon sekecil 32 piksel membuat huruf tidak terbaca. Kalau Anda ingin memakai logo P’Nata yang sudah ada, lampirkan logonya dan ganti kalimat objek dengan: “Letakkan logo terlampir apa adanya di tengah, di atas latar mint polos, tanpa mengubah bentuk dan warnanya.”

**2. Gambar pratinjau, lanskap 16:9** (lampirkan `g1-pembuka-l.webp` sebagai acuan gaya):

> Buat gambar lanskap 16:9 dengan gaya pastel 3D yang sama seperti gambar acuan: meja kayu krem dengan piring, mangkuk kecil, gelas krem berbibir biru, dan sendok merah muda tertata rapi. Biarkan sepertiga bagian kiri gambar lapang dan polos untuk tempat judul. Tanpa teks, tanpa wajah, tanpa tangan.

Judul “Yuk Belajar Adab Makan” saya tambahkan sendiri dengan huruf yang sama seperti di game, karena teks yang dibuat generator gambar sering salah eja.

Setelah dua gambar induk ada, saya buatkan `favicon.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, dan `og-image.png` (1200×630).

### B4. Sudah memadai, hanya perlu ditinjau
- Ikon misi `m1.webp` sampai `m5.webp`: belum pernah ditinjau saat misi terbuka (di peta, misi terkunci menampilkan gembok).
- Latar `g1` sampai `g4` (versi `-l` dan `-p`), adegan `s1-meja`, `s3-wadah`, `s6-alas`, dan semua gambar `a03` sampai `a25` sudah ada dan tampil benar.

---

## C. Spesifikasi teknis ringkas

| Jenis | Format | Catatan |
|---|---|---|
| Narasi dan umpan balik | MP3 mono | Akhiran `.MP3` huruf besar, nama persis sesuai tabel |
| Bacaan Arab | MP3 | Akhiran `.mp3` huruf kecil, diletakkan di `assets/audio/` |
| Gambar pilihan | WebP 512×512 | Latar krem, gaya 3D pastel, tanpa wajah |
| Ikon | PNG | Ukuran sesuai tabel B3 |

## D. Urutan kerja yang disarankan
1. Pilih suara laki-laki dan buat contoh 3 kalimat (lihat checklist suara).
2. Buat 2 berkas pilihan aktivitas 11 (A2) bersama 25 narasi dan 4 umpan balik (A1).
3. Lengkapi catatan pemeriksaan bacaan Arab (A3).
4. Bila ingin, siapkan A4, B2, B3, dan ganti gambar B1.
5. Uji di HP atau tablet sungguhan: seret-lepas, suara, dan ukuran sentuh.
