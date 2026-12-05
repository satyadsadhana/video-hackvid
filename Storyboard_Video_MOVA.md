> **DIGANTIKAN oleh v3 (5 Des 2026):** pakai `Rancangan_Video_MOVA_v3.md`. Proposal terbaru mengubah beberapa isi (hanya Random Forest, D2 tanpa status, gerbang 16 pasang dan 160 repetisi).

> **DIGANTIKAN (4 Des 2026):** dokumen ini disusun sebelum proposal final. Pakai `Rancangan_Video_MOVA_v2.md` dan `VO_naskah_elevenlabs.md`. Beberapa isi di sini sudah tidak berlaku: draf program GPT-6 Luna, "putar kursi", kode layar lama, dan SAM Rp8,3 miliar.

# Storyboard Video Penyisihan — MOVA (Hackvidia 11.0)

- **Judul YouTube (unlisted):** `[Nama Tim] - MOVA - Hackvidia 11.0`
- **Target durasi:** ±4:38 (batas 5:00, sisa ±20 detik untuk jeda dan transisi)
- **Narasi:** ±550 kata, diucapkan santai sekitar 125–135 kata per menit
- **Sumber angka:** Google Doc "BAB II" dan "Bab 4 Hackvidia" (dibaca ulang 4 Desember 2026). Tabel cek angka ada di bagian akhir.
- Placeholder `[...]` wajib diisi tim sebelum rekaman.

| Bagian wajib (guidebook) | Adegan |
|---|---|
| Perkenalan tim dan konteks masalah | 1–3 |
| Solusi dan cara kerja AI | 4–6 |
| Walkthrough wireframe | 7a–7c |
| Kelayakan dan dampak | 8–10 |

---

## Adegan 1 — Pembuka · 0:00–0:15 (15 dtk)

**Visual:** B-roll ruang tamu. Seorang anggota tim memerankan pasien: duduk di kursi, kedua tangan digenggam di atas handuk di meja. Pendamping berdiri di samping, terlihat ragu. Kamera perlahan mendekat ke tangan.

**Narasi:**
> Sesi fisioterapi selesai, pasien stroke pulang dengan satu tugas: terus berlatih di rumah. Tapi di rumah, siapa yang memastikan gerakannya sudah benar? Fisioterapis pun baru tahu hasilnya di sesi berikutnya.

**Teks di layar:** "Latihan di rumah: siapa yang memantau?"
Pojok bawah, kecil: *Diperankan anggota tim, bukan pasien.*

---

## Adegan 2 — Perkenalan tim · 0:15–0:25 (10 dtk)

Durasinya jadi 10 detik (sebelumnya 12), jadi timestamp adegan berikutnya maju 2 detik. Durasi final tetap mengikuti panjang audio ElevenLabs.

**Visual:** Layar dibagi empat panel vertikal berjejer, masing-masing 480 × 1080 px. Setiap panel berisi klip satu anggota yang merekam dirinya sendiri sambil melambaikan tangan ("dada-dada") ke kamera. Keempat klip diselaraskan sehingga semua orang melambai bersamaan.
- 0:00–0:01: panel masuk satu per satu dari kiri ke kanan, jedanya 0,1 detik.
- 0:01–0:06: keempat orang melambai bersamaan.
- 0:06–0:10: nama tim dan "MOVA" muncul di pita bawah yang melintang di keempat panel.

**Narasi:**
> Halo! Ini anggota tim kami, [Nama Tim]. Lewat video ini, kami memperkenalkan MOVA, pendamping latihan rehabilitasi stroke di rumah berbasis AI.

Narasi tidak menyebut nama anggota satu per satu.

**Teks di layar:**
- Pita bawah: "[Nama Tim] · Hackvidia 11.0".
- Opsional: nama depan kecil (28 px) di bawah tiap panel, tanpa diucapkan. Juri tetap bisa membaca siapa saja anggotanya tanpa menambah durasi.

**Panduan rekaman untuk tiap anggota:**
- Rekam dengan smartphone posisi **tegak (portrait)**, kamera depan atau belakang. Bingkainya dari dada ke atas, wajah di sepertiga atas.
- Panjang 6–8 detik: diam 1 detik → melambai sekitar 4 detik sambil tersenyum → diam 1 detik. Melambai dimulai tepat sesudah hitungan "3, 2, 1" yang diucapkan sendiri, supaya mudah diselaraskan.
- Latar polos dan terang (dinding), cahaya dari depan (menghadap jendela). Usahakan keempat latar mirip.
- Tidak perlu bicara; suara rekaman tidak dipakai.
- Simpan sebagai `tim1.mp4` … `tim4.mp4`, urut dari panel kiri ke kanan.

---

## Adegan 3 — Konteks masalah · 0:27–1:00 (33 dtk)

**Visual:**
- 0:27–0:40: Infografik. Angka "8,3‰" berubah menjadi "±1,81 juta penyintas stroke".
- 0:40–1:00: Tiga kartu muncul satu per satu (ikon pasien, keluarga, fisioterapis). Kartu ketiga diselingi tiruan layar chat berisi video kiriman pasien.

**Narasi:**
> Survei Kesehatan Indonesia 2023 mencatat prevalensi stroke 8,3 per seribu penduduk usia 15 tahun ke atas, atau sekitar 1,81 juta penyintas. Pemulihan mereka berlanjut lewat latihan di rumah sesuai arahan fisioterapis.
> Dari wawancara dengan fisioterapis dan caregiver, ada tiga masalah yang saling terkait. Pasien kadang melewatkan jadwal atau mengurangi repetisi. Keluarga belum tentu paham cara mengoreksi gerakan. Fisioterapis harus memeriksa video kiriman pasien secara manual, tanpa bisa memberi umpan balik saat pasien berlatih.

**Teks di layar:**
- "8,3 per 1.000 penduduk ≥15 tahun (SKI 2023) → ±1,81 juta penyintas stroke"
- Kartu 1: "Pasien: motivasi naik-turun"
- Kartu 2: "Keluarga: ragu mengoreksi gerakan"
- Kartu 3: "Fisioterapis: cek video manual, umpan balik terlambat"

---

## Adegan 4 — Solusi: satu siklus · 1:00–1:20 (20 dtk)

**Visual:** Diagram siklus beranimasi (dari Gambar alur di Bab 3.3): Fisioterapis → Program → Pasien + pendamping (smartphone) → AI memantau → Hasil → kembali ke Fisioterapis. Panah terakhir menyala.

**Narasi:**
> MOVA menyambungkan ketiganya dalam satu siklus. Fisioterapis menetapkan program, pasien berlatih di rumah bersama pendamping dengan smartphone, AI memantau gerakan, lalu hasilnya kembali ke fisioterapis. Keputusan klinis tetap di tangan fisioterapis.

**Teks di layar:** "Fisioterapis → Pasien → Fisioterapis" · lencana kecil: "AI membantu, fisioterapis memutuskan"

---

## Adegan 5 — Tiga latihan reaching · 1:20–1:37 (17 dtk)

**Visual:** Layar terbagi tiga, masing-masing klip 3–4 detik anggota tim memperagakan latihan. Di bawah setiap klip ada ikon kamera.
1. Overhead reaching — kamera samping
2. Forward-back reaching (tangan di atas handuk di meja) — kamera samping
3. Side-to-side reaching — kamera depan

**Narasi:**
> Ada tiga latihan menjangkau dengan kedua tangan digenggam: overhead, forward-back, dan side-to-side reaching. Lengan sisi sehat ikut membantu sisi yang lemah. Latihan lengan bilateral seperti ini didukung meta-analisis 25 uji acak.

**Teks di layar:** label nama tiap latihan + "📷 samping" / "📷 samping" / "📷 depan" · kecil di bawah: "Meta-analisis 25 RCT (Chen dkk., 2022)"

---

## Adegan 6 — Cara kerja AI · 1:37–2:27 (50 dtk)

**Visual:** Rekaman forward-back reaching dengan overlay kerangka 33 titik. Sudut dan jangkauan tampil di samping. Tiga lapis muncul bergantian:
- **Lapis 1 (1:37–1:50):** titik dan garis kerangka, angka sudut atau jangkauan bergerak, penghitung repetisi naik.
- **Lapis 2 (1:50–2:12):** badan pemeran sengaja condong. Muncul label "Badan condong?" lalu kotak keputusan: *Model vs aturan (F1) → presisi ≥0,8? → suara koreksi / ditandai untuk fisioterapis*. Ikon gembok "di smartphone".
- **Lapis 3 (2:12–2:27):** ikon awan/server. Angka sesi masuk ke "GPT-6 Luna", keluar sebagai kartu ringkasan dengan cap "Menunggu persetujuan fisioterapis".

**Narasi:**
> Cara kerja AI-nya ada tiga lapis. Pertama, MediaPipe menandai 33 titik tubuh dari kamera smartphone, lalu rumus geometri menghitung sudut, jangkauan, dan repetisi.
> Kedua, mengenali gerakan kurang tepat. Di forward-back reaching, badan condong dan bahu terangkat sering tertukar, jadi tim melatih dua pengklasifikasi Random Forest atau XGBoost. Model hanya dipakai kalau F1-nya mengalahkan aturan, dan koreksi suara baru keluar kalau presisinya minimal 0,8. Kalau ragu, MOVA diam dan menandai repetisi itu untuk fisioterapis. Semua ini berjalan di smartphone, dan rekaman video tidak dikirim ke server.
> Ketiga, di server, GPT-6 Luna menulis ringkasan perkembangan dan draf program minggu depan. Angkanya dicek kode, dan draf baru berlaku setelah disetujui fisioterapis.

**Teks di layar:**
- "① MediaPipe Pose · 33 titik tubuh → sudut, jangkauan, repetisi"
- "② 2 pengklasifikasi (RF/XGBoost) · dipakai bila F1 > aturan · suara hanya bila presisi ≥0,8"
- "🔒 Diproses di smartphone, video tidak dikirim"
- "③ GPT-6 Luna · ringkasan + draf program · identitas disamarkan · berlaku setelah disetujui"

---

## Adegan 7 — Walkthrough wireframe · 2:27–3:35 (68 dtk)

Rekam layar prototipe klik (Figma) dari Lampiran A versi baru. Kursor besar, setiap layar yang dibahas di-zoom. Kode layar tampil di pojok kanan atas agar juri bisa mencocokkannya dengan lampiran.

### 7a — Fisioterapis menyiapkan program · 2:27–2:45 (18 dtk)

**Visual:** D1 Daftar pasien → klik "Undang Pasien" → D2 QR dan kode sekali pakai → potong ke smartphone pasien A2 (pindai QR) → A3 konfirmasi → kembali ke D4 Buat program (pilih tiga latihan, set, repetisi, target).

**Narasi:**
> Sekarang alurnya. Fisioterapis membuat kode undangan sekali pakai, pasien memindai QR-nya dan langsung terhubung. Fisioterapis lalu mengatur latihan, set, repetisi, dan target. Target awal overhead reaching dibatasi 90 derajat demi keamanan bahu.

**Teks di layar:** "D1 → D2 → A2 → A3 → D4" · sorot kolom target: "Overhead: target awal 90°, hanya fisioterapis yang bisa menaikkan"

### 7b — Pasien berlatih · 2:45–3:15 (30 dtk)

**Visual:** A4 Beranda, tombol besar "Mulai Latihan" → E1 Panduan (daftar tiga latihan dikelompokkan per posisi kamera) → E2 Cek keselamatan → E3 Pasang smartphone (siluet abu-abu berubah hijau) → E4 Latihan (kerangka, hitungan "7 dari 10", gelembung suara) → layar "Putar kursi" → E4 side-to-side dari depan → E5 Selesai.

**Narasi:**
> Di rumah, pasien cukup menekan Mulai. Setelah cek keselamatan singkat, panduan suara membantu pendamping memasang smartphone sampai siluet di layar berubah hijau. Selama latihan, MOVA menghitung repetisi dan memberi umpan balik suara tiga sampai enam kata, paling banyak sekali per repetisi. Dua latihan pertama direkam dari samping, lalu pendamping cukup memutar kursi sekali untuk latihan dari depan.

**Teks di layar:**
- "Satu tombol, lalu suara"
- "Umpan balik audio: 3–6 kata, maks. 1× per repetisi"
- "Kamera samping: overhead, forward-back → putar kursi 1× → kamera depan: side-to-side"
- Suara di layar E4 tampil sebagai teks, misalnya "Bagus, lanjutkan!"

### 7c — Fisioterapis meninjau · 3:15–3:35 (20 dtk)

**Visual:** D1 status pasien berubah (lencana baru) → D3 Kartu pasien (ringkasan, grafik, hari latihan) → D5 Detail sesi: skeleton replay diputar pada repetisi yang ditandai → kembali ke D3, klik "Draf program minggu depan" → tombol "Setujui".

**Narasi:**
> Begitu sesi selesai, status pasien di dashboard diperbarui. Kartu pasien menampilkan ringkasan, grafik sudut atau jangkauan, jumlah hari latihan, dan skeleton replay untuk repetisi yang kurang tepat. Draf program minggu depan tinggal ditinjau dan disetujui.

**Teks di layar:** "D1 → D3 → D5 → D3" · "Skeleton replay: titik tubuh saja, dihapus otomatis setelah 30 hari"

---

## Adegan 8 — Kelayakan · 3:35–4:00 (25 dtk)

**Visual:** Deretan logo komponen (MediaPipe, Supabase, Vercel, ONNX Runtime Web, GPT-6 Luna) → potongan tabel gerbang evaluasi (empat baris disorot) → garis waktu "Hacking Day → Pilot 3 bulan".

**Narasi:**
> Apakah layak dibangun? Komponen utamanya sudah tersedia, jadi Hacking Day difokuskan pada integrasi dan pengujian. Setiap klaim punya batas lulus yang ditetapkan sebelum diuji, misalnya minimal 15 FPS di smartphone Android kelas bawah. Data awal dari empat anggota sehat baru membuktikan kelayakan teknis. Validasi pada pasien dilakukan lewat pilot tiga bulan di klinik mitra.

**Teks di layar:**
- "Gerbang evaluasi ditetapkan sebelum pengujian"
- Baris yang disorot: "Sudut vs goniometer: selisih ≤5°" · "Hitung repetisi: tepat ±1 pada ≥95% set" · "≥15 FPS, suara <1 detik" · "10/10 skenario keselamatan menghentikan latihan"
- "Pilot: 1 klinik · 15–20 pasien · 3 bulan · izin KEPK"

---

## Adegan 9 — Bisnis dan dampak · 4:00–4:28 (28 dtk)

**Visual:** Diagram B2B2C (Klinik membayar → MOVA → Pasien gratis) → kartu tiga tingkat harga → grafik kecil titik impas 3 klinik → corong TAM/SAM/SOM.

**Narasi:**
> Model bisnisnya B2B2C: klinik berlangganan, pasien memakai gratis. Paket menengah Rp500 ribu per bulan, setara dua sampai tiga sesi fisioterapi di rumah sakit swasta Surabaya. Biaya teknologinya sekitar Rp1 juta per bulan, sehingga titik impas tercapai di 3 klinik. Target tiga tahun: 20 klinik di Surabaya, atau sekitar 300 pasien yang latihannya terpantau fisioterapis.

**Teks di layar:**
- "Rp250 rb (≤10 pasien) · Rp500 rb (11–30) · Rp750 rb (>30) / bulan"
- "Biaya tetap ±Rp1 juta/bulan · biaya variabel <Rp1 rb/pasien · margin ±Rp485 rb/klinik"
- "Titik impas: 3 klinik"
- Corong: "TAM ±1,81 juta penyintas (Indonesia) → SAM ±21 ribu (Surabaya) → SOM ±300 pasien (20 klinik, 3 tahun)"

---

## Adegan 10 — Penutup · 4:28–4:38 (10 dtk)

**Visual:** Kembali ke pemeran pasien dan pendamping dari adegan 1. Kali ini pendamping tersenyum, smartphone di meja menampilkan E5 "Selesai". Lalu logo MOVA dan nama tim.

**Narasi:**
> MOVA: AI yang mendampingi latihan di rumah, sementara keputusan tetap di tangan fisioterapis. Terima kasih!

**Teks di layar:** Logo MOVA · "[Nama Tim] · Hackvidia 11.0" · tema "Human-Centered Engineering in the AI Era — AI for Health & Wellbeing"

---

## Catatan produksi

1. **Rekam suara dulu, baru susun visual.** Narasi menentukan durasi. Kalau hasil rekaman lebih dari 4:45, potong dulu kalimat penunjang di adegan 5 dan 8, jangan bagian AI atau walkthrough.
2. **Walkthrough** adalah bagian yang dinilai langsung ("efektivitas video demonstrasi wireframe"). Gunakan prototipe klik dari Lampiran A yang sudah diperbarui, bukan versi draf 1 Desember.
3. **Overlay kerangka (adegan 6):** kalau MediaPipe belum jalan, cukup animasi titik dan garis di atas video. Beri label kecil "ilustrasi" agar tidak terkesan sebagai demo produk jadi.
4. **Teks di layar** minimal 3 detik per baris dan berukuran besar. Juri mungkin menonton di laptop dengan suara pelan, jadi pasang juga subtitle penuh.
5. **Istilah** mengikuti proposal: "smartphone", "gerakan kurang tepat", "umpan balik audio", "pengklasifikasi". Hindari "HP" dan "kompensasi", termasuk di teks layar wireframe.
6. **Klaim yang sengaja tidak dipakai** karena tidak ada di proposal: MOVA mempercepat pemulihan, akurasi pada pasien stroke, dan jumlah fisioterapis yang diwawancarai (masih kosong di 2.2).

---

## Cek angka terhadap Google Doc

| Angka di video | Sumber di proposal |
|---|---|
| 8,3‰ penduduk ≥15 tahun; ±1,81 juta penyintas | 2.1; 8.3 |
| 25 uji acak (meta-analisis lengan bilateral) | 4.3 |
| 33 titik tubuh | 4.1 |
| 2 pengklasifikasi RF/XGBoost; F1 > aturan; presisi ≥0,8 | 4.1, 4.3 |
| Video tidak dikirim ke server | 3.2, 4.2 |
| GPT-6 Luna: ringkasan dan draf, dicek kode, perlu persetujuan | 4.1, 4.2 |
| Target awal overhead 90° | 4.3 (Batas Keamanan) |
| Umpan balik 3–6 kata, maks. 1× per repetisi | 5.1 |
| Putar kursi satu kali | 4.3 |
| Siluet berubah hijau | 7.3 |
| Skeleton replay, dihapus setelah 30 hari | 4.2, 8.4 |
| Selisih ≤5°, ±1 repetisi pada ≥95% set, ≥15 FPS, <1 detik, 10/10 skenario | Tabel 4.4 |
| 4 anggota sehat → kelayakan teknis | 4.4, Bab 6 |
| Pilot 3 bulan, 1 klinik, 15–20 pasien, KEPK | 8.2 |
| Rp250/500/750 ribu; Rp1 juta; <Rp1 ribu; Rp485 ribu; titik impas 3 klinik | 8.3 |
| 2–3 sesi RS swasta Surabaya (Rp155–265 ribu) | 8.3 |
| TAM 1,81 juta, SAM 21 ribu, SOM 300 (20 klinik × 15) | 8.3 |
| Tema dan subtema | 8.1 |
