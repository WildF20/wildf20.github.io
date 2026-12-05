export type SkillCategoryKey = 'languages' | 'frontend' | 'backend' | 'devops';

export interface SkillGroup {
  categoryKey: SkillCategoryKey;
  items: string[];
}

/**
 * Domain-grouped technical capabilities (no arbitrary percentage bars).
 * Update with your actual stack before launch.
 */
export const skillGroups: SkillGroup[] = [
  {
    categoryKey: 'languages',
    items: ['TypeScript', 'JavaScript', 'Go', 'SQL', 'HTML / CSS'],
  },
  {
    categoryKey: 'frontend',
    items: ['Astro', 'React', 'Tailwind CSS', 'WCAG Accessibility', 'Web Performance'],
  },
  {
    categoryKey: 'backend',
    items: ['Node.js', 'PostgreSQL', 'Redis', 'REST & GraphQL APIs'],
  },
  {
    categoryKey: 'devops',
    items: ['GitHub Actions', 'Docker', 'Cloudflare', 'Linux & Shell'],
  },
];
