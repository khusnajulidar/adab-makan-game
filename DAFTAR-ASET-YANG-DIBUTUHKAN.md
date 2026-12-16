# Daftar Aset yang Masih Perlu Disiapkan — P’Nata: Yuk Belajar Adab Makan

Hasil audit 15 Desember 2026 terhadap repo `adab-makan-game` (cabang `main`).

**Ringkasan temuan**
- **Gambar:** tidak ada berkas yang hilang. Uji otomatis memuat 25 aktivitas di 4 ukuran layar dan tidak menemukan satu pun gambar 404 atau kartu pengganti. Yang tersisa adalah 2 gambar pengganti buatan kode dan beberapa penyempurnaan opsional.
- **Audio:** semua berkas yang dipanggil kode sudah ada (25 narasi, 4 umpan balik, 3 bacaan Arab). Namun suara narasi dan umpan balik masih bernada tinggi, sekitar 240–295 Hz, yang khas suara perempuan atau anak (Rina). Ini perkiraan dari analisis nada, bukan identifikasi pasti. Bacaan Arab bernada sekitar 140–155 Hz, khas suara laki-laki.
- **Aset yang baru dipanggil kode tetapi belum ada:** 2 berkas narasi pilihan aktivitas 11.

Tanda: **[WAJIB]** agar sesuai keputusan Anda, **[DISARANKAN]** menaikkan mutu, **[OPSIONAL]** boleh ditunda.

---

## A. Audio

**Status 16 Desember 2026, 10:00:** semua audio narasi sudah lengkap dan terpasang: 25 narasi aktivitas, 4 umpan balik, 2 narasi pilihan aktivitas 11, dan 12 narasi Tantangan Adab (aktivitas 20), semuanya suara laki-laki. Berkas WAV yang diunggah dikonversi ke MP3 (mono, 64 kbps), hening di ujung dipangkas, dan volume diseragamkan sekitar −20 dB. Yang tersisa di bagian A hanya catatan pemeriksaan bacaan Arab (A3) dan efek suara opsional (A5).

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

### B2. SELESAI — gambar jawaban Tantangan Adab (aktivitas 20)
Tiap langkah kini menampilkan dua jawaban bergambar (gambar jawaban benar tidak lagi dipajang di atas soal, supaya tidak membocorkan jawaban): `a08-kanan`/`a08-kiri`, `a17-luar`/`a17-dalam`, `a18-1`/`a18-terus`, `a19-tunggu`/`a19-langsung`. Gambar `a18-terus.webp` (minum terus tanpa jeda) sudah dibuat dan terpasang.

### B3. SELESAI — ikon dan pratinjau tautan
Dibuat dari ikon dan gambar pratinjau versi P’Nata yang Anda kirim. Berkas di akar repo: `favicon.png` (32), `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` (180), `og-image.jpg` (1200×630, judul ditambahkan lewat kode), dan `manifest.json`. Tag-nya sudah dipasang di `index.html`. Gambar induk disimpan di `assets/brand/`.

Catatan: tautan gambar pratinjau memakai alamat lengkap `https://khusnajulidar.github.io/adab-makan-game/og-image.jpg`. Kalau alamat game berubah, ubah juga tag `og:url` dan `og:image` di `index.html`. WhatsApp menyimpan pratinjau lama beberapa hari, jadi tautan yang pernah dibagikan sebelumnya mungkin belum menampilkan gambar baru.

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
4. Bila ingin, ganti gambar B1.
5. Uji di HP atau tablet sungguhan: seret-lepas, suara, dan ukuran sentuh.

**Efek suara (A5):** SELESAI, 3 berkas di `assets/audio/sfx/` (sentuh, jawaban-benar, misi-selesai) dibuat dengan kode dan sudah terpasang di gim.
