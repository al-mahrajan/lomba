/**
 * Konfigurasi Landing Page Pendaftaran
 * Al-Mahrajan Al-'Araby VII (HMPS PBA UIN Ar-Raniry)
 */
const APP_CONFIG = {
  EVENT_NAME: "Al-Mahrajan Al-‘Araby VII",
  EVENT_SUBTITLE: "HMPS Pendidikan Bahasa Arab UIN Ar-Raniry • 2026",
  REGISTRATION_PERIOD: "1 – 9 Desember 2026",
  TECHNICAL_MEETING: "14 Desember 2026",

  // Link Formulir Pendaftaran Resmi (dari PDF Juknis)
  GOOGLE_FORM_URL: "https://forms.gle/vCFdrpdmT9qoVZ5V9",

  // Informasi Rekening Pembayaran Resmi
  BANK_INFO: {
    bankName: "Bank Syariah Indonesia (BSI)",
    bankShort: "BSI",
    accountNumber: "7378664726",
    accountHolder: "M. Yusuf Al-Jabbar"
  },

  OFFICIAL_CHANNELS: {
    instagramEvent: "@almahrajan_alaraby",
    instagramOrg: "@hmpspbaar_raniry",
    juknisPdfPath: "PETUNJUK TEKNIS PERLOMBAAN AL-MAHRAHAN ARABY VII.pdf"
  },

  TIMELINE: [
    {
      date: "1 – 9 Desember 2026",
      title: "Pendaftaran & Pembayaran",
      desc: "Transfer biaya pendaftaran lalu isi formulir pendaftaran online & gabung ke grup peserta resmi. (Ardhul Qishah & Desain Poster dimulai 2 Des)."
    },
    {
      date: "14 Desember 2026",
      title: "Technical Meeting (TM)",
      desc: "Wajib diikuti peserta dan pendamping (Ardhul Qishah TM awal 11 Des / 14 Des)."
    },
    {
      date: "16 – 17 Desember 2026",
      title: "Pelaksanaan & Pengumpulan Karya",
      desc: "Perlombaan offline (16–17 Des; Kaligrafi 17 Des) serta batas unggah karya/video lomba online."
    },
    {
      date: "19 Desember 2026",
      title: "Pengumuman Pemenang",
      desc: "Pengumuman pemenang dan pembagian hadiah melalui acara penutupan & Instagram @almahrajan_alaraby."
    }
  ],

  COMPETITIONS: [
    {
      id: "kaligrafi",
      name: "Kaligrafi (Khat Naskhi)",
      type: "individu",
      mode: "Offline",
      level: "SMP/MTs Sederajat",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi (catatan Juknis: 1 utusan sekolah)",
      pjName: "Naufal Ash Shiddiq",
      pjPhone: "082173549606"
    },
    {
      id: "insya-arabiy",
      name: "Insya’ Arabiy",
      type: "individu",
      mode: "Online",
      level: "Umum / Pelajar",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Dela Syahfira",
      pjPhone: "085760293440"
    },
    {
      id: "tahfiz-5-juz",
      name: "Tahfiz 5 Juz",
      type: "individu",
      mode: "Offline",
      level: "SMA/MA Sederajat",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Putri Rifqia",
      pjPhone: "082123290759"
    },
    {
      id: "tahfiz-3-juz",
      name: "Tahfiz 3 Juz",
      type: "individu",
      mode: "Offline",
      level: "Umum / Pelajar",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Falihah Nailatu Syarafah / Dinda Ramadhani",
      pjPhone: "085214125131"
    },
    {
      id: "hafalan-surah-pendek",
      name: "Hafalan Surah Pendek",
      type: "individu",
      mode: "Offline",
      level: "Santri TPA/TPQ",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/lembaga TPA/TPQ",
      pjName: "Rifda Haninna Mawar",
      pjPhone: "085315545883"
    },
    {
      id: "qiraatul-kutub",
      name: "Qira’atul Kutub",
      type: "individu",
      mode: "Offline",
      level: "Lembaga / Pondok Pesantren",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta utama + 1 cadangan/lembaga (Kuota total 25 peserta)",
      pjName: "M. Yusuf Al Jabbar",
      pjPhone: "082262325541"
    },
    {
      id: "mewarnai",
      name: "Mewarnai",
      type: "individu",
      mode: "Offline",
      level: "Santri TPA/TPQ",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Aqilah Juniah",
      pjPhone: "083892097442"
    },
    {
      id: "syarhil-quran",
      name: "Syarhil Qur’an Bahasa Indonesia",
      type: "grup",
      teamSize: 3,
      mode: "Offline",
      level: "SMA/MA Sederajat",
      fee: 50000,
      quotaPerInstansi: "1 grup / tim (3 orang putra/putri, tidak boleh campuran)",
      pjName: "Khantsa Syahputri",
      pjPhone: ""
    },
    {
      id: "ghina-arabiy",
      name: "Ghina’ Arabiy",
      type: "individu",
      mode: "Online",
      level: "Umum / Pelajar",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Cut Rizqia Aufa / Rihadatul Maulida Asna",
      pjPhone: "081262824047"
    },
    {
      id: "ardhul-qishah",
      name: "‘Ardhul Qishah (Storytelling)",
      type: "individu",
      mode: "Online",
      level: "Umum / Pelajar",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/sekolah atau instansi",
      pjName: "Panitia @almahrajan_alaraby",
      pjPhone: ""
    },
    {
      id: "desain-poster",
      name: "Desain Poster (Internasional)",
      type: "individu",
      mode: "Online",
      level: "Mahasiswa Aktif",
      fee: 25000,
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Mauliza",
      pjPhone: "082299076964"
    },
    {
      id: "pidato-bahasa-arab",
      name: "Pidato Bahasa Arab (Internasional)",
      type: "individu",
      mode: "Online",
      level: "Siswa/Mahasiswa/Umum (Maks. 23 th)",
      fee: 25000,
      feeForeign: "USD 1.36",
      quotaPerInstansi: "Maks. 2 peserta/instansi",
      pjName: "Dea Puspita Sari",
      pjPhone: "085161053922"
    }
  ]
};

const AppUtils = {
  formatRupiah(amount) {
    const num = Number(amount) || 0;
    return "Rp " + num.toLocaleString("id-ID");
  },

  formatWhatsAppLink(phone, text = "") {
    if (!phone) return null;
    let digits = phone.replace(/\D/g, "");
    if (digits.startsWith("0")) {
      digits = "62" + digits.slice(1);
    }
    const encoded = text ? `?text=${encodeURIComponent(text)}` : "";
    return `https://wa.me/${digits}${encoded}`;
  },

  async copyText(text, triggerEl) {
    try {
      await navigator.clipboard.writeText(String(text));
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = String(text);
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    if (triggerEl) {
      const original = triggerEl.innerHTML;
      triggerEl.innerHTML = "✓ Tersalin";
      triggerEl.classList.add("copied");
      setTimeout(() => {
        triggerEl.innerHTML = original;
        triggerEl.classList.remove("copied");
      }, 1800);
    }
  }
};
