export type LocalizedText = {
  en: string;
  id: string;
};

export const profileData = {
  name: "Davin Raditya",
  initials: "DR",
  brandWordmark: "DAVIN RADITYA",
  location: {
    en: "Bogor, Indonesia",
    id: "Bogor, Indonesia",
  } satisfies LocalizedText,
  education: {
    institution: "Diponegoro University",
    degree: {
      en: "Bachelor of Computer Engineering",
      id: "S1 Teknik Komputer",
    } satisfies LocalizedText,
    period: "2022 – 2026",
    gpa: "3.67 / 4.00",
  },
  // =========================================================================
  // FOTO PROFIL (Simpan file foto di folder: public/images/profile/)
  // Contoh isi: "/images/profile/davin.jpg"
  // =========================================================================
  avatarImage: "", // masukan foto profil disini

  // =========================================================================
  // KONTAK & SOCIAL MEDIA (Silakan isi sendiri di bawah ini)
  // =========================================================================
  contact: {
    email: "", // masukan email disini (contoh: "nama@email.com")
    whatsappUrl: "", // masukan link whatsapp disini (contoh: "https://wa.me/628xxxxxxxxxx")
    whatsappDisplay: "", // masukan nomor whatsapp untuk ditampilkan disini (opsional)
    githubUrl: "", // masukan link github disini (contoh: "https://github.com/username")
    linkedinUrl: "", // masukan link linkedin disini (contoh: "https://linkedin.com/in/username")
    resumeUrl: "", // masukan link CV / resume PDF disini (opsional, contoh: "/cv-davin.pdf")
  },
};
