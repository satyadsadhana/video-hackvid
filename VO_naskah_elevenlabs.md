# Naskah Narasi untuk ElevenLabs — MOVA (versi 3, "Satu Repetisi")

Isinya sama dengan kolom "Narasi" di `Rancangan_Video_MOVA_v3.md`. Bedanya, angka, simbol, dan singkatan ditulis seperti diucapkan supaya suara sintetis tidak salah baca. Salin **teks di dalam kotak** apa adanya ke ElevenLabs.

## Pengaturan yang disarankan

- **Suara:** satu suara untuk semua file. Pilih yang hangat, tenang, dan jelas berbahasa Indonesia. Gaya bercerita, bukan gaya iklan.
- **Model:** multibahasa terbaru di akunmu.
- **Uji dulu `s6b`** (paling padat). Kalau "MediaPipe", "Random Forest", atau "GPT-6 Luna" terdengar aneh, pakai ejaan alternatif di tabel bawah.
- **Simpan** sebagai `s1.mp3`, `s2.mp3`, `s3.mp3`, `s4.mp3`, `s5.mp3`, `s6a.mp3`, `s6b.mp3`, `s7.mp3`, `s8.mp3`, `s9.mp3`, `s10.mp3` di `VIDEO/mova-video/assets/vo/`. Totalnya 11 file.
- **Kunci API** simpan sendiri (misalnya variabel lingkungan), jangan ditempel ke file proyek.
- **Target total ±4 menit 25 detik.** Kalau lebih dari 4:45, beri tahu saya. Yang dipangkas lebih dulu adalah kalimat penunjang di `s3` dan `s8`.
- **Jeda:** titik di naskah berarti jeda pendek. Pada kalimat "Lalu, siapa yang tahu?" (s1) dan "Jadi, siapa yang tahu?" (s7), biarkan ada jeda sebelum "siapa".

| Tulisan | Kalau salah ucap, coba |
|---|---|
| MOVA | dikirim ke ElevenLabs sebagai "Muva" supaya terdengar "moo-va" (lihat SAY di tools/vo_generate.py) |
| MediaPipe | Media Paip |
| Random Forest | Rendem Forest |
| GPT-6 Luna | ji pi ti enam Luna |
| F1 | ef satu |
| B2B2C | bi tu bi tu si |
| skeleton replay | skeleton ri-plei |
| because moving shapes your life | (biarkan, bahasa Inggris) |

---

### s1 — Repetisi ke-7 (±17 dtk)
```
Pak Budi, lima puluh delapan tahun, sedang menjalani rehabilitasi di rumah setelah terkena stroke. Kamis pagi pukul delapan lewat dua belas, ia sedang latihan bersama pendampingnya. Di repetisi ketujuh, badannya condong empat belas derajat. Pendampingnya tidak sadar, dan fisioterapisnya sedang di klinik. Lalu, siapa yang tahu?
```

### s2 — Tim (±9 dtk)
```
Halo! Ini anggota tim kami, Terserah Kakak, dari Universitas Airlangga. Kami membawa MOVA, pendamping latihan pascastroke di rumah.
```

### s3 — Celah di antara sesi (±31 dtk)
```
Pak Budi tidak sendirian, karena prevalensi stroke di Indonesia mencapai delapan koma tiga per seribu penduduk usia lima belas tahun ke atas. Rehabilitasi terbukti membantu, tapi sebagian besar waktunya justru dihabiskan di rumah, di luar sesi fisioterapi.
Dari wawancara dengan fisioterapis dan caregiver, ada tiga celah. Pasien kadang melewatkan jadwal atau mengurangi repetisi. Keluarga belum tentu paham cara mengoreksi gerakan. Dan video latihan yang dikirim harus diperiksa manual, tanpa umpan balik saat berlatih.
```

### s4 — Siklus MOVA (±17 dtk)
```
MOVA menutup celah itu, dan disediakan lewat klinik. Fisioterapis menetapkan program, lalu di rumah, kamera smartphone memantau gerakan dan memberi umpan balik suara. Hasilnya kembali ke fisioterapis untuk menyesuaikan program, karena keputusan klinis tetap di tangan fisioterapis.
```

### s5 — Andi menyiapkan (±29 dtk)
```
Begini alurnya: Andi, fisioterapis Pak Budi, membuat kode undangan sekali pakai. Pak Budi memasukkan kode itu di aplikasinya, dan mereka terhubung. Andi lalu mengatur tiga latihan menjangkau, dengan kedua tangan digenggam: ke atas, ke depan, dan ke samping, supaya lengan yang sehat membantu sisi yang lemah. Target ke atas dibatasi sembilan puluh derajat, dan ambang badan condong ditetapkan sepuluh derajat.
```

### s6a — Pak Budi berlatih (±24 dtk)
```
Di rumah, Pak Budi menekan Mulai Latihan lalu menjawab cek keamanan. Kalau ada keluhan, latihan langsung dihentikan dan Andi diberi tahu. Panduan suara membantu memasang smartphone, sampai seluruh tubuh terlihat. Selama latihan, MOVA menghitung repetisi dan memberi isyarat suara pendek, paling banyak sekali per repetisi, misalnya "turunkan bahu sedikit".
```

### s6b — Menyelam ke kamera: cara kerja AI (±48 dtk)
```
Sekarang, kita masuk ke kameranya. MediaPipe menandai tiga puluh tiga titik tubuh, lalu rumus geometri menghitung sudut, jangkauan, dan repetisi.
Di repetisi ketujuh, jangkauannya nol koma delapan enam panjang lengan, tapi badannya condong empat belas derajat, melewati ambang sepuluh derajat.
Pada latihan ini, badan condong dan bahu terangkat sering tertukar, jadi tim melatih dua pengklasifikasi Random Forest. Model dipakai hanya kalau skor F1-nya mengalahkan aturan, dan suara koreksi baru keluar kalau presisinya minimal nol koma delapan. Kalau ragu, MOVA memilih diam dan hanya menandai repetisi itu.
Semua ini terjadi di smartphone, dan videonya tidak pernah keluar. Yang dikirim hanya angka dan titik tubuh dari repetisi yang perlu ditinjau. Di server, GPT-6 Luna merangkumnya untuk Andi tanpa membuat diagnosis dan tanpa mengubah program.
```

### s7 — Repetisi 7 sampai ke Andi (±33 dtk)
```
Di klinik, Andi melihat daftar pasien apa adanya, termasuk keluhan minggu ini. Kartu Pak Budi menampilkan ringkasan, hari latihan, dan grafik sudutnya. Lalu, di detail sesi, Andi memutar repetisi ketujuh tadi sebagai skeleton replay. Yang tersimpan hanya titik tubuh, dan datanya dihapus setelah tiga puluh hari.
Jadi, siapa yang tahu? Sekarang, MOVA dan Andi sama-sama tahu. Dari sini, Andi yang memutuskan dan menyesuaikan program Pak Budi.
```

### s8 — Layak dibangun (±22 dtk)
```
Lalu, apakah MOVA layak dibangun? Hampir semua komponennya sudah tersedia, jadi di Hacking Day, tim fokus merangkai dan menguji satu siklus ini. Setiap klaim punya batas lulus yang ditetapkan sebelum diuji. Data awal dari empat anggota sehat baru membuktikan kelayakan teknis, lalu MOVA diuji lewat pilot tiga bulan di satu klinik mitra.
```

### s9 — Layak dijalankan (±25 dtk)
```
Model bisnisnya B2B2C: klinik berlangganan, pasien dan keluarga gratis. Paket menengah lima ratus ribu rupiah per bulan, setara dua sampai tiga sesi fisioterapi di rumah sakit swasta Surabaya. Biaya teknologinya sekitar satu juta rupiah per bulan, jadi titik impas tercapai di tiga klinik. Target tiga tahun: dua puluh klinik di Surabaya, sekitar tiga ratus pasien yang latihannya terpantau.
```

### s10 — Repetisi ke-8 (±9 dtk, lalu hening 3 dtk)
```
Di repetisi kedelapan, badan Pak Budi sudah tegak. MOVA tidak menggantikan fisioterapis, tapi memastikan latihan di rumah tetap terpantau. MOVA, because moving shapes your life.
```
