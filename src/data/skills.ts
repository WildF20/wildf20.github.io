import {
  siAstro,
  siCloudflare,
  siCss,
  siDocker,
  siGit,
  siGithubactions,
  siGo,
  siGraphql,
  siHtml5,
  siJavascript,
  siLinux,
  siNodedotjs,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
} from 'simple-icons';

export type SkillCategoryKey = 'languages' | 'frontend' | 'backend' | 'devops';

export interface SkillItem {
  name: string;
  svgPath: string;
  colorLight: string;
  colorDark: string;
  badgeBg?: string;
}

export interface SkillGroup {
  categoryKey: SkillCategoryKey;
  items: SkillItem[];
}

/**
 * Domain-grouped technical capabilities with build-time SVG logos.
 * Update with your actual stack before launch.
 */
export const skillGroups: SkillGroup[] = [
  {
    categoryKey: 'languages',
    items: [
      {
        name: 'JavaScript',
        svgPath: siJavascript.path,
        colorLight: '#eab308',
        colorDark: '#f7df1e',
        badgeBg: '#18181b',
      },
      {
        name: 'TypeScript',
        svgPath: siTypescript.path,
        colorLight: '#3178c6',
        colorDark: '#60a5fa',
        badgeBg: '#ffffff',
      },
      {
        name: 'Go',
        svgPath: siGo.path,
        colorLight: '#008bb3',
        colorDark: '#00add8',
      },
      {
        name: 'Python',
        svgPath: siPython.path,
        colorLight: '#3776ab',
        colorDark: '#60a5fa',
      },
      {
        name: 'HTML5',
        svgPath: siHtml5.path,
        colorLight: '#e34f26',
        colorDark: '#f97316',
      },
    ],
  },
  {
    categoryKey: 'frontend',
    items: [
      {
        name: 'Astro',
        svgPath: siAstro.path,
        colorLight: '#bc52ee',
        colorDark: '#d88cff',
      },
      {
        name: 'React',
        svgPath: siReact.path,
        colorLight: '#0284c7',
        colorDark: '#61dafb',
      },
      {
        name: 'Tailwind CSS',
        svgPath: siTailwindcss.path,
        colorLight: '#0891b2',
        colorDark: '#38bdf8',
      },
      {
        name: 'CSS',
        svgPath: siCss.path,
        colorLight: '#663399',
        colorDark: '#a78bfa',
      },
    ],
  },
  {
    categoryKey: 'backend',
    items: [
      {
        name: 'Node.js',
        svgPath: siNodedotjs.path,
        colorLight: '#3f7d32',
        colorDark: '#6cc24a',
      },
      {
        name: 'PostgreSQL',
        svgPath: siPostgresql.path,
        colorLight: '#336791',
        colorDark: '#60a5fa',
      },
      {
        name: 'Redis',
        svgPath: siRedis.path,
        colorLight: '#dc2626',
        colorDark: '#f87171',
      },
      {
        name: 'GraphQL',
        svgPath: siGraphql.path,
        colorLight: '#c026d3',
        colorDark: '#f472b6',
      },
    ],
  },
  {
    categoryKey: 'devops',
    items: [
      {
        name: 'Docker',
        svgPath: siDocker.path,
        colorLight: '#2563eb',
        colorDark: '#60a5fa',
      },
      {
        name: 'GitHub Actions',
        svgPath: siGithubactions.path,
        colorLight: '#2088ff',
        colorDark: '#60a5fa',
      },
      {
        name: 'Cloudflare',
        svgPath: siCloudflare.path,
        colorLight: '#ea580c',
        colorDark: '#fb923c',
      },
      {
        name: 'Git',
        svgPath: siGit.path,
        colorLight: '#dc2626',
        colorDark: '#f87171',
      },
      {
        name: 'Linux',
        svgPath: siLinux.path,
        colorLight: '#b45309',
        colorDark: '#fcc624',
      },
    ],
  },
];
