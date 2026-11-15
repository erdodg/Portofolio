# Survei Kondisi Kerja: Rutinitas dan Tuntutan Improvement

Survei anonim interaktif (±5 menit) untuk tugas Leadership and Organizational Behavior, MBA Universitas Gadjah Mada. Setelah mengisi, responden langsung melihat zona kerjanya: Autopilot, Treadmill, Sepi, atau Tumbuh.

- `index.html`: halaman survei, di-host GitHub Pages.
- Penyimpanan: Supabase (tabel `responses` dan `emails`, akses publik hanya INSERT lewat RLS).

## Sebelum disebar
- Ganti `CONFIG.STRES_ITEMS` dan `CONFIG.STRES_SKALA` dengan skala stres tervalidasi versi Indonesia.
- Isi `CONFIG.KANAL_HASIL` dan `CONFIG.TANGGAL_HASIL`.
- Pilot ke beberapa orang dan ukur durasinya.

Catatan: anon/publishable key memang untuk dipasang di halaman publik. Jangan pernah memasang service_role key di repo ini.
