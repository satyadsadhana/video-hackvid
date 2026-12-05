# SPEC — Video penyisihan MOVA (Hackvidia 11.0)

Sumber cerita: `../Storyboard_Video_MOVA.md` (urutan adegan, naskah, angka). Semua angka di layar berasal dari tabel "Cek angka" di sana.

```text
GOAL:    Juri paham dalam 4,6 menit: masalah latihan di rumah → MOVA menutup siklus
         fisioterapis–pasien–fisioterapis → cara kerja AI (33 titik, aturan + 2 pengklasifikasi,
         GPT-6 Luna) → alur wireframe → layak dibangun dan layak bisnis (titik impas 3 klinik).
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    278 s x 30 = 8340 frame. Narasi ElevenLabs menyusul; selama belum ada,
         durasi adegan mengikuti storyboard. Musik belum ada (tidak ada sumber), dikirim tanpa musik.
LOOK:    Medium = ruang latihan fisioterapi + lembar wireframe low-fi.
         ground #E4ECE6 (sage muda, datar, tanpa gradien) · ink #14302A · putih kertas UI #FFFFFF
         Warna merek (dari logo final, assets/brand/logo-mova.svg):
           badan #078E8B → #0AAFA0 → #60CF69 · kepala #0DBDB0 → #078B89 · titik #F26443
           cincin #FFBA38 → #FF9638 → #F85A42
           Di luar logo: teal #0AAFA0 (bentuk dan ikon) · teal gelap #0B7C77 (teks berwarna) ·
           mint #60CF69 · coral #F26443 · kuning #FFBA38
         Coral di luar logo HANYA untuk gerakan kurang tepat dan satu angka payoff per adegan (titik impas "3").
         Mint dan kuning hanya muncul di logo dan adegan penutup.
         Gradien hanya boleh di dalam logo, persis seperti logo aslinya.
         Font (diputuskan 4 Des): Fredoka 600 untuk wordmark "MOVA" dan judul (96 px, tracking +1%);
         Nunito 400/700/800 untuk teks, label, dan layar wireframe (body 36 px, label minimal 28 px).
         Fredoka belum termasuk font bawaan HyperFrames: file woff2 (OFL) disimpan di assets/fonts/
         dan dipanggil lewat @font-face. Nunito sudah bawaan.
         3D: manekin tanah liat matte #E6D6C2 roughness 0.85, kursi dan meja kayu #B98B5E roughness 0.7,
         lantai = ground, contact shadow 0.35. Key hangat dari kiri atas, rim dingin dari belakang.
         Wireframe: kertas putih, garis #8C968F 2 px, isi abu #DDE3DE, radius 18 px, bayangan 0 12px 32px rgba(20,48,42,.12).
OBJECTS: manekin duduk di kursi (tangan digenggam), meja + handuk untuk forward-back,
         smartphone bersandar (bingkai hitam radius 44 px), 33 titik MediaPipe (titik putih 7 px, tepi ink),
         layar dashboard desktop (bingkai browser), layar aplikasi pasien (bingkai smartphone).
MOTION:  masuk expo.out 0.6 s · pindah power2.inOut 0.8 s · keluar power3.in 0.35 s ·
         kamera 3D power2.inOut 1.2 s · stagger kata 0.08 s · daftar 0.06 s.
SHOTS:   lihat tabel di bawah.
BANNED:  void gelap, glow/bloom/partikel, gradien ungu-biru, gradien di luar logo, kartu kaca, kertas krem + serif + label mono,
         tiga kartu sejajar, semua elemen fade+slide-up, judul yang terus bergerak setelah mendarat,
         logo di pojok, UI produk dimiringkan 3D, istilah "HP" dan "kompensasi".
QA:      7, 22, 45, 70, 88, 110, 130, 160, 190, 205, 228, 255, 274 s.
```

| Adegan | Waktu | Gerakan utama | Yang dibaca |
|---|---|---|---|
| s1 Pembuka | 0–15 | manekin 3D berlatih sendirian, badan makin condong + pertanyaan muncul per kata | "Siapa yang memastikan gerakannya benar?" |
| s2 Tim | 15–25 | empat panel rekaman berjejer, semua melambai bersamaan | nama tim di pita bawah |
| s3 Masalah | 27–60 | angka 8,3‰ berubah jadi 1,81 juta → segitiga pasien/keluarga/fisioterapis dengan sambungan putus | tiga masalah |
| s4 Solusi | 60–80 | sambungan segitiga menutup jadi siklus, MOVA di tengah | siklus + "AI membantu, fisioterapis memutuskan" |
| s5 Latihan | 80–97 | manekin 3D: overhead (samping) → forward-back (samping) → side-to-side (depan) | nama latihan + posisi kamera |
| s6 AI | 97–147 | 33 titik di atas manekin → badan condong (coral) → alur keputusan → paket data ke GPT-6 Luna | tiga lapis |
| s7 Walkthrough | 147–215 | dashboard desktop + aplikasi smartphone, kursor, layar E4 berisi manekin 3D | kode layar D/A/E |
| s8 Kelayakan | 215–240 | komponen menumpuk → baris gerbang evaluasi → garis waktu pilot | batas lulus |
| s9 Bisnis | 240–268 | alur B2B2C → tingkat harga → grafik titik impas → corong TAM/SAM/SOM | Rp, titik impas 3 |
| s10 Penutup | 268–278 | manekin 3D selesai repetisi → logo MOVA dirakit (figur, titik landmark, cincin) | kalimat penutup + tagline |
