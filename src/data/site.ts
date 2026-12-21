export function withBase(path: string): string {
  if (!path) return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('data:') ||
    path.startsWith('#')
  ) {
    return path;
  }
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (base && (clean === base || clean.startsWith(`${base}/`))) return clean;
  return `${base}${clean}`;
}

export const architect = {
  fullName: 'Anjila Khadka',
  shortName: 'Anjila Khadka',
  monogram: 'AK',
  heroTitle: 'Architecture - Space',
  heroSubtitle: 'Architecture for shaping a space to reflect.',
  homeFallbackSubtitle:
    'Explore my architectural projects — where form meets function.',
  metaTitle: 'Anjila Khadka — Architecture',
  metaDescription:
    'Anjila Khadka — Architecture for shaping a space to reflect. Explore architectural projects and artworks.',
  websiteUrl: 'https://jethair.github.io/anjila-pelizzari/',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Artworks', href: '/artworks' },
  { label: 'About', href: '/about' },
];
