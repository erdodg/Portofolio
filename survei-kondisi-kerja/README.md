# Survei Kondisi Kerja: Rutinitas dan Tuntutan Improvement

Survei anonim interaktif (±5 menit) untuk tugas Leadership and Organizational Behavior, MBA Universitas Gadjah Mada. Setelah mengisi, responden langsung melihat zona kerjanya: Autopilot, Treadmill, Sepi, atau Tumbuh.

- `index.html`: halaman survei (GitHub Pages).
- `apps-script/Code.gs`: backend Google Apps Script yang menulis jawaban ke Google Sheet privat pemilik.

## Menghubungkan penyimpanan data

1. Buka https://script.google.com > New project, tempel `apps-script/Code.gs`.
2. Jalankan fungsi `setup` sekali. Link Sheet data privat muncul di Execution log.
3. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
4. Salin URL `/exec` ke `CONFIG.ENDPOINT` di `index.html`.

Selama `ENDPOINT` kosong, halaman berjalan dalam mode uji dan tidak menyimpan apa pun.

## Sebelum disebar

- Ganti `CONFIG.STRES_ITEMS` dan `CONFIG.STRES_SKALA` dengan skala stres tervalidasi versi Indonesia.
- Isi `CONFIG.KANAL_HASIL` dan `CONFIG.TANGGAL_HASIL`.
- Pilot ke beberapa orang dan ukur durasinya.

## Kolom data

| Kolom | Isi |
|---|---|
| `q1`–`q22` | Jawaban per pertanyaan; grid menjadi `q5_1`, `q5_2`, dst. (angka skala) |
| `q5_5` | Item terbalik (variasi tugas) |
| `q8_4` | Cek perhatian; jawaban benar = 4 |
| `skor_rutin`, `skor_tuntutan` | Rata-rata blok q5 (q5_1–q5_4 + q5_5 dibalik) dan q6 |
| `zona` | Zona yang ditampilkan ke responden (ambang titik tengah skala = 3) |
| `lolos_cek_perhatian`, `durasi_detik` | Untuk pembersihan data |

Email peminat hasil disimpan di tab terpisah, hanya dengan tanggal (tanpa jam), supaya tidak bisa dicocokkan dengan jawaban survei.

Zona pada halaman hasil adalah gambaran komunikasi untuk responden, bukan diagnosis. Analisis riset tetap memakai skor kontinu.
