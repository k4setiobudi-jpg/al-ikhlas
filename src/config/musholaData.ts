export interface PrayerTimes {
  Subuh: string;
  Syuruq: string;
  Dzuhur: string;
  Ashar: string;
  Maghrib: string;
  Isya: string;
}

export interface ProgramItem {
  id: string;
  title: string;
  schedule: string;
  speaker?: string;
  description: string;
  category: 'Kajian' | 'Pendidikan' | 'Sosial';
  icon: string;
}

export interface FacilityItem {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface DKMStaff {
  name: string;
  role: string;
  photo?: string;
}

export interface DonationCampaign {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  image: string;
  category: string;
}

export interface PaymentMethod {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  icon: string;
}

export interface CashflowRow {
  date: string;
  description: string;
  category: 'Pemasukan' | 'Pengeluaran';
  amount: number;
}

export interface FinancialSummary {
  month: string;
  income: number;
  expense: number;
  balance: number;
  cashflow: CashflowRow[];
  reportPdfUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kajian' | 'Renovasi' | 'Sosial' | 'PHBI';
  imageUrl: string;
  date: string;
}

export interface AgendaItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
}

export interface MusholaConfig {
  name: string;
  tagline: string;
  address: string;
  googleMapUrl: string;
  phone: string;
  whatsappNumber: string; // international format: 628xxx
  email: string;
  socials: {
    instagram?: string;
    youtube?: string;
    facebook?: string;
  };
  prayerTimes: PrayerTimes;
  programs: ProgramItem[];
  facilities: FacilityItem[];
  dkmList: DKMStaff[];
  campaigns: DonationCampaign[];
  paymentMethods: PaymentMethod[];
  financialSummary: FinancialSummary;
  gallery: GalleryItem[];
  agendas: AgendaItem[];
}

export const musholaData: MusholaConfig = {
  name: "Mushola Al-Ikhlas",
  tagline: "Menebar Sunnah, Membina Umat, Meraih Ridho Allah",
  address: "Jl. Pucang Argo Timur RT.10 | RW.25, Kelurahan Batursari, Kecamatan Mranggen, Kab. Demak 59567",
  googleMapUrl: "https://maps.google.com/maps?q=-7.044537,110.494266&hl=id&z=18&output=embed",
  phone: "+62 895-0434-5020",
  whatsappNumber: "6289504345020",
  email: "mushola.alikhlas.pucangargotimur@gmail.com",
  socials: {
    instagram: "https://instagram.com/mushola.alikhlas",
    youtube: "https://youtube.com/c/musholaalikhlas",
    facebook: "https://facebook.com/musholaalikhlas"
  },
  prayerTimes: {
    Subuh: "04:02",
    Syuruq: "05:22",
    Dzuhur: "11:44",
    Ashar: "15:10",
    Maghrib: "18:00",
    Isya: "19:15"
  },
  programs: [
    {
      id: "prog-1",
      title: "Kajian Rutin Kitab / Al-Qur'an",
      schedule: "Setiap Ba'da Maghrib (satu bulan sekali)",
      speaker: "Ustadz Rifki Kurniawan M.Ag.",
      description: "Pembahasan kitab-kitab untuk memperdalam ilmu agama lebih mendalam secara kontekstual.",
      category: "Kajian",
      icon: "BookOpen"
    },
    {
      id: "prog-2",
      title: "Kajian Fiqih Kontemporer & Hadits",
      schedule: "Setiap Rabu Malam (Ba'da Maghrib)",
      speaker: "Ustadz Rahmat Hidayat, Lc.",
      description: "Membahas fiqih ibadah dan muamalah sehari-hari serta syarah Hadits Riyadhus Shalihin.",
      category: "Kajian",
      icon: "Users"
    },
    {
      id: "prog-3",
      title: "TPQ Anak-Anak",
      schedule: "Senin - Kamis (16.00 - 17.00 WIB)",
      speaker: "Fyrlia Prasetyo Wibowo",
      description: "Pendidikan Al-Qur'an (Metode Iqro & Tilawati), hafalan surat pendek, doa harian, dan akhlak untuk anak usia 5-12 tahun.",
      category: "Pendidikan",
      icon: "GraduationCap"
    },
    {
      id: "prog-4",
      title: "Jumat Berkah & Berbagi",
      schedule: "Setiap Hari Jumat Ba'da Sholat Jumat",
      description: "Pembagian makanan gratis dan paket sembako untuk jamaah serta warga sekitar yang membutuhkan.",
      category: "Sosial",
      icon: "Heart"
    },
    {
      id: "prog-5",
      title: "Pemeriksaan Kesehatan Gratis",
      schedule: "Ahad Pertama Setiap Bulan (07.00 - 09.00 WIB)",
      speaker: "dr. Hendra Setiawan & Tim Medis Mushola",
      description: "Layanan cek tekanan darah, gula darah, dan konsultasi kesehatan gratis untuk lansia dan jamaah umum.",
      category: "Sosial",
      icon: "Activity"
    }
  ],
  facilities: [
    {
      id: "fac-1",
      name: "Ruang Sholat Utama Full AC",
      description: "Ruang ibadah bersih, harum, dilengkapi AC split, karpet sajadah tebal yang nyaman untuk kekhusyukan sholat.",
      icon: "Wind"
    },
    {
      id: "fac-2",
      name: "Tempat Wudhu & Toilet Higienis",
      description: "Fasilitas tempat wudhu terpisah pria/wanita dengan air bersih melimpah serta toilet yang terjaga kebersihannya.",
      icon: "Droplets"
    },
    {
      id: "fac-3",
      name: "Kawasan Free WIFI",
      description: "Akses internet nirkabel gratis berkecepatan tinggi untuk mendukung kegiatan dakwah, kajian digital, dan komunikasi jamaah.",
      icon: "Wifi"
    },
    {
      id: "fac-4",
      name: "Sound System Berkualitas Tinggi",
      description: "Audio system modern di area dalam dan luar ruangan untuk menghasilkan kualitas suara adzan dan kajian yang jernih.",
      icon: "Volume2"
    }
  ],
  dkmList: [
    {
      name: "Ajib Setyo",
      role: "Pembina",
      photo: "/image/ajib.webp"
    },
    {
      name: "Karno",
      role: "Penasehat (Ketua RT.10)",
      photo: "/image/karno.webp"
    },
    {
      name: "Retno Wahyudiyanto",
      role: "Penasehat (Ketua RW.25)",
      photo: "/image/retno.webp"
    },
    {
      name: "Setio Budiono",
      role: "Ketua",
      photo: "/image/setio.webp"
    },
    {
      name: "Handoyo Widyatmoko",
      role: "Sekretaris",
      photo: "/image/handoyo.webp"
    },
    {
      name: "Nurhudi",
      role: "Bendahara",
      photo: "/image/nurhudi.webp"
    },
    {
      name: "Nanang Ari Utomo",
      role: "Koordinator Peribadahan",
      photo: "/image/nanang.webp"
    },
    {
      name: "Herman",
      role: "Koordinator Sarana dan Prasarana"
    },
    {
      name: "Rudito",
      role: "Koordinator Sosial dan Humas",
      photo: "/image/rudito.webp"
    },
    {
      name: "Lasjan",
      role: "Koordinator Remaja dan Pemuda Mushola",
      photo: "/image/lasjan.webp"
    }
  ],
  campaigns: [
    {
      id: "camp-1",
      title: "Renovasi Atap & Kubah Mushola",
      description: "Pekerjaan renovasi struktur penutup atap yang bocor dan pemasangan kubah baru agar mushola lebih representatif dan nyaman.",
      target: 150000000,
      current: 105450000,
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=600&auto=format&fit=crop&q=80",
      category: "Renovasi"
    },
    {
      id: "camp-2",
      title: "Upgrade Audio Sound System",
      description: "Penggantian mixer, mikrofon imam, dan speaker dinding berkualitas tinggi agar suara adzan dan kajian lebih jernih merata.",
      target: 25000000,
      current: 18500000,
      image: "https://images.unsplash.com/photo-1590608897129-79da98d15969?w=600&auto=format&fit=crop&q=80",
      category: "Audio & Sarana"
    },
    {
      id: "camp-3",
      title: "Pendidikan & Sarana TPQ Al-Ikhlas",
      description: "Pengadaan meja ngaji lipat baru, buku Iqro, papan tulis, serta insentif bagi ustadzah pengajar TPQ anak-anak.",
      target: 12000000,
      current: 6800000,
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&auto=format&fit=crop&q=80",
      category: "Pendidikan"
    }
  ],
  paymentMethods: [
    {
      bankName: "BANK BRI (KK Pucang Gading)",
      accountNumber: "1589-01-007905-53-9",
      accountHolder: "Mushola Al-Ikhlas",
      icon: "bri"
    }
  ],
  financialSummary: {
    month: "Juli 2026",
    income: 15420000,
    expense: 12150000,
    balance: 3270000,
    reportPdfUrl: "#",
    cashflow: [
      { date: "2026-07-03", description: "Kotak Amal Jumat Pekan 1", category: "Pemasukan", amount: 2450000 },
      { date: "2026-07-05", description: "Infaq Hamba Allah via Transfer", category: "Pemasukan", amount: 1500000 },
      { date: "2026-07-10", description: "Kotak Amal Jumat Pekan 2", category: "Pemasukan", amount: 2180000 },
      { date: "2026-07-12", description: "Pembayaran Tagihan Listrik & Air", category: "Pengeluaran", amount: 1250000 },
      { date: "2026-07-15", description: "Biaya Servis & Cuci 3 AC Ruang Sholat", category: "Pengeluaran", amount: 650000 },
      { date: "2026-07-17", description: "Kotak Amal Jumat Pekan 3", category: "Pemasukan", amount: 2320000 },
      { date: "2026-07-20", description: "Bantuan Operasional dari Kelurahan", category: "Pemasukan", amount: 3000000 },
      { date: "2026-07-24", description: "Kotak Amal Jumat Pekan 4", category: "Pemasukan", amount: 2520000 },
      { date: "2026-07-25", description: "Pembelian Sabun Cuci & Alat Kebersihan", category: "Pengeluaran", amount: 250000 },
      { date: "2026-07-28", description: "Honor Bulanan Marbot & Pengurus", category: "Pengeluaran", amount: 4500000 },
      { date: "2026-07-29", description: "Konsumsi Kajian Rutin Ba'da Subuh", category: "Pengeluaran", amount: 500000 },
      { date: "2026-07-31", description: "Insentif Guru Mengajar TPQ Al-Ikhlas", category: "Pengeluaran", amount: 5000000 }
    ]
  },
  gallery: [
    {
      id: "gal-1",
      title: "Kegiatan Kajian Subuh Rutin",
      category: "Kajian",
      imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80",
      date: "12 Juli 2026"
    },
    {
      id: "gal-2",
      title: "Proses Renovasi Pengecatan Dinding Luar",
      category: "Renovasi",
      imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&auto=format&fit=crop&q=80",
      date: "05 Juli 2026"
    },
    {
      id: "gal-3",
      title: "Pemberian Paket Sembako Jumat Berkah",
      category: "Sosial",
      imageUrl: "https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=80",
      date: "25 Juli 2026"
    },
    {
      id: "gal-4",
      title: "Kekhusyukan Sholat Idul Adha 2026: Barisan Jamaah Putra di Pagi yang Teduh",
      category: "PHBI",
      imageUrl: "/image/ida1.webp",
      date: "27 Mei 2026"
    },
    {
      id: "gal-7",
      title: "Antusiasme Jamaah Putri & Anak-Anak Menyambut Idul Adha 2026 Penuh Berkah",
      category: "PHBI",
      imageUrl: "/image/ida2.webp",
      date: "27 Mei 2026"
    },
    {
      id: "gal-8",
      title: "Khutbah Idul Adha 2026: Meneladani Keikhlasan & Mempererat Ukhuwah Warga",
      category: "PHBI",
      imageUrl: "/image/ida3.webp",
      date: "27 Mei 2026"
    },
    {
      id: "gal-5",
      title: "Santunan Yatim & Buka Puasa Sunnah",
      category: "Sosial",
      imageUrl: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&auto=format&fit=crop&q=80",
      date: "16 Juli 2026"
    },
    {
      id: "gal-6",
      title: "Pemasangan Karpet Baru Sajadah Imam",
      category: "Renovasi",
      imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
      date: "28 Juni 2026"
    }
  ],
  agendas: [
    {
      id: "agd-1",
      title: "Safari Remaja Islam 1448 H",
      date: "Minggu, 10 Januari 2027",
      time: "06.00 WIB - Selesai",
      location: "Halaman Mushola",
      description: "Cetak generasi Qur'ani berprestasi! Ikuti lomba sholat, adzan, berwudhu, mewarnai kaligrafi, dan aneka lomba seru lainnya."
    },
    {
      id: "agd-2",
      title: "Kerja Bakti Kebersihan Mushola",
      date: "Minggu, 31 Januari 2027",
      time: "08.00 WIB - Selesai",
      location: "Mushola",
      description: "Bersama kita ciptakan mushola yang bersih, asri, dan nyaman untuk beribadah. Yuk, hadir dan bawa semangat gotong royong!"
    },
    {
      id: "agd-3",
      title: "Al-Ikhlas Berbagi",
      date: "Selasa, 23 Februari 2027",
      time: "20.00 WIB - Selesai",
      location: "Mushola",
      description: "Saatnya menebar senyum dan keberkahan! Mari berbagi kebahagiaan bersama sesama demi mempererat ukhuwah dan kepedulian warga."
    }
  ]
};
