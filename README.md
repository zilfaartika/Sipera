# SIPERA: Sistem Informasi Peminjaman Peralatan Kampus

> AXIS 2026 | Frontend Development Competition | GALAKSI 2026

**Kategori:** B – Organizational Management & Governance

**Tim:** Bismillah Sipera

**Perguruan Tinggi:** Universitas Islam Negeri Sultan Syarif Kasim Riau

**Status proyek:** Siap dinilai

## 1. Ringkasan Proyek

Peminjaman alat kampus melewati beberapa tahap, mulai dari cek stok, pengajuan, persetujuan, penyerahan, sampai pengembalian. Kalau tidak tercatat dalam satu alur, pengelola susah memantau peminjam, stok, jaminan, dan denda, sementara mahasiswa tidak tahu status pengajuannya.

SIPERA adalah aplikasi web untuk mahasiswa dan pengelola peralatan kampus. Mahasiswa bisa melihat stok, mengajukan peminjaman, dan memantau statusnya. Admin memproses pengajuan serta mencatat serah terima, jaminan, dan denda, sehingga peminjaman lebih tertib dan tercatat.

## 2. Kategori Studi Kasus

**Kategori terpilih:** B – Organizational Management & Governance. SIPERA menangani administrasi layanan peminjaman: pengajuan oleh mahasiswa, persetujuan oleh admin, dan pemantauan status. Persetujuan saat ini satu tingkat (admin).

## 3. Fitur Utama

| No. | Fitur | Peran pengguna | Keterangan |
| --- | --- | --- | --- |
| 1 | Navigasi ke fitur utama | Mahasiswa, admin | Menu sesuai peran |
| 2 | Pencarian dan penyaringan data | Mahasiswa, admin | Cari alat dan mahasiswa, saring status pengajuan |
| 3 | Pengajuan dan persetujuan peminjaman | Mahasiswa, admin | Ajukan alat, setujui atau tolak, pantau status |
| 4 | Pengambilan, pengembalian, jaminan, dan denda | Admin | Catat serah terima, kondisi alat, dan denda |
| 5 | Verifikasi wajah | Mahasiswa, admin | Pencocokan wajah saat pengambilan alat |

## 4. Teknologi yang Digunakan

- Teknologi frontend: HTML5, CSS3, JavaScript, face-api.js 0.22.2.
- Sumber data: data contoh, localStorage, dan Firebase Realtime Database.
- Hosting: Netlify.

## 5. Alur Pengguna

1. Mahasiswa login, membuka **Ajukan Peminjaman**, mengisi jadwal, alat, dan keperluan. Pengajuan berstatus **Menunggu Persetujuan**.
2. Admin membuka **Data Peminjaman** lalu menyetujui atau menolak.
3. Di **Pengambilan Alat**, admin memverifikasi identitas, mencatat jaminan, lalu menyerahkan alat. Status menjadi **Dipinjam**.
4. Di **Pengembalian Alat**, admin mencatat kondisi alat. Denda muncul jika terlambat, rusak, atau hilang.

Verifikasi wajah: daftarkan wajah di **Profil Saya**, lalu saat pengambilan admin klik **Buka kamera** dan **Verifikasi wajah** di browser yang sama.

## 6. Menjalankan Karya

Tidak perlu instalasi. Buka website yang sudah di-deploy, atau jalankan secara lokal:

```bash
cd sipera-lomba
python -m http.server 8000
```

Lalu buka `http://localhost:8000`. Internet diperlukan untuk library wajah, font, dan sinkronisasi data.

## 7. Pengujian Fungsional

| Skenario | Hasil yang diharapkan | Hasil aktual | Status |
| --- | --- | --- | --- |
| Buka menu utama | Halaman tujuan tampil | Halaman tampil sesuai menu | Lulus |
| Coba fitur utama | Pengajuan sampai denda tercatat | Status dan denda diperbarui | Lulus |
| Cari alat "kabel" | Hanya alat yang sesuai tampil | Kabel HDMI dan Kabel Roll tampil | Lulus |
| Navigasi papan ketik | Fokus dapat diikuti | Garis fokus terlihat di halaman login | Lulus |
| Tampilan mobile | Antarmuka responsif | Menu pindah ke atas, tabel digeser menyamping | Lulus |

## 8. Tautan Karya

- **Website:** https://siperaz.netlify.app/
- **Repository:** https://github.com/zilfaartika/Sipera
- **Video demo:** https://youtu.be/xpUWwYs6-lg
- **Dokumen ringkasan PDF:** Ringkasan_Karya_SIPERA_AXIS_2026.pdf

## 9. Akun Demonstrasi untuk Juri

Akun demonstrasi dikirim melalui kanal pengumpulan resmi panitia.

## 10. Tim Pengembang

- Alviqra Irvan Yudha (Ketua)
- Zilfa Artika

## 11. Lisensi dan Atribusi

- face-api.js: lisensi MIT.
- Plus Jakarta Sans (Google Fonts): SIL Open Font License.
- Firebase Realtime Database: layanan Google.
- Logo dan foto pada `assets/img`: [isi sumber atau pemiliknya].

---

**AXIS 2026**
*Where Innovation Meets Web Technology.*
