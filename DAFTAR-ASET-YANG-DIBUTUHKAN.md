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

### A4. [DISARANKAN] Narasi untuk Tantangan Adab (aktivitas 20)
Di aktivitas 20, setiap langkah punya satu kalimat soal dan dua jawaban berupa teks saja. Anak TK belum bisa membacanya, sama seperti masalah di aktivitas 11. **Belum tersambung ke kode.** Kalau Anda menyiapkan berkas berikut, saya sambungkan dengan mekanisme yang sama seperti aktivitas 11.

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
