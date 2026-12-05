# Rancangan Video Penyisihan MOVA — versi 3: "Satu Repetisi"

- **Sumber tunggal:** `Terserah Kakak_Proposal.pdf`, versi final 4 Des 2026 23.51 (20 halaman, dibaca sampai habis). Setiap angka di video punya kolom sumber.
- **Menggantikan:** `Rancangan_Video_MOVA_v2.md` dan `Storyboard_Video_MOVA.md`.
- **Judul YouTube (unlisted):** `Terserah Kakak - MOVA - Hackvidia 11.0`
- **Durasi target:** 4:40 (batas 5:00). Narasi ±600 kata dalam 11 file. Durasi final mengikuti audio ElevenLabs.
- **Naskah suara:** `VO_naskah_elevenlabs.md` (sudah diperbarui ke versi 3).
- **Alur cerita lain yang dipertimbangkan:** `mova-video/STORYLINES.md`.

---

## 1. Konsep

**Satu kalimat:** satu repetisi milik Pak Budi, yaitu repetisi ke-7 dengan badan condong 14°, menempuh seluruh sistem MOVA, dari ruang tamunya sampai ke layar fisioterapisnya.

**Yang harus diingat juri:** MOVA melihat gerakan yang kurang tepat di rumah, memberi tahu pasien saat itu juga, dan menyampaikannya ke fisioterapis tanpa video pernah keluar dari smartphone.

**Kenapa ini lebih kuat dari versi 2:**
- **Ada tokoh dan kejadian.** Juri mengikuti Pak Budi dan Andi, bukan daftar fitur.
- **Cara kerja AI dan walkthrough menyatu.** Keduanya tetap terlihat sebagai bagian yang jelas, tetapi saling menyambung dalam satu cerita.
- **Datanya nyata dari proposal.** Repetisi 7, sudut 14°, jangkauan 0,86, sumber "model", dan repetisi 9 "ragu" semuanya tertulis di layar D5 Lampiran A. Video hanya menghidupkannya.
- **Ada tanam-tuai:** angka **ambang 10°** ditanam di layar program Andi (D6), lalu dituai saat badan Pak Budi condong **14°**.
- **Ada payoff yang terasa:** repetisi yang dilihat di detik pertama muncul lagi sebagai skeleton replay di layar Andi, sekitar menit 3:20 (±72% durasi).

**Pertanyaan pembuka yang dijawab di akhir:** "Siapa yang tahu?" Jawabannya: MOVA dan fisioterapisnya.

---

## 2. Sistem visual

### Tiga dunia

| Dunia | Isi | Tampilan |
|---|---|---|
| **Rumah Pak Budi** (3D) | Ruang tamu sederhana: dinding, jendela dengan cahaya pagi, karpet, kursi kayu, meja, handuk, smartphone di dudukan kecil di sisi kanan Pak Budi, pendamping berdiri di belakang kanan | Manekin tanah liat matte, cahaya hangat dari jendela kiri, bayangan lembut. Tanpa glow |
| **Diagram** (HTML) | Angka, kalender minggu, siklus, arsitektur, kelayakan, bisnis | Latar sage #E4ECE6 datar, tinta #14302A, Fredoka untuk angka besar, Nunito untuk teks |
| **Perangkat** (HTML + gambar) | Bingkai smartphone dan jendela browser berisi **layar asli Lampiran A** | Bingkai hitam radius 44 px (smartphone) dan bingkai browser abu muda; layar tidak dimiringkan |

**Benang merah:** **garis sudut coral** (dua garis dan busur, dengan angka "14°"). Garis ini muncul di detik pertama, ikut menyelam ke kamera, terbawa dalam paket data, mendarat di D5, lalu di adegan penutup berubah menjadi titik coral di logo.

**Aturan warna:**
- Coral #F26443 hanya untuk gerakan kurang tepat dan angka titik impas "3".
- Teal untuk MOVA dan status normal.
- Gradien hanya ada di dalam logo.

**Penanda bagian:** di awal tiap bagian wajib, satu baris kecil muncul 1,2 detik lalu hilang (tidak menempel di pojok). Isinya: "Tim & masalah", "Solusi", "Walkthrough", "Cara kerja AI", "Kelayakan & dampak". Tujuannya agar penilai mudah menandai keempat bagian wajib guidebook.

### Data contoh (semua dari layar Lampiran A, diberi label kecil "contoh data")

| Data | Nilai | Layar |
|---|---|---|
| Pasien | Pak Budi Santoso, 58 th, stroke iskemik, sisi kanan lemah | D2, D4 |
| Fisioterapis | Andi Pratama, S.Tr.Ft., Klinik Fisio Sehat | D2, A5 |
| Kode undangan | MV-827491 | D3, A4 |
| Program | Atas 3×10 target 90° · Depan 3×10 target 0,80 lengan · Samping 2×10 target 0,60 lengan | D6 |
| Ambang | Badan condong 10° dari postur awal · hentikan bila nyeri bahu ≥5/10 | D6 |
| Sesi | Kamis 4 Des, 08.05–08.14, Mendorong ke depan, kamera samping | D5 |
| Repetisi 7 | Jangkauan 0,86 · badan condong 14° · sumber: model | D5 |
| Repetisi 4 | Bahu naik · sumber: aturan | D5 |
| Repetisi 8 | Jangkauan 0,77 · tanpa catatan | D5 |
| Repetisi 9 | Badan condong "ragu" · tanpa audio | D5 |
| Kartu pasien | 5/7 hari · 142 repetisi · overhead 92° · forward-back 0,78 · 6 gerakan kurang tepat | D4 |
| Ringkasan GPT-6 Luna | "…Gerakan kurang tepat tercatat 6 kali (4 bahu terangkat, 2 badan condong)…" | D4 |
| Isyarat suara | "Turunkan bahu sedikit" | E4 |
| Jam | 08.12 | jam di layar smartphone |

---

## 3. Struktur dan waktu

| # | Bagian | Waktu | Dtk | Bagian wajib guidebook | Dunia |
|---|---|---|---|---|---|
| 1 | Repetisi ke-7 | 0:00–0:13 | 13 | Konteks masalah | Rumah |
| 2 | Tim | 0:13–0:23 | 10 | Perkenalan tim | Rekaman |
| 3 | Celah di antara sesi | 0:23–0:55 | 32 | Konteks masalah | Diagram |
| 4 | Siklus MOVA | 0:55–1:13 | 18 | Solusi | Diagram |
| 5 | Andi menyiapkan | 1:13–1:43 | 30 | Walkthrough 1–3 | Perangkat + Rumah |
| 6 | Pak Budi berlatih, lalu menyelam | 1:43–2:58 | 75 | Walkthrough 4 + Cara kerja AI | Perangkat → Rumah → Diagram |
| 7 | Repetisi 7 sampai ke Andi | 2:58–3:35 | 37 | Walkthrough 5 | Perangkat |
| 8 | Layak dibangun | 3:35–4:00 | 25 | Kelayakan | Diagram |
| 9 | Layak dijalankan | 4:00–4:28 | 28 | Kelayakan bisnis + dampak | Diagram |
| 10 | Repetisi ke-8 | 4:28–4:40 | 12 (+2 tahan) | Penutup | Rumah → logo |

---

## 4. Shot per shot

Kolom **Narasi** adalah versi tulis. Versi untuk ElevenLabs ada di `VO_naskah_elevenlabs.md`.

### Bagian 1 — Repetisi ke-7 · 0:00–0:13 · `s1`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 1.1 | 0:00–0:04 | **Frame pertama sudah bercerita** (juga jadi thumbnail). Ruang tamu 3D pagi hari. Pak Budi duduk, kedua tangan digenggam di atas handuk, mendorong ke depan. Kamera tiga-perempat dari kiri depan, bergeser pelan (3°/dtk). Pendamping berdiri di belakang kanan, memegang smartphone sendiri (belum ada MOVA) | "Kamis, 08.12" (kecil, kiri atas, Nunito) |
| 1.2 | 0:04–0:08 | Tangan mencapai titik terjauh. Badan condong. Gerak melambat ke 0,25× | "Repetisi ke-7" |
| 1.3 | 0:08–0:13 | Gambar membeku. Garis tegak putus-putus muncul dari pinggul, lalu garis badan dan busur coral tergambar, dan angka **14°** mendarat. Pendamping tetap diam | "Badan condong 14°." → "Siapa yang tahu?" |

**Narasi:** Kamis pagi, pukul delapan lewat dua belas. Pak Budi sedang latihan di rumah. Repetisi ketujuh: badannya condong empat belas derajat. Pendampingnya tidak sadar, dan fisioterapisnya ada di klinik. Lalu, siapa yang tahu?
**Sumber:** D5 (sesi, repetisi 7, 14°), 2.2 temuan 2 dan 3.
**Transisi:** garis sudut coral terlepas dari manekin dan mengecil menjadi titik di pojok, lalu potong ke Bagian 2. Titik itu "diparkir" dan muncul lagi di Bagian 3.

### Bagian 2 — Tim · 0:13–0:23 · `s2`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 2.1 | 0:13–0:14 | Empat panel tegak 480×1080 masuk berurutan dari kiri, jeda 0,1 dtk | penanda bagian: "Tim & masalah" |
| 2.2 | 0:14–0:19 | Keempat anggota melambai bersamaan (rekaman portrait, diselaraskan) | — |
| 2.3 | 0:19–0:23 | Pita putih melintang di bawah: logo kecil + nama tim | "Terserah Kakak · Universitas Airlangga" |

**Narasi:** Halo! Ini anggota tim kami, Terserah Kakak, dari Universitas Airlangga. Kami membawa MOVA, pendamping latihan pascastroke di rumah.
**Sumber:** sampul.
**Transisi:** panel tergeser ke kiri, latar sage masuk.

### Bagian 3 — Celah di antara sesi · 0:23–0:55 · `s3`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 3.1 | 0:23–0:30 | Angka "8,3‰" mendarat besar (Fredoka 240 px) | "8,3 per 1.000 penduduk usia ≥15 tahun" · kecil: "SKI 2023" |
| 3.2 | 0:30–0:36 | Angka bergeser ke kiri atas. Kanan: 110 kotak kecil, 73 terisi teal cepat dari kiri ke kanan | "73 dari 110 pasien: skor Barthel naik setelah fisioterapi" · kecil: "RS Atma Jaya" |
| 3.3 | 0:36–0:41 | **Kalender satu minggu** (Senin–Minggu) memenuhi layar. Senin bertanda klinik (teal). Selasa sampai Minggu abu-abu dengan tanda "?" | "Sesi di klinik · lalu berhari-hari di rumah" |
| 3.4 | 0:41–0:45 | Dua hari abu-abu kosong; salah satunya repetisinya terpotong separuh. Ikon pasien muncul | "Pasien: kadang melewatkan jadwal atau mengurangi repetisi" |
| 3.5 | 0:45–0:49 | Titik coral dari Bagian 1 masuk ke kotak Kamis (sudut 14°). Ikon keluarga dengan tanda tanya | "Keluarga: belum tentu paham cara mengoreksi" |
| 3.6 | 0:49–0:55 | Balon chat berisi video "belum ditonton" menempel di Jumat. Ikon fisioterapis | "Fisioterapis: video diperiksa manual, tanpa umpan balik saat berlatih" |

**Narasi:** Pak Budi tidak sendirian. Prevalensi stroke di Indonesia mencapai delapan koma tiga per seribu penduduk usia lima belas tahun ke atas. Rehabilitasi terbukti membantu, tapi sebagian besar waktunya justru dihabiskan di rumah, di luar sesi fisioterapi. Dari wawancara dengan fisioterapis dan caregiver, ada tiga celah. Pasien kadang melewatkan jadwal atau mengurangi repetisi. Keluarga belum tentu paham cara mengoreksi gerakan. Dan video latihan yang dikirim harus diperiksa manual, tanpa umpan balik saat berlatih.
**Sumber:** 2.1, 2.2 (hal. 1), Ringkasan Eksekutif.
**Catatan:** penempatan masalah di hari-hari tertentu hanya ilustrasi, tidak mengklaim data.
**Transisi:** kalender tetap di layar dan menjadi dasar Bagian 4.

### Bagian 4 — Siklus MOVA · 0:55–1:13 · `s4`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 4.1 | 0:55–0:59 | Tanda "?" di hari-hari rumah berubah menjadi titik isi. Kalender menggulung menjadi lingkaran (morph), logo MOVA dirakit cepat di tengah | penanda bagian: "Solusi" |
| 4.2 | 0:59–1:09 | Empat stasiun Gambar 1 muncul mengikuti narasi, panah teal tergambar: **Di klinik** · program ditetapkan → **Di rumah** · pasien berlatih bersama pendamping → **Di rumah** · gerakan dipantau kamera smartphone → **Lewat aplikasi** · hasil ditinjau | label stasiun |
| 4.3 | 1:09–1:13 | Panah balik putus-putus tergambar | "Program disesuaikan dari hasil evaluasi fisioterapis" · bawah: "Keputusan klinis tetap pada fisioterapis" |

**Narasi:** MOVA menutup celah itu, dan disediakan lewat klinik. Fisioterapis menetapkan program. Di rumah, kamera smartphone memantau gerakan dan memberi umpan balik suara. Hasilnya kembali ke fisioterapis untuk menyesuaikan program. Keputusan klinis tetap di tangan fisioterapis.
**Sumber:** Gambar 1 (hal. 3), Ringkasan Eksekutif, 3.1.
**Transisi:** stasiun "Di klinik" membesar menjadi jendela browser (objek menjadi dunia).

### Bagian 5 — Andi menyiapkan · 1:13–1:43 · `s5`

| Shot | Waktu | Layar / visual | Aksi | Teks di layar |
|---|---|---|---|---|
| 5.1 | 1:13–1:17 | **D2** di bingkai browser | Penanda bagian: "Walkthrough". Kursor ke "Undang Pasien", klik | "1 · Undang" |
| 5.2 | 1:17–1:21 | **D3** | Modal muncul, zoom ke "MV-827491" dan "Kode hangus setelah dipakai" | "Kode sekali pakai" |
| 5.3 | 1:21–1:26 | **A4 → A5** di bingkai smartphone yang masuk dari kanan | Kode terketik di A4. Di A5 kursor menekan "Ya, Hubungkan"; zoom ke "Video tidak pernah dikirim" | "2 · Hubungkan" |
| 5.4 | 1:26–1:32 | **D6** | Smartphone keluar. Zoom ke tiga baris latihan dan label kamera | "3 · Beri program" |
| 5.5 | 1:32–1:38 | **Sisipan 3D** di atas D6: tiga potongan 2 dtk manekin. Menjangkau ke Atas (kamera samping) → Mendorong ke Depan (samping) → Menjangkau ke Samping (depan) | — | Nama latihan + ikon kamera · "Kedua tangan digenggam: lengan sehat membantu sisi lemah" |
| 5.6 | 1:38–1:43 | **D6** lagi | Zoom ke "90° · di atas 90° hanya oleh fisioterapis", lalu **ditahan pada "Badan condong: 10° dari postur awal"** (garis bawah coral tipis), lalu klik "Kirim ke pasien" | "Target atas 90° · ambang condong 10°" |

**Narasi:** Begini alurnya. Andi, fisioterapis Pak Budi, membuat kode undangan sekali pakai. Pak Budi memasukkan kode itu di aplikasinya, dan mereka terhubung. Andi lalu mengatur tiga latihan menjangkau dengan kedua tangan digenggam: ke atas, ke depan, dan ke samping, supaya lengan yang sehat membantu sisi yang lemah. Target ke atas dibatasi sembilan puluh derajat, dan ambang badan condong sepuluh derajat.
**Sumber:** Gambar A1 langkah 1–3, D2, D3, A4, A5, D6, 4.3 (hal. 5–6).
**Penanaman:** angka "10°" adalah benih yang dituai di shot 6.6.
**Transisi:** tombol "Kirim ke pasien" ditekan, lalu layar smartphone A6 masuk (potongan pada klik).

### Bagian 6 — Pak Budi berlatih, lalu menyelam ke kamera · 1:43–2:58 · `s6a`, `s6b`

**6A — di aplikasi (1:43–2:08)**

| Shot | Waktu | Layar / visual | Aksi | Teks di layar |
|---|---|---|---|---|
| 6.1 | 1:43–1:46 | **A6** | Program dari Andi sudah muncul. Kursor menekan "Mulai Latihan" | "4 · Berlatih" |
| 6.2 | 1:46–1:50 | **E2** | Tiga "Tidak" tercentang, nyeri bahu 2 | "Cek keamanan dulu" |
| 6.3 | 1:50–1:53 | **E6** muncul sebagai kartu kecil di samping smartphone, lalu keluar | — | "Ada keluhan? Latihan dihentikan, fisioterapis diberi tahu" |
| 6.4 | 1:53–1:57 | **E3** (hidup) | Bingkai tubuh abu-abu berubah hijau, tanda "Seluruh tubuh terlihat" | "Panduan suara sampai seluruh tubuh terlihat" |
| 6.5 | 1:57–2:08 | **E4** (layar asli, latihan Menjangkau ke Atas) | Zoom ke angka "7 dari 10" dan balon "Turunkan bahu sedikit" | "Isyarat 3–6 kata, maks. 1× per repetisi · tampil juga sebagai teks" |

**Narasi 6A:** Di rumah, Pak Budi menekan Mulai Latihan dan menjawab cek keamanan. Kalau ada keluhan, latihan langsung dihentikan dan Andi diberi tahu. Panduan suara membantu memasang smartphone sampai seluruh tubuh terlihat. Selama latihan, MOVA menghitung repetisi dan memberi isyarat suara pendek, paling banyak sekali per repetisi, misalnya "Turunkan bahu sedikit."
**Sumber:** Gambar A1 langkah 4, A6, E2–E6, Bab 5, 7.3.

**6B — menyelam ke kamera: cara kerja AI (2:08–2:58)**

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 6.6 | 2:08–2:13 | Potong ke **rumah 3D**, jam 08.12, latihan Mendorong ke Depan. Kamera 3D terbang ke smartphone di dudukan sisi kanan Pak Budi dan **masuk ke lensanya**. Dunia berganti menjadi pandangan kamera itu: tampak samping, sisi kanan menghadap kamera | penanda bagian: "Cara kerja AI" |
| 6.7 | 2:13–2:22 | **Lapis 1:** 33 titik putih muncul satu per satu dari kepala ke kaki (0,6 dtk), garis tersambung. Di kiri: penghitung repetisi naik ke 7, angka jangkauan berjalan hingga 0,86 | "① MediaPipe · 33 titik tubuh" · "Jangkauan 0,86 × panjang lengan" |
| 6.8 | 2:22–2:30 | **Tuai:** repetisi 7, badan condong. Garis sudut coral tergambar lagi, 14°. Di sebelahnya muncul "ambang 10°" dari D6; jarum melewati batas | "14° > ambang 10°" |
| 6.9 | 2:30–2:42 | **Lapis 2:** titik bahu ikut bergeser, label "bahu terangkat?" berkedip ragu di samping "badan condong?". Lima fitur mengalir menjadi angka kecil ke kotak "2 pengklasifikasi Random Forest" → "dipakai bila F1 > aturan" → "presisi ≥0,8?" → **Ya:** ikon suara · **Ragu** (contoh repetisi 9): "ditandai, tanpa teguran" | sesuai kotak |
| 6.10 | 2:42–2:48 | Kamera keluar dari lensa, kembali ke ruang tamu. Gembok tergambar di smartphone, ikon sinyal tercoret | "Semua di smartphone · tetap jalan tanpa internet · video tidak keluar" |
| 6.11 | 2:48–2:58 | **Lapis 3:** latar menyapu ke diagram arsitektur (Gambar 2 versi final). Rekaman video tetap di kotak "Di smartphone". Hanya paket kecil (angka per repetisi + titik tubuh repetisi 7 dengan garis sudut coral) yang meluncur ke "Di server" → "Simpan angka dan keluhan" → "GPT-6 Luna: ringkasan hasil latihan" | "③ GPT-6 Luna · ringkasan untuk fisioterapis · tanpa diagnosis · tanpa mengubah program" |

**Narasi 6B:** Sekarang, kita masuk ke kameranya. MediaPipe menandai tiga puluh tiga titik tubuh, lalu rumus geometri menghitung sudut, jangkauan, dan repetisi. Di repetisi ketujuh, jangkauannya nol koma delapan enam panjang lengan, tapi badannya condong empat belas derajat, melewati ambang sepuluh derajat. Pada latihan ini, badan condong dan bahu terangkat sering tertukar, jadi tim melatih dua pengklasifikasi Random Forest. Model dipakai hanya kalau skor F1-nya mengalahkan aturan, dan suara koreksi baru keluar kalau presisinya minimal nol koma delapan. Kalau ragu, MOVA diam dan menandainya. Semua ini terjadi di smartphone, dan videonya tidak pernah keluar. Yang dikirim hanya angka dan titik tubuh dari repetisi yang perlu ditinjau. Di server, GPT-6 Luna merangkumnya untuk Andi, tanpa diagnosis dan tanpa mengubah program.
**Sumber:** 4.1, Tabel 1, 4.2, Gambar 2, 4.3 (hal. 3–5), D5, D6.
**Transisi:** kartu ringkasan keluar dari kotak GPT-6 Luna dan terbang ke kanan, langsung masuk Bagian 7.

### Bagian 7 — Repetisi 7 sampai ke Andi · 2:58–3:35 · `s7`

| Shot | Waktu | Layar | Aksi | Teks di layar |
|---|---|---|---|---|
| 7.1 | 2:58–3:04 | **D2** | Penanda bagian: "Walkthrough". Baris Pak Budi menyala: "Hari ini, 08.05". Zoom ke kolom "Keluhan 7 hari" dan catatan "data apa adanya, tanpa penilaian otomatis" | "5 · Tinjau hasil" |
| 7.2 | 3:04–3:12 | **D4** | Kartu ringkasan dari 6.11 mendarat tepat di kotak "Ringkasan 7 hari · GPT-6 Luna · angka diperiksa sistem". Zoom ke "6 kali (4 bahu terangkat, 2 badan condong)", lalu ke lima angka dan grafik | "Ringkasan + angka sesi + grafik" |
| 7.3 | 3:12–3:24 | **D5 (PAYOFF)** | Panel replay hidup: kerangka repetisi 7 bergerak dan condong, garis sudut coral **14°** mendarat di posisi yang sama dengan frame 1.3 (match cut: sekilas manekin 3D bertumpuk di atas kerangka lalu hilang). Baris 7 "model" menyala, lalu baris 4 "aturan", lalu baris 9 "ragu · tanpa audio" | "Repetisi ke-7 yang tadi" · "Titik tubuh saja · dihapus setelah 30 hari" |
| 7.4 | 3:24–3:35 | **D4 → D6** | Kursor menekan "Ubah program", D6 terbuka, panah melingkar dari Gambar A1 tergambar kembali ke langkah 3 | "Andi yang memutuskan" |

**Narasi:** Di klinik, Andi melihat daftar pasien apa adanya, termasuk keluhan minggu ini. Kartu Pak Budi menampilkan ringkasan, hari latihan, dan grafik sudutnya. Lalu, di detail sesi, Andi memutar repetisi ketujuh tadi sebagai skeleton replay. Hanya titik tubuh, dan dihapus setelah tiga puluh hari. Jadi, siapa yang tahu? MOVA, dan Andi. Dari sini, Andi yang memutuskan, lalu menyesuaikan program Pak Budi.
**Sumber:** Gambar A1 langkah 5 dan panah balik, D2, D4, D5, D6, 4.2.

### Bagian 8 — Layak dibangun · 3:35–4:00 · `s8`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 8.1 | 3:35–3:42 | Jendela browser mengecil dan bergabung dengan tumpukan komponen yang tersusun dari bawah: MediaPipe · Random Forest → ONNX Runtime Web · Next.js PWA · Supabase · Vercel · GPT-6 Luna · text-to-speech | penanda bagian: "Kelayakan & dampak" · "Hampir semua sudah tersedia" |
| 8.2 | 3:42–3:47 | Garis waktu 24 jam, empat checkpoint menyala bergiliran, berakhir di ikon "satu siklus utuh" | "Hacking Day: satu siklus utuh" |
| 8.3 | 3:47–3:54 | Baris gerbang evaluasi muncul satu per satu (masing-masing 1,5 dtk) | "Sudut ≤5° · 16 pasang goniometer/meteran" · "Repetisi tepat ±1 pada ≥95% set · 160 repetisi" · "≥15 FPS · audio <1 detik" · "10/10 keluhan menghentikan latihan" |
| 8.4 | 3:54–4:00 | Dua kartu: "Sekarang: 4 anggota sehat → kelayakan teknis" berpanah ke "Pilot: 3 bulan · 1 klinik · 15–20 pasien · izin KEPK" | sesuai kartu |

**Narasi:** Apakah layak dibangun? Hampir semua komponennya sudah tersedia, jadi di Hacking Day tim fokus merangkai dan menguji satu siklus ini. Setiap klaim punya batas lulus yang ditetapkan sebelum diuji. Data awal dari empat anggota sehat baru membuktikan kelayakan teknis, lalu MOVA diuji lewat pilot tiga bulan di satu klinik mitra.
**Sumber:** 7.2, Tabel 6, Tabel 3 (hal. 6), 4.4, 8.2.

### Bagian 9 — Layak dijalankan · 4:00–4:28 · `s9`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 9.1 | 4:00–4:06 | Alur B2B2C: Klinik (membayar) → MOVA → Pasien + keluarga (gratis) | "B2B2C · pasien dan keluarga gratis" |
| 9.2 | 4:06–4:13 | Tiga tingkat sebagai anak tangga; tingkat menengah menyala dengan pembanding | "Rp250 rb (≤10 pasien) · Rp500 rb (11–30) · Rp750 rb (>30) per bulan" · "≈ 2–3 sesi di RS swasta Surabaya" |
| 9.3 | 4:13–4:20 | Garis biaya tetap Rp1 juta/bulan. Batang margin per klinik Rp485 rb naik satu per satu; batang ke-3 melewati garis, angka **3** mendarat dalam coral dengan bunyi "pop" | "Titik impas: 3 klinik" |
| 9.4 | 4:20–4:28 | Corong menyempit | "TAM ±1,81 juta penyintas · ±Rp724 miliar" → "SAM ±21 ribu di Surabaya · ±Rp8,4 miliar" → "SOM ±300 pasien · 20 klinik · 3 tahun · ±Rp120 juta" |

**Narasi:** Model bisnisnya B2B2C: klinik berlangganan, pasien dan keluarga gratis. Paket menengah lima ratus ribu rupiah per bulan, setara dua sampai tiga sesi fisioterapi di rumah sakit swasta Surabaya. Biaya teknologinya sekitar satu juta rupiah per bulan, jadi titik impas tercapai di tiga klinik. Target tiga tahun: dua puluh klinik di Surabaya, sekitar tiga ratus pasien yang latihannya terpantau.
**Sumber:** 8.3, Tabel 7 (hal. 10), 8.1.

### Bagian 10 — Repetisi ke-8 · 4:28–4:40 (+2 dtk tahan) · `s10`

| Shot | Waktu | Visual | Teks di layar |
|---|---|---|---|
| 10.1 | 4:28–4:33 | Ruang tamu 3D lagi, sudut kamera sama dengan 1.1. Repetisi 8: Pak Budi mendorong dengan badan tegak. Garis tegak putus-putus tetap lurus, tidak ada busur coral | "Repetisi ke-8" |
| 10.2 | 4:33–4:37 | Kamera mundur. Titik bahu dan siku kanan-kiri manekin naik dan menyatu ke posisi empat titik coral di logo. Logo dirakit: kepala → badan → garis antarsendi → cincin menyapu | — |
| 10.3 | 4:37–4:42 | Wordmark "MOVA" (Fredoka, teal) di kanan logo, tagline di bawah | "Every Move Matters." · kecil: "Terserah Kakak · Universitas Airlangga · Hackvidia 11.0" |

**Narasi:** Repetisi kedelapan. MOVA tidak menggantikan fisioterapis, tapi memastikan latihan di rumah tetap terpantau. MOVA. Every Move Matters.
**Sumber:** D5 (repetisi 8 tanpa catatan), 3.1, 8.1, sampul.
**Catatan klaim:** repetisi 8 yang tegak adalah data contoh dari D5. Video tidak menyebut bahwa isyarat suara *menyebabkan* perbaikan, karena proposal tidak mengklaim efek klinis.

---

## 5. Produksi

### Apa dibuat dengan apa

| Unsur | Cara |
|---|---|
| Ruang tamu, manekin, pendamping, smartphone di dudukan | three.js (`assets/mova3d.js`, diperluas). Sisi lemah = kanan. Pose berasal dari fungsi waktu, sudut repetisi 7 dikunci ke 14° |
| 33 titik dan garis sudut | Overlay 2D dari proyeksi titik 3D. Dipakai juga sebagai kerangka di panel replay D5 |
| Layar aplikasi dan dashboard | PNG asli dari `assets/wireframe/` di dalam bingkai HTML. Kursor, zoom, dan sorotan dibuat dengan GSAP |
| Layar hidup E3 dan D5 | Lapisan HTML/canvas tepat di atas area gambar yang diganti |
| Diagram, kalender, bisnis | HTML + SVG |
| Tim | 4 klip portrait (`assets/footage/tim1–4.mp4`) |
| Logo | `assets/brand/logo-mova.svg`, lima kelompoknya dianimasikan |

### Suara
- **Narasi:** 11 file (`s1`, `s2`, `s3`, `s4`, `s5`, `s6a`, `s6b`, `s7`, `s8`, `s9`, `s10`). Narasi menjadi patokan waktu: setiap teks layar mendarat pada kata yang menyebutnya.
- **Efek:** klik pada setiap tekanan kursor, bunyi lensa halus saat menyelam (6.6), satu "pop" di angka titik impas (9.3), dan satu "pop" saat logo selesai (10.3).
- **Musik:** opsional. Kalau ada, latar tenang sekitar 90 BPM, volume 0,14, sedikit naik di payoff 7.3.

### Pemeriksaan sebelum render
1. Setiap angka di layar cocok dengan tabel data contoh dan kolom sumber.
2. Tidak ada "XGBoost", "draf program", "status pasien", "kompensasi", atau "putar kursi". Teks layar buatan video juga tidak memakai "HP".
3. Garis sudut 14° di frame 1.3 dan di D5 (7.3) jatuh di posisi layar yang sama (match cut).
4. Total durasi di bawah 4:50.
5. Snapshot di setiap pergantian bagian dan di shot 1.3, 5.6, 6.8, 6.11, 7.3, 9.3, 10.3.

---

## 6. Perubahan isi dari proposal sebelumnya (dan dampaknya ke video)

| Di proposal terbaru | Dampak ke video |
|---|---|
| Model: hanya **Random Forest** (XGBoost dihapus) | Narasi dan teks layar hanya menyebut Random Forest |
| D2 tidak lagi punya kolom status; diganti "Sesi terakhir" dan "Keluhan 7 hari", plus catatan "data apa adanya, tanpa penilaian otomatis" | Kalimat "status ditentukan aturan, bukan AI" dihapus. Diganti "daftar pasien apa adanya, termasuk keluhan" |
| Uji keselamatan: 10/10 menghentikan latihan **dan memberi tahu fisioterapis** | Teks layar 8.3 dan E6 mengikuti |
| Gerbang: goniometer/meteran **16 pasang**, hitung repetisi **160 repetisi forward-back** | Teks layar 8.3 |
| Gambar 1 dan Gambar 2 sudah konsisten (GPT-6 Luna hanya merangkum; fisioterapis meninjau lalu mengatur program) | Diagram 6.11 mengikuti Gambar 2 final apa adanya |
| Fitur tambahan disebut tegas: akses tanpa internet sejak awal, Web Push, halaman Progres, pengaturan kecepatan bicara | Video tidak menampilkan A7 atau A8 sebagai fitur MVP. "Tetap jalan tanpa internet" dipakai untuk pemrosesan kamera di smartphone (4.2), bukan untuk fitur tambahan |
| D5: nyeri bahu sebelum latihan 0/10 | Tidak dipakai di narasi |
