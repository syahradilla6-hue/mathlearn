MATHLEARN - PROYEK IMPLEMENTASI UTS
Website Pembelajaran Matematika untuk Siswa SMA

ISI FOLDER
1. index.html  : halaman Beranda sesuai wireframe Tugas 2.
2. materi.html : halaman Materi dengan sidebar, kartu topik, dan uraian materi.
3. latihan.html: halaman Latihan Soal dan Evaluasi.
4. style.css   : seluruh desain dan tata letak (CSS eksternal).
5. script.js   : navigasi responsif, pencarian topik, kuis, skor, timer, dan pembahasan.

CARA MENJALANKAN DI VISUAL STUDIO CODE
1. Ekstrak file ZIP terlebih dahulu.
2. Buka Visual Studio Code.
3. Pilih File > Open Folder.
4. Pilih folder MathLearn_UTS.
5. Pastikan index.html, materi.html, latihan.html, style.css, dan script.js berada dalam folder yang sama.
6. Buka index.html, klik kanan, lalu pilih Open with Live Server.
   Jika Live Server belum tersedia, instal ekstensi "Live Server" melalui menu Extensions.
7. Uji semua menu: Beranda, Materi, Latihan, Evaluasi, Tentang, dan Bantuan.
8. Coba tombol Pelajari pada setiap kartu materi.
9. Kerjakan kuis sampai selesai untuk menguji nilai dan pembahasan.

KESESUAIAN DENGAN WIREFRAME TUGAS 2
- Beranda: logo/nama MathLearn, menu navigasi, judul dan pengantar, tombol Mulai Belajar, empat kartu materi.
- Halaman Materi: navigasi utama, sidebar Daftar Materi, judul Materi Pembelajaran, empat kartu topik, tombol Pelajari, uraian materi.
- Halaman Latihan: navigasi, judul Latihan Soal, pertanyaan, pilihan ganda, tombol Cek Jawaban, skor, daftar status soal, dan hasil evaluasi.
- Sitemap: Beranda terhubung ke Materi, Latihan, Evaluasi, Tentang, dan Bantuan.
- Penambahan yang mendukung tujuan pembelajaran: pencarian topik, rangkuman, contoh penyelesaian, pembahasan jawaban, dan tampilan responsif.

MATERI
Empat materi yang disediakan:
1. Aljabar: pengertian, unsur bentuk aljabar, operasi, rumus, contoh, rangkuman.
2. Fungsi: relasi, domain, kodomain, range, notasi fungsi, contoh, rangkuman.
3. Trigonometri: sisi segitiga, sin, cos, tan, tabel sudut istimewa, contoh, rangkuman.
4. Statistika: pengertian, mean, median, modus, langkah mengolah data, contoh, rangkuman.

FITUR LATIHAN
- 10 soal pilihan ganda: 3 Aljabar, 2 Fungsi, 2 Trigonometri, 3 Statistika.
- Setiap jawaban benar bernilai 10 poin.
- Pengguna menjawab secara berurutan; tidak ada tombol kembali ke soal sebelumnya.
- Tombol Cek Jawaban memeriksa jawaban dan menampilkan umpan balik.
- Hasil akhir menampilkan skor 0-100 dan pembahasan setiap soal.
- Tersedia waktu latihan 15 menit. Jika waktu habis, hasil dari jawaban yang sudah diperiksa akan ditampilkan.
- Tombol Ulangi Latihan mengatur ulang kuis.

CATATAN TEKNIS
- HTML membentuk struktur dan isi halaman.
- CSS eksternal mengatur warna, tipografi, jarak, ukuran, posisi, layout, dan responsivitas.
- JavaScript dipakai untuk interaksi kuis dan navigasi menu. JavaScript bukan pengganti HTML/CSS.
- Website berjalan di browser tanpa database atau backend. Nilai kuis dihitung di browser dan tidak disimpan ke server.
- Google Fonts digunakan sebagai tambahan visual. Jika tidak ada internet, browser memakai font cadangan.

PANDUAN PRESENTASI 5 MENIT
1. Identitas dan tujuan (30 detik):
   "Website yang saya implementasikan bernama MathLearn, yaitu website pembelajaran matematika untuk siswa SMA. Tujuannya membantu siswa belajar mandiri melalui materi, contoh soal, latihan, dan evaluasi."

2. Wireframe dan alur (45 detik):
   "Saya menggunakan wireframe Tugas 2 sebagai acuan. Struktur utamanya terdiri dari Beranda, Materi, dan Latihan Soal. Sitemap juga menghubungkan Evaluasi, Tentang, dan Bantuan."

3. Demonstrasi website (1 menit 30 detik):
   Tampilkan Beranda, tekan Mulai Belajar, tunjukkan empat kartu materi dan uraian materi. Buka Latihan, jawab satu soal, tekan Cek Jawaban, lalu lanjutkan sampai hasil untuk menunjukkan nilai dan pembahasan.

4. Penjelasan HTML dan CSS (1 menit):
   "HTML saya gunakan untuk struktur semantik seperti header, nav, main, section, article, aside, form, dan footer. File style.css adalah CSS eksternal yang mengatur warna, font, jarak, grid, kartu, dan media query agar tampilan menyesuaikan ukuran layar."

5. Kesesuaian, kendala, dan solusi (45 detik):
   "Saya mempertahankan susunan utama wireframe: navigasi, bagian utama, kartu materi, daftar materi, pertanyaan, pilihan ganda, dan skor. Saya menambahkan halaman terpisah, pencarian, pembahasan, dan tampilan responsif agar fungsi pembelajaran lebih lengkap. Kendala yang mungkin muncul adalah path file atau tampilan pada layar kecil; solusinya memastikan semua file satu folder dan menguji dengan browser."

6. Penutup (30 detik):
   "Dengan MathLearn, siswa dapat memilih materi, membaca penjelasan dan contoh, mengerjakan latihan, serta melihat hasil evaluasi. Terima kasih."

CHECKLIST SEBELUM DIKUMPULKAN
[ ] Uji semua halaman di browser.
[ ] Pastikan CSS dan JavaScript terhubung.
[ ] Coba semua tautan navigasi dan tombol Pelajari.
[ ] Selesaikan kuis dan pastikan skor/pembahasan muncul.
[ ] Periksa tampilan desktop dan ponsel.
[ ] Sertakan file HTML dan CSS asli di dalam ZIP.
[ ] Ganti nama ZIP menjadi NIM_Nama_TUGAS UTS.zip sesuai instruksi dosen.
[ ] Unggah satu ZIP ke menu tugas/assignment EdLink dan pastikan status berhasil terkirim.

PENTING
Tidak ada cara yang dapat menjamin nilai 100 karena penilaian akhir ditentukan dosen. Proyek ini disusun untuk menargetkan deskripsi skor 4 (Sangat Baik) pada setiap kriteria rubrik. Pastikan kamu memahami kode dan dapat menjelaskan keputusan implementasinya saat presentasi.
