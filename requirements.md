# WEBSITE REDESIGN REQUIREMENTS

## Ahmad Syahid Personal Portfolio

**Website:** https://www.myporto-ahmad.my.id/  
**Nama:** Ahmad Syahid  
**Design Direction:** Warm Editorial Technology  
**Prioritas:** Professional UI/UX, distinctive layout, SEO, accessibility, dan web performance.

---

## 1. PROJECT OBJECTIVE

Lakukan penyempurnaan desain pada website portofolio Ahmad Syahid yang sudah tersedia.

Website saat ini sudah memiliki konten dan struktur yang cukup baik. Karena itu, jangan membangun ulang semuanya secara membabi buta. Pertahankan informasi, identitas, aset, dan fitur yang sudah berjalan. Fokus utama adalah meningkatkan kualitas visual, komposisi layout, konsistensi warna, hierarki tipografi, dan pengalaman pengguna.

Hasil akhirnya harus terlihat seperti portofolio personal seorang profesional di bidang teknologi yang benar-benar dirancang dengan perhatian terhadap detail.

Website harus memiliki karakter visual yang kuat, tetapi tetap profesional, bersih, elegan, mudah dibaca, dan tidak berlebihan.

**Prinsip utama: Less decoration, more design intention.**

## 2. DESIGN DIRECTION

Gunakan konsep **Warm Editorial Technology**.

Gabungkan karakter berikut:

- Editorial design: tipografi kuat, whitespace luas, komposisi asimetris, dan hierarki informasi yang jelas.
- Modern technology: detail visual yang terinspirasi dari interface digital, grid, garis pemisah, numbering, dan label informasi.
- Warm minimalism: penggunaan warna cream, peach, dan coral secara terukur.
- Professional portfolio: informasi pengalaman, proyek, pendidikan, dan pencapaian menjadi fokus utama.

Hindari kesan template website hasil generator AI. Desain harus mempunyai ciri khas, bukan sekadar menggabungkan komponen populer.

### Hal yang harus dihindari

- Gradient warna yang memenuhi seluruh halaman.
- Background dengan banyak glowing blobs, orb, atau bentuk abstrak tidak bermakna.
- Glassmorphism berlebihan.
- Terlalu banyak floating elements.
- Semua konten dimasukkan ke dalam card dengan bentuk yang sama.
- Border radius yang terlalu besar dan monoton.
- Ikon dekoratif yang tidak mempunyai fungsi.
- Animasi scroll yang berlebihan.
- Efek parallax yang tidak diperlukan.
- Penggunaan warna merah pada semua elemen.
- Typography yang terlalu futuristik dan sulit dibaca.
- Tampilan yang terlalu mirip landing page template AI.

Kreativitas diperbolehkan, tetapi setiap elemen visual harus mempunyai alasan desain yang jelas.

## 3. COLOR SYSTEM

Gunakan empat warna utama berikut sebagai identitas visual website.

### Primary palette

- `#FFEDCE` - Warm Cream
- `#FFC193` - Soft Peach
- `#FF8383` - Coral
- `#FF3737` - Vivid Red

Nilai RGB:

- `rgb(255, 237, 206)`
- `rgb(255, 193, 147)`
- `rgb(255, 131, 131)`
- `rgb(255, 55, 55)`

### Supporting palette

Gunakan warna pendukung untuk menjaga keterbacaan dan memberikan kedalaman visual.

- `#FFF9F1` - Main background, warm off-white.
- `#FFFFFF` - Clean surface.
- `#292321` - Primary text, deep warm charcoal.
- `#685B54` - Secondary text.
- `#E9DCCE` - Soft border dan divider.
- `#F7E6D4` - Subtle surface variation.
- `#342A27` - Dark section dan footer.

### Aturan penggunaan warna

1. Gunakan `#FFF9F1` atau `#FFEDCE` sebagai latar utama.
2. Gunakan `#FFC193` untuk secondary surface, highlight kecil, dan elemen pendukung.
3. Gunakan `#FF8383` untuk aksen visual, status, dan penanda section.
4. Gunakan `#FF3737` sebagai warna aksen paling kuat, khusus untuk CTA, active state, atau detail yang memang perlu menarik perhatian.
5. Gunakan warna gelap untuk teks utama agar keterbacaan tetap tinggi.
6. Jangan menggunakan keempat warna utama dalam satu gradient besar.
7. Jangan membuat setiap section memiliki warna background yang berbeda secara acak.
8. Pastikan kontras teks dan background memenuhi standar aksesibilitas.

Warna harus terasa menyatu, bukan seperti empat warna yang sedang berebut perhatian.

Buat CSS variables atau design tokens agar penggunaan warna konsisten di seluruh halaman.

## 4. LAYOUT AND VISUAL REQUIREMENTS

Jangan menggunakan satu pola layout untuk semua section.

Buat variasi komposisi yang tetap konsisten secara visual. Gunakan grid, editorial alignment, typography scale, spacing, dan visual hierarchy.

### A. Navigation

Buat navigasi yang minimal, elegan, dan mudah digunakan.

Menu utama:

- Home
- Tentang
- Pendidikan
- Pengalaman
- Prestasi
- Proyek
- Kontak

Persyaratan:

- Sticky navigation diperbolehkan selama tidak mengganggu konten.
- Gunakan active state yang halus dan jelas.
- Navigasi desktop dan mobile harus sama-sama nyaman.
- Hindari navbar yang terlalu tinggi atau terlalu banyak dekorasi.
- Gunakan smooth scrolling dengan memperhatikan reduced motion.

### B. Hero Section

Hero adalah bagian pertama yang menentukan kesan pengunjung.

Informasi utama:

**Ahmad Syahid**

Informatics Fresh Graduate - UIN Alauddin Makassar.

Web developer, data analyst, dan database enthusiast yang berfokus pada pengembangan berbasis riset, optimasi alur kerja digital, serta pengelolaan proyek skala kecil hingga menengah.

Buat hero dengan komposisi editorial asimetris, bukan layout template yang hanya menampilkan teks di tengah dan foto di sebelah kanan.

Eksplorasi:

- Typography berukuran besar dengan hierarchy yang kuat.
- Foto profil sebagai elemen utama yang terintegrasi dengan layout.
- Small metadata seperti lokasi, bidang keahlian, atau status profesional.
- CTA yang jelas untuk melihat proyek dan menghubungi Ahmad.
- Detail numbering atau garis tipis sebagai elemen editorial.

Pastikan foto profil tetap menjadi fokus dan tidak tertutup dekorasi.

### C. About Section

Tampilkan informasi tentang Ahmad Syahid dengan pendekatan editorial.

Pertahankan deskripsi profil yang sudah tersedia.

Tampilkan tiga fokus keahlian:

- Web Developer
- Data Analyst
- Database Expert

Jangan menggunakan tiga card identik yang hanya berisi ikon dan deskripsi singkat.

Gunakan komposisi yang lebih menarik seperti tiga kolom editorial, daftar bernomor, atau kombinasi teks dan garis pemisah.

### D. Education Section

Tampilkan riwayat pendidikan dengan layout timeline atau editorial information block.

Informasi yang tersedia:

Universitas Islam Negeri Alauddin Makassar  
2022 - 2026  
Fakultas Sains dan Teknologi, Jurusan Teknik Informatika.  
IPK yang saat ini tercantum pada website: 3.72 dari skala 4.00.

Buat informasi institusi, periode, jurusan, dan IPK mudah ditemukan.

Jangan membuat grafik statistik atau persentase kemampuan yang tidak mempunyai dasar data.

### E. Experience Section

Pertahankan pembagian pengalaman kampus dan pengalaman kerja.

Gunakan timeline vertikal atau layout editorial dengan tahun dan periode sebagai penanda visual.

Pastikan jabatan, organisasi, tanggung jawab, dan deskripsi pengalaman tidak hilang.

Buat pengalaman kerja yang lebih mudah dipindai menggunakan typography, subheading, dan spacing yang baik.

Jangan memasukkan seluruh informasi ke dalam card yang terlalu padat.

### F. Training and Certifications

Tampilkan pelatihan dan sertifikasi dengan pendekatan visual yang lebih kuat.

Pertahankan informasi:

- Coding Camp - DBS Foundation.
- VSGA - Associate Data Scientist.
- Kursus Bahasa Inggris - Brilliant English Course Pare.
- Dokumentasi sertifikat yang telah tersedia.

Gunakan gambar sertifikat atau dokumentasi yang sudah ada.

Buat layout yang menyerupai editorial showcase atau gallery profesional.

Pastikan gambar dapat dilihat dengan jelas, tidak terpotong sembarangan, dan mempunyai rasio gambar yang konsisten sesuai kebutuhan.

### G. Achievements Section

Pertahankan seluruh informasi prestasi:

- Silver Medal - IFLC.
- Gold Medal - International Student Summit.
- Silver Medal - Mini Hackathon.
- Best Member - Google Developers Groups UINAM.

Buat desain penghargaan yang lebih ekspresif tetapi tidak berlebihan.

Gunakan variasi ukuran visual untuk membedakan pencapaian utama dan pencapaian lainnya.

Jangan menggunakan efek emas, cahaya, atau gradient berlebihan hanya untuk memberikan kesan penghargaan.

### H. Projects Section

Bagian proyek harus menjadi salah satu bagian terkuat dari portofolio.

Pertahankan seluruh proyek yang tersedia:

1. Website Sukma.
2. Otomatisasi Antrian Klinik.
3. Automation SME Branding.
4. Automation SME Branding - Lanjutan.
5. U-SMART Apps.

Gunakan layout project showcase dengan ukuran dan komposisi yang bervariasi.

Contoh pendekatan:

- Satu proyek unggulan dengan visual lebih besar.
- Dua proyek menggunakan grid dua kolom.
- Proyek berikutnya menggunakan susunan visual yang berbeda.
- Informasi proyek meliputi nomor proyek, nama, deskripsi, dan tautan.

Prioritaskan screenshot proyek asli yang sudah tersedia.

Jangan mengganti screenshot proyek dengan ilustrasi abstrak atau gambar hasil AI.

Setiap tombol proyek wajib menuju URL yang benar. Periksa seluruh external link sebelum melakukan perubahan.

### I. Contact Section

Buat bagian kontak yang terasa seperti penutup editorial yang kuat.

Pertahankan informasi kontak yang tersedia di website, termasuk email, LinkedIn, telepon, dan alamat.

Gunakan background gelap `#342A27` atau kombinasi cream dan coral sebagai penutup visual.

Tampilkan CTA yang jelas dan mudah ditemukan.

Hindari layout kontak yang hanya berisi empat card kecil dengan ikon generik.

### J. Footer

Gunakan footer sederhana, profesional, dan konsisten dengan identitas website.

Pertahankan identitas Ahmad Syahid, navigasi penting, serta informasi hak cipta.

Tambahkan tombol kembali ke atas dengan ukuran dan posisi yang proporsional.

## 5. TYPOGRAPHY AND DESIGN DETAILS

Gunakan maksimal dua keluarga font.

Prioritaskan font sans-serif modern yang mudah dibaca seperti Manrope atau DM Sans, terutama apabila font tersebut sudah tersedia pada project.

Gunakan:

- Display typography untuk heading utama.
- Font weight yang tepat untuk membentuk hierarchy.
- Body text dengan line-height nyaman.
- Small uppercase labels untuk metadata atau kategori.
- Monospace hanya sebagai aksen kecil untuk numbering atau kode informasi.

Gunakan ukuran font yang konsisten dan responsif.

Hindari teks terlalu kecil, huruf kapital berlebihan, dan typography yang terlalu dekoratif.

Perhatikan detail seperti:

- Spacing antarseksi.
- Konsistensi alignment.
- Divider dan border tipis.
- Hover state.
- Focus state.
- Button shape.
- Image crop.
- Grid rhythm.
- Section numbering.

Detail kecil harus membuat desain terasa matang tanpa membuat halaman menjadi ramai.

## 6. IMAGE AND WEBP ASSET REQUIREMENTS

Ini merupakan ketentuan penting.

Lakukan audit terlebih dahulu terhadap semua aset gambar yang sudah tersedia di repository.

Periksa folder seperti:

- `public`
- `assets`
- `images`
- `static`
- Folder gambar lain yang digunakan project.

**Prioritaskan file `.webp` yang sudah tersedia.**

Aturan:

1. Jika tersedia gambar dengan nama yang sama dalam format `.webp` dan `.jpg`, gunakan `.webp`.
2. Jangan menggunakan `.jpg` atau `.jpeg` apabila tersedia versi `.webp` yang sesuai.
3. Jangan mengganti path gambar secara asal tanpa memastikan file tersebut benar-benar tersedia.
4. Jangan menghapus aset lama yang masih digunakan oleh halaman lain.
5. Jangan membuat gambar AI baru untuk menggantikan foto profil, dokumentasi, sertifikat, atau screenshot proyek asli.
6. Pertahankan kualitas dan komposisi gambar.
7. Gunakan `object-fit` dan `object-position` sesuai karakter masing-masing gambar.
8. Tetapkan `width` dan `height` atau `aspect-ratio` untuk mencegah layout shift.
9. Gunakan lazy loading untuk gambar yang berada di bawah fold.
10. Jangan menggunakan lazy loading pada gambar utama yang menjadi Largest Contentful Paint.

Periksa seluruh pemanggilan gambar di HTML, CSS, JavaScript, maupun komponen framework yang digunakan.

Pastikan semua path gambar valid dan tidak menghasilkan broken image.

Jika ada gambar yang belum memiliki versi WebP, jangan mengasumsikan bahwa versi WebP-nya tersedia.

## 7. RESPONSIVE DESIGN

Website harus optimal pada:

- Desktop besar.
- Laptop.
- Tablet.
- Smartphone.

Persyaratan:

- Tidak ada horizontal overflow.
- Grid berubah secara natural sesuai ukuran layar.
- Foto profil tidak kehilangan proporsi.
- Heading tidak memenuhi layar secara berlebihan.
- Navigasi mobile mudah digunakan.
- Tombol memiliki ukuran area sentuh yang nyaman.
- Jarak antarelemen tetap konsisten.
- Timeline dan project gallery harus tetap nyaman dibaca pada layar kecil.

Jangan hanya mengecilkan tampilan desktop untuk mendapatkan versi mobile. Susun ulang komposisinya sesuai kebutuhan setiap breakpoint.

## 8. MICRO-INTERACTION AND ANIMATION

Gunakan animasi secara selektif.

Animasi yang diperbolehkan:

- Subtle fade atau reveal pada elemen penting.
- Transisi hover pada tombol dan tautan.
- Perubahan warna active navigation.
- Transisi ringan pada project image.
- Animasi kecil pada elemen interaktif.

Ketentuan:

- Durasi animasi tetap singkat dan natural.
- Jangan membuat semua section bergerak ketika halaman di-scroll.
- Hindari animasi berulang tanpa tujuan.
- Jangan mengorbankan performa untuk efek visual.
- Implementasikan `prefers-reduced-motion`.

Desain yang bagus harus tetap terlihat bagus meskipun seluruh animasi dimatikan.

## 9. SEO REQUIREMENTS

Optimalkan website agar mudah dipahami pengguna dan mesin pencari.

### Metadata

Gunakan title yang relevan, misalnya:

`Ahmad Syahid | Portfolio Web Developer & Data Analyst`

Buat meta description yang natural dan menjelaskan identitas profesional Ahmad Syahid.

Tambahkan:

- Meta title.
- Meta description.
- Canonical URL: `https://www.myporto-ahmad.my.id/`
- Open Graph title.
- Open Graph description.
- Open Graph image.
- Twitter Card metadata.
- Favicon.
- HTML language `id`.

### Semantic HTML

Gunakan struktur HTML yang benar:

- Satu H1 utama.
- H2 untuk heading setiap section.
- H3 untuk subbagian.
- Semantic landmarks seperti `header`, `nav`, `main`, `section`, dan `footer`.
- Tautan yang memiliki label deskriptif.
- Alt text yang menjelaskan isi gambar.

Jangan menggunakan heading hanya untuk mendapatkan ukuran font tertentu.

### Structured Data

Implementasikan JSON-LD yang relevan, misalnya:

- `Person`
- `WebSite`

Gunakan hanya informasi yang benar-benar tersedia dan telah terverifikasi.

Jangan membuat data pekerjaan, penghargaan, rating, atau identitas tambahan yang tidak ada pada sumber.

### Technical SEO

Periksa dan optimalkan:

- `robots.txt`
- `sitemap.xml`
- Canonical URL.
- Internal anchor links.
- External links.
- Image alt text.
- Crawlability.
- Indexability.
- Open Graph preview.

Jangan menjanjikan peringkat pertama Google. Fokus pada implementasi teknis dan kualitas konten yang benar.

## 10. PERFORMANCE REQUIREMENTS

Performa merupakan prioritas, bukan pekerjaan tambahan setelah desain selesai.

Optimalkan:

- Image loading.
- Image sizing.
- Font loading.
- CSS delivery.
- JavaScript execution.
- DOM complexity.
- Asset caching.
- Layout stability.
- Unnecessary third-party scripts.

Gunakan strategi berikut:

1. Prioritaskan WebP yang sudah tersedia.
2. Gunakan responsive image apabila diperlukan.
3. Hindari library tambahan yang tidak mempunyai manfaat nyata.
4. Hindari JavaScript untuk efek yang dapat diselesaikan dengan CSS.
5. Gunakan font lokal jika sudah tersedia.
6. Jangan memuat banyak variasi font.
7. Hindari animasi yang membebani browser.
8. Gunakan `defer` atau strategi pemuatan script yang sesuai.
9. Pastikan gambar memiliki dimensi yang jelas.
10. Jangan memuat seluruh gambar sekaligus apabila tidak diperlukan.

Target Core Web Vitals pada persentil ke-75:

- LCP: maksimal 2.5 detik.
- INP: maksimal 200 ms.
- CLS: maksimal 0.1.

Usahakan skor Lighthouse minimal 90 untuk Performance, Accessibility, Best Practices, dan SEO, tetapi jangan memalsukan hasil audit atau mengorbankan fungsi hanya demi skor.

## 11. ACCESSIBILITY

Pastikan website dapat digunakan oleh berbagai pengguna.

- Semua menu dapat diakses dengan keyboard.
- Tampilkan focus indicator yang jelas.
- Gunakan contrast ratio yang memadai.
- Gunakan alt text yang deskriptif.
- Jangan mengandalkan warna saja untuk menunjukkan status.
- Gunakan label yang jelas pada tombol.
- Pastikan struktur heading logis.
- Sediakan skip navigation link jika relevan.
- Hormati preferensi reduced motion.

## 12. DEVELOPMENT RULES

Sebelum melakukan perubahan:

1. Periksa seluruh struktur repository.
2. Identifikasi framework dan teknologi yang digunakan.
3. Periksa `package.json` atau konfigurasi project.
4. Periksa stylesheet dan design tokens yang sudah ada.
5. Periksa semua aset gambar, khususnya file WebP.
6. Identifikasi komponen dan fitur yang masih digunakan.
7. Pahami cara website di-build dan di-deploy.

Jangan mengganti framework atau melakukan migrasi teknologi hanya demi mendapatkan tampilan baru.

Pertahankan struktur project selama masih layak.

Jangan:

- Menghapus konten yang sudah ada.
- Mengarang informasi baru.
- Mengubah data pribadi atau riwayat pendidikan tanpa sumber.
- Mengganti URL proyek tanpa verifikasi.
- Memasang dependency yang tidak diperlukan.
- Menghapus fitur yang masih berfungsi.
- Menggunakan gambar placeholder ketika aset asli tersedia.
- Membuat desain baru yang mengganggu identitas website.

Jika perlu melakukan refactoring, lakukan secara terukur dan tetap jaga kompatibilitas.

## 13. FINAL QUALITY CHECK

Sebelum menyelesaikan pekerjaan, lakukan pemeriksaan menyeluruh.

### Visual review

- Palet warna diterapkan secara konsisten.
- Layout tidak monoton.
- Tidak ada elemen dekoratif yang tidak perlu.
- Tipografi profesional.
- Semua section memiliki karakter masing-masing.
- Desain tetap terasa satu kesatuan.

### Content review

- Semua informasi utama tetap ada.
- Tidak ada kesalahan nama, angka, periode, atau jabatan.
- Seluruh project tetap tersedia.
- Tautan kontak dan proyek berfungsi.

### Asset review

- File WebP yang tersedia digunakan sebagai prioritas.
- Tidak ada broken image.
- Tidak ada gambar yang terpotong secara tidak wajar.
- Tidak ada penggunaan JPG ketika versi WebP yang sesuai tersedia.

### Technical review

- Build berhasil.
- Tidak ada error penting di browser console.
- Tidak ada horizontal overflow.
- Navigasi berfungsi.
- SEO metadata tersedia.
- Responsive berjalan dengan baik.
- Accessibility sudah diperiksa.
- Lighthouse sudah dijalankan jika tooling tersedia.

## 14. FINAL EXPECTATION

Hasil akhir harus memberikan kesan:

**Professional. Distinctive. Warm. Clean. Thoughtful.**

Ketika seseorang membuka portofolio Ahmad Syahid, mereka harus langsung memahami:

- Siapa Ahmad Syahid.
- Apa bidang keahliannya.
- Bagaimana pengalaman dan pencapaiannya.
- Apa saja proyek yang pernah dikerjakan.
- Bagaimana cara menghubunginya.

Jangan mengejar desain yang terlihat canggih hanya karena banyak efek visual.

Buat website yang kuat dari segi komposisi, tipografi, warna, informasi, dan detail implementasi.

**The goal is not to make the portfolio look generated. The goal is to make it look intentionally designed.**

Langsung implementasikan perubahan pada project yang tersedia. Setelah selesai, berikan ringkasan perubahan desain, daftar file penting yang diperbarui, hasil pengecekan build, serta catatan jika ada bagian yang belum dapat diselesaikan.

Rekomendasi visual tambahan
Agar hasilnya punya karakter yang lebih kuat, berikut gambaran arah visual yang saya sarankan:
Palet identitas
Warm Editorial

#FFEDCE
Warm Cream

#FFC193
Soft Peach

#FF8383
Coral

#FF3737
Vivid Red

Contoh pembagian warna
Aa
Main canvas
Latar halaman
Aa
Dark section
Kontak dan footer

Tiga keputusan desain yang menurut saya paling penting:

1. Jangan jadikan semua section sebagai kumpulan card. Gunakan timeline untuk pengalaman, editorial layout untuk pendidikan, dan project showcase untuk proyek. Variasi komposisi inilah yang membuat desain terasa lebih personal.
2. Merah adalah aksen, bukan warna dominan. Gunakan #FF3737 pada bagian yang perlu perhatian, sementara cream dan peach membangun suasana keseluruhan.
3. Tonjolkan karya asli. Dokumentasi, sertifikat, foto profil, dan screenshot proyek akan membuat portofolio jauh lebih meyakinkan dibanding dekorasi abstrak.
