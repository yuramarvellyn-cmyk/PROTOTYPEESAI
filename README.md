# FISIKARA

**FISIKARA: Game Pembelajaran Fisika Adaptif Berbasis AI dan Konteks Nusantara untuk Mendeteksi Miskonsepsi Siswa**

> “Jelajahi Nusantara, Pahami Fisika dengan Caramu.”

FISIKARA adalah prototipe web interaktif untuk siswa sekolah menengah dan guru. Prototipe menggunakan mesin adaptif berbasis aturan (rule-based) sebagai simulasi AI diagnostik. Seluruh materi, soal, kunci, dan umpan balik berasal dari bank konten statis pada `src/data/content.js`; tidak ada materi fisika yang dibuat bebas oleh AI eksternal.

## Fitur utama

- Alur siswa lengkap: identitas, pre-test, pemetaan, tiga misi, post-test, dan hasil belajar.
- Jalur belajar Fondasi, Berkembang, atau Mahir berdasarkan skor pre-test.
- Penyesuaian tingkat soal berdasarkan dua jawaban benar atau salah berturut-turut.
- Deteksi dugaan miskonsepsi dari pola pilihan jawaban.
- Simulasi energi kinetik Whoosh.
- Simulasi daya PLTA Cirata berdasarkan ketinggian, debit, dan efisiensi.
- Skenario keputusan operasi PLTP Kamojang.
- Poin energi, kesempatan menjawab, badge, progress bar, dan motivasi personal.
- Dashboard guru, analitik konsep, detail siswa, reset data, dan ekspor CSV.
- Penyimpanan progres melalui `localStorage`.
- Desain responsif untuk desktop, tablet, dan smartphone.

## Menjalankan proyek

Pastikan Node.js versi 18 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Vite akan menampilkan alamat lokal, biasanya `http://localhost:5173`.

Untuk membuat versi produksi:

```bash
npm run build
npm run preview
```

## Struktur folder

```text
fisikara/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Layout.jsx
    │   ├── MissionQuestionCard.jsx
    │   └── UI.jsx
    ├── context/
    │   └── GameContext.jsx
    ├── data/
    │   └── content.js
    ├── pages/
    │   ├── Landing.jsx
    │   ├── StudentIdentity.jsx
    │   ├── PreTest.jsx
    │   ├── PlacementResult.jsx
    │   ├── AdventureMap.jsx
    │   ├── MissionWhoosh.jsx
    │   ├── MissionCirata.jsx
    │   ├── MissionKamojang.jsx
    │   ├── PostTest.jsx
    │   ├── StudentResults.jsx
    │   ├── TeacherDashboard.jsx
    │   └── StudentDetail.jsx
    └── utils/
        └── analytics.js
```

## Mekanisme adaptif

1. Skor pre-test 0–40 masuk jalur **Fondasi** dan memulai tingkat soal 1.
2. Skor 41–75 masuk jalur **Berkembang** dan memulai tingkat soal 2.
3. Skor 76–100 masuk jalur **Mahir** dan memulai tingkat soal 3.
4. Dua jawaban benar berturut-turut pada konsep yang sama menaikkan tingkat kesulitan.
5. Dua jawaban salah berturut-turut pada konsep yang sama menurunkan tingkat kesulitan dan memunculkan materi penguatan.
6. Opsi salah tertentu memiliki kode miskonsepsi. Saat dipilih, sistem mencatat dugaan miskonsepsi dan menampilkan klarifikasi dari bank konten.
7. Sistem menyimpan skor, waktu, percobaan, bantuan, jawaban, progres misi, statistik konsep, badge, dan rekomendasi.
8. Rekomendasi akhir dibagi menjadi **Remedial**, **Latihan lanjutan**, atau **Pengayaan** berdasarkan penguasaan konsep dan skor post-test.

## Materi dan bank soal

Topik utama: **Energi dan Transformasinya**.

Konsep yang digunakan:

- Energi kinetik dan hubungan massa–kecepatan.
- Energi potensial gravitasi.
- Transformasi energi.
- Daya sebagai energi per satuan waktu.
- Efisiensi energi.
- Energi terbarukan dan keberlanjutan.

Bank konten terdiri atas:

- 6 soal pre-test diagnostik.
- 6 soal post-test.
- 6 soal adaptif pada misi Whoosh.
- 6 soal adaptif pada misi PLTA Cirata.
- 4 skenario keputusan pada misi PLTP Kamojang.
- 6 pola miskonsepsi beserta penjelasan singkat.

Semua materi, kunci, rumus, dan umpan balik dapat diubah pada `src/data/content.js` tanpa mengubah komponen utama.

## Fungsi setiap halaman

1. **Landing page**: memperkenalkan produk dan akses siswa/guru.
2. **Identitas siswa**: membuat sesi baru atau melanjutkan progres tersimpan.
3. **Pre-test**: mengukur pemahaman awal enam konsep.
4. **Hasil pemetaan**: menampilkan skor, jalur belajar, dan catatan diagnostik.
5. **Peta petualangan**: menampilkan urutan tiga misi dan status kunci/progres.
6. **Misi Whoosh**: simulasi energi kinetik dan tantangan pengereman.
7. **Misi PLTA Cirata**: simulasi daya serta soal potensial, daya, transformasi, dan efisiensi.
8. **Misi PLTP Kamojang**: pengambilan keputusan operasi panas bumi.
9. **Post-test**: mengukur pemahaman setelah semua misi.
10. **Hasil belajar**: menampilkan skor, peningkatan, badge, konsep kuat/lemah, miskonsepsi, dan rekomendasi.
11. **Dashboard guru**: daftar siswa, grafik kelas, pencarian, CSV, reset data, dan akses detail.
12. **Detail analisis siswa**: analisis konsep, proses, miskonsepsi, progres misi, dan rekomendasi individual.

## Penyimpanan data

Data disimpan pada key `fisikara-v1` di `localStorage`. Refresh browser tidak menghapus progres. Tombol reset menghapus data siswa yang dibuat pada perangkat, sedangkan data dummy demonstrasi tetap tersedia melalui source code.

## Catatan pengembangan backend

`GameContext.jsx` saat ini menjadi lapisan data lokal. Saat backend ditambahkan, fungsi seperti `startStudent`, `recordAnswer`, `submitPreTest`, dan `submitPostTest` dapat diganti dengan request API tanpa perlu merombak seluruh halaman.
