import couplePhoto from "@/public/images/pasangan.jpg";
import thumbnail from "@/public/images/thumbnail.jpg";

/**
 * =================================================================
 * KONFIGURASI UNDANGAN - cukup edit file ini untuk mengganti data
 * =================================================================
 * Foto: timpa file di public/images/ dengan nama yang sama.
 *   - pasangan.jpg  : foto di halaman utama (potret, mis. 800x1000)
 *   - thumbnail.jpg : gambar preview WhatsApp (1200x630, di bawah 300 KB)
 */
export const WEDDING_CONFIG = {
  couple: {
    // Nama panggilan: cover, footer, dan judul link
    groomNickname: "Rahmat",
    brideNickname: "Anindita",
    // Nama lengkap: halaman utama
    groomFullName: "Rahmat Syariffudin",
    brideFullName: "Anindita Diana Rizabella",
    monogram: "R & A",
    photo: couplePhoto,
  },

  // Target hitung mundur, format 'YYYY-MM-DDTHH:mm:ss+07:00' (WIB)
  targetDate: "2027-01-17T08:00:00+07:00",
  displayDate: "Minggu, 17 Januari 2027",
  year: "2027",
  footerLocation: "Sleman, Yogyakarta",

  // Preview saat link dibagikan di WhatsApp
  share: {
    description:
      "Minggu, 17 Januari 2027 di Kalasan, Sleman. Kami mengundang Anda untuk hadir dan memberikan doa restu.",
    thumbnail: thumbnail.src,
  },

  quote: {
    text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan-pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.",
    source: "QS. Ar-Rum: 21",
  },

  // `icon` memakai nama ikon Font Awesome
  events: [
    {
      title: "Akad Nikah",
      icon: "fa-solid fa-ring",
      date: "Minggu, 17 Januari 2027",
      time: "Pukul 08.00 - 10.00 WIB",
      venue: "Juwangen RT 03 RW 01, Purwomartani, Kalasan, Sleman",
      address:
        "Jl. Kenanga, Juwangen RT 03 RW 01, Purwomartani, Kalasan, Sleman, Yogyakarta",
      mapsUrl: "https://maps.app.goo.gl/RgyM1Rv4Wb9mWHf86",
    },
    {
      title: "Resepsi",
      icon: "fa-solid fa-champagne-glasses",
      date: "Minggu, 17 Januari 2027",
      time: "Pukul 10.00 - 13.00 WIB",
      venue: "Juwangen RT 03 RW 01, Purwomartani, Kalasan, Sleman",
      address:
        "Jl. Kenanga, Juwangen RT 03 RW 01, Purwomartani, Kalasan, Sleman, Yogyakarta",
      mapsUrl: "https://maps.app.goo.gl/RgyM1Rv4Wb9mWHf86",
    },
  ],

  // Item terakhir otomatis diberi label warna emas
  loveStory: [
    {
      year: "2020",
      title: "Pertemuan Pertama",
      text: "Awal bertemu kujemput dirinya di belakang rumah.",
    },
    {
      year: "2025",
      title: "Lamaran",
      text: "Dengan niat tulus dan restu kedua keluarga, kami memantapkan hati untuk melangkah ke jenjang yang lebih serius.",
    },
    {
      year: "2027",
      title: "Menuju Halal",
      text: "InsyaAllah, kami siap mengikat janji suci pernikahan dan membangun rumah tangga yang sakinah, mawaddah, warahmah.",
    },
  ],

  bankAccounts: [
    { bankName: "BCA", number: "3930728259", holder: "Rahmat Syariffudin" },
    { bankName: "BCA", number: "6975688261", holder: "Anindita Diana Rizabella" },
  ],
};

export const COUPLE_NAME = `${WEDDING_CONFIG.couple.groomNickname} & ${WEDDING_CONFIG.couple.brideNickname}`;
