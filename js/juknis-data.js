/**
 * Data Lengkap Petunjuk Teknis Perlombaan Al-Mahrajan Al-'Araby VII
 * Disarikan secara utuh dari PDF: PETUNJUK TEKNIS PERLOMBAAN AL-MAHRAHAN ARABY VII.pdf
 */
const JUKNIS_DATA = {
  kaligrafi: {
    id: "kaligrafi",
    number: "1",
    title: "Perlombaan Kaligrafi (Kaligrafi Naskah)",
    badge: "Offline • SMP/MTs Sederajat • Individu",
    summary:
      "Lomba menulis kaligrafi cabang Kaligrafi Naskah menggunakan Khat Naskhi bagi siswa/i aktif tingkat SMP/MTs/sederajat.",
    highlights: [
      "Peserta: Siswa/i aktif tingkat SMP/MTs/sederajat (Individu).",
      "Utusan: Maksimal 2 peserta per instansi (catatan poin A.1 Juknis: setiap sekolah mengutus 1 siswa/i).",
      "Pendaftaran: 1 – 9 Desember 2026 | Technical Meeting: 14 Desember 2026.",
      "Pelaksanaan: Offline, Kamis, 17 Desember 2026 (durasi 9 jam dipotong ISOMA, finishing 30 menit setelah Ashar).",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Naufal Ash Shiddiq (082173549606)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Peserta Lomba",
        items: [
          "Peserta adalah Siswa/i aktif dari sekolahnya tingkat SMP/MTs/setingkat. Setiap sekolah mengutus 1 siswa/i (poin A.3 mencantumkan maksimal 2 peserta per instansi).",
          "Peserta wajib membawa Mushaf Al-Qur’an dan peralatan kaligrafi seperti pensil, penghapus, penggaris, qolam khat, khandam, dan tinta (jika punya).",
          "Peserta mengikuti lomba secara individu.",
          "Pendaftaran dimulai dari tanggal 1 Desember – 9 Desember 2026.",
          "Setelah mendaftar, peserta wajib menghubungi PJ lomba: 082173549606 (Naufal Ash Shiddiq).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada tanggal 14 Desember 2026.",
          "Peserta wajib membayar infaq lomba sejumlah Rp 25.000 ke Rekening BSI: 7378664726 a.n. M. Yusuf Al-Jabbar."
        ]
      },
      {
        heading: "B. Ketentuan dan Peraturan Lomba",
        items: [
          "Lomba diadakan Offline pada Kamis, 17 Desember 2026.",
          "Jika peserta terlambat hadir, tidak ada dispensasi penambahan waktu pengerjaan.",
          "Cabang yang dilombakan adalah “Kaligrafi Naskah” dengan ketentuan penulisan menggunakan Khat Naskhi.",
          "Durasi pengerjaan 9 jam dipotong ISOMA, dan finishing 30 menit setelah shalat Ashar.",
          "Maqra’ akan ditentukan dan dikirim saat Technical Meeting.",
          "Mengenakan pakaian Muslim sesuai ketentuan dan mengikuti tata tertib.",
          "Pengumuman pemenang dan pembagian hadiah pada Sabtu, 19 Desember 2026."
        ]
      }
    ],
    criteria: [
      { aspek: "Ketepatan Kaidah Khat (Qawa’id)", bobot: "30%", ket: "Kesesuaian Khat Naskhi, ukuran/bentuk huruf, harakat & titik." },
      { aspek: "Keindahan dan Proporsi Huruf", bobot: "25%", ket: "Keserasian bentuk, keseimbangan tinggi-lebar, konsistensi ukuran." },
      { aspek: "Ketepatan Bentuk & Sambungan Huruf", bobot: "15%", ket: "Ketepatan sambungan, kejelasan karakter, tidak salah bentuk." },
      { aspek: "Kebersihan dan Kerapian", bobot: "15%", ket: "Bebas coretan/noda, rapi, tidak keluar batas bidang penulisan." },
      { aspek: "Komposisi dan Tata Letak", bobot: "10%", ket: "Keseimbangan tulisan, jarak antar baris, kesesuaian bidang kertas." },
      { aspek: "Kreativitas dan Finishing", bobot: "5%", ket: "Kerapian penyelesaian karya, unsur dekoratif, tampilan keseluruhan." }
    ]
  },

  "insya-arabiy": {
    id: "insya-arabiy",
    number: "2",
    title: "Perlombaan Insya’ Arabiy",
    badge: "Online (Daring) • Individu",
    summary:
      "Lomba mengarang berbahasa Arab fusha secara daring (200–300 kata) dalam format PDF sesuai kaidah nahwu, sharaf, dan imla’.",
    highlights: [
      "Pelaksanaan: Daring (Online), individu (maks. 2 peserta/instansi).",
      "Pendaftaran: 1 – 9 Desember 2026 | Technical Meeting: 14 Desember 2026.",
      "Pengumpulan Karya: 16 – 17 Desember 2026 (pukul 12.00 WIB) | Penilaian: 18 Des | Pengumuman: 19 Des 2026.",
      "Format Karya: Kertas A4, huruf Traditional Arabic ukuran 16, spasi 1,5 (200–300 kata), format file PDF.",
      "Penamaan File: Nama Peserta_Asal Instansi_Insya’ Arabiy.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Dela Syahfira (085760293440)."
    ],
    sections: [
      {
        heading: "1. Ketentuan Umum & Mekanisme",
        items: [
          "Perlombaan dilaksanakan secara online (individu, maksimal 2 peserta per instansi).",
          "Setelah mendaftar, peserta wajib menghubungi PJ lomba: 085760293440 (Dela Syahfira).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Karya harus merupakan tulisan sendiri, orisinal, dan bebas plagiarisme (maksimal 1 karya per peserta).",
          "Karya dikirim melalui Google Drive panitia sebelum 17 Desember 2026 pukul 12.00 WIB."
        ],
        submissionLink: {
          label: "Link Google Drive Pengumpulan Karya Insya’ Arabiy",
          url: "https://drive.google.com/drive/folders/1VuxRuu2iP0nNWjyJjl0FflEuhCPRcNLL"
        }
      },
      {
        heading: "2. Ketentuan Penulisan & Pilihan Tema",
        items: [
          "Menggunakan bahasa Arab fusha dengan memperhatikan kaidah nahwu, sharaf, dan imla’.",
          "Panjang karangan minimal 200 kata dan maksimal 300 kata.",
          "Format penulisan: Kertas A4, font Traditional Arabic ukuran 16, spasi 1,5 (dikumpul dalam format PDF).",
          "Format nama file: Nama Peserta_Asal Instansi_Insya’ Arabiy.",
          "Wajib menyertakan identitas lengkap: Nama lengkap, Asal sekolah/perguruan tinggi, No. WhatsApp aktif, dan Judul karangan.",
          "Pilihan Tema: (1) Pentingnya bahasa Arab di era modern; (2) Peran pemuda dalam membangun bangsa; (3) Pengaruh teknologi dalam mengembangkan pendidikan."
        ]
      },
      {
        heading: "3. Ketentuan Diskualifikasi",
        items: [
          "Terbukti melakukan plagiarisme atau menggunakan karya orang lain.",
          "Mengirimkan karya lebih dari satu kali untuk memanipulasi penilaian.",
          "Menggunakan identitas tidak benar atau melanggar ketentuan panitia."
        ]
      }
    ],
    criteria: [
      { aspek: "Kesesuaian isi dengan tema", bobot: "25%", ket: "Relevansi gagasan dengan salah satu tema resmi." },
      { aspek: "Ketepatan kaidah nahwu dan sharaf", bobot: "25%", ket: "Kebenaran struktur gramatikal bahasa Arab." },
      { aspek: "Ketepatan penggunaan mufradat", bobot: "20%", ket: "Pemilihan kosakata yang tepat dan fasih." },
      { aspek: "Kreativitas dan pengembangan gagasan", bobot: "15%", ket: "Orisinalitas dan kedalaman alur pembahasan." },
      { aspek: "Ketepatan imla’ dan susunan kalimat", bobot: "15%", ket: "Kebenaran penulisan huruf/ejaan Arab." }
    ]
  },

  "tahfiz-5-juz": {
    id: "tahfiz-5-juz",
    number: "3",
    title: "Perlombaan Tahfiz 5 Juz",
    badge: "Offline • SMA/MA Sederajat • Individu",
    summary:
      "Lomba hafalan Al-Qur’an 5 Juz (Juz 30, 1, 2, 3, dan 4) dengan metode Sambung Ayat bagi pelajar SMA/MA sederajat.",
    highlights: [
      "Peserta: Pelajar SMA/MA sederajat (dibuktikan dengan KTS/Surat Keterangan Aktif).",
      "Utusan: Individu, maksimal 2 peserta per instansi.",
      "Materi Hafalan: 5 Juz (Juz 30, 1, 2, 3, dan 4) — 3 soal sambung ayat (durasi 5–7 menit).",
      "Jadwal: Daftar 1–9 Des 2026 | TM 14 Des 2026 | Lomba 16–17 Des 2026.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Putri Rifqia (082123290759)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Peserta Lomba",
        items: [
          "Peserta adalah pelajar SMA/MA sederajat, dibuktikan dengan KTS atau Surat Keterangan Aktif dari sekolah.",
          "Setiap instansi dapat mengirimkan maksimal 2 peserta (kategori individu).",
          "Setelah mendaftar, peserta wajib menghubungi PJ lomba: 082123290759 (Putri Rifqia).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Wajib membayar infaq lomba Rp 25.000 ke BSI 7378664726 a.n. M. Yusuf Al-Jabbar."
        ]
      },
      {
        heading: "B. Peraturan & Teknis Perlombaan",
        items: [
          "Lomba dilaksanakan Offline pada 16–17 Desember 2026.",
          "Peserta dipanggil berdasarkan nomor undian dan wajib hadir tepat waktu. Jika tidak hadir setelah dipanggil 3 kali dalam 5 menit akan didiskualifikasi.",
          "Dilarang membawa mushaf, alat bantu, atau gawai saat tampil.",
          "Metode lomba: Sambung Ayat secara lisan (3 soal dari Juz 30, 1, 2, 3, 4), durasi tampil 5–7 menit.",
          "Mengenakan pakaian muslim sesuai ketentuan dan menjaga tata tertib."
        ]
      }
    ],
    criteria: [
      { aspek: "Ketetapan Lafaz", bobot: "30%", ket: "Akurasi dan kelancaran lafadz sesuai hafalan." },
      { aspek: "Suara dan Irama", bobot: "30%", ket: "Keindahan suara, pengaturan nada, dan kelancaran bacaan." },
      { aspek: "Makhroj dan Tajwid", bobot: "20%", ket: "Pelafalan huruf Arab yang benar sesuai kaidah tajwid." },
      { aspek: "Adab dan Kerapian", bobot: "20%", ket: "Sikap sopan peserta dan kerapian penampilan." }
    ]
  },

  "tahfiz-3-juz": {
    id: "tahfiz-3-juz",
    number: "4",
    title: "Perlombaan Tahfiz 3 Juz",
    badge: "Offline • Individu",
    summary:
      "Lomba hafalan Al-Qur’an 3 Juz (Juz 30, 1, dan 2) dengan 5 soal (3 sambung ayat dan 2 tebak surah).",
    highlights: [
      "Kategori: Individu, maksimal 2 peserta per instansi.",
      "Materi Hafalan: Juz 30, Juz 1, dan Juz 2.",
      "Format Soal: 5 soal (3 soal sambung ayat + 2 soal tebak surah).",
      "Technical Meeting: 14 Desember 2026 | Hadir 15 menit sebelum lomba dimulai.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Falihah Nailatu Syarafah (085214125131) / Dinda Ramadhani (085383697096)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Peserta",
        items: [
          "Peserta merupakan individu (bukan kelompok), maksimal 2 peserta per instansi.",
          "Setelah mendaftar, peserta wajib menghubungi PJ lomba: 085214125131 (Falihah Nailatu Syarafah) atau 085383697096 (Dinda Ramadhani).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Wajib membayar infaq lomba Rp 25.000 ke BSI 7378664726 a.n. M. Yusuf Al-Jabbar.",
          "Mengenakan pakaian muslim/muslimah yang sopan dan rapi, serta hadir 15 menit sebelum lomba dimulai."
        ]
      },
      {
        heading: "B. Materi, Teknis & Ketentuan Kesalahan",
        items: [
          "Materi yang dilombakan meliputi Juz 30, Juz 1, dan Juz 2.",
          "Setiap peserta mendapat 5 soal: 3 soal sambung ayat dan 2 soal tebak surah.",
          "Peserta mengambil nomor undian dan dilarang membawa mushaf atau alat bantu hafalan.",
          "Peserta yang dibantu oleh orang lain selama perlombaan dapat dikenakan pengurangan nilai atau diskualifikasi.",
          "Keputusan dewan juri bersifat mutlak dan final."
        ]
      }
    ],
    criteria: [
      { aspek: "Kelancaran Hafalan", bobot: "40%", ket: "Ketepatan lafaz dan urutan ayat." },
      { aspek: "Ketepatan Tajwid", bobot: "30%", ket: "Penerapan hukum-hukum tajwid." },
      { aspek: "Makhraj dan Fashahah", bobot: "20%", ket: "Kejelasan pengucapan huruf dan kefasihan." },
      { aspek: "Adab dan Sikap", bobot: "10%", ket: "Kesopanan dan ketertiban selama tampil." }
    ]
  },

  "hafalan-surah-pendek": {
    id: "hafalan-surah-pendek",
    number: "5",
    title: "Perlombaan Hafalan Surah Pendek",
    badge: "Offline • Santri TPA/TPQ • Individu",
    summary:
      "Lomba menghafal dan melafalkan Surah Al-Fatihah (wajib) serta 1 surah pilihan (At-Tin, Al-Insyirah, atau Ad-Dhuha) bagi santri TPA/TPQ.",
    highlights: [
      "Peserta: Santri tingkat TPA/TPQ, individu (maks. 2 peserta per lembaga TPA/TPQ).",
      "Materi: Surah Al-Fatihah (wajib) + 1 surah pilihan (At-Tin, Al-Insyirah, atau Ad-Dhuha).",
      "Jadwal: Daftar 1–9 Des 2026 | TM 14 Des 2026 | Lomba Offline 16–17 Des 2026.",
      "Kehadiran: Paling lambat 30 menit sebelum lomba dimulai.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Rifda Haninna Mawar (085315545883)."
    ],
    sections: [
      {
        heading: "A. Syarat dan Ketentuan",
        items: [
          "Diperuntukkan bagi santri tingkat TPA/TPQ secara individu (maksimal 2 orang per lembaga).",
          "Wajib menghafal 2 surah: Surah Al-Fatihah (wajib) dan 1 surah pilihan (At-Tin, Al-Insyirah, atau Ad-Dhuha) tanpa melihat mushaf.",
          "Setelah mendaftar, wajib menghubungi PJ lomba: 085315545883 (Rifda Haninna Mawar).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Membayar infaq lomba Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar)."
        ]
      },
      {
        heading: "B. Teknis Perlombaan",
        items: [
          "Dilaksanakan secara offline pada 16–17 Desember 2026.",
          "Peserta hadir paling lambat 30 menit sebelum perlombaan dimulai.",
          "Membacakan Surah Al-Fatihah terlebih dahulu, dilanjutkan dengan surah pilihan sesuai nomor undian.",
          "Memulai dan mengakhiri penampilan dengan mengucapkan salam."
        ]
      }
    ],
    criteria: [
      { aspek: "Kelancaran Hafalan", bobot: "40%", ket: "Ketepatan dan kelancaran hafalan 2 surah." },
      { aspek: "Ketepatan Tajwid", bobot: "30%", ket: "Kesesuaian bacaan dengan kaidah tajwid." },
      { aspek: "Makharijul Huruf", bobot: "20%", ket: "Kejelasan pengucapan huruf hijaiyah." },
      { aspek: "Adab dan Sikap", bobot: "10%", ket: "Salam pembuka/penutup dan kesopanan." }
    ]
  },

  "qiraatul-kutub": {
    id: "qiraatul-kutub",
    number: "6",
    title: "Perlombaan Qira’atul Kutub",
    badge: "Offline • Kuota 25 Peserta • Individu",
    summary:
      "Lomba membaca dan menjelaskan kitab Syarh Fath al-Qarib al-Mujib (Hasyiyah al-Bajuri Juz 1, Bab Shalat) bagi utusan lembaga/pondok pesantren.",
    highlights: [
      "Kuota Terbatas: Maksimal 25 peserta utama keseluruhan; tiap lembaga maksimal 2 peserta utama (+1 cadangan).",
      "Kitab & Materi: Syarh Fath al-Qarib al-Mujib / Hasyiyah al-Bajuri Juz 1 — Bab Shalat (كتاب أحكام الصلاة إلى هيئات الصلاة).",
      "Durasi Tampil: Maks. 12 menit (7 menit Qira’ah wa Syarah + 5 menit Tanya Jawab).",
      "Technical Meeting: 14 Desember 2026 (pengundian nomor urut tampil).",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: M. Yusuf Al Jabbar (082262325541)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Lomba & Kuota",
        items: [
          "Setiap lembaga atau pondok pesantren dapat mengirim maksimal 2 peserta utama dan boleh mendaftarkan 1 peserta cadangan.",
          "Jumlah keseluruhan peserta utama dibatasi maksimal 25 orang.",
          "Setelah mendaftar, wajib menghubungi PJ lomba: 082262325541 (M. Yusuf Al Jabbar).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Membayar infaq lomba Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar)."
        ]
      },
      {
        heading: "B. Kitab & Teknis Penampilan",
        items: [
          "Kitab: Syarh Fath al-Qarib al-Mujib (Hasyiyah al-Bajuri ‘ala Syarh Ibn al-Qasim al-Ghazi Juz 1), cakupan materi Bab Shalat (كتاب أحكام الصلاة إلى هيئات الصلاة).",
          "Hadir paling lambat 30 menit sebelum perlombaan dimulai.",
          "Maqra’ ditentukan secara acak oleh dewan juri saat akan tampil.",
          "Penampilan terdiri dari Qira’ah wa Syarah (maks. 7 menit) dan Tanya Jawab (maks. 5 menit, waktu berpikir maks. 30 detik/pertanyaan).",
          "Memulai dan mengakhiri penampilan dengan salam."
        ]
      }
    ],
    criteria: [
      { aspek: "Qira’ah", bobot: "15%", ket: "Ketepatan bacaan dan pelafalan huruf." },
      { aspek: "Fahmul Lafadz", bobot: "15%", ket: "Pemahaman arti mufradat." },
      { aspek: "Fahmul Jumal", bobot: "25%", ket: "Pemahaman makna teks dan kemampuan syarah." },
      { aspek: "Qawa’id Nahwu wa Sharaf", bobot: "20%", ket: "Pemahaman kaidah gramatikal." },
      { aspek: "Tanya Jawab", bobot: "15%", ket: "Ketepatan menjawab pertanyaan dewan juri." },
      { aspek: "Adab dan Sikap", bobot: "10%", ket: "Kesopanan dan etika terhadap kitab serta juri." }
    ]
  },

  mewarnai: {
    id: "mewarnai",
    number: "7",
    title: "Perlombaan Mewarnai",
    badge: "Offline • Santri TPA/TPQ • Individu",
    summary:
      "Lomba mewarnai sketsa bertema nilai-nilai Islami berdurasi 90 menit bagi santri/santriwati tingkat TPA/TPQ.",
    highlights: [
      "Peserta: Santri/santriwati TPA/TPQ, individu (maks. 2 peserta per instansi).",
      "Perlengkapan: Peserta membawa alat mewarnai sendiri (pensil warna, krayon, atau spidol warna); panitia menyediakan sketsa & meja.",
      "Durasi Lomba: 90 menit (16–17 Desember 2026) | TM: 14 Desember 2026.",
      "Pendaftaran: 1 – 9 Desember 2026 | Pengumuman: Sabtu, 19 Desember 2026.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Aqilah Juniah (083892097442)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Peserta & Perlengkapan",
        items: [
          "Peserta merupakan santri/santriwati TPA/TPQ secara individu (maksimal 2 peserta per instansi).",
          "Wajib membawa perlengkapan mewarnai masing-masing (pensil warna, krayon, atau spidol warna) dan berpakaian sopan serta rapi.",
          "Setelah mendaftar, wajib menghubungi PJ lomba: 083892097442 (Aqilah Juniah).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Wajib membayar infaq lomba Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar)."
        ]
      },
      {
        heading: "B. Peraturan Perlombaan",
        items: [
          "Tema gambar berkaitan dengan nilai-nilai Islami (masjid, anak muslim, mengaji, dll).",
          "Menempati meja sesuai nomor yang ditentukan dan dilarang mencoret/menggeser meja.",
          "Dilarang meminta bantuan orang lain atau mengganggu peserta lain.",
          "Waktu pengerjaan 90 menit; keterlambatan pengumpulan tidak mendapat tambahan waktu."
        ]
      }
    ],
    criteria: [
      { aspek: "Kerapian", bobot: "30%", ket: "Kerapian mewarnai dan tidak keluar garis gambar." },
      { aspek: "Kombinasi Warna", bobot: "25%", ket: "Keserasian dan perpaduan warna." },
      { aspek: "Kreativitas", bobot: "25%", ket: "Keunikan pemilihan warna dan variasi pewarnaan." },
      { aspek: "Kelengkapan & Kebersihan", bobot: "20%", ket: "Seluruh bidang terwarnai, bersih, tidak kotor/robek." }
    ]
  },

  "syarhil-quran": {
    id: "syarhil-quran",
    number: "8",
    title: "Perlombaan Syarhil Qur’an Bahasa Indonesia",
    badge: "Offline • SMA/MA Sederajat • GRUP / TIM (3 Orang)",
    summary:
      "Lomba kategori GRUP (3 orang per grup/tim, putra atau putri terpisah) yang memadukan tilawah, terjemah deklamasi, dan retorika dakwah tanpa teks.",
    highlights: [
      "Kategori GRUP: 1 grup/tim terdiri dari 3 orang (Putra saja atau Putri saja — dilarang campuran), maks. 1 grup per instansi SMA/MA sederajat.",
      "Biaya Administrasi: Rp 50.000 per grup (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "Durasi Penampilan: 15 – 20 menit (dengan isyarat lampu hijau, kuning, merah).",
      "Technical Meeting: 14 Desember 2026 | Hadir 30 menit sebelum lomba untuk registrasi ulang.",
      "PJ Lomba: Khantsa Syahputri (hubungi panitia resmi @almahrajan_alaraby jika memerlukan kontak lanjutan)."
    ],
    sections: [
      {
        heading: "A. Persyaratan Peserta (Kategori Grup)",
        items: [
          "Terbuka untuk siswa/i tingkat SMA/MA sederajat (dibuktikan KTS/Surat Keterangan Aktif).",
          "Setiap instansi mengirim 1 grup/tim terdiri dari 3 orang (Putra atau Putri; tidak dibenarkan putra dan putri bergabung dalam satu grup).",
          "Membayar biaya administrasi sebesar Rp 50.000 per grup ke BSI 7378664726 a.n. M. Yusuf Al-Jabbar.",
          "Setelah mendaftar, wajib menghubungi PJ lomba (Khantsa Syahputri).",
          "Peserta dan pendamping wajib mengikuti Technical Meeting pada 14 Desember 2026."
        ]
      },
      {
        heading: "B. Sistematika & Pilihan Tema",
        items: [
          "Penampilan berdurasi 15–20 menit mencakup 3 unsur: (a) Tilawah Al-Qur’an, (b) Terjemahan ayat secara deklamasi, dan (c) Penyampaian pidato/syarahan retorika dakwah tanpa teks.",
          "Urutan dimulai dengan pembacaan uraian syarahan, pembacaan ayat Al-Qur’an, kemudian menerjemahkannya.",
          "Pensyarah tidak perlu memperkenalkan diri/menyebutkan instansi; salam hanya diucapkan pensyarah pada awal dan akhir uraian.",
          "Isyarat lampu: Hijau (mulai), Kuning (persiapan berhenti), Merah (waktu habis).",
          "Tema: (1) Tabayyun dan Akhlak Bermedia Sosial; (2) Al-Quran dan Etika Teknologi Di Era Kecerdasan Buatan; (3) Persatuan dan Kerukunan Umat Beragama."
        ]
      }
    ],
    criteria: [
      { aspek: "Bidang Tilawah dan Adab", bobot: "10 – 30 poin", ket: "Tajwid & fashahah, lagu & suara, kesopanan dan keserasian tim." },
      { aspek: "Bidang Terjemah & Materi Syarahan", bobot: "10 – 40 poin", ket: "Ketepatan terjemah, sistematika, keutuhan & dalil isi, kaidah bahasa." },
      { aspek: "Bidang Penghayatan & Retorika", bobot: "10 – 30 poin", ket: "Vokal, intonasi & aksentuasi, gaya/gestur dan mimik." }
    ]
  },

  "ghina-arabiy": {
    id: "ghina-arabiy",
    number: "9",
    title: "Perlombaan Ghina’ Arabiy",
    badge: "Online • Individu",
    summary:
      "Lomba seni menyanyikan lagu berbahasa Arab secara daring melalui pengiriman video penampilan langsung (one take).",
    highlights: [
      "Kategori: Individu (maks. 2 peserta per instansi), berpakaian muslim/muslimah sopan & rapi.",
      "Teknis Video: Direkam langsung (one take) tanpa penggabungan rekaman maupun voice changer; wajah & suara jelas; boleh memakai backsound.",
      "Pengumpulan Video: 16 – 17 Desember 2026 (maks. 17 Des pukul 23.59 WIB) via Google Drive panitia.",
      "Technical Meeting: 14 Desember 2026.",
      "Infaq Lomba: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "PJ Lomba: Cut Rizqia Aufa (081262824047) / Rihadatul Maulida Asna (082268937207)."
    ],
    sections: [
      {
        heading: "A. Ketentuan Umum & Peserta",
        items: [
          "Lomba dilaksanakan secara online bagi peserta individu (maksimal 2 peserta per instansi).",
          "Setelah mendaftar, wajib menghubungi PJ lomba: 081262824047 (Cut Rizqia Aufa) atau 082268937207 (Rihadatul Maulida Asna).",
          "Peserta dan pendamping wajib hadir saat Technical Meeting pada 14 Desember 2026.",
          "Membayar infaq lomba Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar)."
        ]
      },
      {
        heading: "B. Ketentuan Video & Pengumpulan",
        items: [
          "Memilih lagu berbahasa Arab sesuai ketentuan panitia dan mengenakan pakaian muslim/muslimah sopan dan rapi.",
          "Diperbolehkan menggunakan iringan musik (backsound).",
          "Video wajib direkam secara langsung (one take) tanpa penggabungan beberapa rekaman, tanpa aplikasi pengubah suara (voice changer), dan menampilkan wajah serta suara dengan jelas.",
          "Dikumpulkan pada 16–17 Desember 2026 (paling lambat 17 Des 2026 pukul 23.59 WIB) melalui tautan Google Drive panitia. Pastikan akses tautan terbuka."
        ]
      }
    ],
    criteria: [
      { aspek: "Kualitas Vokal", bobot: "30%", ket: "Kualitas suara, nada, dan teknik vokal." },
      { aspek: "Ketepatan Lirik & Pelafalan Arab", bobot: "25%", ket: "Pengucapan lirik, makharijul huruf, kefasihan bahasa Arab." },
      { aspek: "Irama dan Penghayatan", bobot: "25%", ket: "Kesesuaian irama, penguasaan lagu, dan penghayatan." },
      { aspek: "Penampilan dan Kreativitas", bobot: "20%", ket: "Ekspresi, kerapian, dan kreativitas penyajian." }
    ]
  },

  "ardhul-qishah": {
    id: "ardhul-qishah",
    number: "10",
    title: "Perlombaan ‘Ardhul Qishah (Arabic Storytelling)",
    badge: "Online • Individu",
    summary:
      "Online storytelling competition in Arabic (Folktales or Stories of the Prophets) via continuous MP4 video max. 10 minutes.",
    highlights: [
      "Category: Individual (max. 2 participants per school/institution).",
      "Topics: (a) Folktales (folktale/legend/fable) or (b) Stories of the Prophets, delivered in clear Arabic.",
      "Video Format: MP4, max 10 minutes, continuous delivery (no splice/voice manipulation), no reading directly from script.",
      "File Naming: ArdhulQissah_FullName_School (upload max 17 December 2026).",
      "Schedule: Registration 2–9 Dec 2026 | Online TM 11 / 14 Dec 2026 | Deadline 17 Dec | Announcement 19 Dec 2026.",
      "Official Instagram: @almahrajan_alaraby."
    ],
    sections: [
      {
        heading: "A. General Requirements & Documents",
        items: [
          "Individual Arabic storytelling competition conducted online (max 2 participants per school/institution).",
          "Registration period: 2–9 December 2026. Upload student ID card / report-card identity / active-student letter & proof of fee payment.",
          "Fee: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
          "Must join the official participants' group and attend the Online Technical Meeting (noted 11 Dec in Sec A.8 / 14 Dec in Schedule table).",
          "Approved topics: (a) Folktales or (b) Stories of the Prophets. No SARA, violence, or plagiarism."
        ]
      },
      {
        heading: "B. Video Submission Requirements",
        items: [
          "MP4 format, clear image and audio, maximum duration 10 minutes (continuous take; only simple opening/closing trims allowed).",
          "Participants must not read directly from a script/notes; simple props or costumes are allowed if not distracting.",
          "File name format: ArdhulQissah_FullName_School.",
          "Upload to the committee's Google Drive folder no later than 17 December 2026 and confirm accessibility."
        ]
      }
    ],
    criteria: [
      { aspek: "Story Mastery and Content", bobot: "25%", ket: "Score 1–25: Story understanding and alignment with topic." },
      { aspek: "Arabic Fluency and Pronunciation", bobot: "25%", ket: "Score 1–25: Clarity and accuracy of Arabic." },
      { aspek: "Facial Expressions, Gestures & Voice", bobot: "20%", ket: "Score 1–20: Expressive storytelling delivery." },
      { aspek: "Creativity and Improvisation", bobot: "15%", ket: "Score 1–15: Creative presentation." },
      { aspek: "Overall Performance & Presentation", bobot: "15%", ket: "Score 1–15: Overall coherence and poise." }
    ]
  },

  "desain-poster": {
    id: "desain-poster",
    number: "11",
    title: "Perlombaan Desain Poster (Internasional)",
    badge: "Online • Mahasiswa Aktif • Individu",
    summary:
      "Kompetisi poster infografis berbahasa Arab tingkat internasional bagi mahasiswa aktif bertema Transformasi Arab Modern & Visi 2030.",
    highlights: [
      "Level & Peserta: Tingkat Internasional, mahasiswa aktif (valid Student ID Card), individu (maks. 2 peserta/instansi).",
      "Tema Tunggal: “Shaping the Future: Modern Arab Transformation and Vision 2030” (صناعة المستقبل: التحول العربي الحديث ورؤية 2030).",
      "Format & Ukuran: JPG/JPEG — Instagram Feed (1080×1350 px) & Instagram Story (1080×1920 px), wajib cantumkan 3 logo (UIN Ar-Raniry, HMPS PBA, Al-Mahrajan Al-‘Araby).",
      "Syarat Wajib: Follow IG @hmpspbaar_raniry & @almahrajan_alaraby; unggah karya di IG & Google Drive (format: Poster_Full Name/Institution).",
      "Jadwal: Daftar 2–9 Des 2026 | TM 14 Des 2026 | Pengumpulan 17 Des 2026 | Pengumuman 19 Des 2026.",
      "Infaq & PJ: Rp 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar) | Mauliza (082299076964)."
    ],
    sections: [
      {
        heading: "A. General Requirements",
        items: [
          "International level competition using the Arabic language for active university students (proven by valid Student ID Card).",
          "Individual competition (maximum 2 participants per institution).",
          "Follow Instagram @hmpspbaar_raniry and @almahrajan_alaraby, pay registration fee IDR 25.000 (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar), and attend Technical Meeting on 14 December 2026.",
          "Contact Person: Mauliza (082299076964)."
        ]
      },
      {
        heading: "B. Competition Work Requirements",
        items: [
          "Single predetermined theme: “Shaping the Future: Modern Arab Transformation and Vision 2030” (صناعة المستقبل: التحول العربي الحديث ورؤية 2030).",
          "Must include logos of: UIN Ar-Raniry, HMPS PBA UIN Ar-Raniry, and Al-Mahrajan Al-‘Araby.",
          "Sizes in JPG/JPEG: Instagram feed (1080 × 1350 px) and Instagram story (1080 × 1920 px).",
          "Include participant's name at bottom right corner and credible information sources. No SARA/plagiarism.",
          "Submit to Google Drive (format: Poster_Participant's Full Name/Institution) and upload on Instagram tagging @hmpspbaar_raniry & @almahrajan_alaraby with hashtags #Infographic Poster Competition #Al-Mahrajan Al-‘Araby."
        ]
      }
    ],
    criteria: [
      { aspek: "Presentation of accurate information", bobot: "40%", ket: "Weight 1–40: Accountable, clear, and accurate infographic content." },
      { aspek: "Theme Suitability", bobot: "35%", ket: "Weight 1–35: Alignment with Vision 2030 & Modern Arab Transformation." },
      { aspek: "Design Creativity", bobot: "25%", ket: "Weight 1–25: Visual graphics, layout, and typography attractiveness." }
    ]
  },

  "pidato-bahasa-arab": {
    id: "pidato-bahasa-arab",
    number: "12",
    title: "Perlombaan Pidato Bahasa Arab (Internasional)",
    badge: "Online • Siswa/Mahasiswa/Umum (Maks. 23 Th) • Individu",
    summary:
      "Lomba pidato Bahasa Arab tingkat internasional secara daring (upload video YouTube 7–12 menit, one take) bagi pelajar, mahasiswa, dan umum maks. usia 23 tahun.",
    highlights: [
      "Peserta: Siswa/i, Mahasiswa/i, dan Umum (maks. usia 23 tahun), dalam & luar negeri (KTP/KTM/KTS/Surat aktif), individu (maks. 2 peserta/instansi).",
      "Biaya Pendaftaran: Rp 25.000 / USD 1.36 per individu (BSI: 7378664726 a.n. M. Yusuf Al-Jabbar).",
      "Video & Upload: .mp4, durasi 7–12 menit, rasio 16:9 min 480p, one take, pakaian muslim/muslimah. Upload ke YouTube format: Pidato Bahasa Arab Internasioal_Nama_Instansi Pendidikan + #ALMAHRAJANALAARABY.",
      "Jadwal: Daftar 1–9 Des 2026 | TM Daring 14 Des 2026 | Batas Upload 17 Des 2026 pukul 23.59 WIB.",
      "PJ Lomba: Dea Puspita Sari (0851-6105-3922)."
    ],
    sections: [
      {
        heading: "A. Syarat & Ketentuan",
        items: [
          "Peserta adalah siswa/i, mahasiswa/i, atau umum maksimal usia 23 tahun (dalam/luar negeri), dibuktikan dengan KTP/KTM/KTS/Surat aktif sekolah.",
          "Individu, maksimal 1 karya per peserta dan maksimal 2 peserta per instansi.",
          "Pendaftaran 1–9 Desember 2026; mengikuti Technical Meeting daring pada 14 Desember 2026.",
          "Membayar biaya pendaftaran Rp 25.000 / $1,36 ke BSI 7378664726 a.n. M. Yusuf Al-Jabbar.",
          "Contact Person: Dea Puspita Sari (0851-6105-3922)."
        ]
      },
      {
        heading: "B. Pilihan Tema & Format Video",
        items: [
          "Tema 1: دور اللغة العربية في الحفاظ على الهوية الإسلامية في ظل العولمة (Peran Bahasa Arab dalam menjaga identitas Islam di era globalisasi).",
          "Tema 2: مسؤولية الجيل المسلم في نشر اللغة العربية وتعزيز مكانتها بين اللغات العالمية (Tanggung jawab generasi muslim menyebarkan Bahasa Arab).",
          "Tema 3: اللغة العربية بين تحديات العصر الرقمي وواجب الشباب في الحفاظ عليها (Bahasa Arab di antara tantangan era digital dan kewajiban pemuda).",
          "Naskah orisinil; video .mp4 durasi 7–12 menit (lebih dari 12 menit tidak dinilai), rasio 16:9 minimal 480p, diambil satu kali take, memuat Pembukaan (salam & perkenalan), Isi, dan Penutup.",
          "Diunggah ke YouTube paling lambat 17 Desember 2026 pukul 23.59 WIB dengan format judul: Pidato Bahasa Arab Internasioal_Nama_Instansi Pendidikan dan hashtag #ALMAHRAJANALAARABY."
        ]
      }
    ],
    criteria: [
      { aspek: "Kesesuaian Tema, Judul, dan Isi Pidato", bobot: "15%", ket: "Keterkaitan isi dengan pilihan tema." },
      { aspek: "Sistematika Penyampaian Pidato", bobot: "20%", ket: "Pembukaan, Isi, dan Penutup." },
      { aspek: "Penguasaan Bahasa & Tata Bahasa", bobot: "20%", ket: "Kefasihan dan kaidah Bahasa Arab." },
      { aspek: "Intonasi dan Artikulasi", bobot: "20%", ket: "Kejelasan pelafalan dan penekanan suara." },
      { aspek: "Gaya/Gestur dan Mimik Wajah", bobot: "15%", ket: "Ekspresi dan pembawaan retorika." },
      { aspek: "Ketepatan Waktu", bobot: "10%", ket: "Kesesuaian durasi 7–12 menit." }
    ]
  }
};
