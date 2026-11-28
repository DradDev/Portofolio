import type { LocalizedText } from "./profile";

export interface StoryMilestone {
  id: string;
  phase: string;
  year: string;
  title: LocalizedText;
  summary: LocalizedText;
  detailDate: LocalizedText;
  detailHeading: LocalizedText;
  detailParagraphs: {
    en: string[];
    id: string[];
  };
  highlightStat: {
    value: string;
    label: LocalizedText;
  };
  image: string;
}

export interface DnaPillar {
  id: string;
  tabLabel: LocalizedText;
  eyebrow: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
  highlights: {
    en: string[];
    id: string[];
  };
  image: string;
}

export interface CertificateItem {
  id: string;
  index: string;
  title: LocalizedText;
  issuer: string;
  date: LocalizedText;
  category: LocalizedText;
  image: string;
  credentialUrl: string;
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  items: string[];
}

// ============================================================================
// 1. STORY MILESTONES
//    Simpan foto di folder: public/images/about/
// ============================================================================
export const storyMilestones: StoryMilestone[] = [
  {
    id: "foundation",
    phase: "01",
    year: "2022 – 2023",
    title: {
      en: "Foundation",
      id: "Fondasi",
    },
    summary: {
      en: "Started Computer Engineering at Diponegoro University while stepping into campus logistics and student development.",
      id: "Memulai studi Teknik Komputer di Universitas Diponegoro sekaligus aktif di logistik event dan pengembangan mahasiswa.",
    },
    detailDate: {
      en: "2022 – December 2023",
      id: "2022 – Desember 2023",
    },
    detailHeading: {
      en: "Building roots in engineering & campus operations",
      id: "Membangun dasar di rekayasa komputer & operasional kampus",
    },
    detailParagraphs: {
      en: [
        "Entered Diponegoro University's Computer Engineering program, building a strong foundation in programming, computer architecture, and database fundamentals.",
        "Began active involvement in HIMASKOM, KEMBO, and OLIMDIPO 2023 — learning how structured coordination, SOPs, and accountability turn plans into real execution.",
      ],
      id: [
        "Memulai perkuliahan Teknik Komputer di Universitas Diponegoro dengan membangun dasar pemrograman, arsitektur komputer, dan basis data.",
        "Mulai aktif di HIMASKOM, KEMBO, serta kepanitiaan OLIMDIPO 2023 — belajar bagaimana koordinasi tim, SOP, dan pelaporan menjadikan eksekusi berjalan tepat waktu.",
      ],
    },
    highlightStat: {
      value: "01",
      label: {
        en: "FIRST YEAR MILESTONE",
        id: "FASE AWAL KULIAH",
      },
    },
    image: "", // masukan foto milestone foundation disini (contoh: "/images/about/foundation.jpg")
  },
  {
    id: "full-stack",
    phase: "02",
    year: "2024",
    title: {
      en: "Full-Stack & Media",
      id: "Full-Stack & Media",
    },
    summary: {
      en: "First industry internship as Full-Stack Web Developer while designing visual identity and digital campaigns.",
      id: "Magang industri pertama sebagai Full-Stack Web Developer sembari merancang konten visual dan kampanye digital.",
    },
    detailDate: {
      en: "February – October 2024",
      id: "Februari – Oktober 2024",
    },
    detailHeading: {
      en: "From campus media teams to real client delivery",
      id: "Dari tim media kampus menuju pengiriman proyek klien",
    },
    detailParagraphs: {
      en: [
        "Completed a Full-Stack Web Developer Internship at PT Mitra Mandiri Informatika, building a company profile website with Laravel, JavaScript, MySQL, and Figma.",
        "Simultaneously served in BEMFT's Media & Information Unit, The ACE 2024 Publication & Media, and Semarang X Beauty 2024 General Affair.",
      ],
      id: [
        "Menyelesaikan magang Full-Stack Web Developer di PT Mitra Mandiri Informatika dengan membangun company profile menggunakan Laravel, JavaScript, MySQL, dan Figma.",
        "Di tahun yang sama turut berkontribusi di Unit Media & Informasi BEMFT, Publikasi The ACE 2024, serta General Affair Semarang X Beauty 2024.",
      ],
    },
    highlightStat: {
      value: "04",
      label: {
        en: "ROLES & PROJECTS IN 2024",
        id: "PERAN & PROYEK DI 2024",
      },
    },
    image: "", // masukan foto milestone full-stack 2024 disini
  },
  {
    id: "frontend-leadership",
    phase: "03",
    year: "2025",
    title: {
      en: "Frontend & Leadership",
      id: "Frontend & Kepemimpinan",
    },
    summary: {
      en: "Frontend Engineer Intern at BPS Garut Regency and Head of Student Development Division at HIMASKOM.",
      id: "Frontend Engineer Intern di BPS Kabupaten Garut serta Kepala Divisi Pengembangan Mahasiswa di HIMASKOM.",
    },
    detailDate: {
      en: "January – August 2025",
      id: "Januari – Agustus 2025",
    },
    detailHeading: {
      en: "Bridging user interfaces with team leadership",
      id: "Menghubungkan antarmuka pengguna dengan kepemimpinan tim",
    },
    detailParagraphs: {
      en: [
        "Interned at Statistics Indonesia (BPS) – Garut Regency as a Frontend Engineer, designing UI/UX in Figma and integrating JavaScript web interfaces with backend APIs.",
        "Led HIMASKOM's Student Development Division, managing the Forum Penjagaan delegate monitoring program and earning Cisco IoT certification.",
      ],
      id: [
        "Menjalani magang Frontend Engineer di BPS Kabupaten Garut dengan merancang UI/UX di Figma dan mengintegrasikan frontend JavaScript dengan backend API.",
        "Memimpin Divisi Pengembangan Mahasiswa HIMASKOM, mengelola program Forum Penjagaan, dan meraih sertifikasi Cisco IoT.",
      ],
    },
    highlightStat: {
      value: "02",
      label: {
        en: "GOV INTERNSHIP & DIVISION LEAD",
        id: "MAGANG INSTANSI & KETUA DIVISI",
      },
    },
    image: "", // masukan foto milestone 2025 disini
  },
  {
    id: "backend-impact",
    phase: "04",
    year: "2026",
    title: {
      en: "Backend & Graduation",
      id: "Backend & Kelulusan",
    },
    summary: {
      en: "Backend Developer Intern at AssistX Enterprise with Laravel, MongoDB & Docker, graduating with 3.67 GPA.",
      id: "Backend Developer Intern di AssistX Enterprise dengan Laravel, MongoDB & Docker, serta lulus dengan IPK 3.67.",
    },
    detailDate: {
      en: "January – November 2026",
      id: "Januari – November 2026",
    },
    detailHeading: {
      en: "Production APIs, containerization, and next chapter",
      id: "API production, containerization, dan langkah berikutnya",
    },
    detailParagraphs: {
      en: [
        "Worked as a Backend Developer Intern at AssistX Enterprise, building RESTful APIs using PHP, Laravel, MongoDB, and Docker while handling troubleshooting and maintenance.",
        "Graduated as a Bachelor of Computer Engineering (3.67/4.00) while serving as Main Power General Affair at TheBFF 2026 and completing full-stack web & TOEFL certifications.",
      ],
      id: [
        "Magang sebagai Backend Developer di AssistX Enterprise, membangun RESTful API menggunakan PHP, Laravel, MongoDB, dan Docker serta menangani pemeliharaan sistem.",
        "Lulus sebagai Sarjana Teknik Komputer (IPK 3.67/4.00), berperan sebagai Main Power General Affair di TheBFF 2026, serta menyelesaikan sertifikasi web development & TOEFL.",
      ],
    },
    highlightStat: {
      value: "3.67",
      label: {
        en: "GRADUATION GPA / 4.00",
        id: "IPK KELULUSAN / 4.00",
      },
    },
    image: "", // masukan foto milestone 2026 disini
  },
];

// ============================================================================
// 2. THE DNA PILLARS (Adopsi Sticky Sidebar + Stacked Cards Cretivox)
// ============================================================================
export const dnaPillars: DnaPillar[] = [
  {
    id: "engineering",
    tabLabel: {
      en: "Engineering",
      id: "Rekayasa Sistem",
    },
    eyebrow: {
      en: "01 · BACKEND & FULL-STACK",
      id: "01 · BACKEND & FULL-STACK",
    },
    title: {
      en: "Clean APIs & Reliable Data Flow",
      id: "API Rapi & Aliran Data Andal",
    },
    description: {
      en: "Across three internships at AssistX Enterprise, BPS Garut, and PT Mitra Mandiri Informatika, I worked across PHP/Laravel, JavaScript, RESTful APIs, MySQL, MongoDB, and Docker.",
      id: "Selama tiga kali magang di AssistX Enterprise, BPS Garut, dan PT Mitra Mandiri Informatika, saya terbiasa menangani PHP/Laravel, JavaScript, RESTful API, MySQL, MongoDB, dan Docker.",
    },
    highlights: {
      en: [
        "RESTful API design & backend integration",
        "Relational (MySQL) & NoSQL (MongoDB) data modeling",
        "Dockerized local & deployment environments",
      ],
      id: [
        "Perancangan RESTful API & integrasi backend",
        "Pengelolaan basis data MySQL & MongoDB",
        "Lingkungan pengembangan & deployment berbasis Docker",
      ],
    },
    image: "", // masukan foto kegiatan engineering/coding disini
  },
  {
    id: "design-media",
    tabLabel: {
      en: "UI/UX & Media",
      id: "UI/UX & Media",
    },
    eyebrow: {
      en: "02 · INTERFACE & VISUAL CRAFT",
      id: "02 · ANTARMUKA & VISUAL",
    },
    title: {
      en: "Designing Before Building",
      id: "Merancang Sebelum Membangun",
    },
    description: {
      en: "Combining Figma interface design from frontend/full-stack internships with visual content production across BEMFT, The ACE 2024, HIMASKOM, and KEMBO.",
      id: "Menggabungkan perancangan antarmuka di Figma saat magang dengan produksi konten visual di BEMFT, The ACE 2024, HIMASKOM, dan KEMBO.",
    },
    highlights: {
      en: [
        "UI/UX wireframing & prototyping in Figma",
        "Social media & promotional visual systems",
        "Consistent visual identity across teams",
      ],
      id: [
        "Wireframing & prototyping UI/UX dengan Figma",
        "Produksi konten visual kampanye & media sosial",
        "Menjaga konsistensi identitas visual tim",
      ],
    },
    image: "", // masukan foto desain UI/UX atau tim media disini
  },
  {
    id: "leadership",
    tabLabel: {
      en: "Leadership",
      id: "Kepemimpinan",
    },
    eyebrow: {
      en: "03 · STUDENT DEVELOPMENT",
      id: "03 · PENGEMBANGAN TIM",
    },
    title: {
      en: "Guiding People & Programs",
      id: "Menggerakkan Tim & Program",
    },
    description: {
      en: "Served as Head of Student Development Division at HIMASKOM and Expert Staff at KEMBO, planning monitoring programs and supporting division members.",
      id: "Menjabat Kepala Divisi Pengembangan Mahasiswa HIMASKOM serta Staf Ahli KEMBO dalam merencanakan program monitoring dan mendampingi anggota.",
    },
    highlights: {
      en: [
        "Managed Forum Penjagaan delegate monitoring",
        "Cross-division coordination with executive boards",
        "Mentored students & supported Giving Class",
      ],
      id: [
        "Mengelola program monitoring delegasi Forum Penjagaan",
        "Koordinasi lintas divisi bersama pengurus inti",
        "Pendampingan mahasiswa & pelaksanaan Giving Class",
      ],
    },
    image: "", // masukan foto kegiatan organisasi/kepemimpinan disini
  },
  {
    id: "operations",
    tabLabel: {
      en: "Operations",
      id: "Operasional",
    },
    eyebrow: {
      en: "04 · LOGISTICS & EXECUTION",
      id: "04 · LOGISTIK & EKSEKUSI",
    },
    title: {
      en: "Detail-Oriented Under Pressure",
      id: "Teliti di Bawah Tekanan Event",
    },
    description: {
      en: "Handled inventory, equipment readiness, SOP compliance, and periodic reporting in General Affair & Logistics roles for TheBFF (2025–2026), Semarang X Beauty, and OLIMDIPO.",
      id: "Menangani inventaris, kesiapan perlengkapan, kepatuhan SOP, dan pelaporan berkala pada tim General Affair & Logistik di TheBFF (2025–2026), Semarang X Beauty, dan OLIMDIPO.",
    },
    highlights: {
      en: [
        "Incoming/outgoing inventory & periodic reporting",
        "On-site event equipment & team coordination",
        "Disciplined execution & strict SOP compliance",
      ],
      id: [
        "Manajemen inventaris & laporan operasional berkala",
        "Koordinasi perlengkapan dan tim saat acara berlangsung",
        "Eksekusi disiplin sesuai SOP",
      ],
    },
    image: "", // masukan foto kegiatan event/operasional disini
  },
];

// ============================================================================
// 3. SERTIFIKAT (Adopsi Numbered List ala Departments Cretivox + Preview Foto)
//    Simpan foto sertifikat di folder: public/images/certificates/
// ============================================================================
export const certificationsData: CertificateItem[] = [
  {
    id: "cert-web-bootcamp",
    index: "01",
    title: {
      en: "Web Development Bootcamp with HTML, CSS, PHP, MySQL, WordPress",
      id: "Web Development Bootcamp with HTML, CSS, PHP, MySQL, WordPress",
    },
    issuer: "Udemy",
    date: {
      en: "November 2026",
      id: "November 2026",
    },
    category: {
      en: "Full-Stack Web",
      id: "Web Full-Stack",
    },
    image: "", // masukan foto sertifikat udemy disini (contoh: "/images/certificates/udemy-web.jpg")
    credentialUrl: "", // masukan link sertifikat udemy disini
  },
  {
    id: "cert-toefl",
    index: "02",
    title: {
      en: "TOEFL Proficiency Test",
      id: "Sertifikasi TOEFL",
    },
    issuer: "Service English Unit, Universitas Diponegoro",
    date: {
      en: "May 2026",
      id: "Mei 2026",
    },
    category: {
      en: "Language",
      id: "Bahasa Inggris",
    },
    image: "", // masukan foto sertifikat TOEFL disini
    credentialUrl: "", // masukan link sertifikat TOEFL disini (jika ada)
  },
  {
    id: "cert-cisco-iot",
    index: "03",
    title: {
      en: "Introduction to IoT and Digital Transformation",
      id: "Introduction to IoT and Digital Transformation",
    },
    issuer: "Cisco Networking Academy",
    date: {
      en: "October 2025",
      id: "Oktober 2025",
    },
    category: {
      en: "IoT & Digital",
      id: "IoT & Transformasi Digital",
    },
    image: "", // masukan foto sertifikat Cisco IoT disini
    credentialUrl: "", // masukan link kredensial/badge Cisco disini
  },
  {
    id: "cert-oracle-db",
    index: "04",
    title: {
      en: "Database Foundations",
      id: "Database Foundations",
    },
    issuer: "Oracle Academy",
    date: {
      en: "2024",
      id: "2024",
    },
    category: {
      en: "Database",
      id: "Basis Data",
    },
    image: "", // masukan foto sertifikat Oracle Database Foundations disini
    credentialUrl: "", // masukan link sertifikat Oracle disini
  },
];

// ============================================================================
// 4. SKILLS (Dari CV Davin Raditya)
// ============================================================================
export const skillGroups: SkillGroup[] = [
  {
    id: "technical",
    title: {
      en: "Technical & Engineering",
      id: "Teknis & Rekayasa",
    },
    items: [
      "PHP",
      "Laravel",
      "JavaScript",
      "RESTful API",
      "MySQL",
      "MongoDB",
      "Docker",
    ],
  },
  {
    id: "tools",
    title: {
      en: "Design & Creative Tools",
      id: "Desain & Tools Kreatif",
    },
    items: ["Figma", "Canva"],
  },
  {
    id: "operations",
    title: {
      en: "Coordination & Operations",
      id: "Koordinasi & Operasional",
    },
    items: [
      "Team Coordination",
      "Program Planning",
      "Monitoring & Evaluation",
      "Periodic Reporting",
      "Logistics & Inventory",
      "SOP Compliance",
    ],
  },
];
