> **DIGANTIKAN oleh v3 (5 Des 2026):** pakai `Rancangan_Video_MOVA_v3.md`. Proposal terbaru mengubah beberapa isi (hanya Random Forest, D2 tanpa status, gerbang 16 pasang dan 160 repetisi).

# Rancangan Video Penyisihan MOVA — versi 2 (mengacu proposal final)

- **Sumber tunggal:** `Terserah Kakak_Proposal.pdf` (20 halaman, versi final). Setiap angka dan klaim di video harus bisa ditunjuk halamannya (kolom "Sumber").
- **Menggantikan:** `Storyboard_Video_MOVA.md` (versi 1, disusun dari Google Doc sebelum proposal final).
- **Judul YouTube (unlisted):** `Terserah Kakak - MOVA - Hackvidia 11.0`
- **Target durasi:** 4:43 (batas 5:00). Narasi ±590 kata. Durasi final mengikuti panjang audio ElevenLabs.
- **Alat:** HyperFrames 1920×1080, 30 fps, three.js untuk manekin 3D. Gaya mengikuti `mova-video/SPEC.md`: font Fredoka + Nunito, warna dari logo final.
- **Naskah suara** (angka ditulis seperti diucapkan): `VO_naskah_elevenlabs.md`.

| Bagian wajib (guidebook) | Adegan | Waktu |
|---|---|---|
| Perkenalan tim dan konteks masalah | 1, 2, 3 | 0:00–0:56 |
| Solusi dan cara kerja AI | 4, 5, 6 | 0:56–2:23 |
| Walkthrough wireframe | 7a, 7b, 7c | 2:23–3:36 |
| Kelayakan dan dampak | 8, 9, 10 | 3:36–4:43 |

---

## A. Apa yang berubah dari versi 1 (karena proposal final berbeda)

| # | Versi 1 | Versi 2 (ikut proposal final) | Sumber |
|---|---|---|---|
| 1 | GPT-6 Luna menulis ringkasan **dan draf program minggu depan**, lalu fisioterapis menyetujui | GPT-6 Luna **hanya merangkum** hasil latihan. Ia tidak menghasilkan angka atau usulan program, dan tidak aktif saat latihan. Program diubah sendiri oleh fisioterapis di D6 | Tabel 1 (hal. 4), 4.2 (hal. 4–5), D6 |
| 2 | Wireframe digambar ulang di HTML | **Layar asli Lampiran A dipakai langsung.** Sudah diekstrak dari PDF ke `mova-video/assets/wireframe/` (D1–D6 2560×1600, A1–A8 dan E1–E6 720×1520) | Lampiran A (hal. 14–20) |
| 3 | Kode layar lama (D1 = daftar pasien, D4 = buat program, dst.) | Kode layar final: D2 daftar pasien, D3 undang, D4 kartu pasien, D5 detail sesi, D6 atur program, A1–A8, E1–E6 | Gambar A1 (hal. 14) |
| 4 | Nama latihan dalam bahasa Inggris | Nama di layar mengikuti aplikasi: **Menjangkau ke Atas** (overhead), **Mendorong ke Depan** (forward-back), **Menjangkau ke Samping** (side-to-side) | A6, D6 |
| 5 | "Pendamping cukup memutar kursi sekali" | **Dihapus.** Proposal final hanya menyebut dua latihan pertama direkam dari samping dan yang ketiga dari depan | 4.3 (hal. 5) |
| 6 | "Siluet di layar berubah hijau" | Tetap dipakai (masih ada di 7.3), digabung dengan tanda "Seluruh tubuh terlihat" di E3 | 7.3 (hal. 9), E3 |
| 7 | Tidak ada layar keluhan | **E6 "Latihan dihentikan dulu"** muncul singkat sebagai bukti keselamatan | E6, 3.4 |
| 8 | SAM ±Rp8,3 miliar | **SAM ±Rp8,4 miliar** | Tabel 7 (hal. 10) |
| 9 | Contoh isyarat suara "Bagus, lanjutkan!" | **"Turunkan bahu sedikit"** (kalimat di layar E4) | E4 |
| 10 | Tagline belum ditetapkan | **"Every Move Matters."** (sampul dan layar A1). Filosofi logo menyebut "Every Movement Matters"; video mengikuti proposal | Sampul, A1 |
| 11 | Nama tim placeholder | **Terserah Kakak, Universitas Airlangga** | Sampul |
| 12 | Status pasien tidak dijelaskan | Status di D2 **"ditentukan aturan, bukan AI"**: Bahas segera / Perlu ditinjau / Lanjut | D2 |

### Catatan konsistensi di proposal final

Video mengikuti teks, jadi tiga catatan ini tidak menghambat video. Saya hanya melaporkan; tidak ada yang saya edit di proposal.

1. **Gambar 2 (arsitektur, hal. 4)** masih menulis "GPT-6 Luna: ringkasan dan **draf program**" dan "Fisioterapis meninjau dan **setuju**". Ini bertentangan dengan Tabel 1 dan teks 4.2 ("tidak memuat diagnosis atau usulan program"). Di video, diagram arsitektur digambar ulang tanpa draf program.
2. **Gambar 1 (alur kerja, hal. 3)** masih memakai istilah "indikator gerakan **kompensasi**" dan "invitation code". Video menulis ulang labelnya: "gerakan kurang tepat" dan "kode undangan".
3. **Istilah "HP"** masih banyak di proposal (Tabel 1, Tabel 5, Lampiran A, layar E3 "Atur posisi HP"). Narasi video memakai "smartphone". Teks di dalam layar wireframe ditampilkan apa adanya.

---

## B. Aset

| Aset | Lokasi | Status |
|---|---|---|
| 20 layar wireframe + Gambar 1 dan 2 | `mova-video/assets/wireframe/*.png` | Sudah ada (diekstrak dari PDF) |
| Logo | `mova-video/assets/brand/logo-mova.svg` | Sudah ada |
| Font Fredoka (woff2) | `mova-video/assets/fonts/` | Diunduh saat pembangunan |
| Manekin 3D | `mova-video/assets/mova3d.js` | Sudah ada. Perlu diubah: sisi lemah = **kanan** (Pak Budi "sisi kanan lemah"; E3 "Sisi kanan menghadap kamera") |
| Narasi | `mova-video/assets/vo/s1.mp3` … `s10.mp3` | Kamu buat di ElevenLabs |
| Klip tim melambai | `mova-video/assets/footage/tim1.mp4` … `tim4.mp4` | Direkam tim |
| Musik | — | Tidak ada (opsional) |

**Satu tokoh untuk seluruh video:** semua contoh data mengikuti wireframe, yaitu pasien **Pak Budi Santoso** (58 th, stroke iskemik, sisi kanan lemah) dan fisioterapis **Andi Pratama, S.Tr.Ft.** di Klinik Fisio Sehat. Manekin 3D adalah "Pak Budi". Angka di layar (5/7 hari, 142 repetisi, 92°, 0,86, 14°) diambil dari layar D4, D5, dan A7, dan diberi label kecil "contoh data".

**Cara menampilkan wireframe:**
- Layar smartphone ditaruh di bingkai smartphone (radius 44 px, tinggi 900 px di video). Layar dashboard ditaruh di bingkai jendela browser (lebar 1500 px).
- Kursor besar bergerak ke tombol yang "ditekan". Tombol diberi efek tekan, lalu layar berganti dengan efek "klik menjadi layar berikutnya" (layar baru sedikit lebih besar lalu mengendap).
- Bagian penting di-zoom (punch-in) ke 140–180%.
- **Tiga layar dibuat hidup** dengan lapisan animasi di atas gambar statis:
  - **E3:** bingkai tubuh berubah hijau dan tanda "Seluruh tubuh terlihat" muncul.
  - **E4:** area kerangka diganti kerangka 2D beranimasi dari pose manekin, hitungan naik 5 → 7, dan balon "Turunkan bahu sedikit" muncul tepat saat bahu terangkat.
  - **D5:** panel replay diganti skeleton replay beranimasi (repetisi 7, badan condong 14°), dan baris 7 tabel menyala.
- Kode layar (mis. "D3") tampil kecil di pojok bingkai, supaya juri bisa mencocokkan dengan Lampiran A.

---

## C. Adegan per adegan

Kolom **Narasi** adalah teks yang diucapkan (versi tulis). Versi untuk ElevenLabs ada di `VO_naskah_elevenlabs.md`.

### Adegan 1 — Pembuka · 0:00–0:14 (14 dtk) · 3D

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 1.1 | 0:00–0:05 | Manekin "Pak Budi" duduk di ruang tamu, kedua tangan digenggam di atas handuk, mendorong ke depan. Kamera tiga-perempat, bergeser pelan (3°/detik). Tidak ada pendamping di frame | "Sesi fisioterapi selesai." |
| 1.2 | 0:05–0:09 | Repetisi berikutnya: badan condong makin jauh, tanpa ada yang menegur | "Latihan berlanjut di rumah." |
| 1.3 | 0:09–0:14 | Kamera berhenti di condongan terbesar. Garis putus-putus vertikal tipis muncul di samping badan sebagai pembanding tegak | "Siapa yang memastikan gerakannya benar?" · kecil: "Ilustrasi 3D" |

**Narasi:** Sesi fisioterapi selesai, dan latihan berlanjut di rumah. Tapi di rumah, siapa yang memastikan gerakannya benar? Fisioterapis pun baru tahu bagaimana latihan berjalan di sesi berikutnya.
**Sumber:** Ringkasan Eksekutif (hal. 1), 2.2 temuan 3.
**Transisi:** garis tegak putus-putus memanjang ke atas, layar berganti ke adegan 2 (potongan pada gerak).

### Adegan 2 — Perkenalan tim · 0:14–0:24 (10 dtk) · rekaman

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 2.1 | 0:14–0:15 | Empat panel tegak 480×1080 masuk dari kiri ke kanan, jeda 0,1 dtk | — |
| 2.2 | 0:15–0:20 | Keempat anggota melambai bersamaan (klip diselaraskan dengan `data-media-start`) | — |
| 2.3 | 0:20–0:24 | Pita putih melintang di bawah keempat panel | "Terserah Kakak · Universitas Airlangga" lalu logo MOVA kecil + "Hackvidia 11.0" |

**Narasi:** Halo! Ini anggota tim kami, Terserah Kakak dari Universitas Airlangga. Kami membawa MOVA, pendamping latihan pascastroke di rumah.
**Sumber:** sampul.
**Transisi:** keempat panel bergeser keluar ke kiri, latar sage masuk.

### Adegan 3 — Konteks masalah · 0:24–0:56 (32 dtk) · HTML

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 3.1 | 0:24–0:32 | Angka besar "8,3‰" mendarat di tengah (Fredoka 260 px) | "8,3 per 1.000 penduduk usia ≥15 tahun" · kecil: "Survei Kesehatan Indonesia 2023" |
| 3.2 | 0:32–0:38 | Angka bergeser ke kiri atas dan mengecil. Di kanan muncul bilah 110 kotak kecil; 73 di antaranya terisi teal satu per satu, cepat | "73 dari 110 pasien: skor Barthel naik setelah fisioterapi" · kecil: "RS Atma Jaya" |
| 3.3 | 0:38–0:41 | Semua mengecil ke tengah dan menjadi titik "Pasien". Diagram tiga simpul muncul (Pasien, Keluarga, Fisioterapis) dengan garis putus dan tanda silang coral di setiap sambungan | kecil: "Wawancara: sejumlah fisioterapis dan seorang caregiver" |
| 3.4 | 0:41–0:46 | Simpul Pasien menyala | "Kadang melewatkan jadwal atau mengurangi repetisi" |
| 3.5 | 0:46–0:50 | Simpul Keluarga menyala | "Belum tentu paham cara mengoreksi gerakan" |
| 3.6 | 0:50–0:56 | Simpul Fisioterapis menyala. Balon chat berisi video "belum ditonton" muncul di dekatnya | "Video kiriman diperiksa manual, tanpa umpan balik saat berlatih" |

**Narasi:** Prevalensi stroke di Indonesia mencapai 8,3 per seribu penduduk usia lima belas tahun ke atas. Rehabilitasi terbukti membantu, jadi latihan di rumah harus terus berjalan. Dari wawancara dengan fisioterapis dan caregiver, tim menemukan tiga celah. Pasien kadang melewatkan jadwal atau mengurangi repetisi. Keluarga belum tentu paham cara mengoreksi gerakan. Dan video latihan kiriman pasien harus diperiksa manual, tanpa umpan balik saat berlatih.
**Sumber:** 2.1, 2.2 (hal. 1), 2.4 (hal. 2).
**Transisi:** tanda silang tetap di layar dan menjadi awal adegan 4 (diagram yang sama, tanpa potongan).

### Adegan 4 — Solusi: satu siklus · 0:56–1:16 (20 dtk) · HTML

Diagram menghidupkan Gambar 1 proposal, dengan label yang sudah dibetulkan.

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 4.1 | 0:56–0:59 | Tanda silang lepas, garis putus hilang, tiga simpul berpindah membentuk lingkaran. Keluarga melebur ke Pasien menjadi "Pasien + pendamping". Logo MOVA dirakit cepat di tengah | — |
| 4.2 | 0:59–1:02 | Panah teal tergambar ke stasiun 1 | **Di klinik** · Program latihan ditetapkan |
| 4.3 | 1:02–1:05 | Panah ke stasiun 2 | **Di rumah** · Pasien berlatih bersama pendamping |
| 4.4 | 1:05–1:08 | Stasiun 3 muncul (ikon kamera dengan titik) | **Di rumah** · Gerakan dipantau kamera smartphone |
| 4.5 | 1:08–1:11 | Stasiun 4, panah kembali ke stasiun 1 | **Lewat aplikasi** · Hasil ditinjau fisioterapis |
| 4.6 | 1:11–1:16 | Lingkaran utuh, label panah balik muncul | "Program disesuaikan berdasarkan hasil evaluasi fisioterapis" · bawah: "Keputusan klinis tetap pada fisioterapis" |

**Narasi:** MOVA menyambungkan ketiganya dalam satu siklus. Fisioterapis menetapkan program di klinik. Di rumah, pasien berlatih bersama pendamping, dan kamera smartphone memantau gerakannya. Hasilnya kembali ke fisioterapis untuk ditinjau. Keputusan klinis tetap di tangan fisioterapis.
**Sumber:** Gambar 1 (hal. 3), 3.1, 3.2.
**Transisi:** stasiun "Di rumah" membesar memenuhi layar dan menjadi ruangan 3D adegan 5.

### Adegan 5 — Tiga latihan · 1:16–1:33 (17 dtk) · 3D

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 5.1 | 1:16–1:22 | Manekin, kamera samping (sisi kanan menghadap kamera): kedua tangan diangkat lurus ke depan lalu ke atas kepala | **Menjangkau ke Atas** · overhead · 📷 kamera samping |
| 5.2 | 1:22–1:27 | Meja dan handuk muncul, tangan mendorong handuk ke depan lalu kembali | **Mendorong ke Depan** · forward-back · 📷 kamera samping |
| 5.3 | 1:27–1:33 | Kamera berputar 90° ke depan, meja hilang. Lengan lurus setinggi dada, ke kiri lalu ke kanan | **Menjangkau ke Samping** · side-to-side · 📷 kamera depan |

Teks bawah sepanjang adegan: "Kedua tangan digenggam: lengan sehat membantu sisi lemah · meta-analisis 25 uji acak (Chen dkk., 2022)".

**Narasi:** Ada tiga latihan menjangkau dengan kedua tangan digenggam: ke atas, ke depan, dan ke samping. Lengan sisi sehat ikut membantu sisi yang lemah. Pelatihan lengan bilateral seperti ini didukung meta-analisis dua puluh lima uji acak.
**Sumber:** 4.3, Tabel 2 (hal. 5).
**Transisi:** kamera kembali ke samping dan berhenti pada Mendorong ke Depan. Titik-titik mulai muncul (masuk adegan 6 tanpa potongan).

### Adegan 6 — Cara kerja AI · 1:33–2:23 (50 dtk) · 3D + HTML

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 6.1 | 1:33–1:45 | **Lapis 1.** 33 titik MediaPipe muncul di atas manekin (titik putih, garis putih). Di kiri: angka jangkauan bergerak (0,62 → 0,81 × panjang lengan), penghitung repetisi naik | ① **MediaPipe** · 33 titik tubuh → sudut, jangkauan, repetisi |
| 6.2 | 1:45–1:55 | **Lapis 2.** Badan sengaja condong. Titik bahu dan pinggul berubah coral, sudut 14° tergambar antara garis badan dan garis tegak | ② **Gerakan kurang tepat** · badan condong 14° |
| 6.3 | 1:55–2:05 | Panel kiri menggambar alur keputusan, satu kotak per kalimat: "Aturan geometri" dan "2 pengklasifikasi RF/XGBoost" → "Dipakai yang F1-nya lebih tinggi" → "Presisi ≥0,8?" → **Ya:** ikon speaker + "isyarat suara singkat" / **Ragu:** label "ditandai untuk fisioterapis, tanpa teguran". (Contoh kalimat isyarat sengaja tidak ditulis di sini karena gerakan yang diperagakan badan condong, sedangkan contoh di E4 tentang bahu. Contoh kalimat baru muncul di adegan 7b.) | sesuai kotak |
| 6.4 | 2:05–2:11 | Gembok tergambar di atas smartphone kecil. Ikon wifi tercoret | "Semua di smartphone · tetap jalan tanpa internet · video tidak dikirim" |
| 6.5 | 2:11–2:23 | **Lapis 3.** Panel putih menyapu menutupi 3D (gaya Gambar 2 yang sudah dibetulkan). Baris atas "Di smartphone pasien", baris bawah "Di server". Paket kecil berisi angka sesi meluncur turun ke kotak "GPT-6 Luna: ringkasan". Keluar kartu ringkasan bercap "angka diperiksa sistem" | ③ **GPT-6 Luna** · ringkasan untuk fisioterapis · identitas disamarkan · tanpa diagnosis, tanpa usulan program |

**Narasi:** Cara kerja AI-nya ada tiga lapis. Pertama, MediaPipe menandai tiga puluh tiga titik tubuh dari kamera smartphone, lalu rumus geometri menghitung sudut, jangkauan, dan repetisi. Kedua, mengenali gerakan kurang tepat. Saat mendorong ke depan, badan condong dan bahu terangkat sering tertukar, jadi tim melatih dua pengklasifikasi Random Forest atau XGBoost. Model hanya dipakai kalau skor F1-nya mengalahkan aturan, dan teguran suara hanya keluar kalau presisinya minimal nol koma delapan. Kalau ragu, MOVA diam dan menandainya untuk fisioterapis. Semua ini berjalan di smartphone, tetap jalan tanpa internet, dan video tidak pernah dikirim. Ketiga, di server, GPT-6 Luna merangkum hasil latihan untuk fisioterapis. Angkanya diperiksa kode, dan model ini tidak memberi diagnosis atau mengubah program.
**Sumber:** 4.1, Tabel 1, 4.2, 4.3 (hal. 3–5).
**Transisi:** kartu ringkasan mengecil dan mendarat di kotak ringkasan layar D4 (adegan 7c). Di sini kartu itu "diparkir" di pojok dulu, lalu adegan 7a dibuka dengan potongan biasa.

### Adegan 7a — Walkthrough: menghubungkan dan memberi program · 2:23–2:43 (20 dtk)

| Shot | Waktu | Layar | Aksi | Teks di layar |
|---|---|---|---|---|
| 7a.1 | 2:23–2:26 | **D2** Daftar pasien | Bingkai browser masuk. Kursor ke "Undang Pasien", klik | "1 · Undang" |
| 7a.2 | 2:26–2:30 | **D3** Undang pasien | Modal muncul. Zoom ke kode "MV-827491" dan "Kode hangus setelah dipakai" | "Kode sekali pakai" |
| 7a.3 | 2:30–2:36 | **A4 → A5** | Smartphone masuk dari kanan, bingkai browser mundur ke kiri. A4: kode diketik. A5: kursor tekan "Ya, Hubungkan". Zoom ke "Video tidak pernah dikirim" | "2 · Hubungkan" |
| 7a.4 | 2:36–2:43 | **D6** Atur program | Smartphone keluar, browser kembali besar. Zoom ke baris "Menjangkau ke atas · target 90° · di atas 90° hanya oleh fisioterapis", lalu ke "Konsultasi berikutnya", lalu ke "AI tidak mengubah program" dan tombol "Kirim ke pasien" diklik | "3 · Beri program + jadwal konsultasi" |

**Narasi:** Sekarang alurnya. Dari dashboard, fisioterapis membuat kode undangan sekali pakai. Pasien memasukkan kodenya, memastikan nama fisioterapisnya, dan langsung terhubung. Fisioterapis lalu mengatur latihan, target, dan jadwal konsultasi. Target awal menjangkau ke atas dibatasi sembilan puluh derajat demi keamanan bahu.
**Sumber:** Gambar A1 langkah 1–3, D2, D3, A4, A5, D6, 4.3 (batas 90°).

### Adegan 7b — Walkthrough: pasien berlatih · 2:43–3:15 (32 dtk)

| Shot | Waktu | Layar | Aksi | Teks di layar |
|---|---|---|---|---|
| 7b.1 | 2:43–2:46 | **A6** Beranda | Smartphone di tengah-kanan, tinggi 900 px. Kursor tekan "Mulai Latihan" | "4 · Berlatih" |
| 7b.2 | 2:46–2:49 | **E1** Panduan | Zoom ke "kamera samping" dan tombol "Dengar" | "Instruksi juga dibacakan" |
| 7b.3 | 2:49–2:53 | **E2** Cek keamanan | Tiga "Tidak" tercentang berurutan, nyeri bahu 2 | "Cek keamanan sebelum mulai" |
| 7b.4 | 2:53–2:56 | **E3** Atur posisi | Bingkai tubuh abu-abu berubah hijau, tanda "Seluruh tubuh terlihat" muncul. Kursor tekan "Mulai" | "Panduan suara sampai seluruh tubuh terlihat" |
| 7b.5 | 2:56–3:06 | **E4** Latihan (hidup) | Kerangka beranimasi menjangkau ke atas, hitungan 5 → 6 → 7. Di repetisi 7 bahu terangkat: titik bahu coral, balon "Turunkan bahu sedikit" muncul | "Isyarat 3–6 kata, maks. 1× per repetisi · tampil juga sebagai teks" |
| 7b.6 | 3:06–3:09 | **E6** (sisipan) | Kartu E6 muncul miring sebentar di samping smartphone, lalu keluar | "Ada keluhan? Latihan dihentikan, fisioterapis diberi tahu" |
| 7b.7 | 3:09–3:15 | **E5** Selesai | Zoom ke "Hasil latihan sudah dikirim ke Andi Pratama" | "Hasil terkirim ke fisioterapis" |

**Narasi:** Di rumah, pasien cukup menekan Mulai Latihan. Setelah cek keamanan singkat, panduan suara membantu pendamping memasang smartphone sampai seluruh tubuh terlihat. Selama latihan, MOVA menghitung repetisi dan memberi isyarat suara pendek, paling banyak sekali per repetisi, misalnya "Turunkan bahu sedikit." Kalau ada keluhan seperti nyeri dada, latihan langsung dihentikan. Setelah selesai, hasilnya otomatis terkirim ke fisioterapis.
**Sumber:** Gambar A1 langkah 4, A6, E1–E6, Bab 5 (hal. 7), 3.4, 7.3.

> Catatan: E6 dimiringkan sebagai kartu sisipan, bukan layar produk utama. Kalau melanggar aturan "UI produk tidak dimiringkan", ganti dengan kartu lurus yang bergeser masuk.

### Adegan 7c — Walkthrough: fisioterapis meninjau · 3:15–3:36 (21 dtk)

| Shot | Waktu | Layar | Aksi | Teks di layar |
|---|---|---|---|---|
| 7c.1 | 3:15–3:20 | **D2** Daftar pasien | Zoom ke kolom Status dan catatan "Status ditentukan aturan, bukan AI" | "5 · Tinjau hasil" · "Status oleh aturan, bukan AI" |
| 7c.2 | 3:20–3:26 | **D4** Kartu pasien | Kartu ringkasan dari adegan 6 mendarat di kotak "Ringkasan 7 hari · GPT-6 Luna · angka diperiksa sistem". Lalu zoom ke angka 5/7, 142, 92° dan grafik sudut | "Ringkasan + angka sesi + grafik" |
| 7c.3 | 3:26–3:36 | **D5** Detail sesi (hidup) | Skeleton replay beranimasi: repetisi 7, badan condong, sudut 14° tergambar. Baris tabel 7 ("model") menyala, lalu baris 4 ("aturan"), lalu baris 9 ("ragu · tanpa audio") | "Skeleton replay: titik tubuh saja, dihapus setelah 30 hari" |

**Narasi:** Begitu sesi selesai, daftar pasien diperbarui, dengan status yang ditentukan aturan, bukan AI. Kartu pasien menampilkan ringkasan, angka sesi, dan grafik sudut. Di detail sesi, fisioterapis bisa memutar skeleton replay untuk setiap repetisi yang kurang tepat atau meragukan.
**Sumber:** Gambar A1 langkah 5, D2, D4, D5, 4.2 (hapus 30 hari).
**Transisi:** jendela browser mengecil menjadi satu baris di daftar komponen adegan 8.

### Adegan 8 — Kelayakan · 3:36–4:03 (27 dtk) · HTML

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 8.1 | 3:36–3:43 | Tumpukan komponen tersusun dari bawah: MediaPipe · ONNX Runtime Web · Next.js PWA · Supabase · Vercel · GPT-6 Luna · text-to-speech | "Hampir semua komponen sudah tersedia" |
| 8.2 | 3:43–3:50 | Garis waktu 24 jam dengan 4 checkpoint, menyala bergiliran | "Hacking Day: satu siklus utuh dalam 24 jam" |
| 8.3 | 3:50–3:57 | Tabel gerbang (versi ringkas Tabel 3): baris muncul satu per satu | "Sudut ≤5° vs goniometer" · "Repetisi tepat ±1 pada ≥95% set" · "≥15 FPS, audio <1 detik" · "10/10 skenario keluhan menghentikan latihan" |
| 8.4 | 3:57–4:03 | Dua kartu berdampingan: "Sekarang: 4 anggota sehat → kelayakan teknis" dan "Pilot: 3 bulan · 1 klinik · 15–20 pasien · persetujuan KEPK" | sesuai kartu |

**Narasi:** Apakah layak dibangun? Hampir semua komponen sudah tersedia, jadi di Hacking Day tim fokus pada integrasi dan pengujian satu siklus utuh. Setiap klaim punya batas lulus yang ditetapkan sebelum diuji, dan hasilnya dilaporkan apa adanya. Data awal dari empat anggota sehat baru membuktikan kelayakan teknis. Validasi pada pasien dilakukan lewat pilot tiga bulan di satu klinik mitra.
**Sumber:** 7.2, Tabel 6, Tabel 3, 4.4, 8.2.

### Adegan 9 — Bisnis dan dampak · 4:03–4:31 (28 dtk) · HTML

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 9.1 | 4:03–4:09 | Alur B2B2C: Klinik (membayar) → MOVA → Pasien + keluarga (gratis) | "B2B2C · pasien dan keluarga gratis" |
| 9.2 | 4:09–4:16 | Tiga tingkat harga tersusun mendatar sebagai anak tangga (bukan tiga kartu sejajar). Tingkat menengah diberi garis pembanding "≈ 2–3 sesi di RS swasta Surabaya (Rp155–265 ribu/sesi)" | "Rp250 rb (≤10) · Rp500 rb (11–30) · Rp750 rb (>30) per bulan" |
| 9.3 | 4:16–4:23 | Grafik: garis biaya tetap Rp1 juta/bulan. Batang margin bertambah per klinik (Rp485 rb, Rp970 rb, Rp1,46 jt). Batang ke-3 melewati garis dan angka **3** mendarat dalam coral | "Titik impas: 3 klinik" |
| 9.4 | 4:23–4:31 | Corong tiga lapis menyempit | "TAM ±1,81 juta penyintas · ±Rp724 miliar" → "SAM ±21 ribu (Surabaya) · ±Rp8,4 miliar" → "SOM ±300 pasien (20 klinik, 3 tahun) · ±Rp120 juta" |

**Narasi:** Model bisnisnya B2B2C: klinik berlangganan, pasien dan keluarga gratis. Langganan mulai dua ratus lima puluh ribu rupiah per bulan. Paket menengah lima ratus ribu, setara dua sampai tiga sesi fisioterapi di rumah sakit swasta Surabaya. Biaya teknologinya sekitar satu juta rupiah per bulan, jadi titik impas tercapai di tiga klinik. Target tiga tahun: dua puluh klinik di Surabaya, sekitar tiga ratus pasien aktif.
**Sumber:** 8.3, Tabel 7 (hal. 10).

### Adegan 10 — Penutup · 4:31–4:43 (12 dtk) · 3D + logo

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 10.1 | 4:31–4:36 | Manekin yang sama seperti adegan 1, kini menyelesaikan repetisi dengan badan tegak. Garis tegak putus-putus tetap lurus | "AI memantau. Fisioterapis memutuskan." |
| 10.2 | 4:36–4:40 | Empat titik bahu dan siku manekin melayang ke posisi titik coral di logo. Logo dirakit: kepala → badan → garis antarsendi → cincin menyapu | — |
| 10.3 | 4:40–4:43 (+tahan 2 dtk) | Wordmark "MOVA" (Fredoka) di kanan logo, tagline di bawah | "Every Move Matters." · kecil: "Terserah Kakak · Universitas Airlangga · Hackvidia 11.0" · "Human-Centered Engineering in the AI Era" |

**Narasi:** MOVA tidak menggantikan fisioterapis, tapi memastikan latihan di rumah tetap terpantau. MOVA. Every Move Matters.
**Sumber:** 3.1, 8.1, sampul.

---

## D. Suara

- **Narasi:** 10 file ElevenLabs. Volume 1, disamakan ke sekitar −16 LUFS.
- **Musik:** tanpa musik, kecuali kamu menyediakan lagu bebas royalti. Kalau ada, volumenya 0,14 di bawah narasi dan diakhiri dengan fade di adegan 10.
- **Efek** (sedikit, satu lajur):
  - klik pada setiap tekanan kursor di adegan 7;
  - "pop" saat angka 3 mendarat (adegan 9.3) dan saat logo selesai dirakit (10.3).

## E. Pemeriksaan sebelum render

1. Setiap angka di layar dicocokkan dengan kolom Sumber di dokumen ini.
2. Tidak ada "draf program", "kompensasi", atau "putar kursi" di video. Teks layar buatan video juga tidak memakai "HP".
3. Durasi total di bawah 4:50.
4. Snapshot di setiap pergantian adegan dan di shot 3.2, 6.2, 6.5, 7b.5, 7c.3, 9.3, 10.3.
5. Render draf untuk ditonton tim, lalu render final.
