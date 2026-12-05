import devicon from '@iconify-json/devicon/icons.json';

export interface TechStackItem {
  id: string;
  name: string;
  width: number;
  height: number;
  svgBody: string;
  featured: boolean;
  adaptiveMono?: boolean;
}

interface RawIconData {
  body: string;
  width?: number;
  height?: number;
}

const iconMap = devicon.icons as Record<string, RawIconData>;
const defaultWidth = devicon.width ?? 128;
const defaultHeight = devicon.height ?? 128;

function buildIconSvg(
  instancePrefix: string,
  slug: string,
  options?: { adaptDarkFill?: string; adaptUrlFill?: string },
): { width: number; height: number; svgBody: string } {
  const icon = iconMap[slug];
  if (!icon) {
    throw new Error(`Missing devicon entry: ${slug}`);
  }

  // Namespace internal gradient/clip IDs per track instance to prevent DOM ID collisions
  let body = icon.body.replace(/\bid="([^"]+)"/g, `id="${instancePrefix}-${slug}-$1"`);
  body = body.replace(/url\(#([^)]+)\)/g, `url(#${instancePrefix}-${slug}-$1)`);
  body = body.replace(/href="#([^"]+)"/g, `href="#${instancePrefix}-${slug}-$1"`);

  if (options?.adaptDarkFill) {
    body = body.replaceAll(`fill="${options.adaptDarkFill}"`, 'fill="currentColor"');
  }
  if (options?.adaptUrlFill) {
    body = body.replaceAll(
      `fill="url(#${instancePrefix}-${slug}-${options.adaptUrlFill})"`,
      'fill="currentColor"',
    );
  }

  return {
    width: icon.width ?? defaultWidth,
    height: icon.height ?? defaultHeight,
    svgBody: body,
  };
}

const specs: Array<{
  slug: string;
  name: string;
  featured: boolean;
  adaptDarkFill?: string;
  adaptUrlFill?: string;
}> = [
  { slug: 'github', name: 'GitHub', featured: true, adaptDarkFill: '#181616' },
  { slug: 'figma', name: 'Figma', featured: true },
  { slug: 'typescript', name: 'TypeScript', featured: true },
  { slug: 'javascript', name: 'JavaScript', featured: true },
  { slug: 'css3', name: 'CSS3', featured: true },
  { slug: 'react', name: 'React', featured: true },
  { slug: 'nextjs', name: 'Next.js', featured: true },
  { slug: 'astro', name: 'Astro', featured: true, adaptUrlFill: 'SVGT3rCiA8E' },
  { slug: 'tailwindcss', name: 'Tailwind CSS', featured: false },
  { slug: 'html5', name: 'HTML5', featured: false },
  { slug: 'nodejs', name: 'Node.js', featured: false },
  { slug: 'go', name: 'Go', featured: false },
  { slug: 'python', name: 'Python', featured: false },
  { slug: 'postgresql', name: 'PostgreSQL', featured: false },
  { slug: 'redis', name: 'Redis', featured: false },
  { slug: 'docker', name: 'Docker', featured: false },
];

/**
 * Multi-color developer technology logos compiled at build time from Devicon.
 * Pass distinct `instancePrefix` values when rendering duplicate marquee tracks.
 */
export function getTechStackItems(instancePrefix = 'primary'): TechStackItem[] {
  return specs.map((spec) => {
    const { width, height, svgBody } = buildIconSvg(instancePrefix, spec.slug, {
      adaptDarkFill: spec.adaptDarkFill,
      adaptUrlFill: spec.adaptUrlFill,
    });
    return {
      id: spec.slug,
      name: spec.name,
      width,
      height,
      svgBody,
      featured: spec.featured,
      adaptiveMono: Boolean(spec.adaptDarkFill || spec.adaptUrlFill),
    };
  });
}

export const techStackItems: TechStackItem[] = getTechStackItems('primary');
