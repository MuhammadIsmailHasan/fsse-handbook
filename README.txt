FSSE HANDBOOK — SALINAN LOKAL BESERTA MATERI

Sumber: https://fsse-handbook.revou.tech/
Diambil: 24 November 2026. Materi dan identitas RevoU tetap dipertahankan.

MENJALANKAN
1. Ekstrak ZIP.
2. Buka terminal di folder fsse-handbook-full.
3. Jalankan: bash run.sh
4. Buka http://127.0.0.1:8016 pada komputer tersebut.
   Alternatif port: PORT=8020 bash run.sh
Memerlukan Python 3. Tidak memerlukan npm install/build.

ISI
- Tampilan, silabus, teori, contoh kode, latihan, kuis, dan navigasi asli.
- Versi lokal langsung membuka silabus tanpa menghubungi layanan akun asli.
- 4 modul, 17 minggu, 85 topik, 1.086 langkah pembelajaran.
- 999 soal dalam 165 langkah kuis kode.
- 14 dokumen tugas/checkpoint dan 2 materi tambahan (23 langkah).
- Tombol Arsip Materi membuka katalog dan pencarian isi seluruh materi.
- dist/content/syllabus.json: silabus beserta seluruh langkah dan isi.
- dist/content/lectures/: 85 berkas materi per kuliah.
- dist/content/assignments/: tugas dalam format Markdown asli.
- dist/content/special-modules.json: kedua materi tambahan lengkap.
- dist/content/inventory.json: inventaris untuk memeriksa kelengkapan.

CAKUPAN DAN BATASAN
Seluruh data materi yang tertanam dalam build frontend yang tersedia saat
pengambilan telah disalin. Tidak ada akses atau pengambilan data server privat.
Database, akun, nilai, sesi, progres di server, dan kiriman tugas tidak disalin.
Tautan rujukan eksternal dan situs pihak ketiga tidak diarsipkan.
Pembacaan materi dan navigasi berjalan lokal; sebagian editor dan runtime
Python/Monaco masih memuat dependensi CDN sehingga memerlukan internet.
Ini adaptasi hasil build, bukan source code React/TypeScript asli.
Pengubahan hanya berlaku pada salinan lokal; situs sumber tidak diubah.

EKSTRAKSI
tools/extract.cjs mengekstrak data literal dari bundle pada salinan awal,
memeriksa ketercakupan seluruh kuliah dalam silabus, dan menyesuaikan shell
aplikasi lokal. Membutuhkan Node.js dan Acorn untuk menjalankan ulang ekstraksi.
Node/Acorn tidak diperlukan untuk membaca handbook hasilnya.
