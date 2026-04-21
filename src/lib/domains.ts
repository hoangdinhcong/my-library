export interface Domain {
  slug: string;
  label: string;
  color: string;
  icon: string;
}

export const ALL_DOMAINS: Domain[] = [
  { slug: 'ai-ml', label: 'AI Engineering', color: '#818cf8', icon: 'Brain' },
  { slug: 'devops', label: 'DevOps', color: '#2dd4bf', icon: 'Container' },
  { slug: 'finance', label: 'Finance', color: '#fbbf24', icon: 'TrendingUp' },
  { slug: 'lifestyle', label: 'Lifestyle', color: '#fb7185', icon: 'Heart' },
  { slug: 'system-design', label: 'System Design', color: '#60a5fa', icon: 'Network' },
  { slug: 'product-management', label: 'Product Management', color: '#a78bfa', icon: 'Target' },
  { slug: 'programming', label: 'Programming', color: '#22d3ee', icon: 'Code' },
  { slug: 'career', label: 'Career', color: '#fb923c', icon: 'Briefcase' },
  { slug: 'product-ideas', label: 'Product Ideas', color: '#e879f9', icon: 'Lightbulb' },
  { slug: 'trending-tech', label: 'Trending Tech', color: '#f87171', icon: 'Zap' },
];

const DOMAIN_MAP = new Map(ALL_DOMAINS.map(d => [d.slug, d]));
const FALLBACK_COLOR = '#64748b';

export function getDomainColor(slug: string): string {
  return DOMAIN_MAP.get(slug)?.color ?? FALLBACK_COLOR;
}

export function getDomainLabel(slug: string): string {
  return DOMAIN_MAP.get(slug)?.label ?? slug;
}

export function getDomain(slug: string): Domain | undefined {
  return DOMAIN_MAP.get(slug);
}
