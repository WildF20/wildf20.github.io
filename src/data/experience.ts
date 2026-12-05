import type { Locale } from '../i18n/config';

export interface ExperienceItem {
  period: string;
  role: Record<Locale, string>;
  organization: string;
  location: Record<Locale, string>;
  highlights: Record<Locale, string[]>;
}

/**
 * Placeholder career timeline and education entries.
 * Replace with your actual employment history and education details later.
 */
export const experienceTimeline: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: {
      en: 'Senior Software Engineer',
      id: 'Senior Software Engineer',
    },
    organization: 'Northstar Systems (Placeholder)',
    location: {
      en: 'Remote',
      id: 'Jarak Jauh (Remote)',
    },
    highlights: {
      en: [
        'Architected static-first documentation and marketing platforms reducing median TTFB below 120ms.',
        'Designed typed API contracts and CI/CD preview pipelines across multi-region frontend services.',
      ],
      id: [
        'Merancang platform dokumentasi dan web berbasis statis yang menurunkan median TTFB di bawah 120ms.',
        'Membangun kontrak API bertipe kuat dan pipeline pratinjau CI/CD untuk berbagai layanan frontend.',
      ],
    },
  },
  {
    period: '2021 — 2024',
    role: {
      en: 'Software Engineer',
      id: 'Software Engineer',
    },
    organization: 'Kestrel Digital Labs (Placeholder)',
    location: {
      en: 'Jakarta / Hybrid',
      id: 'Jakarta / Hibrida',
    },
    highlights: {
      en: [
        'Delivered bilingual web applications serving international and Indonesian enterprise users.',
        'Improved Core Web Vitals and automated end-to-end regression suites across core customer flows.',
      ],
      id: [
        'Mengembangkan aplikasi web dwibahasa bagi pengguna korporasi internasional dan Indonesia.',
        'Meningkatkan Core Web Vitals serta mengotomatiskan pengujian regresi pada alur utama pengguna.',
      ],
    },
  },
  {
    period: '2017 — 2021',
    role: {
      en: 'B.Sc. in Computer Science',
      id: 'S.Kom. Ilmu Komputer',
    },
    organization: 'Placeholder University',
    location: {
      en: 'Indonesia',
      id: 'Indonesia',
    },
    highlights: {
      en: [
        'Focused on distributed systems, software engineering, and human-computer interaction.',
      ],
      id: [
        'Berfokus pada sistem terdistribusi, rekayasa perangkat lunak, dan interaksi manusia-komputer.',
      ],
    },
  },
];
