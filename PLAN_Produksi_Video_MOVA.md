# Rencana Produksi Video MOVA (HyperFrames + three.js)

Rencana ini menjabarkan cara mewujudkan [Storyboard_Video_MOVA.md](Storyboard_Video_MOVA.md) menjadi satu video HyperFrames. Isi dan angka mengikuti storyboard; rencana ini hanya mengatur **cara membuatnya**.

Tenggat pengumpulan: **6 Desember 2026, 23.59 WIB**. Target video selesai di-upload: **6 Desember, 18.00 WIB**, jadi masih ada cadangan 6 jam.

> **Pembaruan 4 Des malam: proposal final masuk.**
> - Isi video sekarang mengikuti `Terserah Kakak_Proposal.pdf`, dirinci per shot di `Rancangan_Video_MOVA_v3.md` (konsep "Satu Repetisi"; v2 digantikan). Naskah suara ada di `VO_naskah_elevenlabs.md`.
> - Bagian 3 (rencana per adegan) dan bagian 5 (daftar layar wireframe) di bawah **digantikan** oleh dokumen v3.
> - **Wireframe tidak digambar ulang.** Layar asli Lampiran A sudah diekstrak ke `mova-video/assets/wireframe/`, jadi keputusan D berubah: video memakai layar proposal, bukan sebaliknya.
> - **Narasi: 11 file** (`s1`–`s5`, `s6a`, `s6b`, `s7`–`s10`), sesuai v3.
> - **Nama tim:** Terserah Kakak, Universitas Airlangga. Judul YouTube: `Terserah Kakak - MOVA - Hackvidia 11.0`.
> - Bagian lain (urutan kerja, logo, font, suara, pemeriksaan) tetap berlaku.

---

## 1. Keputusan yang sudah diambil

| Hal | Keputusan |
|---|---|
| Alat | Seluruh video disusun di satu proyek HyperFrames (`VIDEO/mova-video`), keluarannya satu MP4 1920×1080, 30 fps |
| 3D | three.js 0.184 (disimpan lokal di `assets/lib`): manekin tanah liat duduk di kursi, memperagakan tiga latihan reaching, dengan 33 titik MediaPipe di atasnya |
| Narasi | ElevenLabs API, dikerjakan sendiri olehmu. Satu file audio per adegan |
| Wireframe | Digambar ulang di HTML di dalam video. Dashboard fisioterapis = layar desktop (mengikuti Bab 5 dan 7.1), aplikasi pasien = layar smartphone |
| Gaya | Lihat `mova-video/SPEC.md`: latar sage #E4ECE6, tinta #14302A, warna merek dari logo final, coral khusus gerakan kurang tepat dan angka titik impas. Huruf **Fredoka** (wordmark dan judul) + **Nunito** (teks dan layar aplikasi) |

---

## 2. Urutan kerja

Narasi menentukan durasi setiap adegan. Oleh karena itu, suara dibuat lebih dulu, baru adegan dibangun mengikuti panjang audionya. Kalau urutannya dibalik, semua adegan harus diatur ulang waktunya.

| # | Langkah | Siapa | Kapan | Hasil |
|---|---|---|---|---|
| 1 | Kunci rencana ini dan keputusan di bagian 8 | Kamu | 4 Des malam | Rencana disetujui |
| 2 | Siapkan naskah versi ElevenLabs (angka ditulis sebagai kata, lihat bagian 4) | Claude | 4 Des malam | `VO_naskah_elevenlabs.md` |
| 2b | Logo final sudah ada (SVG dari kamu). Tidak ada pekerjaan logo tambahan, kecuali favicon 16 px kalau dibutuhkan | — | — | `logo-mova.svg`, `logo-mova-white.svg` |
| 3 | Buat 10 file suara di ElevenLabs, simpan ke `mova-video/assets/vo/` | Kamu | 5 Des pagi | `s1.mp3` … `s10.mp3` |
| 4 | Tiap anggota merekam klip melambai 6–8 detik (panduan di storyboard adegan 2) | Tim | 5 Des pagi | `assets/footage/tim1.mp4` … `tim4.mp4` |
| 5 | Ukur panjang tiap audio, tetapkan durasi adegan = audio + 0,6–1,0 detik | Claude | 5 Des siang | Tabel durasi final |
| 6 | Bangun adegan sesuai tabel di bagian 3, dua sampai tiga adegan sekali jalan, lalu cek dan snapshot | Claude | 5 Des siang–malam | Adegan s1–s10 |
| 7 | Tinjau di pratinjau Studio, catat revisi | Kamu + tim | 5 Des malam | Daftar revisi |
| 8 | Revisi, cek akhir, render MP4 | Claude | 6 Des pagi | `MOVA_final.mp4` |
| 9 | Upload YouTube unlisted dengan judul `[Nama Tim] - MOVA - Hackvidia 11.0` | Kamu | 6 Des siang | Tautan video |

---

## 3. Rencana per adegan

Durasi di bawah adalah target dari storyboard. Durasi final mengikuti panjang audio (langkah 5).

| Adegan | Target | Cara dibuat | Isi visual | Teks di layar | Aset yang dibutuhkan |
|---|---|---|---|---|---|
| s1 Pembuka | 15 dtk | **3D** (usulan, lihat keputusan A) | Manekin berlatih forward-back sendirian. Badannya makin condong tiap repetisi tanpa ada yang menegur. Kamera bergeser pelan | Tiga baris bergantian: "Sesi fisioterapi selesai." → "Latihan berlanjut di rumah." → "Siapa yang memastikan gerakannya benar?" + "Ilustrasi 3D, bukan pasien sungguhan" | — |
| s2 Tim | 10 dtk | **4 rekaman** + teks HTML | Empat panel vertikal berjejer, masing-masing satu anggota melambai ke kamera. Keempat klip diselaraskan agar melambai bersamaan. Narasi tidak menyebut nama satu per satu | Pita bawah "[Nama Tim] · Hackvidia 11.0"; opsional nama depan kecil di bawah tiap panel | `tim1.mp4` … `tim4.mp4` (portrait), nama tim |
| s3 Masalah | 33 dtk | HTML | Angka 8,3‰ berganti menjadi ±1,81 juta. Lalu diagram tiga simpul (Pasien, Keluarga, Fisioterapis) dengan sambungan putus bertanda silang coral. Tiap simpul menyala saat masalahnya disebut. Di dekat Fisioterapis muncul pesan berisi video yang "belum ditonton" | Angka + sumber SKI 2023; tiga masalah | — |
| s4 Solusi | 20 dtk | HTML | Lanjutan langsung dari s3: tanda silang hilang, simpul berpindah membentuk lingkaran. Keluarga melebur ke Pasien. Simpul AI dan Hasil muncul, panah siklus tergambar satu per satu, "MOVA" di tengah | Empat langkah siklus + "AI membantu, fisioterapis memutuskan" | — |
| s5 Latihan | 17 dtk | **3D** | Satu manekin: overhead (kamera samping) → forward-back di meja dengan handuk (kamera samping) → kamera berputar ke depan untuk side-to-side | Nama latihan, posisi kamera, cara gerak; "Meta-analisis 25 uji acak (Chen dkk., 2022)" | — |
| s6 Cara kerja AI | 50 dtk | **3D** + diagram HTML | Lapis 1: 33 titik muncul di atas manekin forward-back, angka jangkauan dan hitungan repetisi berjalan. Lapis 2: badan condong, titik badan berubah coral, alur keputusan tergambar. Lapis 3: panel menutupi layar, angka sesi mengalir ke GPT-6 Luna, keluar kartu ringkasan bercap "Menunggu persetujuan fisioterapis" | Tiga lapis + "Diproses di smartphone, video tidak dikirim" | — |
| s7a Fisioterapis menyiapkan | 18 dtk | HTML (layar desktop + smartphone) | D1 → klik "Undang Pasien" → D2 QR + kode → smartphone masuk dari kanan: A2 pindai → A3 terhubung → D4 buat program | Kode layar di pojok perangkat; sorotan "Overhead: target awal 90°" | — |
| s7b Pasien berlatih | 30 dtk | HTML + **3D di dalam layar E4** | Smartphone jadi fokus: A4 → E1 → E2 → E3 (siluet berubah hijau) → E4 (manekin + titik + hitungan + teks suara) → layar "Putar kursi" → E4 tampak depan → E5 | Tiga kalimat kunci dari narasi | — |
| s7c Fisioterapis meninjau | 20 dtk | HTML + **3D (skeleton replay)** | D1 status berubah → D3 kartu pasien → D5 skeleton replay diputar → D3 draf program → klik "Setujui" | "Skeleton replay: titik tubuh saja, dihapus otomatis setelah 30 hari"; label "contoh data" | — |
| s8 Kelayakan | 25 dtk | HTML | Daftar komponen tersusun → empat baris gerbang evaluasi → garis waktu Hacking Day → Pilot | Batas lulus + "Pilot: 1 klinik · 15–20 pasien · 3 bulan · izin KEPK" | — |
| s9 Bisnis | 28 dtk | HTML | Alur B2B2C → tiga tingkat harga → grafik margin per klinik melewati garis biaya tetap di klinik ke-3 (angka 3 berwarna coral) → corong TAM/SAM/SOM | Angka dari Bab 8.3 | — |
| s10 Penutup | 10 dtk | **3D** + logo SVG | Manekin menyelesaikan repetisi dengan tegak. Titik-titik landmarknya berpindah ke posisi titik di logo, lalu logo dirakit: kedua figur terisi, garis putih antarsendi tergambar, cincin menyapu mengelilingi figur, terakhir wordmark dan tagline | Kalimat penutup + "MOVA — Every Movement Matters." + nama tim | `logo-mova.svg` |

**Transisi antaradegan** (3–5 jenis, masing-masing ada sebabnya):
- s3 → s4: diagram yang sama terus berubah, tanpa potongan.
- s4 → s5: simpul "Pasien + pendamping" membesar menjadi latar adegan 3D.
- s5 → s6: kamera 3D tetap, titik-titik muncul di atas manekin.
- s6 → s7: kartu ringkasan GPT-6 Luna mengecil dan mendarat di layar D3. Ini sekaligus menunjukkan bahwa D3 menampilkan ringkasan yang sama.
- Sisanya: potongan biasa atau perpindahan warna latar.

---

## 4. Narasi ElevenLabs

- **Satu file per adegan**, `assets/vo/s1.mp3` … `s10.mp3`. Dengan begitu satu kalimat bisa diulang tanpa membuat ulang semuanya.
- **Naskah versi suara** dibuat terpisah dari storyboard. Isinya sama, tetapi angka dan singkatan ditulis seperti diucapkan supaya suara sintetis tidak salah baca:

  | Di layar | Di naskah suara |
  |---|---|
  | 8,3‰ | delapan koma tiga per seribu |
  | ±1,81 juta | sekitar satu koma delapan satu juta |
  | F1 | F-satu |
  | 0,8 | nol koma delapan |
  | GPT-6 Luna | ji-pi-ti enam Luna |
  | Rp500 ribu | lima ratus ribu rupiah |
  | 15 FPS | lima belas FPS |
  | B2B2C | bi-tu-bi-tu-si |

- **Pengaturan yang disarankan:** satu suara untuk semua adegan, model multibahasa, kecepatan normal. Coba dulu di satu adegan (s6, karena paling padat) sebelum membuat sembilan lainnya.
- **Kunci API** kamu simpan sendiri (misalnya di variabel lingkungan). Kunci itu tidak saya masukkan ke file mana pun.
- Teks di layar tidak boleh sama kata per kata dengan narasi (aturan HyperFrames). Teks layar di storyboard sudah dibuat lebih ringkas daripada narasinya.

---

## 4b. Menyusun empat klip tim (adegan 2)

- Setiap klip dipotong (crop) ke 480 × 1080 px dengan `object-fit: cover`, posisi wajah disejajarkan antarpanel.
- Penyelarasan memakai `data-media-start`: titik awal tiap klip digeser ke momen tangan pertama kali terangkat, sehingga keempat orang melambai di detik yang sama.
- Kalau warna antarklip berbeda jauh, keempatnya diberi koreksi warna yang sama lewat `media-treatment`, tidak dengan filter CSS.
- Kalau ada anggota yang belum mengirim klip, panelnya diisi placeholder berlabel. Video tetap bisa dirender.

## 4c. Logo

- **File final (4 Des):**
  - `mova-video/assets/brand/logo-mova.svg`: latar transparan, untuk video.
  - `mova-video/assets/brand/logo-mova-white.svg`: latar putih, untuk proposal, Lean Canvas, dan pitch deck.
  - Versi sebelumnya (hasil tracing dan gambar raster) dipindah ke `assets/brand/arsip/`.
- **Hasil cek:**
  - Bentuknya bersih dan simetris, isinya pas di tengah bidang 1024 × 1024.
  - Garis antarsendi dan cincin di sekitar titik kini berupa garis putih sungguhan, jadi tetap putih di latar sage maupun gelap.
  - Di 32 px logo masih terbaca sebagai dua figur membentuk M dengan cincin. Di 16 px (favicon) detailnya hilang. Versi ikon khusus hanya perlu dibuat kalau favicon dibutuhkan.
- **Animasi s10:** SVG ini sudah terbagi menjadi lima kelompok, jadi bisa langsung dirakit tanpa diubah bentuknya:
  1. `heads` (kepala muncul),
  2. `figures` (badan terisi dari bawah),
  3. `landmarks` (titik muncul satu per satu, menyambung dari titik manekin 3D),
  4. `tracking` (garis antarsendi tergambar),
  5. `orbit-ribbon` (cincin menyapu).
- **Saat ditempel ke video:** id di dalam SVG (`head`, `body`, `orbit`, `left`, `right`) diberi awalan `logo-` agar tidak bentrok dengan elemen lain di halaman.
- **Wordmark "MOVA"** diketik dengan Fredoka 600, warna teal #078E8B, di sebelah kanan logo (versi mendatar) atau di bawahnya (versi tegak). File woff2 Fredoka diunduh dari Google Fonts (lisensi OFL) ke `mova-video/assets/fonts/` saat tahap pembangunan.
- Di dalam video, logo tampil penuh hanya di s10 (dan di tengah siklus s4), tidak ditempel di pojok layar.

## 5. Daftar layar wireframe (dipakai di adegan 7, bisa jadi Lampiran A baru)

| Kode | Perangkat | Isi | Tampil di video |
|---|---|---|---|
| D1 | Desktop | Daftar pasien + status ("Bahas segera", "Perlu ditinjau"), tombol "Undang Pasien" | 7a, 7c |
| D2 | Desktop | QR + kode undangan sekali pakai | 7a |
| D3 | Desktop | Kartu pasien: ringkasan (draf GPT-6 Luna), grafik sudut/jangkauan, hari latihan, jumlah repetisi kurang tepat, tombol draf program | 7c |
| D4 | Desktop | Buat program: tiga latihan, set, repetisi, target (overhead awal 90°, jangkauan dari kalibrasi) | 7a |
| D5 | Desktop | Detail sesi: grafik per repetisi, jenis gerakan kurang tepat, skeleton replay | 7c |
| D6 | Desktop | Profil fisioterapis | — |
| A2 | Smartphone | Pindai QR atau ketik kode | 7a |
| A3 | Smartphone | Konfirmasi fisioterapis | 7a |
| A4 | Smartphone | Beranda: tombol besar "Mulai Latihan" | 7b |
| A5 | Smartphone | Progres + penanda pencapaian (tanpa skor merah) | — |
| A6 | Smartphone | Profil: ukuran teks, kecepatan suara Lambat/Normal | — |
| E1 | Smartphone | Panduan: tiga latihan, dikelompokkan per posisi kamera | 7b |
| E2 | Smartphone | Cek keselamatan sebelum sesi | 7b |
| E3 | Smartphone | Pasang smartphone: siluet berubah hijau | 7b |
| E4 | Smartphone | Latihan: kamera, 33 titik, hitungan, teks suara | 7b |
| E4b | Smartphone | "Putar kursi menghadap kamera" (layar baru) | 7b |
| E5 | Smartphone | Selesai: tiga latihan, tingkat lelah | 7b |

- Nama pasien dan angka di layar adalah **contoh data**, diberi label kecil "contoh data".
- Istilah di layar: "smartphone", "gerakan kurang tepat". Tidak ada "HP" atau "kompensasi".
- Semua layar ini bisa diekspor sebagai gambar diam untuk menggantikan Lampiran A. Ini **mengubah proposal**, jadi baru dikerjakan kalau kamu setuju (keputusan D).

---

## 6. Suara selain narasi

- **Musik:** tidak ada sumber musik di sesi ini. Pilihan: kamu menyediakan satu lagu bebas royalti (MP3), atau video dikirim tanpa musik. Musik diletakkan sekitar volume 0,14 di bawah narasi.
- **Efek suara:** hanya pada aksi yang terlihat. Klik pada kursor di walkthrough dan "pop" saat angka titik impas mendarat. Jumlahnya sedikit saja.
- **Kenyaringan:** narasi ElevenLabs disamakan dengan `normalize-audio`, target sekitar −16 LUFS, puncak di bawah −1 dBTP.

---

## 7. Pemeriksaan sebelum render

1. `hyperframes check` tanpa error.
2. Snapshot di detik-detik QA pada SPEC.md, lalu dilihat satu per satu.
3. Durasi total di bawah 4:50.
4. Setiap angka di layar dicocokkan dengan tabel "Cek angka" di storyboard.
5. Tidak ada "HP", "kompensasi", atau "kami" di teks layar.
6. Audio diukur: narasi terdengar di setiap adegan, tidak ada yang terpotong, kenyaringan dalam rentang.
7. Render sekali dengan kualitas draf untuk ditonton tim, lalu render final.

**Risiko:**
- Adegan 3D lebih lambat dirender. Total ±1.700 frame 3D masih wajar, tetapi render final dijadwalkan pagi 6 Desember agar ada waktu kalau perlu diulang.
- Kalau total suara ElevenLabs lebih dari 4:50, yang dipangkas lebih dulu adalah kalimat penunjang di s5 dan s8, bukan s6 atau s7.

---

## 8. Keputusan (semua usulan disetujui 4 Desember 2026)

| # | Pertanyaan | Usulan |
|---|---|---|
| A | Adegan 1 (pembuka) dan 10 (penutup): rekaman pemeran sungguhan atau ilustrasi 3D? | **3D.** Tidak perlu syuting, gayanya menyatu dengan s5–s7, dan masalah "badan condong tanpa ada yang menegur" bisa langsung diperlihatkan. Rekaman sungguhan cukup untuk adegan 2 (empat klip anggota melambai) |
| B | Draf adegan s1–s5 sudah sempat saya tulis sebelum kamu minta berhenti. Dipakai sebagai titik awal atau dibuang? | **Dipakai sebagai draf**, lalu waktunya disesuaikan setelah audio ada. Belum ada yang dirender atau ditinjau |
| C | Musik latar | Tanpa musik dulu. Tambahkan kalau kamu punya lagu bebas royalti |
| D | Layar wireframe dari video sekalian dipakai untuk Lampiran A di proposal? | **Ya**, supaya video dan proposal pasti sama. Edit proposal tetap menunggu persetujuanmu |
| E | Urutan kerja: suara dulu, baru adegan (bagian 2)? | **Ya** |

---

## 9. Yang sudah ada di proyek (belum ditinjau)

- `mova-video/SPEC.md`: aturan tampilan dan daftar shot.
- `mova-video/assets/mova3d.js`: manekin, 33 titik MediaPipe, posisi kamera samping dan depan. Sudah dicoba di adegan 5 dan berjalan.
- `mova-video/compositions/s1`–`s5`: draf adegan. Waktunya masih mengikuti storyboard, belum mengikuti audio. Draf s2 masih versi lama (satu klip + empat lower third) dan akan dibuat ulang mengikuti konsep empat panel.
- `mova-video/index.html`: sementara hanya memuat s5 untuk uji coba.
