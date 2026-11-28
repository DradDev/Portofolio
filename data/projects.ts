import type { LocalizedText } from "./profile";

export type TimelineCategory = "work" | "project" | "organization";

export interface TimelineItem {
  id: string;
  category: TimelineCategory;
  period: LocalizedText;
  yearSort: string;
  title: LocalizedText;
  organization: LocalizedText;
  location?: string;
  description: LocalizedText;
  points: {
    en: string[];
    id: string[];
  };
  technologies: string[];
  // =========================================================================
  // SLOT LINK & PREVIEW GAMBAR (Silakan isi sendiri)
  // =========================================================================
  githubUrl: string; // masukan link github project disini
  demoUrl: string; // masukan link demo / live project disini
  image: string; // masukan screenshot / foto project disini (contoh: "/images/projects/nama-project.png")
}

// ============================================================================
// TIMELINE PENGALAMAN KERJA, PROYEK & ORGANISASI
// Diurutkan rapi dari yang terbaru (2026) ke awal (2023)
// ============================================================================
export const timelineItems: TimelineItem[] = [
  {
    id: "exp-assistx",
    category: "work",
    period: {
      en: "Jan 2026 – Feb 2026",
      id: "Jan 2026 – Feb 2026",
    },
    yearSort: "2026",
    title: {
      en: "Backend Developer Intern",
      id: "Backend Developer Intern",
    },
    organization: {
      en: "AssistX Enterprise",
      id: "AssistX Enterprise",
    },
    description: {
      en: "Built and maintained server-side services, RESTful APIs, MongoDB data flows, and containerized Docker workflows.",
      id: "Mengembangkan dan memelihara layanan backend, RESTful API, manajemen data MongoDB, serta workflow berbasis Docker.",
    },
    points: {
      en: [
        "Developed backend applications using PHP and Laravel.",
        "Managed application data using MongoDB and built RESTful APIs.",
        "Used Docker for development and deployment, plus bug fixing and maintenance.",
      ],
      id: [
        "Mengembangkan aplikasi backend menggunakan PHP dan Laravel.",
        "Mengelola data aplikasi dengan MongoDB serta membangun dan mengintegrasikan RESTful API.",
        "Menggunakan Docker untuk pengembangan dan deployment serta menangani perbaikan bug dan pemeliharaan sistem.",
      ],
    },
    technologies: ["PHP", "Laravel", "MongoDB", "RESTful API", "Docker"],
    githubUrl: "", // masukan link github project disini (jika ada repo publik)
    demoUrl: "", // masukan link demo / website disini (jika ada)
    image: "", // masukan foto/screenshot dokumentasi disini
  },
  {
    id: "proj-custom-1",
    category: "project",
    period: {
      en: "2025 – 2026",
      id: "2025 – 2026",
    },
    yearSort: "2026",
    title: {
      en: "Personal / Featured Web Project #1",
      id: "Proyek Web Unggulan #1",
    },
    organization: {
      en: "Personal / Academic Project (Update in data/projects.ts)",
      id: "Proyek Pribadi / Kuliah (Edit di data/projects.ts)",
    },
    description: {
      en: "Placeholder slot for your featured GitHub project — replace title, summary, and links inside data/projects.ts.",
      id: "Slot siap pakai untuk proyek GitHub unggulan Anda — ubah judul, deskripsi, dan link langsung di file data/projects.ts.",
    },
    points: {
      en: [
        "Replace this bullet point with your project's key feature or architecture.",
        "Add the GitHub repository link, live demo URL, and screenshot path in data/projects.ts.",
      ],
      id: [
        "Ganti poin ini dengan fitur utama atau arsitektur proyek Anda.",
        "Tambahkan link repositori GitHub, URL demo, dan path screenshot di data/projects.ts.",
      ],
    },
    technologies: ["Laravel", "JavaScript", "MySQL", "RESTful API"],
    githubUrl: "", // masukan link github project disini
    demoUrl: "", // masukan link demo project disini
    image: "", // masukan screenshot project disini
  },
  {
    id: "org-thebff-2026",
    category: "organization",
    period: {
      en: "Jun 2026",
      id: "Jun 2026",
    },
    yearSort: "2026",
    title: {
      en: "Main Power – General Affair",
      id: "Main Power – General Affair",
    },
    organization: {
      en: "The Beauty and Fragrance 2026 (TheBFF)",
      id: "The Beauty and Fragrance 2026 (TheBFF)",
    },
    description: {
      en: "Coordinated event operations, team responsibilities, inventory control, and periodic operational reports.",
      id: "Mengkoordinasikan operasional acara, pembagian tugas tim, kontrol inventaris, serta laporan berkala.",
    },
    points: {
      en: [
        "Coordinated team members and managed incoming/outgoing inventory.",
        "Ensured equipment availability and prepared periodic operational reports.",
      ],
      id: [
        "Mengkoordinasikan anggota tim dan mengelola inventaris masuk/keluar.",
        "Memastikan ketersediaan perlengkapan acara serta menyusun laporan operasional berkala.",
      ],
    },
    technologies: ["Operations", "Inventory", "Team Coordination"],
    githubUrl: "",
    demoUrl: "",
    image: "", // masukan foto kegiatan TheBFF 2026 disini (opsional)
  },
  {
    id: "exp-bps-garut",
    category: "work",
    period: {
      en: "Jan 2025 – Feb 2025",
      id: "Jan 2025 – Feb 2025",
    },
    yearSort: "2025",
    title: {
      en: "Frontend Engineer Intern",
      id: "Frontend Engineer Intern",
    },
    organization: {
      en: "Statistics Indonesia (BPS) – Garut Regency",
      id: "Badan Pusat Statistik (BPS) – Kabupaten Garut",
    },
    description: {
      en: "Designed UI/UX prototypes in Figma and built responsive JavaScript web interfaces integrated with backend APIs.",
      id: "Merancang desain UI/UX menggunakan Figma dan mengembangkan antarmuka web JavaScript yang terintegrasi dengan API backend.",
    },
    points: {
      en: [
        "Developed web applications using JavaScript and designed UI/UX in Figma.",
        "Integrated frontend features with backend APIs and performed troubleshooting.",
      ],
      id: [
        "Mengembangkan aplikasi web dengan JavaScript dan merancang UI/UX di Figma.",
        "Mengintegrasikan fitur frontend dengan API backend serta melakukan perbaikan bug.",
      ],
    },
    technologies: ["JavaScript", "Figma", "UI/UX", "RESTful API"],
    githubUrl: "", // masukan link github project disini (jika ada)
    demoUrl: "", // masukan link demo project disini (jika ada)
    image: "", // masukan foto/screenshot dokumentasi BPS disini
  },
  {
    id: "org-himaskom",
    category: "organization",
    period: {
      en: "Oct 2023 – May 2025",
      id: "Okt 2023 – Mei 2025",
    },
    yearSort: "2025",
    title: {
      en: "Head & Junior Staff – Student Development Division",
      id: "Kepala & Staf Muda – Divisi Pengembangan Mahasiswa",
    },
    organization: {
      en: "Himpunan Mahasiswa Teknik Komputer (HIMASKOM)",
      id: "Himpunan Mahasiswa Teknik Komputer (HIMASKOM)",
    },
    description: {
      en: "Planned and executed the Forum Penjagaan delegate monitoring program, Giving Class initiatives, and division coordination.",
      id: "Merencanakan dan menjalankan program Forum Penjagaan untuk monitoring delegasi, Giving Class, serta koordinasi lintas divisi.",
    },
    points: {
      en: [
        "Planned and managed Forum Penjagaan data collection, monitoring, and evaluation.",
        "Supported Giving Class programs, mentored students, and managed division social media content.",
      ],
      id: [
        "Merencanakan dan mengelola pengumpulan data, monitoring, dan evaluasi delegasi Forum Penjagaan.",
        "Mendukung program Giving Class, membimbing mahasiswa, serta mengelola konten media sosial divisi.",
      ],
    },
    technologies: ["Leadership", "Program Planning", "Canva", "M&E"],
    githubUrl: "",
    demoUrl: "",
    image: "", // masukan foto kegiatan HIMASKOM disini (opsional)
  },
  {
    id: "exp-mitra-mandiri",
    category: "work",
    period: {
      en: "Jul 2024 – Aug 2024",
      id: "Jul 2024 – Agu 2024",
    },
    yearSort: "2024",
    title: {
      en: "Full-Stack Web Developer Intern",
      id: "Full-Stack Web Developer Intern",
    },
    organization: {
      en: "PT Mitra Mandiri Informatika",
      id: "PT Mitra Mandiri Informatika",
    },
    description: {
      en: "Developed an end-to-end company profile web application from Figma UI/UX to Laravel & MySQL implementation.",
      id: "Membangun aplikasi web company profile secara menyeluruh mulai dari desain Figma hingga implementasi Laravel & MySQL.",
    },
    points: {
      en: [
        "Built a company profile website using Laravel, JavaScript, and MySQL.",
        "Designed UI/UX in Figma, integrated frontend-backend systems, and supported client presentations.",
      ],
      id: [
        "Membangun website company profile menggunakan Laravel, JavaScript, dan MySQL.",
        "Merancang UI/UX di Figma, mengintegrasikan frontend-backend, dan mendukung pengujian serta presentasi klien.",
      ],
    },
    technologies: ["Laravel", "JavaScript", "MySQL", "Figma"],
    githubUrl: "", // masukan link github project disini (jika ada)
    demoUrl: "", // masukan link demo / website company profile disini (jika ada)
    image: "", // masukan screenshot website company profile disini
  },
  {
    id: "org-bemft-ace",
    category: "organization",
    period: {
      en: "Feb 2024 – Feb 2025",
      id: "Feb 2024 – Feb 2025",
    },
    yearSort: "2024",
    title: {
      en: "Media, Publication & General Affair Roles",
      id: "Peran Media, Publikasi & General Affair",
    },
    organization: {
      en: "BEMFT UNDIP · The ACE 2024 · KEMBO · Semarang X Beauty · OLIMDIPO",
      id: "BEMFT UNDIP · The ACE 2024 · KEMBO · Semarang X Beauty · OLIMDIPO",
    },
    description: {
      en: "Delivered scheduled visual campaigns, promotional videos, and event logistics across major faculty and campus organizations.",
      id: "Menangani produksi visual kampanye terjadwal, video promosi, serta logistik acara di berbagai organisasi fakultas dan event besar.",
    },
    points: {
      en: [
        "Expert Staff – Media & Information Unit (BEMFT): weekly/monthly Figma visual posts.",
        "Publication & Media (The ACE 2024) & Logistics/General Affair (Semarang X Beauty, OLIMDIPO).",
      ],
      id: [
        "Staf Ahli Unit Media & Informasi (BEMFT): desain visual mingguan dan bulanan di Figma.",
        "Publikasi & Media (The ACE 2024) serta Logistik/General Affair (Semarang X Beauty, OLIMDIPO).",
      ],
    },
    technologies: ["Figma", "Canva", "Video Editing", "Logistics"],
    githubUrl: "",
    demoUrl: "",
    image: "", // masukan foto kegiatan BEMFT / The ACE disini (opsional)
  },
];
