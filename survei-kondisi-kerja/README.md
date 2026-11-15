# Survei Kondisi Kerja: Rutinitas dan Tuntutan Improvement

Survei anonim interaktif (±5 menit) untuk tugas Leadership and Organizational Behavior, MBA Universitas Gadjah Mada. Setelah mengisi, responden langsung melihat zona kerjanya: Autopilot, Treadmill, Sepi, atau Tumbuh.

- `index.html`: halaman survei, di-host GitHub Pages.
- Penyimpanan: Supabase (tabel `responses` dan `emails`, akses publik hanya INSERT lewat RLS).

## Sebelum disebar
- Skala stres (q9) memakai adaptasi PSS-4 (Cohen dkk., 1983) dengan terjemahan sementara dan periode disesuaikan. Cari versi Indonesia tervalidasi dan izin pakainya. Item q9_2 dan q9_3 berbunyi positif: balik skor (4 - jawaban) sebelum dijumlahkan.
- Isi `CONFIG.KANAL_HASIL` dan `CONFIG.TANGGAL_HASIL`.
- Pilot ke beberapa orang dan ukur durasinya.

Catatan: anon/publishable key memang untuk dipasang di halaman publik. Jangan pernah memasang service_role key di repo ini.
