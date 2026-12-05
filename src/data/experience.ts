import type { Locale } from '../i18n/config';

export interface ExperienceItem {
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  organization: string;
  location: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

/**
 * Career history sourced from Wildan Febrian's LinkedIn profile.
 */
export const experienceTimeline: ExperienceItem[] = [
  {
    period: {
      en: 'Mar 2026 — Present',
      id: 'Mar 2026 — Sekarang',
    },
    role: {
      en: 'Backend Engineer',
      id: 'Backend Engineer',
    },
    organization: 'Tamtech International',
    location: {
      en: 'Yogyakarta, Indonesia',
      id: 'Yogyakarta, Indonesia',
    },
    highlights: {
      en: [
        'Designing and maintaining backend services, APIs, and data-processing integrations.',
      ],
      id: [
        'Merancang dan memelihara layanan backend, API, serta integrasi pemrosesan data.',
      ],
    },
  },
  {
    period: {
      en: 'Jul 2025 — Mar 2026',
      id: 'Jul 2025 — Mar 2026',
    },
    role: {
      en: 'Marketing Manager & Digital Marketing Manager',
      id: 'Manajer Marketing & Digital Marketing Manager',
    },
    organization: 'Bielna Group',
    location: {
      en: 'Indonesia',
      id: 'Indonesia',
    },
    highlights: {
      en: [
        'Digital Marketing Manager (Jul 2025 – Aug 2025), advancing to Marketing Manager (Sep 2025 – Mar 2026).',
      ],
      id: [
        'Digital Marketing Manager (Jul 2025 – Agu 2025), kemudian menjabat Manajer Marketing (Sep 2025 – Mar 2026).',
      ],
    },
  },
  {
    period: {
      en: 'Nov 2022 — May 2025',
      id: 'Nov 2022 — Mei 2025',
    },
    role: {
      en: 'Fullstack Developer & Operations Web Developer',
      id: 'Fullstack Developer & Operations Web Developer',
    },
    organization: 'PT ESKA LINK',
    location: {
      en: 'Central Jakarta, Indonesia',
      id: 'Jakarta Pusat, Indonesia',
    },
    highlights: {
      en: [
        'Served as Operations Web Developer (Nov 2022 – May 2023) before leading Fullstack & DevOps work on the Sales Force Automation product (May 2023 – May 2025).',
        'Designed, implemented, tested, and optimized web applications for performance, speed, and scalability.',
        'Built and integrated APIs, managed databases with security best practices, and authored technical documentation during issue resolution.',
      ],
      id: [
        'Menjabat Operations Web Developer (Nov 2022 – Mei 2023), lalu menjadi Fullstack Developer & DevOps untuk produk Sales Force Automation (Mei 2023 – Mei 2025).',
        'Merancang, mengimplementasikan, menguji, dan mengoptimalkan aplikasi web untuk performa, kecepatan, serta skalabilitas.',
        'Membangun dan mengintegrasikan API, mengelola basis data sesuai praktik keamanan terbaik, serta menyusun dokumentasi teknis dan penanganan bug.',
      ],
    },
  },
  {
    period: {
      en: 'Nov 2020 — Aug 2022',
      id: 'Nov 2020 — Agu 2022',
    },
    role: {
      en: 'Operations Manager & Digital Marketing Manager',
      id: 'Operations Manager & Digital Marketing Manager',
    },
    organization: 'Bielna Group Pharmaceutical and Herbal',
    location: {
      en: 'Boyolali, Central Java, Indonesia',
      id: 'Boyolali, Jawa Tengah, Indonesia',
    },
    highlights: {
      en: [
        'Digital Marketing Manager (Nov 2020 – Jul 2022) and Operations Manager (Jan 2022 – Aug 2022).',
        'Managed digital marketing content, conducted inventory audits, oversaw pharmacy operations, and improved office efficiency.',
      ],
      id: [
        'Digital Marketing Manager (Nov 2020 – Jul 2022) dan Operations Manager (Jan 2022 – Agu 2022).',
        'Mengelola konten pemasaran digital, audit stok, operasional apotek, serta efektivitas dan efisiensi aktivitas kantor.',
      ],
    },
  },
  {
    period: {
      en: 'Jan 2019 — Jun 2020',
      id: 'Jan 2019 — Jun 2020',
    },
    role: {
      en: 'Laboratory Teaching Assistant & Computer Lab Technician',
      id: 'Asisten Laboratorium & Teknisi Laboratorium Komputer',
    },
    organization: 'Universitas Muhammadiyah Surakarta (UMS)',
    location: {
      en: 'Surakarta, Central Java, Indonesia',
      id: 'Surakarta, Jawa Tengah, Indonesia',
    },
    highlights: {
      en: [
        'Computer Laboratory Technician for hardware and system maintenance at FKI Lab (Jul 2019 – Jun 2020).',
        'Laboratory Teaching Assistant across Embedded Systems (Arduino & Raspberry Pi), Game & Animation Programming (Unity & C#), and Data Structures & Algorithms (Python).',
      ],
      id: [
        'Teknisi Laboratorium Komputer untuk pemeliharaan perangkat keras dan sistem di Lab FKI (Jul 2019 – Jun 2020).',
        'Asisten Laboratorium untuk Sistem Tertanam (Arduino & Raspberry Pi), Pemrograman Game & Animasi (Unity & C#), serta Struktur Data & Algoritma (Python).',
      ],
    },
  },
];

export const educationTimeline: ExperienceItem[] = [
  {
    period: {
      en: 'Jul 2016 — Nov 2020',
      id: 'Jul 2016 — Nov 2020',
    },
    role: {
      en: "Bachelor's Degree in Informatics (S.Kom.)",
      id: 'Sarjana Informatika (S.Kom.)',
    },
    organization: 'Universitas Muhammadiyah Surakarta (UMS)',
    location: {
      en: 'Surakarta, Central Java, Indonesia',
      id: 'Surakarta, Jawa Tengah, Indonesia',
    },
    highlights: {
      en: [
        'Completed undergraduate studies in Informatics with hands-on laboratory teaching and systems maintenance experience.',
      ],
      id: [
        'Menyelesaikan studi sarjana Informatika disertai pengalaman asisten pengajaran laboratorium dan teknisi sistem.',
      ],
    },
  },
];
