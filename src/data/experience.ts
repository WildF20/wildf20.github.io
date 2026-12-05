import type { Locale } from '../i18n/config';

export interface ExperienceItem {
  period: Record<Locale, string>;
  role: Record<Locale, string>;
  organization: string;
  location: Record<Locale, string>;
  employmentType?: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
  skills?: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: Record<Locale, string>;
  credentialId: string;
  credentialUrl: string;
}

export interface OrganizationItem {
  name: string;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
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
      en: 'Daerah Istimewa Yogyakarta, Indonesia',
      id: 'Daerah Istimewa Yogyakarta, Indonesia',
    },
    employmentType: {
      en: 'Contract · On-site',
      id: 'Kontrak · Di lokasi',
    },
    highlights: {
      en: [
        'Building and maintaining backend services, APIs, and database-driven integrations.',
      ],
      id: [
        'Membangun dan memelihara layanan backend, API, serta integrasi berbasis basis data.',
      ],
    },
    skills: ['TypeScript', 'Express.js', 'Node.js', 'PostgreSQL', 'MongoDB', 'JavaScript'],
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
    employmentType: {
      en: 'Contract',
      id: 'Kontrak',
    },
    highlights: {
      en: [
        'Digital Marketing Manager (Jul 2025 – Aug 2025 · On-site), advancing to Marketing Manager (Sep 2025 – Mar 2026 · Hybrid).',
      ],
      id: [
        'Digital Marketing Manager (Jul 2025 – Agu 2025 · Di lokasi), kemudian menjabat Manajer Marketing (Sep 2025 – Mar 2026 · Gabungan).',
      ],
    },
    skills: ['Marketing Strategy', 'Team Management', 'E-Commerce'],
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
    employmentType: {
      en: 'Full-time & Contract · On-site',
      id: 'Purnawaktu & Kontrak · Di lokasi',
    },
    highlights: {
      en: [
        'Started as Operations Web Developer (Nov 2022 – May 2023), then served as Fullstack Developer & DevOps for the Sales Force Automation product (May 2023 – May 2025).',
        'Web Application Development & Maintenance: designed, implemented, tested, and optimized web applications for performance, speed, and scalability.',
        'API Development & Integration: built and integrated APIs to enhance system functionality and connectivity.',
        'Database Management & Security: managed databases and applied security best practices to ensure operational reliability.',
        'Debugging & Documentation: analyzed and resolved production issues while authoring technical documentation for maintainability.',
      ],
      id: [
        'Mengawali peran sebagai Operations Web Developer (Nov 2022 – Mei 2023), lalu menjadi Fullstack Developer & DevOps untuk produk Sales Force Automation (Mei 2023 – Mei 2025).',
        'Pengembangan & Pemeliharaan Aplikasi Web: merancang, mengimplementasikan, menguji, serta mengoptimalkan performa, kecepatan, dan skalabilitas aplikasi.',
        'Pengembangan & Integrasi API: membangun dan mengintegrasikan API untuk memperkuat fungsionalitas dan konektivitas sistem.',
        'Manajemen & Keamanan Basis Data: mengelola basis data dan menerapkan praktik keamanan terbaik untuk keandalan operasional.',
        'Debugging & Dokumentasi: menganalisis serta menyelesaikan gangguan produksi sekaligus menyusun dokumentasi teknis.',
      ],
    },
    skills: ['Laravel', 'Vue.js', 'JavaScript', 'REST APIs', 'Databases'],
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
    employmentType: {
      en: 'Contract',
      id: 'Kontrak',
    },
    highlights: {
      en: [
        'Digital Marketing Manager (Nov 2020 – Jul 2022) and Operations Manager (Jan 2022 – Aug 2022).',
        'Managed digital marketing content, conducted stock audits, oversaw pharmacy operations, and controlled office workflow efficiency.',
      ],
      id: [
        'Digital Marketing Manager (Nov 2020 – Jul 2022) dan Operations Manager (Jan 2022 – Agu 2022).',
        'Mengelola konten pemasaran digital, melakukan audit stok, bertanggung jawab atas operasional apotek, serta menjaga efektivitas aktivitas kantor.',
      ],
    },
    skills: ['Operations', 'IT Management', 'Critical Thinking'],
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
    employmentType: {
      en: 'Contract',
      id: 'Kontrak',
    },
    highlights: {
      en: [
        'Computer Laboratory Technician handling hardware and system maintenance at FKI Lab (Jul 2019 – Jun 2020).',
        'Laboratory Teaching Assistant across Embedded Systems (Arduino & Raspberry Pi, Jan – Jun 2020), Game & Animation Programming (Unity & C#, Jul – Dec 2019), and Data Structures & Algorithms (Python, Jan – Jun 2019).',
      ],
      id: [
        'Teknisi Laboratorium Komputer yang menangani pemeliharaan perangkat keras dan sistem di Lab FKI (Jul 2019 – Jun 2020).',
        'Asisten Laboratorium untuk Sistem Tertanam (Arduino & Raspberry Pi, Jan – Jun 2020), Pemrograman Game & Animasi (Unity & C#, Jul – Des 2019), serta Struktur Data & Algoritma (Python, Jan – Jun 2019).',
      ],
    },
    skills: ['Python', 'Arduino', 'Raspberry Pi', 'Unity', 'C#', 'IT Hardware Support'],
  },
];

export const educationTimeline: ExperienceItem[] = [
  {
    period: {
      en: 'Jul 2016 — Nov 2020',
      id: 'Jul 2016 — Nov 2020',
    },
    role: {
      en: 'Bachelor of Computer Science (S.Kom.) in Informatics',
      id: 'Sarjana Komputer (S.Kom.) Informatika',
    },
    organization: 'Universitas Muhammadiyah Surakarta (UMS)',
    location: {
      en: 'Surakarta, Central Java, Indonesia',
      id: 'Surakarta, Jawa Tengah, Indonesia',
    },
    employmentType: {
      en: 'GPA: 3.46 / 4.00 · Majoring in Software Engineering',
      id: 'IPK: 3,46 / 4,00 · Konsentrasi Rekayasa Perangkat Lunak',
    },
    highlights: {
      en: [
        'Studied computer software and hardware foundations with a concentration in software engineering.',
        'Graduated with the final project "Augmented Reality Applications for Genetic Learning".',
      ],
      id: [
        'Mempelajari fondasi perangkat lunak dan perangkat keras komputer dengan fokus pada rekayasa perangkat lunak.',
        'Lulus dengan tugas akhir berjudul "Augmented Reality Applications for Genetic Learning".',
      ],
    },
  },
];

export const certificationsList: CertificationItem[] = [
  {
    title: 'Android Development Starter Pack',
    issuer: 'CODEPOLITAN',
    date: {
      en: 'Issued Sep 2022',
      id: 'Diterbitkan Sep 2022',
    },
    credentialId: '0JHKBK4',
    credentialUrl: 'https://www.codepolitan.com/c/0JHKBK4',
  },
  {
    title: 'JavaScript Dasar',
    issuer: 'CODEPOLITAN',
    date: {
      en: 'Issued Sep 2022',
      id: 'Diterbitkan Sep 2022',
    },
    credentialId: '0CNKRSD',
    credentialUrl: 'https://www.codepolitan.com/c/0CNKRSD',
  },
  {
    title: 'HTML dan CSS Dasar',
    issuer: 'CODEPOLITAN',
    date: {
      en: 'Issued Sep 2022',
      id: 'Diterbitkan Sep 2022',
    },
    credentialId: 'NPYIDRJ',
    credentialUrl: 'https://www.codepolitan.com/c/NPYIDRJ',
  },
  {
    title: 'Belajar Membuat Augmented Reality',
    issuer: 'Dicoding Indonesia',
    date: {
      en: 'Issued Nov 2020',
      id: 'Diterbitkan Nov 2020',
    },
    credentialId: 'L4PQMQEY2ZO1',
    credentialUrl: 'https://www.dicoding.com/certificates/L4PQMQEY2ZO1',
  },
];

export const organizationsList: OrganizationItem[] = [
  {
    name: 'Badan Eksekutif Mahasiswa (BEM) UMS',
    role: {
      en: 'Staff of Communication and Information Division',
      id: 'Staf Divisi Komunikasi dan Informasi',
    },
    period: {
      en: 'Jul 2019 — Dec 2020',
      id: 'Jul 2019 — Des 2020',
    },
  },
  {
    name: 'FOSTI (Forum Open Source Teknik Informatika) UMS',
    role: {
      en: 'Staff of Research and Technology Division',
      id: 'Staf Divisi Riset dan Teknologi',
    },
    period: {
      en: 'Jul 2017 — Dec 2019',
      id: 'Jul 2017 — Des 2019',
    },
  },
  {
    name: 'IMM Komisariat Adam Malik FKI UMS',
    role: {
      en: 'Head of Social and Community Development Division',
      id: 'Ketua Bidang Sosial dan Pemberdayaan Masyarakat',
    },
    period: {
      en: 'Jul 2016 — Jun 2019',
      id: 'Jul 2016 — Jun 2019',
    },
  },
  {
    name: 'IMM Cabang Kota Surakarta',
    role: {
      en: 'Committee · Community Empowerment Workshop (Volunteering)',
      id: 'Panitia Workshop Pemberdayaan Masyarakat (Sukarelawan)',
    },
    period: {
      en: 'Oct 2018 — Dec 2018',
      id: 'Okt 2018 — Des 2018',
    },
  },
];
